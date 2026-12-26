import { getImageProps } from "next/image";
import { getLocale } from "next-intl/server";
import type { CaseShot as Shot } from "../data/types";

type CaseShotProps = {
  shot: Shot;
  // Rendered width from 40rem up.
  sizes: string;
  // The one that opens the page is wanted right away.
  isFirst?: boolean;
};

const PHONE_SIZES = "calc(100vw - 3.5rem)";

/** A capture on the face of a large tile, like the ones in Projects. */
export async function CaseShot({ shot, sizes, isFirst = false }: CaseShotProps) {
  const locale = await getLocale();
  const alt = shot.alt[locale];
  const loading = isFirst
    ? ({ loading: "eager", fetchPriority: "high" } as const)
    : ({ loading: "lazy" } as const);

  const { props: wide } = getImageProps({
    src: shot.image,
    alt,
    width: shot.width,
    height: shot.height,
    sizes: `(min-width: 40rem) ${sizes}, ${PHONE_SIZES}`,
    ...loading,
  });
  const { props: phone } = getImageProps({
    src: shot.phoneImage,
    alt,
    width: shot.phoneWidth,
    height: shot.phoneHeight,
    sizes: PHONE_SIZES,
  });

  return (
    <figure className="case-shot">
      <div className="tile">
        <div className="tile-face">
          <picture>
            <source
              media="(width < 40rem)"
              srcSet={phone.srcSet}
              sizes={phone.sizes}
              width={phone.width}
              height={phone.height}
            />
            <img {...wide} alt={alt} />
          </picture>
        </div>
      </div>
      {shot.caption && <figcaption>{shot.caption[locale]}</figcaption>}
    </figure>
  );
}
