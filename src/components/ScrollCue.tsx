import styles from "./ScrollCue.module.css";

/** Small "Services ↓" link under the first screen; scrolls smoothly to the next section. */
export function ScrollCue({ label, href }: { label: string; href: string }) {
  return (
    <div className={`wrap ${styles.wrap}`}>
      <a href={href} className={styles.cue}>
        <span>{label}</span>
        <svg
          aria-hidden="true"
          className={styles.arrow}
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
        >
          <path d="M10 3 V16 M5 11 L10 16 L15 11" />
        </svg>
      </a>
    </div>
  );
}
