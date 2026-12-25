import { Fragment } from "react";
import { projects } from "../data/projects";

type ProjectMentionsProps = { text: string };

const names = new RegExp(`(${projects.map(({ shortName }) => shortName).join("|")})`);

/** A text where the name of each project is a link to it. */
export function ProjectMentions({ text }: ProjectMentionsProps) {
  return text.split(names).map((part, index) => {
    const project = projects.find(({ shortName }) => shortName === part);

    return project ? (
      <a key={index} href={`#${project.id}`}>
        {part}
      </a>
    ) : (
      <Fragment key={index}>{part}</Fragment>
    );
  });
}
