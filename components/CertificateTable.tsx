"use client";

import { useRef, useState, type CSSProperties, type FocusEvent } from "react";
import { flushSync } from "react-dom";
import { useTranslations } from "next-intl";
import { CertificateDetails } from "./CertificateDetails";
import { CertificateFilter, type FilterOption } from "./CertificateFilter";
import { CertificateTile, type Certificate } from "./CertificateTile";
import { Tile } from "./Tile";

type CertificateTableProps = {
  certificates: Certificate[];
  platforms: FilterOption[];
  areas: FilterOption[];
};

type Filters = { platform: string; area: string };

const NO_FILTERS: Filters = { platform: "", area: "" };
// Small screens: rows of the table that is pushed sideways.
const MAX_ROWS = 4;

const matches = (certificate: Certificate, { platform, area }: Filters) =>
  (!platform || certificate.issuer === platform) && (!area || certificate.area === area);

export function CertificateTable({ certificates, platforms, areas }: CertificateTableProps) {
  const t = useTranslations("certifications");
  const [filters, setFilters] = useState(NO_FILTERS);
  // Tiles turned over by hand. The featured ones are always face up.
  const [turnedIds, setTurnedIds] = useState<ReadonlySet<string>>(new Set());
  // Many tiles turn one after the other, a single one turns at once.
  const [isSweep, setIsSweep] = useState(false);
  const [opened, setOpened] = useState<Certificate | null>(null);
  const [status, setStatus] = useState("");
  const openedFrom = useRef<HTMLButtonElement>(null);
  const action = useRef<HTMLButtonElement>(null);
  const boneyard = useRef<HTMLUListElement>(null);

  const isFiltered = filters.platform !== "" || filters.area !== "";
  const visible = certificates.filter((certificate) => matches(certificate, filters));
  const featured = visible.filter((certificate) => certificate.featured);
  const rest = visible.filter((certificate) => !certificate.featured);
  const facedown = certificates.filter((certificate) => !certificate.featured);
  const faceUpTotal = certificates.length - facedown.length + turnedIds.size;
  const isAllUp = faceUpTotal === certificates.length;
  const labelOf = (options: FilterOption[], value: string) =>
    options.find((option) => option.value === value)?.label ?? "";

  // Each count is what the option would show with the other filter as it is.
  function withCounts(options: FilterOption[], key: keyof Filters) {
    return [{ value: "", label: t("all") }, ...options].map((option) => ({
      ...option,
      count: certificates.filter((certificate) =>
        matches(certificate, { ...filters, [key]: option.value }),
      ).length,
    }));
  }

  function applyFilters(next: Filters) {
    const names = [labelOf(platforms, next.platform), labelOf(areas, next.area)].filter(Boolean);
    const results = t("results", {
      count: certificates.filter((certificate) => matches(certificate, next)).length,
    });

    setIsSweep(true);
    setFilters(next);
    setStatus(
      names.length > 0 ? t("filteredResults", { results, filters: names.join(", ") }) : results,
    );
    boneyard.current?.scrollTo({ left: 0, behavior: "instant" });
  }

  function clearFilters() {
    // The button pressed in the empty state goes away with it.
    flushSync(() => applyFilters(NO_FILTERS));
    action.current?.focus({ preventScroll: true });
  }

  function turnAll() {
    const next = isAllUp ? [] : facedown.map(({ id }) => id);
    setIsSweep(true);
    setTurnedIds(new Set(next));
    setStatus(
      t("faceUpCount", {
        up: certificates.length - facedown.length + next.length,
        total: certificates.length,
      }),
    );
  }

  function pressTile(certificate: Certificate, button: HTMLButtonElement) {
    if (isFiltered || certificate.featured || turnedIds.has(certificate.id)) {
      openedFrom.current = button;
      setOpened(certificate);
      return;
    }

    setIsSweep(false);
    setTurnedIds((current) => new Set(current).add(certificate.id));
    setStatus(t("turnedUp", { title: certificate.title }));
  }

  function closeDetails() {
    flushSync(() => setOpened(null));
    openedFrom.current?.focus();
  }

  // Browsers leave a focused tile alone when only part of it is on screen.
  function showWhole({ target }: FocusEvent<HTMLElement>) {
    if (target.matches(":focus-visible")) {
      target.scrollIntoView({ block: "nearest", inline: "nearest" });
    }
  }

  const renderTile = (certificate: Certificate) => (
    <CertificateTile
      key={certificate.id}
      certificate={certificate}
      index={(certificate.featured ? certificates : facedown).indexOf(certificate)}
      isFaceUp={isFiltered || certificate.featured || turnedIds.has(certificate.id)}
      onPress={pressTile}
    />
  );

  return (
    <>
      <p role="status" className="sr-only">
        {status}
      </p>

      <div className="certificate-tools">
        <CertificateFilter
          id="platform"
          label={t("platform")}
          options={withCounts(platforms, "platform")}
          value={filters.platform}
          onChange={(platform) => applyFilters({ ...filters, platform })}
        />
        <CertificateFilter
          id="area"
          label={t("area")}
          options={withCounts(areas, "area")}
          value={filters.area}
          onChange={(area) => applyFilters({ ...filters, area })}
        />
        {visible.length > 0 && (
          <div className="certificate-action">
            <p>
              {isFiltered
                ? t("results", { count: visible.length })
                : t("faceUpCount", { up: faceUpTotal, total: certificates.length })}
            </p>
            <Tile ref={action} onClick={isFiltered ? clearFilters : turnAll}>
              {isFiltered ? t("clearFilters") : isAllUp ? t("flipBack") : t("flipAll")}
            </Tile>
          </div>
        )}
      </div>

      {visible.length === 0 ? (
        <div className="certificate-empty">
          <p className="certificate-empty-title">{t("emptyTitle")}</p>
          <p>
            {t("empty", {
              platform: labelOf(platforms, filters.platform),
              area: labelOf(areas, filters.area),
            })}
          </p>
          <Tile tone="accent" onClick={clearFilters}>
            {t("clearFilters")}
          </Tile>
        </div>
      ) : (
        <div
          className="certificate-table"
          data-filtered={isFiltered}
          data-sweep={isSweep}
          onFocus={showWhole}
        >
          {featured.length > 0 && (
            <ul aria-label={t("featured")} className="certificate-hand">
              {featured.map(renderTile)}
            </ul>
          )}
          {rest.length > 0 && (
            <ul
              ref={boneyard}
              aria-label={t("more")}
              className="certificate-boneyard"
              style={
                { "--rows": Math.min(MAX_ROWS, Math.ceil(rest.length / 2)) } as CSSProperties
              }
            >
              {rest.map(renderTile)}
            </ul>
          )}
        </div>
      )}

      {opened && <CertificateDetails certificate={opened} onClose={closeDetails} />}
    </>
  );
}
