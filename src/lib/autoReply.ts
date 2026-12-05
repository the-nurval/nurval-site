/**
 * Auto-reply to the client after a form is sent. Pure function (no server imports),
 * so it can be tested directly. The client's own text is never repeated in the letter:
 * the form must not be usable for sending arbitrary content to arbitrary addresses.
 */
export type AutoReplyStrings = {
  subject: { request: string; samples: string };
  greeting: string;
  received: { request: string; samples: string };
  price: string;
  samplesNext: string;
  questions: string;
  missing: { quantity: string; deadline: string; file: string };
  addMore: string;
  signature: string;
};

export type Missing = keyof AutoReplyStrings["missing"];

export function autoReply(
  s: AutoReplyStrings,
  kind: "request" | "samples",
  missing: Missing[] = [],
): { subject: string; text: string } {
  const parts = [s.greeting, s.received[kind]];
  if (kind === "request") {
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
