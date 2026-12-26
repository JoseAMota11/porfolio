import type { CSSProperties } from "react";
import { getLocale, getTranslations } from "next-intl/server";
import { fullBody, muscleSets } from "../data/cases/forma";
import { back, front, outline } from "../data/cases/formaBody";

const most = muscleSets[0];
const share = (id: string) => (muscleSets.find((muscle) => muscle.id === id)?.sets ?? 0) / most.sets;

function Body({ muscles }: { muscles: typeof front }) {
  return (
    <svg viewBox="34 14 212 522" aria-hidden="true">
      <ellipse cx="140" cy="42" rx="19" ry="25" />
      <path d={outline} />
      {muscles.map(({ id, path }) => (
        <path
          key={id}
          d={path}
          className="muscle"
          data-most={id === most.id || undefined}
          style={{ "--share": share(id) } as CSSProperties}
        />
      ))}
    </svg>
  );
}

/** A routine of Forma, added up on the body as its builder does. */
export async function MuscleSets() {
  const [locale, t] = await Promise.all([getLocale(), getTranslations("caseStudy.muscles")]);

  return (
    <figure className="muscles">
      <div className="muscles-bodies">
        {[
          { name: t("front"), muscles: front },
          { name: t("back"), muscles: back },
        ].map(({ name, muscles }) => (
          <div key={name}>
            <Body muscles={muscles} />
            <p aria-hidden="true">{name}</p>
          </div>
        ))}
      </div>
      <div className="muscles-routine">
        <h3>{t("routine")}</h3>
        <ul>
          {fullBody.map(({ exercise, sets }) => (
            <li key={exercise.en}>
              {exercise[locale]} <span>{t("sets", { count: sets })}</span>
            </li>
          ))}
        </ul>
      </div>
      <table>
        <thead>
          <tr>
            <th scope="col">{t("muscle")}</th>
            <th scope="col">{t("received")}</th>
          </tr>
        </thead>
        <tbody>
          {muscleSets.map(({ id, name, sets }) => (
            <tr key={id} data-most={id === most.id || undefined}>
              <th scope="row">{name[locale]}</th>
              <td>{sets}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <figcaption>{t("note", { name: t("template") })}</figcaption>
    </figure>
  );
}
