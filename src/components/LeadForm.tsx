"use client";

import { useLocale, useTranslations } from "next-intl";
import { type FormEvent, useState } from "react";
import { Link } from "@/i18n/navigation";
import { Arrow } from "./Icon";
import { Turnstile } from "./Turnstile";
import btn from "./Button.module.css";
import styles from "./LeadForm.module.css";

type Field = {
  name: string;
  type?: "text" | "email" | "textarea" | "file";
  required?: boolean;
  autoComplete?: string;
  wide?: boolean;
};

const FIELDS: Record<"request" | "samples", Field[]> = {
  request: [
    { name: "name", required: true, autoComplete: "name" },
    { name: "company", autoComplete: "organization" },
    { name: "email", type: "email", required: true, autoComplete: "email" },
    { name: "need", type: "textarea", required: true, wide: true },
    { name: "quantity" },
    { name: "deadline" },
    { name: "file", type: "file", wide: true },
    { name: "comment", type: "textarea", wide: true },
  ],
  samples: [
    { name: "name", required: true, autoComplete: "name" },
    { name: "company", autoComplete: "organization" },
    {
      name: "email",
      type: "email",
      required: true,
      autoComplete: "email",
      wide: true,
    },
    { name: "samples", type: "textarea", required: true, wide: true },
    {
      name: "address",
      type: "textarea",
      required: true,
      autoComplete: "street-address",
      wide: true,
    },
  ],
};

const MAX_MB = 20;

export function LeadForm({ kind }: { kind: "request" | "samples" }) {
  const t = useTranslations("Forms");
  const locale = useLocale();
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );
  const [error, setError] = useState("");
  const [resetKey, setResetKey] = useState(0);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const file = data.get("file");
    if (file instanceof File && file.size > MAX_MB * 1024 * 1024) {
      setState("error");
      setError(t("errors.file", { mb: MAX_MB }));
      return;
    }
    setState("sending");
    try {
      const res = await fetch("/api/lead", { method: "POST", body: data });
      const json = (await res.json()) as { ok: boolean; error?: string };
      if (!json.ok) throw new Error(json.error || "delivery");
      form.reset();
      setState("sent");
    } catch (err) {
      const code = err instanceof Error ? err.message : "delivery";
      setState("error");
      setError(
        t(
          `errors.${["captcha", "invalid", "file"].includes(code) ? code : "delivery"}`,
          { mb: MAX_MB },
        ),
      );
      setResetKey((k) => k + 1);
    }
  }

  if (state === "sent") {
    return (
      <div className={styles.done} role="status">
        <h3 className={styles.doneTitle}>{t("sent.title")}</h3>
        <p>{t(`sent.${kind}`)}</p>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate={false}>
      <input type="hidden" name="kind" value={kind} />
      <input type="hidden" name="locale" value={locale} />
      {/* Honeypot for bots — hidden from people and screen readers. */}
      <div className={styles.hp} aria-hidden="true">
        <label>
          Website{" "}
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className={styles.grid}>
        {FIELDS[kind].map((f) => {
          const id = `${kind}-${f.name}`;
          const label = t(`fields.${f.name}`);
          const hint = f.type === "file" ? t("fileHint", { mb: MAX_MB }) : null;
          return (
            <div
              key={f.name}
              className={`${styles.field} ${f.wide ? styles.wide : ""}`}
            >
              <label htmlFor={id} className={styles.label}>
                {label}
                {f.required ? (
                  <span aria-hidden="true"> *</span>
                ) : (
                  <span className={styles.optional}> ({t("optional")})</span>
                )}
              </label>
              {f.type === "textarea" ? (
                <textarea
                  id={id}
                  name={f.name}
                  required={f.required}
                  rows={4}
                  className={styles.input}
                  autoComplete={f.autoComplete}
                />
              ) : (
                <input
                  id={id}
                  name={f.name}
                  type={f.type || "text"}
                  required={f.required}
                  className={f.type === "file" ? styles.file : styles.input}
                  autoComplete={f.autoComplete}
                  aria-describedby={hint ? `${id}-hint` : undefined}
                />
              )}
              {hint && (
                <span id={`${id}-hint`} className={styles.hint}>
                  {hint}
                </span>
              )}
            </div>
          );
        })}
      </div>

      <Turnstile locale={locale} resetKey={resetKey} />

      <p className={styles.consent}>
        {t.rich("consent", {
          link: (chunks) => <Link href="/privacy">{chunks}</Link>,
        })}
      </p>

      {state === "error" && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}

      <div>
        <button
          type="submit"
          className={`${btn.btn} ${btn.primary} ${styles.submit}`}
          disabled={state === "sending"}
        >
          {state === "sending" ? t("sending") : t(`submit.${kind}`)}
          <Arrow />
        </button>
      </div>
    </form>
  );
}
