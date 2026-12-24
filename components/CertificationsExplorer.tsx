"use client";

import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
} from "react";
import type { CertificationArea } from "../data/types";
import { PlatformLogo } from "./PlatformLogo";

export type CertificationItem = {
  id: string;
  title: string;
  issuer: string;
  area: CertificationArea;
  dateLabel: string;
  credentialUrl: string;
  image: string;
  featured: boolean;
};

export type PlatformSummary = {
  name: string;
  count: number;
};

export type AreaItem = {
  id: CertificationArea;
  label: string;
  shortLabel: string;
};

type CertificationsExplorerProps = {
  items: CertificationItem[];
  platforms: PlatformSummary[];
  areas: AreaItem[];
};

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Same look as the summary strip labels.
const GROUP_LABEL_CLASS =
  "mb-2 text-xs font-medium tracking-wide text-muted uppercase";

// Mobile: right-edge fade hints at more chips. Desktop: no fade.
const ROW_WRAPPER_CLASS =
  "relative after:pointer-events-none after:absolute after:inset-y-0 after:right-0 after:w-10 after:bg-linear-to-l after:from-background after:to-transparent md:after:hidden";

// Mobile: one scrollable line with snap and hidden scrollbar. Desktop: wrap.
// Padding leaves room for focus outlines inside the scroll container.
const ROW_CLASS =
  "-mx-1 flex snap-x snap-mandatory scroll-px-1 gap-2 overflow-x-auto px-1 py-1 pr-10 [scrollbar-width:none] md:flex-wrap md:overflow-visible md:pr-1 [&::-webkit-scrollbar]:hidden";

const chipClass = (pressed: boolean) =>
  [
    "tactile-chip inline-flex min-h-10 shrink-0 snap-start items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-medium whitespace-nowrap transition-colors hover:border-accent hover:text-accent",
    pressed ? "border-accent! bg-accent/10! text-accent" : "text-muted",
  ].join(" ");

