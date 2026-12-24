import type { ComponentPropsWithoutRef, ReactNode } from "react";
import type { TileEnds } from "../data/types";
import { TilePips } from "./TilePips";

type TileBaseProps = {
  orientation?: "horizontal" | "vertical";
  // Left and right halves when horizontal, top and bottom when vertical.
  ends?: TileEnds;
  tone?: "ivory" | "accent";
  // Text on the table next to the tile. It stays put when the tile moves.
  caption?: ReactNode;
  // Text on the face of the tile.
  children?: ReactNode;
  className?: string;
};

type TileLinkProps = TileBaseProps &
  Omit<ComponentPropsWithoutRef<"a">, keyof TileBaseProps> & { href: string };

type TileButtonProps = TileBaseProps &
  Omit<ComponentPropsWithoutRef<"button">, keyof TileBaseProps> & {
    onClick: NonNullable<ComponentPropsWithoutRef<"button">["onClick"]>;
    href?: undefined;
  };

type TileStaticProps = TileBaseProps & { href?: undefined; onClick?: undefined };

export type TileProps = TileLinkProps | TileButtonProps | TileStaticProps;

export function Tile({
  orientation = "horizontal",
  ends,
  tone = "ivory",
  caption,
  children,
  className = "",
  ...rest
}: TileProps) {
  const rootProps = {
    className: `tile ${className}`,
    "data-orientation": orientation,
    "data-tone": tone,
  };
  const content = (
    <>
      <span className="tile-face">
        {ends && <TilePips ends={ends} orientation={orientation} />}
        {children}
      </span>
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
