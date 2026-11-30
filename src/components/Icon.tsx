import type { CSSProperties } from "react";
import styles from "./Icon.module.css";

/** Icon names match the cut-out icons from the owner's mockups (public/icons). */
export type IconName =
  | "bag"
  | "book"
  | "bottle"
  | "box"
  | "bulb"
  | "calendar"
  | "card"
  | "construct"
  | "cube"
  | "cubes"
  | "cutout"
  | "drop"
  | "envelope"
  | "factory"
  | "flag"
  | "gift"
  | "hoodie"
  | "layers"
  | "leaf"
  | "leaflet"
  | "needle"
  | "people"
  | "sparkle"
  | "squeegee"
  | "sticker"
  | "target"
  | "tee"
  | "tote"
  | "tray"
  | "vest";

export function Icon({
  name,
  size,
  color,
}: {
  name: IconName;
  size?: number;
  color?: string;
}) {
  const style = {
    "--icon-src": `url(/icons/${name}.png)`,
    ...(size ? { width: size, height: size } : {}),
    ...(color ? { background: color } : {}),
  } as CSSProperties;
  return <span aria-hidden="true" className={styles.icon} style={style} />;
}

export function Arrow({ color = "currentColor" }: { color?: string }) {
  return (
    <svg
      aria-hidden="true"
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      stroke={color}
      strokeWidth="1.8"
    >
      <path d="M3 10 H16 M11 5 L16 10 L11 15" />
    </svg>
  );
}
