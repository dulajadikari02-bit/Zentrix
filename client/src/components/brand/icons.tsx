import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

/** Hand-drawn ∞ icon for UNLIMITED MODE. */
export function InfinityIcon({ size = 20, strokeWidth = 2.2, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M12 12c-1.9-2.4-3.4-3.9-5.4-3.9a3.9 3.9 0 0 0 0 7.8c2 0 3.5-1.5 5.4-3.9Zm0 0c1.9 2.4 3.4 3.9 5.4 3.9a3.9 3.9 0 0 0 0-7.8c-2 0-3.5 1.5-5.4 3.9Z" />
    </svg>
  );
}

/** Shield icon for SAFE MODE. */
export function ShieldIcon({ size = 20, strokeWidth = 2, filled = false, ...props }: IconProps & { filled?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M12 2.8 19.2 5.6v5.3c0 4.6-3 8.5-7.2 10.3-4.2-1.8-7.2-5.7-7.2-10.3V5.6L12 2.8Z" />
      {!filled && <path d="m8.8 12 2.2 2.2 4.2-4.4" />}
    </svg>
  );
}

/** Telegram paper-plane glyph (checkout "Continue on Telegram", footer). */
export function TelegramIcon({ size = 20, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true" focusable="false" {...props}>
      <path d="M21.4 4.3 2.9 11.4c-1.2.5-1.2 1.2-.2 1.5l4.7 1.5 1.8 5.6c.2.6.4.8.8.8.4 0 .6-.2.9-.4l2.3-2.2 4.7 3.5c.9.5 1.5.2 1.7-.8l3.1-14.6c.3-1.3-.5-1.9-1.3-1.5ZM9.3 14.6l-.4 3.8-1.4-4.5 10.3-6.5c.5-.3.9-.1.5.2l-9 7Z" />
    </svg>
  );
}

/** Small ECG glyph used in labels. */
export function PulseIcon({ size = 20, strokeWidth = 2, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M2 12h4.5l2-4 3.5 10 2.5-7 1.5 1H22" />
    </svg>
  );
}
