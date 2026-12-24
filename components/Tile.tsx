import type { ComponentPropsWithRef, ComponentPropsWithoutRef, ReactNode } from "react";
import type { TileEnds } from "../data/types";
import { TilePips, type EndLabels } from "./TilePips";

type TileBaseProps = {
  orientation?: "horizontal" | "vertical";
  // Left and right halves when horizontal, top and bottom when vertical.
  ends?: TileEnds;
  // Names printed on the halves, in the same order as the ends.
  endLabels?: EndLabels;
  tone?: "ivory" | "accent";
  // Text on the table next to the tile. It stays put when the tile moves.
  caption?: ReactNode;
  // Text on the face of the tile.
  children?: ReactNode;
  // The other side. Only tiles that can be turned over have one.
  back?: ReactNode;
  side?: "up" | "down";
  className?: string;
};

type TileLinkProps = TileBaseProps &
  Omit<ComponentPropsWithoutRef<"a">, keyof TileBaseProps> & { href: string };

type TileButtonProps = TileBaseProps &
  Omit<ComponentPropsWithRef<"button">, keyof TileBaseProps> & {
    onClick: NonNullable<ComponentPropsWithoutRef<"button">["onClick"]>;
    href?: undefined;
  };

type TileStaticProps = TileBaseProps & { href?: undefined; onClick?: undefined };

export type TileProps = TileLinkProps | TileButtonProps | TileStaticProps;

export function Tile({
  orientation = "horizontal",
  ends,
  endLabels,
  tone = "ivory",
  caption,
  children,
  back,
  side = "up",
  className = "",
  ...rest
}: TileProps) {
  const rootProps = {
    className: `tile ${className}`,
    "data-orientation": orientation,
    "data-tone": tone,
    "data-side": back ? side : undefined,
  };
  const face = (
    <span className="tile-face">
      {ends && <TilePips ends={ends} labels={endLabels} orientation={orientation} />}
      {children}
    </span>
  );
  const content = (
    <>
      {back ? (
        <span className="tile-turner">
          {face}
          <span aria-hidden="true" className="tile-face tile-back">
            {back}
          </span>
        </span>
      ) : (
        face
      )}
      {caption}
    </>
  );

  if (rest.href !== undefined) {
    return (
      <a {...rest} {...rootProps}>
        {content}
      </a>
    );
  }

  if (rest.onClick !== undefined) {
    return (
      <button type="button" {...rest} {...rootProps}>
        {content}
      </button>
    );
  }

  return <div {...rootProps}>{content}</div>;
}
