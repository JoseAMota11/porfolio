import type { CSSProperties } from "react";
import { getFormatter, getLocale, getTranslations } from "next-intl/server";
import type { Experience } from "../data/types";
import { Tile } from "./Tile";
import { UnbrokenHyphens } from "./UnbrokenHyphens";

type JobEntryProps = {
  job: Experience;
  // Position in the chain, from 1.
  row: number;
  // The chain has already turned its corner before this tile.
  isPastCorner: boolean;
};

export async function JobEntry({ job, row, isPastCorner }: JobEntryProps) {
  const [locale, format, t] = await Promise.all([
    getLocale(),
    getFormatter(),
    getTranslations("experience"),
  ]);
  const isDouble = job.tile[0] === job.tile[1];
  const formatMonth = (value: string) =>
    format.dateTime(new Date(`${value}-01T00:00:00Z`), {
      month: "short",
      year: "numeric",
      timeZone: "UTC",
    });

  return (
    <li className="job" style={{ "--row": row } as CSSProperties}>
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

      {/* The dates above already say this in text. */}
      <div
        aria-hidden="true"
        data-double={isDouble}
        data-past-corner={isPastCorner}
        className="job-tile"
      >
        <Tile orientation={isDouble ? "horizontal" : "vertical"} ends={job.tile} />
        <p className="job-years">
          {!isDouble && <span>{job.end?.slice(0, 4)}</span>}
          <span>{job.start.slice(0, 4)}</span>
        </p>
      </div>

      <div className="job-details">
        <p aria-hidden="true" className="job-label">
          {job.company}
        </p>
        <p className="job-place">
          {job.location}. {job.mode[locale]}
        </p>
        <ul>
          {job.highlights.map((highlight) => (
            <li key={highlight.en}>{highlight[locale]}</li>
          ))}
        </ul>
      </div>
    </li>
  );
}
