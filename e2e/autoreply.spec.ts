import { expect, test } from "@playwright/test";
import { autoReply, echo, type AutoReplyStrings } from "../src/lib/autoReply";
import en from "../messages/en.json";
import et from "../messages/et.json";
import ru from "../messages/ru.json";

test.beforeEach(({}, info) => {
  test.skip(info.project.name !== "desktop", "pure function");
});

const all = { en, et, ru } as Record<string, { Emails: AutoReplyStrings }>;

test("auto-reply: repeats what was filled in, asks only for the rest", () => {
  for (const [locale, m] of Object.entries(all)) {
    const s = m.Emails;
    const full = autoReply(s, "request", {
      quantity: "500 pcs",
      deadline: "15.12",
      file: true,
    });
    expect(full.subject, locale).toBe(s.subject.request);
    expect(full.text).toContain(`${s.labels.quantity}: 500 pcs`);
    expect(full.text).toContain(`${s.labels.deadline}: 15.12`);
    expect(full.text).toContain(`${s.labels.file}: ${s.fileReceived}`);
    expect(full.text).toContain(s.price);
    expect(full.text).not.toContain(s.questions);

    const part = autoReply(s, "request", { quantity: "1000" });
    expect(part.text).toContain(`${s.labels.quantity}: 1000`);
    expect(part.text).toContain(s.questions);
    expect(part.text).toContain(s.missing.deadline);
    expect(part.text).toContain(s.missing.file);
    expect(part.text).not.toContain(s.missing.quantity);

    const none = autoReply(s, "request");
    expect(none.text).not.toContain(s.summary);
    expect(none.text).toContain(s.missing.quantity);

    const samples = autoReply(s, "samples");
    expect(samples.text).toContain(s.samplesNext);
    expect(samples.text).not.toContain(s.price);
    for (const t of [full.text, samples.text]) {
      expect(t).toContain("info@nurval.ee");
      expect(t).not.toMatch(/TODO/);
    }
  }
});

test("auto-reply: links, addresses and long text are not repeated", () => {
  for (const bad of [
    "visit https://spam.example",
    "www.spam.example",
    "spam.com",
    "write to a@b.c",
    "<b>x</b>",
    "x".repeat(41),
  ])
    expect(echo(bad), bad).toBeNull();
  expect(echo("  500  шт. ")).toBe("500 шт.");
  expect(echo("до 15 декабря")).toBe("до 15 декабря");
  // Filled but unsafe: not repeated and not asked again.
  const t = autoReply(ru.Emails as AutoReplyStrings, "request", {
    quantity: "https://spam.example",
  }).text;
  expect(t).not.toContain("spam");
  expect(t).not.toContain(ru.Emails.missing.quantity);
});
