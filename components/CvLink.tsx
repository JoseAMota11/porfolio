import { getLocale, getTranslations } from "next-intl/server";
import { profile } from "../data/profile";

export async function CvLink() {
  const [locale, t] = await Promise.all([
    getLocale(),
    getTranslations("common"),
  ]);

  return (
    <a href={profile.cv[locale]} download>
      {t("downloadCv")}
    </a>
  );
}
