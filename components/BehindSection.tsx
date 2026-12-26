import type { ReactNode } from "react";
import { getTranslations } from "next-intl/server";

type BehindSectionProps = {
  id: "site" | "method" | "numbers" | "lab" | "notes";
  // Next to the title.
  intro: ReactNode;
  children: ReactNode;
};

/** A section of `/behind`: its title and what it is about, and then its content. */
export async function BehindSection({ id, intro, children }: BehindSectionProps) {
  const t = await getTranslations("behind");

  return (
    <section id={id} aria-labelledby={`${id}-title`} className="back-section">
      <div className="page-width">
        <div className="back-intro">
          <h2 id={`${id}-title`}>{t(`${id}.title`)}</h2>
          <div>{intro}</div>
        </div>
        {children}
      </div>
    </section>
  );
}
