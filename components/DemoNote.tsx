import { getLocale } from "next-intl/server";
import type { Project } from "../data/types";
import { ExternalLink } from "./ExternalLink";

/** What the visitor needs to know before opening the demo, when there is something. */
export async function DemoNote({ note }: { note: Project["demoNote"] }) {
  const locale = await getLocale();
  if (!note) return null;

  return (
    <p className="project-note">
      {note.text[locale]}
      {note.link && (
        <>
          {" "}
          <ExternalLink href={note.link.url}>{note.link.label[locale]}</ExternalLink>
        </>
      )}
    </p>
  );
}
