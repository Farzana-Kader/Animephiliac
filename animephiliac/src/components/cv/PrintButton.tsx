"use client";

import { Button } from "@/components/ui/Button";

export function PrintButton({ className = "" }: { className?: string }) {
  return (
    <Button
      type="button"
      variant="inverse"
      size="lg"
      onClick={() => window.print()}
      className={className}
    >
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4H7v4a2 2 0 002 2zM7 9V5a2 2 0 012-2h6a2 2 0 012 2v4" />
      </svg>
      Print / Save as PDF
    </Button>
  );
}
