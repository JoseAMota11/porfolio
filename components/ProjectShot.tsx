import { getImageProps } from "next/image";

type ProjectShotProps = {
  image: string;
  phoneImage?: string;
  alt: string;
  // Rendered width of the wide image from 40rem up.
  wideSizes: string;
  // The demo.
  href: string;
};

const PHONE_SIZES = "calc(100vw - 3.5rem)";

/**
 * Screenshot of a project, always whole. Phones get their own capture, and
 * <picture> makes the browser download only the one it shows.
 */
export function ProjectShot({ image, phoneImage, alt, wideSizes, href }: ProjectShotProps) {
  const { props: wide } = getImageProps({
    src: image,
    alt,
    width: 1008,
    height: 630,
    sizes: `${wideSizes}, ${PHONE_SIZES}`,
  });

  const phone =
    phoneImage &&
    getImageProps({ src: phoneImage, alt, width: 390, height: 488, sizes: PHONE_SIZES }).props;

  return (
    <div className="project-shot">
      <picture>
        {phone && (
          <source
            media="(width < 40rem)"
            srcSet={phone.srcSet}
            sizes={phone.sizes}
            width={phone.width}
            height={phone.height}
          />
        )}
        <img {...wide} alt={alt} />
      </picture>
      {/* A larger target for pointers. The demo button is the same link for
          keyboards and screen readers. */}
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={-1}
        aria-hidden="true"
        className="project-shot-link"
      />
    </div>
  );
}
