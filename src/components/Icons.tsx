import React from "react";

interface IconProps {
  className?: string;
}

export function ArrowRightIcon({ className = "h-4 w-4 shrink-0" }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="square"
      strokeLinejoin="miter"
      className={className}
    >
      <path d="M2.5 8h10.5M9 4l4 4-4 4" />
    </svg>
  );
}

export function ArrowLeftIcon({ className = "h-4 w-4 shrink-0" }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="square"
      strokeLinejoin="miter"
      className={className}
    >
      <path d="M13.5 8H3M7 4L3 8l4 4" />
    </svg>
  );
}

export function ArrowUpIcon({ className = "h-4 w-4 shrink-0" }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="square"
      strokeLinejoin="miter"
      className={className}
    >
      <path d="M8 13.5V3M4 6.5L8 2.5l4 4" />
    </svg>
  );
}

export function ArrowUpRightIcon({ className = "h-4 w-4 shrink-0" }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="square"
      strokeLinejoin="miter"
      className={className}
    >
      <path d="M4.5 11.5L11.5 4.5M5.5 4.5h6v6" />
    </svg>
  );
}

export function SearchIcon({ className = "h-4 w-4 shrink-0" }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="square"
      strokeLinejoin="miter"
      className={className}
    >
      <circle cx="7" cy="7" r="4.25" />
      <path d="M10.2 10.2l3.3 3.3" />
    </svg>
  );
}

export function CopyIcon({ className = "h-4 w-4 shrink-0" }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="square"
      strokeLinejoin="miter"
      className={className}
    >
      <rect x="5" y="5" width="8.5" height="8.5" />
      <path d="M11 5V2.5H2.5V11H5" />
    </svg>
  );
}

export function CheckIcon({ className = "h-4 w-4 shrink-0" }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="square"
      strokeLinejoin="miter"
      className={className}
    >
      <path d="M3 8.5l3.2 3.2L13 4.5" />
    </svg>
  );
}

export function PrinterIcon({ className = "h-4 w-4 shrink-0" }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="square"
      strokeLinejoin="miter"
      className={className}
    >
      <path d="M4.5 5.5V2.5h7v3M4.5 11.5H2.5v-5h11v5h-2" />
      <rect x="4.5" y="9.5" width="7" height="4" />
    </svg>
  );
}

export function PlusIcon({ className = "h-4 w-4 shrink-0" }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="square"
      strokeLinejoin="miter"
      className={className}
    >
      <path d="M8 3v10M3 8h10" />
    </svg>
  );
}

export function MinusIcon({ className = "h-4 w-4 shrink-0" }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="square"
      strokeLinejoin="miter"
      className={className}
    >
      <path d="M3 8h10" />
    </svg>
  );
}

export function MenuIcon({ className = "h-4 w-4 shrink-0" }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="square"
      strokeLinejoin="miter"
      className={className}
    >
      <path d="M2 4.5h12M2 8h12M2 11.5h12" />
    </svg>
  );
}

export function CloseIcon({ className = "h-4 w-4 shrink-0" }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="square"
      strokeLinejoin="miter"
      className={className}
    >
      <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" />
    </svg>
  );
}
