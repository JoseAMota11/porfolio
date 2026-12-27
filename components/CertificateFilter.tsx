import { useLocale, useTranslations } from "next-intl";
import { PlatformLogo } from "./PlatformLogo";

export type FilterOption = { value: string; label: string };

type CertificateFilterProps = {
  id: string;
  label: string;
  options: (FilterOption & { count: number })[];
  // An empty value means no filter.
  value: string;
  onChange: (value: string) => void;
};

export function CertificateFilter({ id, label, options, value, onChange }: CertificateFilterProps) {
  const t = useTranslations("certifications");
  // The page in the other language stays in the document, hidden. With the same
  // name, both would share one group of radios and clear each other.
  const name = `certificates-${id}-${useLocale()}`;

  return (
    <>
      {/* Small screens: the native picker takes one row instead of seven. */}
      <label className="filter-select">
        <span>{label}</span>
        <select value={value} onChange={(event) => onChange(event.target.value)}>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {t("optionCount", { label: option.label, count: option.count })}
            </option>
          ))}
        </select>
      </label>

      <fieldset className="filter-chips">
        <legend>{label}</legend>
        {options.map((option) => (
          <label key={option.value} data-empty={option.count === 0} className="filter-chip">
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={option.value === value}
              onChange={() => onChange(option.value)}
              className="sr-only"
            />
            {/* Nothing for "All" and for the areas: they have no logo. */}
            <PlatformLogo platform={option.value} />
            {option.label} <span className="filter-count">{option.count}</span>
          </label>
        ))}
      </fieldset>
    </>
  );
}
