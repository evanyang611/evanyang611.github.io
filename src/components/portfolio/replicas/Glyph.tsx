import type { ReactNode } from "react";
type IconName = "arrow" | "close" | "search" | "upload" | "play" | "grid" | "music" | "check";
export function Glyph({ name, size = 18 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, ReactNode> = {
    arrow: <path d="M4 12h15m-6-6 6 6-6 6" />,
    close: <path d="m6 6 12 12M18 6 6 18" />,
    search: (
      <>
        <circle cx="10" cy="10" r="6" />
        <path d="m15 15 5 5" />
      </>
    ),
    upload: <path d="M12 15V3m-5 5 5-5 5 5M4 16v5h16v-5" />,
    play: <path d="m8 5 11 7-11 7Z" fill="currentColor" />,
    grid: <path d="M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z" />,
    music: (
      <path d="M9 17V5l11-2v12M9 8l11-2M9 17c0 4-6 5-6 2 0-2 4-3 6-2Zm11-2c0 4-6 5-6 2 0-2 4-3 6-2Z" />
    ),
    check: <path d="m4 12 5 5L20 6" />,
  };
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}
