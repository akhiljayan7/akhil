"use client";

export function PrintCvButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="no-print inline-flex min-h-11 items-center justify-center rounded-full bg-[#d2ff00] px-5 py-2.5 text-sm font-semibold text-[#09090b] transition-colors hover:bg-[#dcff33]"
    >
      Save / print CV (PDF)
    </button>
  );
}
