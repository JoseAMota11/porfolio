"use client";

import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { CertificateDetails } from "./CertificateDetails";
import { CertificateTile, type Certificate } from "./CertificateTile";

type CertificateHandProps = { certificates: Certificate[]; label: string };

/** The featured certificates. They are always face up, and pressing one opens it. */
export function CertificateHand({ certificates, label }: CertificateHandProps) {
  const [opened, setOpened] = useState<Certificate | null>(null);
  const openedFrom = useRef<HTMLButtonElement>(null);

  function open(certificate: Certificate, button: HTMLButtonElement) {
    openedFrom.current = button;
    setOpened(certificate);
  }

  function close() {
    flushSync(() => setOpened(null));
    openedFrom.current?.focus();
  }

  return (
    <>
      <ul aria-label={label} className="certificate-hand">
        {certificates.map((certificate, index) => (
          <CertificateTile
            key={certificate.id}
            certificate={certificate}
            index={index}
            isFaceUp
            onPress={open}
          />
        ))}
      </ul>
      {opened && <CertificateDetails certificate={opened} onClose={close} />}
    </>
  );
}
