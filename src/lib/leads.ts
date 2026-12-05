import "server-only";
import { getCloudflareContext } from "@opennextjs/cloudflare";

/*
 * Incoming requests from the site forms → CRM (Atomic CRM on Supabase) + e-mail notification.
 * The e-mail goes through the owner's Spacemail mailbox over SMTP (no DNS changes).
 * Every external service is optional: a missing setting is skipped and logged, never thrown,
 * so a lead is not lost while one channel is not configured yet.
 */

export type Env = {
  UPLOADS?: R2Bucket;
  SITE_URL?: string;
  NOTIFY_TO?: string;
  SMTP_HOST?: string;
  SMTP_PORT?: string;
  SMTP_USER?: string;
  SMTP_PASS?: string;
  /** "false" disables STARTTLS on non-465 ports (local testing only). */
  SMTP_STARTTLS?: string;
  TURNSTILE_SECRET?: string;
  /** Override of the siteverify endpoint (local tests only). */
  TURNSTILE_VERIFY_URL?: string;
  SUPABASE_URL?: string;
  SUPABASE_SERVICE_KEY?: string;
  CRM_URL?: string;
};

type R2Bucket = {
  put(
    key: string,
    value: ArrayBuffer,
    opts?: { httpMetadata?: { contentType?: string } },
  ): Promise<unknown>;
  get(key: string): Promise<{
    body: ReadableStream;
    httpMetadata?: { contentType?: string };
  } | null>;
};

export async function getEnv(): Promise<Env> {
  try {
    const { env } = await getCloudflareContext({ async: true });
    return { ...(process.env as Env), ...(env as Env) };
  } catch {
    return process.env as Env;
  }
}

// Cloudflare's documented test secret: always passes. Local development only.
const TURNSTILE_TEST_SECRET = "1x0000000000000000000000000000000AA";

export async function verifyTurnstile(
  env: Env,
  token: string | null,
  ip: string | null,
) {
  if (!token) return false;
  const secret =
    env.TURNSTILE_SECRET ||
    (process.env.NODE_ENV === "development" ? TURNSTILE_TEST_SECRET : "");
  if (!secret) {
    // Fail closed: on the live site a missing secret must not turn the check off.
    console.error("leads: TURNSTILE_SECRET is not configured");
    return false;
  }
  const body = new FormData();
  body.append("secret", secret);
  body.append("response", token);
  if (ip) body.append("remoteip", ip);
  try {
    const url =
      env.TURNSTILE_VERIFY_URL ||
      "https://challenges.cloudflare.com/turnstile/v0/siteverify";
    const res = await fetch(url, { method: "POST", body });
    const data = (await res.json()) as { success?: boolean };
    return Boolean(data.success);
  } catch (e) {
    // Fail closed: without a verdict the request is treated as unverified.
    console.error("leads: Turnstile check failed", e);
    return false;
  }
}

export const MAX_FILE_BYTES = 20 * 1024 * 1024;

/** Stores the file in R2 under an unguessable key; returns a link served by /api/files. */
export async function storeFile(env: Env, file: File): Promise<string | null> {
  if (!env.UPLOADS) {
    console.warn("leads: R2 binding UPLOADS is not configured, file skipped");
    return null;
  }
  const safe = file.name.replace(/[^\w.-]+/g, "_").slice(-80) || "file";
  const key = `${crypto.randomUUID()}/${safe}`;
  await env.UPLOADS.put(key, await file.arrayBuffer(), {
    httpMetadata: { contentType: file.type || "application/octet-stream" },
  });
  const base = (env.SITE_URL || "").replace(/\/$/, "");
  return `${base}/api/files/${key}`;
}

export type Lead = {
  kind: "request" | "samples";
  name: string;
  company?: string;
  email: string;
  /** Ordered label → value pairs, used for the CRM note and the e-mail. */
  details: [string, string][];
  fileUrl?: string | null;
  locale: string;
};

function detailsText(lead: Lead) {
  const rows: [string, string][] = [
    ["Name", lead.name],
    ["Company", lead.company || "—"],
    ["E-mail", lead.email],
    ...lead.details,
    ...(lead.fileUrl ? ([["File", lead.fileUrl]] as [string, string][]) : []),
    ["Language", lead.locale.toUpperCase()],
  ];
  return rows.map(([k, v]) => `${k}: ${v}`).join("\n");
}

