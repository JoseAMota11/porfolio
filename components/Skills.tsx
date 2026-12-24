import { getLocale, getTranslations } from "next-intl/server";
import { skills } from "../data/skills";
import { Section } from "./Section";

export async function Skills() {
  const [locale, t] = await Promise.all([
    getLocale(),
    getTranslations("skills"),
  ]);

  return (
    <Section id="skills" title={t("title")}>
      {skills.map((group) => {
        const headingId = `skills-${group.id}-title`;

        return (
          <div key={group.id} className="space-y-2">
            <h3 id={headingId} className="text-xl">
              {group.title[locale]}
            </h3>
            <ul
              aria-labelledby={headingId}
              className="flex flex-wrap gap-x-4 gap-y-1"
            >
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        );
      })}
    </Section>
  );
}
