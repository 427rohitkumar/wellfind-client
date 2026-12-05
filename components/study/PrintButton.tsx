"use client";

import { Printer } from "lucide-react";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="no-print inline-flex items-center gap-2 rounded-xl bg-[#101D36] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1E3154] transition-colors cursor-pointer"
    >
      <Printer className="w-4 h-4" aria-hidden="true" />
      Print / Save as PDF
    </button>
  );
}
