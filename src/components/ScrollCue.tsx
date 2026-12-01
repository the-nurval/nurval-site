import styles from "./ScrollCue.module.css";

/**
 * Scroll cue: a bouncing chevron under the first screen (variant C, chosen 01.12).
 * Scrolls smoothly to the next section; the label is for screen readers only.
 */
export function ScrollCue({ label, href }: { label: string; href: string }) {
  return (
    <div className={`wrap ${styles.wrap}`}>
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
