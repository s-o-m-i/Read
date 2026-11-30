import type { ReactNode } from "react";
import { CopyButton } from "./dua-qunoot/CopyButton";

export function DuaCard({
  label,
  arabic,
  transliteration,
  translation,
  source,
  featured = false,
  children,
}: {
  label: string;
  arabic: string;
  transliteration: string;
  translation: string;
  source?: string;
  featured?: boolean;
  children?: ReactNode;
}) {
  return (
    <article
      className={`relative rounded-3xl border bg-[var(--bg-elevated)] ${
        featured
          ? "border-[var(--gold)] p-6 shadow-[0_16px_40px_-28px_rgba(166,132,69,0.9)] sm:p-8"
          : "border-[var(--line)] p-5"
      }`}
    >
      <div className="mb-4 flex items-start justify-between gap-3">
        <p className="subhead text-sm font-medium leading-snug">{label}</p>
        <CopyButton text={arabic} />
      </div>
      <p
        className={`font-arabic ink text-center ${featured ? "text-4xl leading-[2.2] sm:text-5xl" : "text-3xl leading-[2.15]"}`}
        dir="rtl"
        lang="ar"
      >
        {arabic}
      </p>
      <p className="mt-4 text-center text-lg italic leading-relaxed">{transliteration}</p>
      <p className="ink mt-3 text-center leading-[1.7]">{translation}</p>
      {source ? (
        <p className="mt-4 text-center">
          <span className="inline-block rounded-full bg-[var(--band)] px-3 py-1 text-sm">{source}</span>
        </p>
      ) : null}
      {children ? <div className="mt-4 space-y-3 leading-[1.7]">{children}</div> : null}
    </article>
  );
}
