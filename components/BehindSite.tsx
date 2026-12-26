import { getLocale, getTranslations } from "next-intl/server";
import { siteRules } from "../data/behind";
import { BehindSection } from "./BehindSection";
import { CodeLink } from "./CodeLink";

/** "How it is built": the mistakes that stop the site from being published. */
export async function BehindSite() {
  const [locale, t] = await Promise.all([getLocale(), getTranslations("behind.site")]);

  return (
    <BehindSection id="site" intro={<p>{t("text")}</p>}>
      <div className="back-rules">
        <table>
          <thead>
            <tr>
              <th scope="col">{t("when")}</th>
              <th scope="col">{t("then")}</th>
            </tr>
          </thead>
          <tbody>
            {siteRules.map(({ when, stops, file }) => (
              <tr key={file}>
                <td>{when[locale]}</td>
                <td>
                  {t(stops)} <CodeLink file={file} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p>{t("limit")}</p>
      </div>
    </BehindSection>
  );
}
