import { getTranslations } from "next-intl/server";
import { experience } from "../data/experience";
import { ExperienceItem } from "./ExperienceItem";
import { Section } from "./Section";

export async function Experience() {
  const t = await getTranslations("experience");

  return (
    <Section id="experience" title={t("title")}>
      {experience.length > 0 ? (
        <ol className="experience-timeline relative space-y-12 border-l-2 border-border pl-6 sm:pl-9">
          {experience.map((item, index) => (
            <ExperienceItem
              key={item.id}
              experience={item}
              isLatest={index === 0}
            />
          ))}
        </ol>
      ) : (
        <p>TODO: experience</p>
      )}
    </Section>
  );
}
