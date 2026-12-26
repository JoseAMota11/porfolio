import { type CSSProperties, useSyncExternalStore } from "react";
import { useFormatter, useTranslations } from "next-intl";
import { chainArms, chainNumbers, type ChainTile } from "../data/capabilityChain";
import type { Pips } from "../data/types";
import type { layChain } from "../lib/capabilityChain";
import type { CapabilityView, PlaceView } from "./CapabilityAnswer";
import type { Picked, PickHandler } from "./CapabilityTable";
import { Tile } from "./Tile";
import { layPips } from "./TilePips";

type CapabilityChainProps = {
  capabilities: CapabilityView[];
  places: PlaceView[];
  layout: ReturnType<typeof layChain>;
  picked: Picked;
  connectedPlaces: string[];
  connectedCapabilities: string[];
  onPick: PickHandler;
};

const noChanges = () => () => {};

// Lines of the grid start at 1. `master-tile.css` turns them into columns or rows.
const place = (at: number, size: number) => ({ "--at": at + 1, "--size": size }) as CSSProperties;

function TileEnd({ pips, isLit }: { pips: Pips; isLit: boolean }) {
  return (
    <span data-lit={isLit} className="master-end">
      <svg aria-hidden="true" viewBox="0 0 100 100">
        {layPips(pips, "vertical").map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r={10.5} className="fill-pip" />
        ))}
      </svg>
    </span>
  );
}

/** The jobs and projects as a chain of dominoes that touch by what they prove. */
export function CapabilityChain({
  capabilities,
  places,
  layout: { tiles, numbers },
  picked,
  connectedPlaces,
  connectedCapabilities,
  onPick,
}: CapabilityChainProps) {
  const t = useTranslations("skills");
  const format = useFormatter();
  // Without scripts nothing can be picked, so the HTML of the server says that nothing is.
  const isInteractive = useSyncExternalStore(
    noChanges,
    () => true,
    () => false,
  );
  const isPicked = (kind: Picked["kind"], id: string) => picked.kind === kind && picked.id === id;

  function renderTile(tile: ChainTile, position: Record<string, unknown>) {
    const { name, contribution } = places.find(({ id }) => id === tile.place)!;
    const proved = capabilities.filter(({ proofs }) =>
      proofs.some((proof) => proof.place === tile.place),
    );
    // A tile has two ends, and a place can prove more.
    const others = proved.filter(({ id }) => !tile.ends.some((end) => chainNumbers[end] === id));
    const isWholeLit =
      isPicked("place", tile.place) ||
      (picked.kind === "technology" && connectedPlaces.includes(tile.place));

    return (
      <li
        key={tile.place}
        data-contribution={contribution === "ai" ? "ai" : "own"}
        data-double={tile.ends[0] === tile.ends[1]}
        className="master-link"
        {...position}
      >
        <Tile
          aria-pressed={isInteractive ? isPicked("place", tile.place) : undefined}
          disabled={!isInteractive}
          data-picked={isPicked("place", tile.place)}
          data-connected={connectedPlaces.includes(tile.place)}
          onClick={(event) => onPick({ kind: "place", id: tile.place }, event.currentTarget)}
          caption={
            <span className="master-name">
              <b>{name}</b>{" "}
              <span className="master-role">
                {t(`contribution.${contribution}`)}
                <span className="master-colon">:</span>
              </span>
              {others.length > 0 && (
                <>
                  {" "}
                  <span aria-hidden="true" className="master-others">
                    {t("also", { names: format.list(others.map((other) => other.name)) })}
                  </span>
                </>
              )}
              <span className="sr-only"> {format.list(proved.map((one) => one.name))}</span>
            </span>
          }
        >
          {tile.ends.map((end, index) => (
            <TileEnd
              key={index}
              pips={end}
              isLit={isWholeLit || isPicked("capability", chainNumbers[end] ?? "")}
            />
          ))}
        </Tile>
      </li>
    );
  }

  return (
    <>
      <div className="master-chain">
        <ul aria-label={t("capabilities")} className="master-numbers">
          {numbers.map(({ capability, at, size, hasDouble }, index) => (
            <li
              key={capability}
              data-over-double={hasDouble}
              // The last one also holds the tiles on the free sides of the double.
              data-last={index === numbers.length - 1}
              style={place(at, size)}
            >
              <button
                type="button"
                aria-pressed={isInteractive ? isPicked("capability", capability) : undefined}
                disabled={!isInteractive}
                data-picked={isPicked("capability", capability)}
                data-connected={connectedCapabilities.includes(capability)}
                onClick={(event) =>
                  onPick({ kind: "capability", id: capability }, event.currentTarget)
                }
              >
                {capabilities.find(({ id }) => id === capability)!.name}
              </button>
            </li>
          ))}
        </ul>
        <ul aria-label={t("places")} className="master-links">
          {tiles.map(({ at, size, ...tile }, index) =>
            renderTile(tile, { style: place(at, size), "data-last": index === tiles.length - 1 }),
          )}
          {chainArms.map(({ place: id, ends }, index) =>
            // The first one goes before the double, so it is read from its other end.
            renderTile(
              { place: id, ends: index === 0 ? [ends[1], ends[0]] : ends },
              { "data-arm": index === 0 ? "before" : "after" },
            ),
          )}
        </ul>
      </div>
      <p className="master-key">
        <span data-contribution="own">{t("contribution.own")}</span>{" "}
        <span data-contribution="ai">{t("keyAi")}</span>
      </p>
    </>
  );
}
