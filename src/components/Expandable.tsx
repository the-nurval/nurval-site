"use client";

import { useId, useState, type ReactNode } from "react";
import styles from "./Blocks.module.css";

/**
 * A card or tile with a short description that slides up from the bottom on click.
 * The description is always in the HTML (search engines read it); closed, it is hidden from view.
 */
export function Expandable({
  as: Tag = "div",
  className,
  label,
  more,
  children,
}: {
  as?: "div" | "li";
  className: string;
  /** Visible title of the card; also the button's accessible name. */
  label: string;
  more: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <Tag
      className={`${className} ${styles.expandable}`}
      data-open={open ? "" : undefined}
    >
      {children}
      <div id={id} className={styles.morePanel}>
        <p className={styles.moreText}>{more}</p>
      </div>
      <button
        type="button"
        className={styles.moreBtn}
        aria-label={label}
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((v) => !v)}
        onKeyDown={(e) => {
          if (e.key === "Escape") setOpen(false);
        }}
      >
        <span className={styles.moreIcon} aria-hidden="true" />
      </button>
    </Tag>
  );
}
