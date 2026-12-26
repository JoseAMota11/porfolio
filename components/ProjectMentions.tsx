import { Fragment } from "react";
import { projects } from "../data/projects";

type ProjectMentionsProps = {
  text: string;
  // Other phrases of the text that lead somewhere, with their address.
  links?: Readonly<Record<string, string>>;
};

const projectLinks = Object.fromEntries(projects.map(({ id, shortName }) => [shortName, `#${id}`]));

/** A text where the name of each project is a link to it. */
export function ProjectMentions({ text, links = {} }: ProjectMentionsProps) {
  const addresses: Record<string, string> = { ...projectLinks, ...links };
  const phrases = new RegExp(`(${Object.keys(addresses).join("|")})`);

  return text.split(phrases).map((part, index) =>
    part in addresses ? (
      <a key={index} href={addresses[part]}>
        {part}
      </a>
    ) : (
      <Fragment key={index}>{part}</Fragment>
    ),
  );
}
