import type { SVGProps } from "react";

/**
 * Small line icons, drawn on a 16px grid to match the diagram strokes.
 * They are decorative: every control that uses one also has a text label.
 */

type IconProps = SVGProps<SVGSVGElement>;

function Icon({ children, ...props }: IconProps) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  );
}

export function ArrowRight(props: IconProps) {
  return (
    <Icon data-nudge="right" {...props}>
      <path d="M2.5 8h10M8.5 3.75 12.75 8 8.5 12.25" />
    </Icon>
  );
}

export function ArrowLeft(props: IconProps) {
  return (
    <Icon data-nudge="left" {...props}>
      <path d="M13.5 8h-10M7.5 3.75 3.25 8l4.25 4.25" />
    </Icon>
  );
}

export function ArrowDown(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M8 2.5v10M3.75 8.5 8 12.75l4.25-4.25" />
    </Icon>
  );
}

export function ArrowUp(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M8 13.5v-10M3.75 7.5 8 3.25l4.25 4.25" />
    </Icon>
  );
}

export function ArrowUpRight(props: IconProps) {
  return (
    <Icon data-nudge="up-right" {...props}>
      <path d="M4.25 11.75 11.5 4.5M5.5 4.25h6.25v6.25" />
    </Icon>
  );
}

export function Check(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="m3 8.5 3.25 3.25L13 4.75" />
    </Icon>
  );
}

export function Copy(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M5.75 5.75h7.5v7.5h-7.5zM10.25 5.5V2.75h-7.5v7.5H5.5" />
    </Icon>
  );
}
