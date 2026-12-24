import { getFormatter, getLocale, getTranslations } from "next-intl/server";
import { experience } from "../data/experience";
import { Section } from "./Section";

export async function Experience() {
  const [locale, format, t] = await Promise.all([
    getLocale(),
    getFormatter(),
    getTranslations("experience"),
  ]);

  const formatMonth = (value: string) =>
    format.dateTime(new Date(`${value}-01T00:00:00Z`), {
      month: "short",
      year: "numeric",
      timeZone: "UTC",
    });

  return (
    <Section id="experience" title={t("title")}>
      <ol className="space-y-8">
        {experience.map((job) => (
          <li key={job.id}>
            <article className="space-y-2">
              <h3 className="text-xl">{job.role[locale]}</h3>
              <p>{job.company}</p>
              <p>
                <time dateTime={job.start}>{formatMonth(job.start)}</time>
                {" – "}
                {job.end ? (
                  <time dateTime={job.end}>{formatMonth(job.end)}</time>
                ) : (
                  t("present")
                )}
              </p>
              <p>
                {job.location} · {job.mode[locale]}
              </p>
              <ul className="list-disc space-y-1 pl-5">
                {job.highlights.map((highlight) => (
                  <li key={highlight.en}>{highlight[locale]}</li>
                ))}
              </ul>
              {job.note && <p>{job.note[locale]}</p>}
            </article>
          </li>
        ))}
      </ol>
    </Section>
  );
}
