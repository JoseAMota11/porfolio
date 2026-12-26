import { getFormatter, getTranslations } from "next-intl/server";
import { capChange } from "../data/cases/devengo";
import { formatPesos } from "../lib/money";

const { gross, before, after } = capChange;

/** The same salary, one day apart, on both sides of a change in the rules. */
export async function CapChange() {
  const [t, format] = await Promise.all([getTranslations("caseStudy.caps"), getFormatter()]);

  return (
    <figure className="cap-change">
      <dl>
        {[before, after].map(({ date, net }) => (
          <div key={date}>
            <dt>
              {t("net", {
                date: format.dateTime(new Date(`${date}T00:00:00Z`), {
                  day: "numeric",
                  month: "long",
                  timeZone: "UTC",
                }),
              })}
            </dt>
            <dd>{formatPesos(net)}</dd>
          </div>
        ))}
      </dl>
      <figcaption>
        {t("caption", {
          gross: formatPesos(gross),
          before: formatPesos(before.healthCap),
          after: formatPesos(after.healthCap),
          difference: formatPesos(before.net - after.net),
        })}
      </figcaption>
    </figure>
  );
}
