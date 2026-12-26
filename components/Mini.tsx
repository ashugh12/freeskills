import type { ComponentProps } from "react";

const signs = {
  edit: "M4 20l1.200-4.600L16 4.600a2 2 0 0 1 2.800 0l.6.6a2 2 0 0 1 0 2.800L8.600 18.800zM14 6.600l3.400 3.400",
  undo: "M9 8H4V3M4.500 8A8.500 8.500 0 1 1 4 14.500", again: "M20 12a8 8 0 1 1-2.600-5.900M20 4v4.500h-4.500",
  back: "M14.500 5l-7 7 7 7", next: "M9.500 5l7 7-7 7", eye: "M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12zM12 9.200a2.800 2.800 0 1 0 .1 0z",
  all: "M5 5h5.500v5.500H5zM13.500 5H19v5.500h-5.500zM5 13.500h5.500V19H5zM13.500 13.500H19V19h-5.500z",
} as const;
/** A small quiet button: an icon, and a word when the icon alone would be a riddle. */
export function Mini({ icon, only, children, className = "", ...rest }: ComponentProps<"button"> & { icon: keyof typeof signs; only?: boolean }) {
  return <button type="button" className={`mini ${className}`} data-only={only} title={only ? String(children) : undefined} {...rest}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={signs[icon]} /></svg><span className={only ? "sr-only" : undefined}>{children}</span></button>;
}
