import { useId, useState, useSyncExternalStore } from "react";
import { useFormatter, useTranslations } from "next-intl";
import type { PlaceView, TechnologyView } from "./CapabilityAnswer";
import type { Picked, PickHandler } from "./CapabilityTable";

export type CatalogGroup = {
  id: string;
  title: string;
  names: string[];
  // The ones without evidence in `data/`.
  others: string[];
};

type TechnologyCatalogProps = {
  groups: CatalogGroup[];
  places: PlaceView[];
  technologies: TechnologyView[];
  picked: Picked;
  onPick: PickHandler;
};

// The same width as in `master-tile.css`. There is room there to start with a group open.
const WIDE = "(width >= 64rem)";

function subscribe(onChange: () => void) {
  const query = window.matchMedia(WIDE);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

type StaticCatalogProps = Pick<TechnologyCatalogProps, "groups" | "places" | "technologies">;

/** Every technology with its evidence, for who has no scripts to pick one. */
function StaticCatalog({ groups, places, technologies }: StaticCatalogProps) {
  const t = useTranslations("skills");
  const format = useFormatter();

  function renderPlace(id: string, contribution?: "environment", note?: string) {
    const place = places.find((candidate) => candidate.id === id)!;
    return (
      <span key={`${id} ${contribution}`}>
        <a href={place.url}>{place.name}</a> (
        {t(`contribution.${contribution ?? place.contribution}`)}
        {note && `: ${note.replace(/\.$/, "")}`})
      </span>
    );
  }

  return (
    <div className="catalog-static">
      {groups.map(({ id, title, names, others }) => (
        <details key={id}>
          <summary>{title}</summary>
          <dl>
            {names.map((name) => {
              const { places: used, environment, certificates } = technologies.find(
                (technology) => technology.name === name,
              )!;
              return (
                <div key={name}>
                  <dt>{name}</dt>
                  <dd>
                    {format.list([
                      ...used.map((place) => renderPlace(place)),
                      ...environment.map(({ place, note }) =>
                        renderPlace(place, "environment", note),
                      ),
                    ])}
                    {certificates.length > 0 && (
                      <p>
                        {t("certificateCount", { count: certificates.length })}:{" "}
                        {certificates.map(({ title, issuer }) => `${title}, ${issuer}`).join("; ")}
                      </p>
                    )}
                  </dd>
                </div>
              );
            })}
          </dl>
          {others.length > 0 && (
            <p>
              {names.length > 0 ? t("also", { names: format.list(others) }) : format.list(others)}
            </p>
          )}
        </details>
      ))}
    </div>
  );
}

/** Every technology, one group at a time. */
export function TechnologyCatalog({
  groups,
  places,
  technologies,
  picked,
  onPick,
}: TechnologyCatalogProps) {
  const t = useTranslations("skills");
  const format = useFormatter();
  const id = useId();
  const isWide = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(WIDE).matches,
    () => false,
  );
  // Undefined until the visitor chooses. Null is all closed.
  const [chosen, setChosen] = useState<string | null>();
  const open = chosen === undefined && isWide ? groups[0].id : chosen;
  const count = groups.reduce((total, { names, others }) => total + names.length + others.length, 0);

  return (
    <div data-untouched={chosen === undefined} className="catalog">
      <p className="catalog-title">
        <b>{t("catalogTitle", { count })}</b> <span>{t("catalogHint")}</span>
      </p>
      <ul className="catalog-groups">
        {groups.map((group) => (
          <li key={group.id}>
            <button
              type="button"
              aria-expanded={group.id === open}
              aria-controls={`${id}-${group.id}`}
              onClick={() => setChosen(group.id === open ? null : group.id)}
            >
              {group.title}
            </button>
          </li>
        ))}
      </ul>
      {groups.map(({ id: group, title, names, others }) => (
        <div key={group} id={`${id}-${group}`} data-open={group === open} className="catalog-group">
          <ul aria-label={title}>
            {names.map((name) => (
              <li key={name}>
                <button
                  type="button"
                  aria-pressed={picked.kind === "technology" && picked.id === name}
                  onClick={(event) => onPick({ kind: "technology", id: name }, event.currentTarget)}
                >
                  {name}
                </button>
              </li>
            ))}
            {others.length > 0 && (
              <li className="catalog-others">
                {names.length > 0 ? t("also", { names: format.list(others) }) : format.list(others)}
              </li>
            )}
          </ul>
        </div>
      ))}
      <noscript>
        <StaticCatalog groups={groups} places={places} technologies={technologies} />
      </noscript>
    </div>
  );
}
