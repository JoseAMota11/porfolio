import type { ReactNode } from "react";
import { Container } from "./Container";

type SectionProps = {
  id: string;
  title: string;
  children: ReactNode;
  className?: string;
};

export function Section({ id, title, children, className }: SectionProps) {
  const headingId = `${id}-title`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={[
        "border-t-2 border-border py-20 sm:py-24",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <Container>
        <div className="flex items-center gap-3.5">
          <span
            aria-hidden="true"
            className="reveal-marker inline-block h-3.5 w-3.5 shrink-0 rotate-6 rounded-[3px] bg-accent shadow-[2px_2px_0_var(--foreground)]"
          />
          <h2
            id={headingId}
            className="reveal-up text-3xl font-bold tracking-tight sm:text-4xl"
          >
            {title}
          </h2>
        </div>
        <div className="mt-10 sm:mt-12">{children}</div>
      </Container>
    </section>
  );
}
