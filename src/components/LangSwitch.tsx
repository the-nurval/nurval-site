"use client";

import { useLocale } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

/** EN · ET · RU — keeps the current page when switching language. */
export function LangSwitch({
  label,
  className,
}: {
  label: string;
  className?: string;
}) {
  const pathname = usePathname();
  const current = useLocale();
  return (
    <span className={className} role="group" aria-label={label}>
      {routing.locales.map((l, i) => (
        <span key={l}>
          {i > 0 && " · "}
          <Link
            href={pathname}
            locale={l}
            lang={l}
            aria-current={l === current ? "true" : undefined}
            // Only the language changes: stay at the same place on the page.
            scroll={false}
          >
            {l.toUpperCase()}
          </Link>
        </span>
      ))}
    </span>
  );
}
