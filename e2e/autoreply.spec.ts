import { expect, test } from "@playwright/test";
import { autoReply, type AutoReplyStrings } from "../src/lib/autoReply";
import en from "../messages/en.json";
import et from "../messages/et.json";
import ru from "../messages/ru.json";

test.beforeEach(({}, info) => {
  test.skip(info.project.name !== "desktop", "pure function");
});

const all = { en, et, ru } as Record<string, { Emails: AutoReplyStrings }>;

test("auto-reply: asks only for what is missing, in every language", () => {
  for (const [locale, m] of Object.entries(all)) {
    const s = m.Emails;
    const full = autoReply(s, "request", []);
    expect(full.subject, locale).toBe(s.subject.request);
    expect(full.text).toContain(s.price);
    expect(full.text).not.toContain(s.questions);

    const part = autoReply(s, "request", ["deadline", "file"]);
    expect(part.text).toContain(s.questions);
    expect(part.text).toContain(s.missing.deadline);
    expect(part.text).toContain(s.missing.file);
    expect(part.text).not.toContain(s.missing.quantity);

    const samples = autoReply(s, "samples");
    expect(samples.text).toContain(s.samplesNext);
    expect(samples.text).not.toContain(s.price);
    for (const t of [full.text, samples.text]) {
      expect(t).toContain("info@nurval.ee");
      expect(t).not.toMatch(/TODO/);
    }
  }
});