/** Creates company (if given), contact and a deal at stage "request" in Atomic CRM. */
export async function saveToCrm(env: Env, lead: Lead): Promise<number | null> {
  if (!env.SUPABASE_URL || !env.SUPABASE_SERVICE_KEY) {
    console.warn("leads: Supabase is not configured, CRM skipped");
    return null;
  }
  const api = async (table: string, row: Record<string, unknown>) => {
    const res = await fetch(`${env.SUPABASE_URL}/rest/v1/${table}`, {
      method: "POST",
      headers: {
        apikey: env.SUPABASE_SERVICE_KEY!,
        Authorization: `Bearer ${env.SUPABASE_SERVICE_KEY}`,
        "Content-Type": "application/json",
        Prefer: "return=representation",
      },
      body: JSON.stringify(row),
    });
    if (!res.ok)
      throw new Error(`CRM ${table}: ${res.status} ${await res.text()}`);
    return ((await res.json()) as { id: number }[])[0].id;
  };

  const now = new Date().toISOString();
  const companyId = lead.company
    ? await api("companies", { name: lead.company })
    : null;
  const [first, ...rest] = lead.name.trim().split(/\s+/);
  const contactId = await api("contacts", {
    first_name: first,
    last_name: rest.join(" ") || null,
    company_id: companyId,
    email_jsonb: [{ email: lead.email, type: "Work" }],
    first_seen: now,
    last_seen: now,
    status: "warm",
  });
  const title = lead.kind === "samples" ? "Samples" : "Request";
  return api("deals", {
    name: `${title} — ${lead.company || lead.name}`,
    company_id: companyId,
    contact_ids: [contactId],
    categories: [lead.kind],
    stage: "request",
    description: detailsText(lead),
    created_at: now,
    updated_at: now,
    index: 0,
  });
}

/** Opens an SMTP connection to the Spacemail mailbox, or null when unavailable. */
async function connectSmtp(env: Env) {
  if (!env.SMTP_HOST || !env.SMTP_USER || !env.SMTP_PASS) return null;
  const port = Number(env.SMTP_PORT || 465);
  // worker-mailer uses Cloudflare TCP sockets; it is loaded by worker.ts (see there why).
  const WorkerMailer = (
    globalThis as {
      __nurvalMailer?: typeof import("worker-mailer").WorkerMailer;
    }
  ).__nurvalMailer;
  if (!WorkerMailer) {
    console.warn(
      "leads: SMTP client is only available in the Cloudflare Worker, e-mail skipped",
    );
    return null;
  }
  return WorkerMailer.connect({
    credentials: { username: env.SMTP_USER, password: env.SMTP_PASS },
    authType: ["plain", "login"],
    host: env.SMTP_HOST,
    port,
    secure: port === 465,
    startTls: port !== 465 && env.SMTP_STARTTLS !== "false",
  });
}

/** Sends the client an automatic confirmation in their language. */
export async function sendAutoReply(
  env: Env,
  to: string,
  letter: { subject: string; text: string },
): Promise<boolean> {
  const mailer = await connectSmtp(env);
  if (!mailer || !env.SMTP_USER) return false;
  await mailer.send({
    from: { name: "Nurval", email: env.SMTP_USER },
    to: { email: to },
    reply: { name: "Nurval", email: env.NOTIFY_TO || env.SMTP_USER },
    subject: letter.subject,
    text: letter.text,
  });
  await mailer.close();
  return true;
}

/** Sends the notification e-mail through the Spacemail mailbox (SMTP). */
export async function notifyByEmail(
  env: Env,
  lead: Lead,
  dealId: number | null,
): Promise<boolean> {
  if (!env.SMTP_HOST || !env.SMTP_USER || !env.SMTP_PASS) {
    console.warn("leads: SMTP is not configured, e-mail skipped");
    return false;
  }
  const crm =
    dealId && env.CRM_URL
      ? `\n\nCRM: ${env.CRM_URL.replace(/\/$/, "")}/#/deals/${dealId}/show`
      : "";
  const subject = `${lead.kind === "samples" ? "Samples" : "New request"}: ${lead.company || lead.name}`;
  const mailer = await connectSmtp(env);
  if (!mailer) return false;
  await mailer.send({
    from: { name: "nurval.ee", email: env.SMTP_USER },
    to: { email: env.NOTIFY_TO || env.SMTP_USER },
    reply: { name: lead.name, email: lead.email },
    subject,
    text: detailsText(lead) + crm,
  });
  await mailer.close();
  return true;
}
