import { getFormatter, getTranslations } from "next-intl/server";
import type { Experience } from "../data/types";

/** The months of a job, such as "Oct 2023 – Dec 2024". */
export async function JobDates({ job }: { job: Pick<Experience, "start" | "end"> }) {
  const [format, t] = await Promise.all([getFormatter(), getTranslations("experience")]);
  const formatMonth = (value: string) =>
    format.dateTime(new Date(`${value}-01T00:00:00Z`), {
      month: "short",
      year: "numeric",
      timeZone: "UTC",
    });

  return (
    <>
      <time dateTime={job.start}>{formatMonth(job.start)}</time>
      {" – "}
      {job.end ? <time dateTime={job.end}>{formatMonth(job.end)}</time> : t("present")}
    </>
  );
}
