import { Fragment } from "react";

type UnbrokenHyphensProps = { children: string };

/** Keeps hyphenated words, like "Front-End", on one line. The text is the same. */
export function UnbrokenHyphens({ children }: UnbrokenHyphensProps) {
  return children.split(/(\S+-\S+)/).map((part, index) =>
    // The odd parts are the captured words.
    index % 2 === 1 ? (
      <span key={index} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      <Fragment key={index}>{part}</Fragment>
    ),
  );
}
