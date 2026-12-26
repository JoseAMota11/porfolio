import type { ReactNode } from "react";

type RecruiterSectionProps = {
  id: string;
  title: string;
  // Where the rest of it is, on another page.
  more?: { href: string; label: string };
  children: ReactNode;
};

/** A part of the sheet: its title on the margin, and what it says beside it. */
export function RecruiterSection({ id, title, more, children }: RecruiterSectionProps) {
  return (
    <section aria-labelledby={`${id}-title`} className="recruiter-section">
      <div className="recruiter-margin">
        <h2 id={`${id}-title`}>{title}</h2>
        {more && <a href={more.href}>{more.label}</a>}
      </div>
      <div>{children}</div>
    </section>
  );
}
