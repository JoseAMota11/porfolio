import { useEffect, useRef } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import type { Certificate } from "./CertificateTile";
import { PlatformLogo } from "./PlatformLogo";
import { UnbrokenHyphens } from "./UnbrokenHyphens";

type CertificateDetailsProps = {
  certificate: Certificate;
  onClose: () => void;
};

// Mounted only while it is open, so the image is not requested before that.
export function CertificateDetails({ certificate, onClose }: CertificateDetailsProps) {
  const t = useTranslations("certifications");
  const tA11y = useTranslations("a11y");
  const dialog = useRef<HTMLDialogElement>(null);
  const { title, issuer, date, dateLabel, credentialUrl, image } = certificate;

  useEffect(() => {
    if (!dialog.current?.open) dialog.current?.showModal();
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-labelledby="certificate-details-title"
      className="certificate-details"
      onClose={onClose}
      // Only the backdrop reports the dialog itself as the target.
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      <div className="details-body">
        <button type="button" className="details-close" onClick={() => dialog.current?.close()}>
          {t("close")}
        </button>
        <div className="details-image">
          <Image
            src={image}
            alt={t("imageAlt", { title })}
            fill
            loading="eager"
            sizes="(min-width: 72rem) 772px, (min-width: 48rem) calc(100vw - 23.75rem), calc(100vw - 2rem)"
          />
        </div>
        <div className="details-text">
          <h3 id="certificate-details-title">
            <UnbrokenHyphens>{title}</UnbrokenHyphens>
          </h3>
          <dl>
            <div>
              <dt className="sr-only">{t("platform")}</dt>
              <dd className="details-platform">
                <PlatformLogo platform={issuer} />
                {issuer}
              </dd>
            </div>
            <div>
              <dt className="sr-only">{t("date")}</dt>
              <dd>
                <time dateTime={date}>{dateLabel}</time>
              </dd>
            </div>
          </dl>
          {credentialUrl && (
            <a
              href={credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="details-link"
            >
              {t("viewCredential")}
              <span className="sr-only"> ({tA11y("externalLink")})</span>
            </a>
          )}
        </div>
      </div>
    </dialog>
  );
}
