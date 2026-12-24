import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  title: string;
  children: ReactNode;
};

export function Section({ id, title, children }: SectionProps) {
  const headingId = `${id}-title`;

  return (
    <section id={id} aria-labelledby={headingId} className="space-y-6">
      <h2 id={headingId} className="text-3xl">
        {title}
      </h2>
      {children}
    </section>
  );
}
