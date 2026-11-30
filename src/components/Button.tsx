import type { ComponentProps, ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import { Arrow } from "./Icon";
import styles from "./Button.module.css";

type Variant = "primary" | "outline" | "white";

/** The one CTA shape: a rectangle with the bottom-right corner cut off. */
export function Button({
  href,
  variant = "primary",
  arrow = false,
  children,
  className,
}: {
  href: ComponentProps<typeof Link>["href"];
  variant?: Variant;
  arrow?: boolean;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={[styles.btn, styles[variant], className]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
      {arrow && <Arrow />}
    </Link>
  );
}
