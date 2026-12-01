"use client";

import { useEffect, useState } from "react";

type CopyStatus = "idle" | "copied" | "failed";

type CopyEmailButtonProps = {
  email: string;
  copyLabel: string;
  copiedLabel: string;
  failedLabel: string;
};

export function CopyEmailButton({
  email,
  copyLabel,
  copiedLabel,
  failedLabel,
}: CopyEmailButtonProps) {
  const [status, setStatus] = useState<CopyStatus>("idle");
  const copied = status === "copied";
  const labels: Record<CopyStatus, string> = {
    idle: copyLabel,
    copied: copiedLabel,
    failed: failedLabel,
  };

  useEffect(() => {
    if (status === "idle") return;

    const timer = window.setTimeout(() => setStatus("idle"), 2000);
    return () => window.clearTimeout(timer);
  }, [status]);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      // Clipboard API may be unavailable in restricted contexts.
      setStatus("failed");
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={handleCopy}
        className="tactile-btn-dark relative inline-flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold focus-visible:outline-background"
      >
        <svg
          key={copied ? "copied" : "copy"}
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={copied ? "check-pop h-4 w-4 text-accent" : "h-4 w-4"}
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
        <span className="sr-only">{copyLabel}</span>
        {/* All labels share one grid cell so the button keeps a fixed width. */}
        <span aria-hidden="true" className="grid text-left">
          {(Object.keys(labels) as CopyStatus[]).map((key) => (
            <span
              key={key}
              className={[
                "col-start-1 row-start-1",
                key === status ? "" : "invisible",
              ].join(" ")}
            >
              {labels[key]}
            </span>
          ))}
        </span>
      </button>
      <span role="status" className="sr-only">
        {status === "idle" ? "" : labels[status]}
      </span>
    </>
  );
}
