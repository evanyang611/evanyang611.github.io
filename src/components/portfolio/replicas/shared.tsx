import Image from "next/image";
import { createContext, useContext, type ReactNode } from "react";
import { markFor, type ViewId, type ProjectId } from "@/content/projects";
import type { Locale } from "@/i18n/config";
import type { PortfolioMessages } from "@/i18n/messages";
export type CaseCopy = PortfolioMessages["projects"][ProjectId];
export type ViewCopy = CaseCopy["detail"];
export type Labels = PortfolioMessages["work"];
type Demo = {
  view: ViewId;
  copy: ViewCopy;
  labels: Labels;
  locale: Locale;
  live: boolean;
  choice: number;
  pick: (i: number) => void;
  tell: () => void;
};
export const Context = createContext<Demo | null>(null);
export function useDemo() {
  const d = useContext(Context);
  if (!d) throw Error("Replica outside case");
  return {
    ...d,
    t: (zh: string, tw: string, en: string, ja: string) =>
      ({ "zh-Hans": zh, "zh-Hant": tw, en, ja })[d.locale],
  };
}
export function Art({
  src,
  alt = "",
  className = "",
}: {
  src: string;
  alt?: string;
  className?: string;
}) {
  return (
    <Image
      className={className}
      src={src}
      alt={alt}
      width={640}
      height={400}
      unoptimized
      draggable={false}
    />
  );
}
export function Brand({ name }: { name?: string }) {
  const { view, copy } = useDemo();
  return (
    <span className="rp-brand">
      <Art src={markFor(view)} />
      <b>{name ?? copy.name}</b>
    </span>
  );
}
export function Act({
  children,
  click,
  className = "",
  label,
}: {
  children: ReactNode;
  click?: () => void;
  className?: string;
  label?: string;
}) {
  const { live, tell } = useDemo();
  return live ? (
    <button type="button" className={className} aria-label={label} onClick={click ?? tell}>
      {children}
    </button>
  ) : (
    <span className={className}>{children}</span>
  );
}
export function Pick({
  i,
  children,
  className = "",
  after,
}: {
  i: number;
  children: ReactNode;
  className?: string;
  after?: () => void;
}) {
  const { live, choice, pick } = useDemo();
  return live ? (
    <button
      type="button"
      data-pick={i}
      data-active={choice === i}
      className={className}
      aria-pressed={i === choice}
      onClick={() => {
        pick(i);
        after?.();
      }}
    >
      {children}
    </button>
  ) : (
    <span data-pick={i} data-active={choice === i} className={className}>
      {children}
    </span>
  );
}
export function Field({
  prompt,
  initial = "",
  multiline = false,
  onSubmit,
}: {
  prompt: string;
  initial?: string;
  multiline?: boolean;
  onSubmit?: () => void;
}) {
  const { live, tell } = useDemo();
  if (!live) return <span className="rp-field">{initial || prompt}</span>;
  return multiline ? (
    <textarea
      key={initial}
      rows={2}
      className="rp-field"
      aria-label={prompt}
      placeholder={prompt}
      defaultValue={initial}
      maxLength={240}
    />
  ) : (
    <input
      key={initial}
      className="rp-field"
      aria-label={prompt}
      placeholder={prompt}
      defaultValue={initial}
      maxLength={160}
      onKeyDown={(e) => {
        if (e.key === "Enter") (onSubmit ?? tell)();
      }}
    />
  );
}
export function Nav({ children }: { children?: ReactNode }) {
  const { copy } = useDemo();
  return <div className="rp-nav">{children ?? copy.nav.map((n) => <Act key={n}>{n}</Act>)}</div>;
}
