import { Fragment } from "react";
import { getLocale, getTranslations } from "next-intl/server";
import { bookRequests } from "../data/cases/readstack";

/** What each one finds on the shelf. Only the owner sees the book. */
function Shelf({ hasBook = false }: { hasBook?: boolean }) {
  return (
    <svg viewBox="0 0 96 64" aria-hidden="true" className="readers-shelf">
      {hasBook && (
        <>
          <path d="M36 4h24v54H36z" className="readers-book" />
          <path d="M36 14h24M36 48h24" className="readers-band" />
        </>
      )}
      <path d="M2 61h92" className="readers-board" />
    </svg>
  );
}

/** The same requests about one book, by its owner, by someone else, and with no book. */
export async function TwoReaders() {
  const [locale, t] = await Promise.all([getLocale(), getTranslations("caseStudy.readers")]);

  return (
    <figure className="readers">
      <table>
        <caption className="sr-only">{t("caption")}</caption>
        <thead>
          <tr>
            <th scope="col">
              <span className="sr-only">{t("request")}</span>
            </th>
            {(["owner", "other", "missing"] as const).map((column) => (
              <th key={column} scope="col">
                <Shelf hasBook={column === "owner"} />
                {t(column)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {bookRequests.map(({ action, method, path, owner, other, missing }) => (
            <tr key={action.en}>
              <th scope="row">
                {action[locale]}
                <code>
                  {method}{" "}
                  {path.split(/(?=\/)/).map((step) => (
                    <Fragment key={step}>
                      {/* A narrow column can only break the path after a slash. */}
                      /<wbr />
                      {step.slice(1)}
                    </Fragment>
                  ))}
                </code>
              </th>
              <td>{owner}</td>
              <td>{other}</td>
              <td>{missing}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <figcaption>{t("note")}</figcaption>
    </figure>
  );
}
