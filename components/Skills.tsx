import { getLocale, getTranslations } from "next-intl/server";
import { skills } from "../data/skills";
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
                "tactile-card rounded-2xl p-6",
                spanClass,
                isPrimary ? "border-accent/60" : "",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              <div className="flex items-center justify-between gap-3">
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
                <span className="rounded-md border border-border-strong bg-surface-elevated px-2 py-0.5 text-xs font-semibold text-muted">
                  {group.items.length}
                </span>
              </div>

              <ul
                aria-labelledby={headingId}
                className="mt-5 flex flex-wrap gap-2.5"
              >
                {group.items.map((item) => (
                  <li
                    key={item}
                    className={[
                      "tactile-chip rounded-lg px-3 py-1.5 text-sm font-medium",
                      isPrimary ? "text-foreground" : "text-muted",
                    ].join(" ")}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
