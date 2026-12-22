"use client";

export function PrintCvButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="no-print inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[#d2ff00] px-6 py-3 text-base font-semibold text-[#09090b] transition-colors hover:bg-[#dcff33] sm:min-h-11 sm:w-auto sm:px-5 sm:py-2.5 sm:text-sm"
    >
      Save / print CV (PDF)
    </button>
  );
}
