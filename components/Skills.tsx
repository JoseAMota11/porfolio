import { getLocale, getTranslations } from "next-intl/server";
import { skills } from "../data/skills";
import { CORE_STACK } from "./Hero";
import { Section } from "./Section";

const BENTO_SPANS = [
  "md:col-span-7",
  "md:col-span-5",
  "md:col-span-5",
  "md:col-span-7",
];

export async function Skills() {
  const [locale, t] = await Promise.all([
    getLocale(),
    getTranslations("skills"),
  ]);

  return (
    <Section id="skills" title={t("title")}>
      <div className="grid gap-6 md:grid-cols-12">
        {skills.map((group, index) => {
          const headingId = `skills-${group.id}-title`;
          const spanClass = BENTO_SPANS[index % BENTO_SPANS.length];
          const isPrimary = index === 0;

          return (
            <div
              key={group.id}
              className={[
                spanClass,
                index % 2 === 1 ? "reveal-up-delay" : "reveal-up",
              ].join(" ")}
            >
              <div
                className={[
                  "tactile-card h-full rounded-2xl p-6",
                  isPrimary ? "border-accent/60" : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
              >
                <h3
                  id={headingId}
                  className="inline-flex items-center gap-2.5 font-heading text-lg font-bold text-foreground"
                >
                  <span
                    aria-hidden="true"
                    className={[
                      "h-2.5 w-2.5 rounded-[3px]",
                      isPrimary ? "bg-accent" : "border-2 border-accent",
                    ].join(" ")}
                  />
                  {group.title[locale]}
                </h3>

                <ul
                  aria-labelledby={headingId}
                  className="mt-5 flex flex-wrap gap-2.5"
                >
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className={[
                        "tactile-chip rounded-lg px-3 py-1.5 text-sm",
                        isPrimary && CORE_STACK.includes(item)
                          ? "border-accent/50 bg-accent/10 font-semibold text-accent"
                          : "font-medium text-muted",
                      ].join(" ")}
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
