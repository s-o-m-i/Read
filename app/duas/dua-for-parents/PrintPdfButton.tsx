"use client";

export function PrintPdfButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex rounded-full bg-[var(--green)] px-5 py-2.5 text-sm text-[#f7f3ea] print:hidden dark:text-[#14241c]"
    >
      Print / Save as PDF
    </button>
  );
}
