"use client";

import { useEffect, useState } from "react";

type CopyEmailButtonProps = {
  email: string;
  copyLabel: string;
  copiedLabel: string;
  ariaLabel: string;
};

export function CopyEmailButton({
  email,
  copyLabel,
  copiedLabel,
  ariaLabel,
}: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;

    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      // Clipboard API may be unavailable in restricted contexts.
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={ariaLabel}
      className="tactile-btn-dark inline-flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold focus-visible:outline-background"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4"
      >
        {copied ? (
          <path d="M4.5 10.5 8 14l7.5-8" />
        ) : (
          <>
            <rect x="7" y="7" width="9" height="9" rx="2" />
            <path d="M5 13H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v1" />
          </>
        )}
      </svg>
      <span aria-live="polite">{copied ? copiedLabel : copyLabel}</span>
    </button>
  );
}
