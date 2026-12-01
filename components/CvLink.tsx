import { routing } from "../i18n/routing";

type Locale = (typeof routing.locales)[number];

type CvLinkProps = {
  locale: Locale;
  label: string;
  variant?: "secondary" | "dark";
};

const cvFiles: Record<Locale, string> = {
  en: "/CV_JoseMota_Developer.pdf",
  es: "/CV_JoseMota_Desarrollador.pdf",
};

export function CvLink({ locale, label, variant = "secondary" }: CvLinkProps) {
  const variantClasses =
    variant === "dark"
      ? "tactile-btn-outline-dark focus-visible:outline-background"
      : "tactile-btn-secondary";

  return (
    <a
      href={cvFiles[locale]}
      download
      className={[
        variantClasses,
        "group inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold",
      ].join(" ")}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4"
      >
        <path
          d="M10 3v10m0 0-3.5-3.5M10 13l3.5-3.5"
          className="transition-transform duration-150 group-hover:translate-y-0.5 group-focus-visible:translate-y-0.5"
        />
        <path d="M4 16h12" />
      </svg>
      <span>{label}</span>
    </a>
  );
}
