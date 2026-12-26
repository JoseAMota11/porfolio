"use client";

import { type CSSProperties, type ReactNode, useLayoutEffect, useRef, useState } from "react";
import { useFormatter, useTranslations } from "next-intl";
import type { layChain } from "../lib/capabilityChain";
import {
  CapabilityAnswer,
  type CapabilityView,
  type PlaceView,
  type TechnologyView,
} from "./CapabilityAnswer";
import { CapabilityChain } from "./CapabilityChain";
import { TechnologyCatalog, type CatalogGroup } from "./TechnologyCatalog";

/** What was picked: a capability, a tile or a technology. */
export type Picked = { kind: "capability" | "place" | "technology"; id: string };

export type PickHandler = (picked: Picked, button: HTMLButtonElement) => void;

type CapabilityTableProps = {
  heading: ReactNode;
  capabilities: CapabilityView[];
  places: PlaceView[];
  // Only the ones with evidence.
  technologies: TechnologyView[];
  groups: CatalogGroup[];
  layout: ReturnType<typeof layChain>;
  certificatesUrl: string;
};

const FIRST: Picked = { kind: "capability", id: "interfaces" };

export function CapabilityTable({
  heading,
  capabilities,
  places,
  technologies,
  groups,
  layout,
  certificatesUrl,
}: CapabilityTableProps) {
  const t = useTranslations("skills");
  const format = useFormatter();
  const [picked, setPicked] = useState(FIRST);
  const [announcement, setAnnouncement] = useState("");
  const pressed = useRef<{ button: HTMLButtonElement; top: number } | null>(null);
  const answer = useRef<HTMLDivElement>(null);

  // The relations are written once, from a capability to its places. This is the way back.
  const provedBy = (place: string) =>
    capabilities.filter(({ proofs }) => proofs.some((proof) => proof.place === place));
  const connectedPlaces =
    picked.kind === "capability"
      ? capabilities.find(({ id }) => id === picked.id)!.proofs.map(({ place }) => place)
      : picked.kind === "technology"
        ? technologies.find(({ name }) => name === picked.id)!.places
        : [];
  const connectedCapabilities =
    picked.kind === "place" ? provedBy(picked.id).map(({ id }) => id) : [];

  // A technology is below the answer, which changes its height: keep the button under the
  // finger. Then bring the start of the answer into view, if it is not there.
  useLayoutEffect(() => {
    if (!pressed.current || !answer.current) return;

    const { button, top } = pressed.current;
    pressed.current = null;
    const shift = button.getBoundingClientRect().top - top;
    if (shift !== 0) window.scrollBy({ top: shift, behavior: "instant" });

    const header = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    const box = answer.current.getBoundingClientRect();
    const below = Math.min(box.bottom, box.top + 240) + 16 - window.innerHeight;
    if (box.top < header) window.scrollBy({ top: box.top - header });
    else if (below > 0) window.scrollBy({ top: below });
  }, [picked]);

  function describe({ kind, id }: Picked) {
    const nameOf = (place: string) => {
      const { name, contribution } = places.find((candidate) => candidate.id === place)!;
      return t("announcePlace", { name, contribution: t(`contribution.${contribution}`) });
    };
    if (kind === "capability") {
      const { name, proofs } = capabilities.find((candidate) => candidate.id === id)!;
      return t("announce", { name, evidence: format.list(proofs.map(({ place }) => nameOf(place))) });
    }
    if (kind === "place") {
      const names = provedBy(id).map(({ name }) => name);
      return t("announce", { name: nameOf(id), evidence: format.list(names) });
    }
    const { places: used, environment, certificates } = technologies.find(
      ({ name }) => name === id,
    )!;
    const evidence = [
      ...used.map(nameOf),
      ...environment.map(({ place }) =>
        t("announcePlace", {
          name: places.find((candidate) => candidate.id === place)!.name,
          contribution: t("contribution.environment"),
        }),
      ),
      ...(certificates.length > 0 ? [t("certificateCount", { count: certificates.length })] : []),
    ];
    return t("announce", { name: id, evidence: format.list(evidence) });
  }

  const pick: PickHandler = (next, button) => {
    pressed.current = { button, top: button.getBoundingClientRect().top };
    setPicked(next);
    setAnnouncement(describe(next));
  };

  return (
    <>
      <p role="status" className="sr-only">
        {announcement}
      </p>
      <div className="master-stage" style={{ "--length": layout.length } as CSSProperties}>
        {heading}
        <CapabilityChain
          capabilities={capabilities}
          places={places}
          layout={layout}
          picked={picked}
          connectedPlaces={connectedPlaces}
          connectedCapabilities={connectedCapabilities}
          onPick={pick}
        />
        <div ref={answer} className="master-answer">
          <CapabilityAnswer
            picked={picked}
            capabilities={capabilities}
            places={places}
            technologies={technologies}
            certificatesUrl={certificatesUrl}
          />
        </div>
      </div>
      <TechnologyCatalog
        groups={groups}
        places={places}
        technologies={technologies}
        picked={picked}
        onPick={pick}
      />
    </>
  );
}
