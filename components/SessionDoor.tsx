import { getLocale, getTranslations } from "next-intl/server";
import { apiRoutes } from "../data/metricFigures";

/** The routes of ReadStack on each side of the point where it asks for the session. */
export async function SessionDoor() {
  const [locale, t] = await Promise.all([getLocale(), getTranslations("behind.door")]);
  const list = (session: boolean) => (
    <ul>
      {apiRoutes
        .filter((route) => route.session === session)
        .map(({ method, path, action }) => (
          <li key={`${method} ${path}`}>
            <span>{action[locale]}</span>
            <code>
              {method} {path}
            </code>
          </li>
        ))}
    </ul>
  );

  return (
    <figure className="door">
      <div className="door-open">
        <h4>{t("open")}</h4>
        {list(false)}
      </div>
      <div className="door-closed">
        <h4>{t("closed")}</h4>
        {list(true)}
      </div>
    </figure>
  );
}
