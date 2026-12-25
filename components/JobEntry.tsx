import { getFormatter, getLocale, getTranslations } from "next-intl/server";
import { skills } from "../data/skills";
import type { Experience } from "../data/types";
import { KeyPhrase } from "./KeyPhrase";
import { Tile } from "./Tile";
import { UnbrokenHyphens } from "./UnbrokenHyphens";

type JobEntryProps = {
  job: Experience;
  // The chain has already turned its corner before this tile.
  isPastCorner: boolean;
};

export async function JobEntry({ job, isPastCorner }: JobEntryProps) {
  const [locale, format, t] = await Promise.all([
    getLocale(),
    getFormatter(),
    getTranslations("experience"),
  ]);
  const stack = skills
    .flatMap(({ items }) => items)
    .filter(({ evidence }) => evidence?.jobs?.includes(job.id));
  const isDouble = job.tile[0] === job.tile[1];
  const formatMonth = (value: string) =>
    format.dateTime(new Date(`${value}-01T00:00:00Z`), {
      month: "short",
      year: "numeric",
      timeZone: "UTC",
    });

  return (
    <li id={job.id} className="job">
      <div className="job-head">
        <h3>{job.company}</h3>
        <p className="job-role">
          <UnbrokenHyphens>{job.role[locale]}</UnbrokenHyphens>
        </p>
        <p className="job-dates">
          <time dateTime={job.start}>{formatMonth(job.start)}</time>
          {" – "}
          {job.end ? <time dateTime={job.end}>{formatMonth(job.end)}</time> : t("present")}
        </p>
      </div>

      {/* The dates above already say this in text. ChainEntrance adds attributes
          before React hydrates. */}
      <div
        aria-hidden="true"
        data-double={isDouble}
        data-past-corner={isPastCorner}
        className="job-tile"
        suppressHydrationWarning
      >
        <Tile orientation={isDouble ? "horizontal" : "vertical"} ends={job.tile} />
        <p className="job-years">
          {!isDouble && <span>{job.end?.slice(0, 4)}</span>}
          <span>{job.start.slice(0, 4)}</span>
        </p>
      </div>

      <div className="job-details">
        <p className="job-place">
          {job.location}. {job.mode[locale]}
        </p>
        <div className="job-work">
          <ul className="job-highlights">
            {job.highlights.map((highlight) => (
              <li key={highlight.en}>
                <KeyPhrase text={highlight[locale]} phrase={highlight.keyPhrase?.[locale]} />
              </li>
            ))}
          </ul>
          <ul aria-label={t("stackLabel")} className="job-stack">
            {stack.map(({ name }) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </div>
      </div>
    </li>
  );
}
