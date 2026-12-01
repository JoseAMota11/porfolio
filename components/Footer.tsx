import { getTranslations } from "next-intl/server";
import { profile } from "../data/profile";
import { Container } from "./Container";

async function getYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function Footer() {
  const [t, year] = await Promise.all([getTranslations("footer"), getYear()]);

  return (
    <footer className="border-t-2 border-border py-8">
      <Container>
        <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-muted">
          <p>{t("rights", { year, name: profile.name || "TODO:" })}</p>
          <a
            href="#top"
            className="tactile-btn-secondary inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold"
          >
            <span>{t("backToTop")}</span>
            <span aria-hidden="true" className="arrow-nudge-up">
              ↑
            </span>
          </a>
        </div>
      </Container>
    </footer>
  );
}
