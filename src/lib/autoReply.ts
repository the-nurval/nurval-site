/**
 * Auto-reply to the client after a form is sent. Pure function (no server imports),
 * so it can be tested directly.
 *
 * Filled-in quantity and deadline are repeated in the letter; empty ones become questions.
 * Only short values without links or addresses are repeated, so the form cannot be used
 * for sending arbitrary content (spam) to arbitrary addresses. Free text is never repeated.
 */
export type AutoReplyStrings = {
  subject: { request: string; samples: string };
  greeting: string;
  received: { request: string; samples: string };
  price: string;
  samplesNext: string;
  summary: string;
  labels: { quantity: string; deadline: string; file: string };
  fileReceived: string;
  questions: string;
  missing: { quantity: string; deadline: string; file: string };
  addMore: string;
  signature: string;
};

export type Missing = keyof AutoReplyStrings["missing"];
export type Filled = { quantity?: string; deadline?: string; file?: boolean };

const MAX_ECHO = 40;
const UNSAFE = /https?:|www\.|[@<>]|[a-z0-9-]\.[a-z]{2,}/i;

/** A value that is safe to repeat in the letter, or null. */
export function echo(value: string | undefined): string | null {
  const v = (value ?? "").replace(/\s+/g, " ").trim();
  if (!v || v.length > MAX_ECHO || UNSAFE.test(v)) return null;
  return v;
}

export function autoReply(
  s: AutoReplyStrings,
  kind: "request" | "samples",
  filled: Filled = {},
): { subject: string; text: string } {
  const parts = [s.greeting, s.received[kind]];
  if (kind === "request") {
    const rows: string[] = [];
    const missing: Missing[] = [];
    for (const key of ["quantity", "deadline"] as const) {
      const raw = filled[key]?.trim();
      if (!raw) missing.push(key);
      else {
        const v = echo(raw);
        if (v) rows.push(`${s.labels[key]}: ${v}`);
      }
    }
    if (filled.file) rows.push(`${s.labels.file}: ${s.fileReceived}`);
    else missing.push("file");

    if (rows.length) parts.push([s.summary, ...rows].join("\n"));
    parts.push(s.price);
    if (missing.length)
      parts.push(
        [s.questions, ...missing.map((m) => `— ${s.missing[m]}`)].join("\n"),
      );
  } else {
    parts.push(s.samplesNext);
  }
  parts.push(s.addMore, s.signature);
  return { subject: s.subject[kind], text: parts.join("\n\n") };
}
