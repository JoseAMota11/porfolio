"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Tile } from "./Tile";

type CopyStatus = "idle" | "copied" | "failed";

type CopyEmailTileProps = { email: string };

/**
 * A blank tile waiting next to its place on the table. Copying the email plays
 * it. If the copy fails, the tile does not go in. It stays that way until it is
 * pressed again, so nothing moves on its own and there is time to read.
 */
export function CopyEmailTile({ email }: CopyEmailTileProps) {
  const t = useTranslations("contact");
  const [status, setStatus] = useState<CopyStatus>("idle");

  async function handleCopy() {
    // Empties the live region, so the same result is announced again.
    setStatus("idle");
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      // The Clipboard API is missing or blocked in some contexts.
      setStatus("failed");
    }
  }

  return (
    <div className="play">
      {/* Decorative: the status below gives the real result. */}
      {status === "copied" && (
        <span aria-hidden="true" className="play-win">
          {t("capicua")}
        </span>
      )}
      <div className="play-slot">
        <Tile
          className="play-tile"
          tone={status === "copied" ? "accent" : "ivory"}
          data-status={status}
          onClick={handleCopy}
        >
          {/* The name of the button stays the same. The status says the rest. */}
          <span className="sr-only">{t("copyEmail")}</span>
          <span aria-hidden="true" className="play-half">
            {t(`tile.${status}.start`)}
          </span>
          <span aria-hidden="true" className="play-half">
            {t(`tile.${status}.end`)}
          </span>
        </Tile>
      </div>
      <p role="status" className="play-status">
        {status === "copied" && t("copied", { email })}
        {status === "failed" &&
          t.rich("copyFailed", {
            email: () => <span className="select-all">{email}</span>,
          })}
      </p>
    </div>
  );
}
