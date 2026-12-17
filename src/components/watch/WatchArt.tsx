import { useId, type ReactNode } from "react";
import styles from "./WatchArt.module.css";

// The watch drawing from docs/mockups/mock_home.html (viewBox 232x204).
// `children` are drawn on top of the face; `sideButton` adds a second physical button.
export default function WatchArt({
  width = 232,
  sideButton = false,
  children,
}: {
  width?: number;
  sideButton?: boolean;
  children?: ReactNode;
}) {
  const gid = "wbz" + useId().replace(/:/g, "");
  return (
    <svg className={styles.art} viewBox="0 0 232 204" width={width} height={(width * 204) / 232} aria-hidden="true">
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f4f4f2" />
          <stop offset=".55" stopColor="#9a9a96" />
          <stop offset="1" stopColor="#d8d8d4" />
        </linearGradient>
      </defs>
      <rect className={styles.crown} x="196" y="88" width="26" height="28" rx="5" fill="#b9b9b4" stroke="#151515" strokeWidth="2.5" />
      <rect x="220" y="93" width="9" height="18" rx="3" fill="#8b8b88" stroke="#151515" strokeWidth="2" />
      {sideButton && <rect x="203" y="126" width="14" height="30" rx="4" fill="#8b8b88" stroke="#151515" strokeWidth="2.5" />}
      <circle cx="102" cy="102" r="98" fill={`url(#${gid})`} stroke="#151515" strokeWidth="3" />
      <circle cx="102" cy="102" r="88" fill="#151515" />
      <g stroke="#d4ff1f" strokeWidth="3" strokeLinecap="round">
        {Array.from({ length: 12 }, (_, i) => (
          <line key={i} x1="102" y1="17" x2="102" y2="27" transform={`rotate(${i * 30} 102 102)`} />
        ))}
      </g>
      {children}
    </svg>
  );
}