export function CertificationsExplorer({
  items,
  platforms,
  areas,
}: CertificationsExplorerProps) {
  const t = useTranslations("certifications");
  const tA11y = useTranslations("a11y");

  const [platform, setPlatform] = useState<string | null>(null);
  const [area, setArea] = useState<CertificationArea | null>(null);
  const [showAll, setShowAll] = useState(false);
  const [active, setActive] = useState<CertificationItem | null>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    containScroll: "trimSnaps",
    duration: 32,
  });

  const filtersActive = platform !== null || area !== null;
  const featuredOnly = !showAll && !filtersActive;

  const visible = useMemo(
    () =>
      items.filter(
        (cert) =>
          (!featuredOnly || cert.featured) &&
          (platform === null || cert.issuer === platform) &&
          (area === null || cert.area === area),
      ),
    [items, featuredOnly, platform, area],
  );

  useEffect(() => {
    if (!emblaApi) return;
    const update = () => {
      setCanPrev(emblaApi.canScrollPrev());
      setCanNext(emblaApi.canScrollNext());
    };
    emblaApi.on("init", update).on("reInit", update).on("select", update);
    // Sync once in case "init" already fired before subscribing.
    queueMicrotask(update);
    return () => {
      emblaApi.off("init", update).off("reInit", update).off("select", update);
    };
  }, [emblaApi]);

  const resetScroll = () => emblaApi?.scrollTo(0, true);

  const scrollPrev = useCallback(
    () => emblaApi?.scrollPrev(prefersReducedMotion()),
    [emblaApi],
  );
  const scrollNext = useCallback(
    () => emblaApi?.scrollNext(prefersReducedMotion()),
    [emblaApi],
  );

  const onCarouselKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      scrollPrev();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      scrollNext();
    }
  };

  // Keep the selected chip visible inside the horizontally scrolling row (mobile).
  const revealChip = (event: MouseEvent<HTMLButtonElement>) =>
    event.currentTarget.scrollIntoView({
      inline: "nearest",
      block: "nearest",
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });

  const selectPlatform = (
    value: string | null,
    event: MouseEvent<HTMLButtonElement>,
  ) => {
    setPlatform(value);
    resetScroll();
    revealChip(event);
  };

  const selectArea = (
    value: CertificationArea | null,
    event: MouseEvent<HTMLButtonElement>,
  ) => {
    setArea(value);
    resetScroll();
    revealChip(event);
  };

  const toggleShowAll = () => {
    setShowAll((value) => !value);
    resetScroll();
  };

  const openLightbox = (cert: CertificationItem) => {
    setActive(cert);
    dialogRef.current?.showModal();
  };

  const closeLightbox = () => dialogRef.current?.close();

  const onDialogClick = (event: MouseEvent<HTMLDialogElement>) => {
    // Clicking the backdrop targets the dialog element itself.
    if (event.target === event.currentTarget) closeLightbox();
  };

  return (
    <div className="mt-8 space-y-6">
      <div className="space-y-4">
        <div>
          <p aria-hidden="true" className={GROUP_LABEL_CLASS}>
            {t("platform")}
          </p>
          <div className={ROW_WRAPPER_CLASS}>
            <div role="group" aria-label={t("filterByPlatform")} className={ROW_CLASS}>
              <button
                type="button"
                aria-pressed={platform === null}
                onClick={(event) => selectPlatform(null, event)}
                className={chipClass(platform === null)}
              >
                {t("allPlatforms")}
                <span className="text-xs opacity-80">{items.length}</span>
              </button>
              {platforms.map((entry) => (
                <button
                  key={entry.name}
                  type="button"
                  aria-pressed={platform === entry.name}
                  aria-label={t("platformCount", {
                    platform: entry.name,
                    count: entry.count,
                  })}
                  onClick={(event) => selectPlatform(entry.name, event)}
                  className={chipClass(platform === entry.name)}
                >
                  <PlatformLogo platform={entry.name} />
                  {entry.name}
                  <span className="text-xs opacity-80">{entry.count}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div>
          <p aria-hidden="true" className={GROUP_LABEL_CLASS}>
            {t("area")}
          </p>
          <div className={ROW_WRAPPER_CLASS}>
            <div role="group" aria-label={t("filterByArea")} className={ROW_CLASS}>
              <button
                type="button"
                aria-pressed={area === null}
                onClick={(event) => selectArea(null, event)}
                className={chipClass(area === null)}
              >
                {t("allAreas")}
              </button>
              {areas.map((entry) => (
                <button
                  key={entry.id}
                  type="button"
                  aria-pressed={area === entry.id}
                  title={entry.label}
                  onClick={(event) => selectArea(entry.id, event)}
                  className={chipClass(area === entry.id)}
                >
                  {entry.shortLabel}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <p aria-live="polite" className="text-sm text-muted">
          {featuredOnly
            ? t("featuredStatus", { count: visible.length })
            : t("resultsStatus", { count: visible.length })}
        </p>

        <div className="flex items-center gap-3">
          {!filtersActive && (
            <button
              type="button"
              onClick={toggleShowAll}
              className="tactile-btn-secondary rounded-lg px-4 py-2 text-sm font-semibold"
            >
              {showAll ? t("showFeatured") : t("seeAll", { count: items.length })}
            </button>
          )}
          <button
            type="button"
            onClick={scrollPrev}
            disabled={!canPrev}
            aria-label={t("previous")}
            className="tactile-btn-secondary inline-flex h-10 w-10 items-center justify-center rounded-lg disabled:pointer-events-none disabled:opacity-40"
          >
            <span aria-hidden="true">←</span>
          </button>
          <button
            type="button"
            onClick={scrollNext}
            disabled={!canNext}
            aria-label={t("next")}
            className="tactile-btn-secondary inline-flex h-10 w-10 items-center justify-center rounded-lg disabled:pointer-events-none disabled:opacity-40"
          >
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>

      {visible.length === 0 ? (
        <p className="tactile-card rounded-2xl p-6 text-muted">{t("empty")}</p>
      ) : (
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label={t("carouselLabel")}
          onKeyDown={onCarouselKeyDown}
        >
          {/* -mx-2/px-2 keeps cards aligned while leaving room for shadows and focus rings. */}
          <div ref={emblaRef} className="-mx-2 overflow-hidden px-2 pt-2 pb-3">
            <ul className="-ml-5 flex touch-pan-y">
              {visible.map((cert, index) => (
                <li
                  key={cert.id}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={t("slideLabel", { index: index + 1, total: visible.length })}
                  className="min-w-0 flex-[0_0_85%] pl-5 sm:flex-[0_0_50%] lg:flex-[0_0_33.333%]"
                >
                  <article className="tactile-card tactile-card-interactive relative flex h-full flex-col rounded-2xl">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-t-[14px] border-b-2 border-border bg-surface-elevated">
                      {cert.image ? (
                        <Image
                          src={cert.image}
                          alt={t("imageAlt", { title: cert.title })}
                          fill
                          loading="lazy"
                          sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 85vw"
                          className="object-contain p-3"
                        />
                      ) : (
                        <div className="flex h-full flex-col items-center justify-center gap-3 p-6 text-center text-muted">
                          <PlatformLogo platform={cert.issuer} className="h-10 w-10" />
                          <span className="font-heading text-sm font-semibold">{cert.issuer}</span>
                        </div>
                      )}
                    </div>
                    <div className="flex flex-1 flex-col gap-2 p-5">
                      <h3 className="font-heading text-base leading-snug font-bold text-foreground">
                        <button
                          type="button"
                          onClick={() => openLightbox(cert)}
                          aria-label={t("openDetails", { title: cert.title })}
                          aria-haspopup="dialog"
                          className="card-link text-left after:absolute after:inset-0 after:content-['']"
                        >
                          {cert.title}
                        </button>
                      </h3>
                      <p className="mt-auto flex items-center gap-2 text-sm text-muted">
                        <PlatformLogo platform={cert.issuer} />
                        <span>{cert.issuer}</span>
                        <span aria-hidden="true">·</span>
                        <span>{cert.dateLabel}</span>
                      </p>
                    </div>
                  </article>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      <dialog
        ref={dialogRef}
        aria-labelledby="certification-dialog-title"
        onClose={() => setActive(null)}
        onClick={onDialogClick}
        className="m-auto w-[min(64rem,calc(100vw-2rem))] max-h-[calc(100dvh-2rem)] rounded-2xl border-2 border-border bg-surface p-0 text-foreground backdrop:bg-background/85"
      >
        {active && (
          <div className="flex flex-col">
            <div className="relative h-[min(65dvh,40rem)] w-full bg-surface-elevated">
              {active.image ? (
                <Image
                  src={active.image}
                  alt={t("imageAlt", { title: active.title })}
                  fill
                  sizes="(min-width: 1024px) 1024px, 100vw"
                  className="object-contain p-4"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-muted">
                  <PlatformLogo platform={active.issuer} className="h-16 w-16" />
                </div>
              )}
            </div>
            <div className="flex flex-col gap-4 border-t-2 border-border p-5 sm:flex-row sm:items-end sm:justify-between sm:p-6">
              <div className="min-w-0">
                <h3
                  id="certification-dialog-title"
                  className="font-heading text-lg font-bold sm:text-xl"
                >
                  {active.title}
                </h3>
                <dl className="mt-2 flex flex-wrap gap-x-6 gap-y-1 text-sm">
                  <div className="flex gap-2">
                    <dt className="text-muted">{t("platform")}</dt>
                    <dd className="font-medium">{active.issuer}</dd>
                  </div>
                  <div className="flex gap-2">
                    <dt className="text-muted">{t("date")}</dt>
                    <dd className="font-medium">{active.dateLabel}</dd>
                  </div>
                  <div className="flex gap-2">
                    <dt className="text-muted">{t("area")}</dt>
                    <dd className="font-medium">
                      {areas.find((entry) => entry.id === active.area)?.label}
                    </dd>
                  </div>
                </dl>
              </div>
              <div className="flex shrink-0 gap-3">
                <a
                  href={active.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tactile-btn-primary rounded-lg px-4 py-2 text-sm font-semibold"
                >
                  {t("viewCredential")}
                  <span className="sr-only"> ({tA11y("externalLink")})</span>
                </a>
                <button
                  type="button"
                  onClick={closeLightbox}
                  className="tactile-btn-secondary rounded-lg px-4 py-2 text-sm font-semibold"
                >
                  {t("close")}
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
