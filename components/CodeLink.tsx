import type { ReactNode } from "react";
import { getCodeUrl, getFileName } from "../lib/code";
import { ExternalLink } from "./ExternalLink";

type CodeLinkProps = {
  // From the root of this repository.
  file: string;
  // The name of the file, unless it says something else.
  children?: ReactNode;
};

/** A file of this site, in its published version. */
export function CodeLink({ file, children = getFileName(file) }: CodeLinkProps) {
  return (
    <ExternalLink href={getCodeUrl(file)} className="code-link">
      {children}
    </ExternalLink>
  );
}
