import { getFormatter, getLocale, getTranslations } from "next-intl/server";
import type { Experience } from "../data/types";

type ExperienceItemProps = {
  experience: Experience;
  isLatest?: boolean;
};

export async function ExperienceItem({
  experience,
  isLatest = false,
}: ExperienceItemProps) {
  const [locale, format, t] = await Promise.all([
    getLocale(),
    getFormatter(),
    getTranslations("experience"),
  ]);

  const formatDate = (value: string) => {
    if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(value)) return "TODO: experience date";

    return format.dateTime(new Date(`${value}-01T00:00:00Z`), {
      month: "short",
      year: "numeric",
      timeZone: "UTC",
    });
  };

  const isCurrent = experience.end === null;
  const highlightNode = isCurrent || isLatest;

  return (
    <li className="relative">
      <span
        aria-hidden="true"
        className={[
          "reveal-node absolute -left-[33px] top-1.5 z-10 h-4 w-4 rounded-[4px] border-2 sm:-left-[45px]",
          highlightNode
            ? "border-accent bg-accent shadow-[2px_2px_0_var(--foreground)]"
            : "border-border-strong bg-surface",
        ].join(" ")}
      />

      <div className="reveal-x">
        <article>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h3 className="text-xl font-bold tracking-tight text-foreground">
                {experience.role?.[locale] || "TODO: experience role"}
              </h3>
              <p className="mt-1 font-heading text-base font-semibold text-accent">
                {experience.company || "TODO: experience company"}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {isCurrent && (
                <span className="rounded-lg border-2 border-accent bg-accent px-2.5 py-1 text-xs font-bold text-background">
                  {t("current")}
                </span>
              )}
              <span className="text-sm font-semibold text-foreground">
                <time dateTime={experience.start}>
                  {formatDate(experience.start || "")}
                </time>
                {" – "}
                {isCurrent ? (
                  t("present")
                ) : (
                  <time dateTime={experience.end ?? ""}>
                    {formatDate(experience.end || "")}
                  </time>
                )}
              </span>
            </div>
          </div>

          <div className="mt-1 flex flex-wrap items-center gap-x-2 text-sm text-muted">
            <span>
              {experience.location || "TODO: experience location"}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {experience.mode?.[locale] || "TODO: experience mode"}
            </span>
          </div>

          {experience.highlights.length > 0 ? (
            <ul className="mt-4 max-w-3xl space-y-2.5 leading-relaxed text-muted">
              {experience.highlights.map((highlight, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-[2px] bg-accent"
                  />
                  <span>{highlight?.[locale] || "TODO: experience highlight"}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-5">TODO: experience highlights</p>
          )}

          {experience.note && (
            <p className="mt-4 max-w-3xl rounded-lg border border-border bg-surface-elevated px-3.5 py-2.5 text-sm text-muted">
              {experience.note[locale] || "TODO: experience note"}
            </p>
          )}
        </article>
      </div>
    </li>
  );
}
