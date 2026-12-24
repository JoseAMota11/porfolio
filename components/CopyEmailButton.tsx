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
  const messages: Record<CopyStatus, string> = {
    idle: "",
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
        className="cursor-pointer border px-3 py-2"
      >
        {copyLabel}
      </button>
      <span role="status">{messages[status]}</span>
    </>
  );
}
