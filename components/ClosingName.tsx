"use client";

import { useState, type CSSProperties } from "react";
import { useTranslations } from "next-intl";

type ClosingNameProps = { name: string };

// Degrees at which each tile rests on the next one. The last one lies flat.
// They depend on the size and gaps of the tiles in `.closing-name`, and on the
// name: "José Mota", with a wider gap between the words.
const LEANS = [34.9, 34.9, 36.3, 46.9, 35, 38.1, 54.4, 90];

/**
 * The name in standing tiles, one per letter. Pressing the row knocks them over
 * in a chain, and pressing it again stands them up.
 */
export function ClosingName({ name }: ClosingNameProps) {
  const t = useTranslations("footer");
  const [isFallen, setIsFallen] = useState(false);
  const words = name.split(" ");
  const letters = words.flatMap((word, wordIndex) =>
    Array.from(word, (letter, index) => ({
      letter,
      startsWord: wordIndex > 0 && index === 0,
    })),
  );

  return (
    <div className="closing-name">
      <button
        type="button"
        aria-label={t(isFallen ? "standUp" : "knockOver", { name })}
        data-fallen={isFallen}
        style={{ "--count": letters.length } as CSSProperties}
        onClick={() => setIsFallen(!isFallen)}
      >
        <span aria-hidden="true" className="closing-row">
          {letters.map(({ letter, startsWord }, index) => (
            <span
              key={index}
              className="closing-tile"
              data-starts-word={startsWord || undefined}
              style={{ "--order": index, "--lean": `${LEANS[index] ?? 35}deg` } as CSSProperties}
            >
              <span>{letter}</span>
            </span>
          ))}
        </span>
      </button>
    </div>
  );
}
