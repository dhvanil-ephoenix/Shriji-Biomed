import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const icon = (paths: string) =>
  function Icon(props: IconProps) {
    return (
      <svg
        width="1em"
        height="1em"
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        {...props}
      >
        <path d={paths} />
      </svg>
    );
  };

export const ArrowRight = icon("M3 8h10M9 4l4 4-4 4");
export const ArrowUpRight = icon("M5 11l6-6M5.5 5H11v5.5");
export const Plus = icon("M8 3v10M3 8h10");
export const Minus = icon("M3 8h10");
export const ChevronDown = icon("M4 6l4 4 4-4");
export const Close = icon("M4 4l8 8M12 4l-8 8");
export const MenuLines = icon("M2.5 5.5h11M2.5 10.5h11");
export const Check = icon("M3 8.5l3 3 7-7");

export function Play(props: IconProps) {
  return (
    <svg width="1em" height="1em" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M5.5 3.5v9l7-4.5-7-4.5z" />
    </svg>
  );
}

/** Four-loop mark (command-key style), as in the reference header. */
export function LogoMark(props: IconProps) {
  return (
    <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3" />
    </svg>
  );
}
