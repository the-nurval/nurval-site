import styles from "./ScrollCue.module.css";

/**
 * Scroll cue: a bouncing chevron to the next section (variant C, chosen 01.12):
 * under the first screen and at the bottom of every home page section.
 * Scrolls smoothly to the next section; the label is for screen readers only.
 */
export function ScrollCue({
  label,
  href,
  inSection = false,
}: {
  label: string;
  href: string;
  /** At the bottom of a section (inside its container) instead of under the first screen. */
  inSection?: boolean;
}) {
  return (
    <div className={inSection ? styles.inSection : `wrap ${styles.wrap}`}>
      <a href={href} className={styles.cue} aria-label={label}>
        <svg
          aria-hidden="true"
          className={styles.arrow}
          width="32"
          height="20"
          viewBox="0 0 32 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
        >
          <path d="M4 5 L16 16 L28 5" />
        </svg>
      </a>
    </div>
  );
}
