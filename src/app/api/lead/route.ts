import { z } from "zod";
import { getTranslations } from "next-intl/server";
import {
  autoReply,
  type AutoReplyStrings,
  type Missing,
} from "@/lib/autoReply";
import {
  getEnv,
  type Lead,
  MAX_FILE_BYTES,
  notifyByEmail,
  saveToCrm,
  sendAutoReply,
  storeFile,
  verifyTurnstile,
} from "@/lib/leads";

/*
 * POST /api/lead — one endpoint for both forms (Request and Samples).
 * Body: multipart/form-data from the form components.
 */

const text = (max: number) => z.string().trim().max(max);
/** One-line fields (go into the e-mail subject and CRM names): no line breaks or control characters. */
const line = (max: number) =>
  text(max).transform((v) => v.replace(/[\u0000-\u001f\u007f]+/g, " "));
const base = {
  kind: z.enum(["request", "samples"]),
  locale: z.enum(["en", "et", "ru"]),
  name: line(120).pipe(z.string().min(1)),
  company: line(160).optional().default(""),
  email: z.email().max(200),
};
const Request = z.object({
  ...base,
  kind: z.literal("request"),
  need: text(4000).min(1),
  quantity: line(200).optional().default(""),
  deadline: line(200).optional().default(""),
  comment: text(4000).optional().default(""),
});
const Samples = z.object({
  ...base,
  kind: z.literal("samples"),
  samples: text(2000).min(1),
  address: text(1000).min(1),
});

export async function POST(req: Request) {
  const form = await req.formData();
  // Honeypot: real visitors never fill this hidden field.
  if (String(form.get("website") ?? "")) return Response.json({ ok: true });

  const fields = Object.fromEntries(
    [...form.entries()].filter(([, v]) => typeof v === "string"),
  ) as Record<string, string>;
  const parsed = (fields.kind === "samples" ? Samples : Request).safeParse(
    fields,
  );
  if (!parsed.success) {
    return Response.json(
      {
        ok: false,
        error: "invalid",
        fields: parsed.error.issues.map((i) => i.path.join(".")),
      },
      { status: 400 },
    );
  }

  const env = await getEnv();
  const ip = req.headers.get("cf-connecting-ip");
  if (
    !(await verifyTurnstile(env, fields["cf-turnstile-response"] ?? null, ip))
  ) {
    return Response.json({ ok: false, error: "captcha" }, { status: 400 });
  }

  const data = parsed.data;
  let fileUrl: string | null = null;
  const file = form.get("file");
  if (file instanceof File && file.size > 0) {
    if (file.size > MAX_FILE_BYTES)
      return Response.json({ ok: false, error: "file" }, { status: 400 });
    fileUrl = await storeFile(env, file).catch((e) => {
      console.error("leads: file upload failed", e);
      return null;
    });
  }

  const lead: Lead = {
    kind: data.kind,
    name: data.name,
    company: data.company,
    email: data.email,
    locale: data.locale,
    fileUrl,
    details:
      data.kind === "request"
        ? [
            ["What is needed", data.need],
            ["Quantity", data.quantity || "—"],
            ["Deadline", data.deadline || "—"],
            ["Comment", data.comment || "—"],
          ]
        : [
            ["Samples", data.samples],
            ["Delivery address", data.address],
          ],
  };

  const dealId = await saveToCrm(env, lead).catch((e) => {
    console.error("leads: CRM failed", e);
    return null;
  });
  const mailed = await notifyByEmail(env, lead, dealId).catch((e) => {
    console.error("leads: e-mail failed", e);
    return false;
  });

  // The lead must reach at least one channel; otherwise ask the visitor to write directly.
  if (dealId === null && !mailed)
    return Response.json({ ok: false, error: "delivery" }, { status: 502 });

  // Confirmation to the client; a failure here does not fail the request.
  const missing: Missing[] =
    data.kind === "request"
      ? [
          ...(data.quantity ? [] : (["quantity"] as const)),
          ...(data.deadline ? [] : (["deadline"] as const)),
          ...(fileUrl ? [] : (["file"] as const)),
        ]
      : [];
  const strings = (await getTranslations({ locale: data.locale })).raw(
    "Emails",
  ) as AutoReplyStrings;
  await sendAutoReply(
    env,
    data.email,
    autoReply(strings, data.kind, missing),
  ).catch((e) => console.error("leads: auto-reply failed", e));
  return Response.json({ ok: true });
}
