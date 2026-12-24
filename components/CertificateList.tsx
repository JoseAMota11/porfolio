import { useLayoutEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { EvidencePiece, type Evidence } from "./EvidencePiece";

type CertificateListProps = {
  certificates: Evidence[];
  label: string;
};

const VISIBLE = 3;

export function CertificateList({ certificates, label }: CertificateListProps) {
  const t = useTranslations("skills");
  const [isExpanded, setIsExpanded] = useState(false);
  const wasToggled = useRef(false);
  const container = useRef<HTMLDivElement>(null);
  const firstRevealed = useRef<HTMLLIElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const visible = isExpanded ? certificates : certificates.slice(0, VISIBLE);

  // The new certificates appear before the button, so the focus moves to the
  // first of them. When they go away it stays on the button.
  useLayoutEffect(() => {
    if (!wasToggled.current) return;

    wasToggled.current = false;
    if (isExpanded) {
      firstRevealed.current?.focus({ preventScroll: true });
      container.current?.scrollIntoView({ block: "nearest" });
    } else {
      button.current?.scrollIntoView({ block: "nearest" });
    }
  }, [isExpanded]);

  function toggle() {
    wasToggled.current = true;
    setIsExpanded((current) => !current);
  }

  return (
    <div ref={container} className="certificate-list">
      <ul aria-label={label} className="evidence-certificates">
        {visible.map((piece, index) => (
          <EvidencePiece
            key={piece.id}
            evidence={piece}
            state="lifted"
            focusRef={index === VISIBLE ? firstRevealed : undefined}
          />
        ))}
      </ul>
      {certificates.length > VISIBLE && (
        <button ref={button} type="button" onClick={toggle} className="show-all">
          {isExpanded ? t("showFewer") : t("showAll", { count: certificates.length })}
          <span className="sr-only"> {t("certificates")}</span>
        </button>
      )}
    </div>
  );
}
