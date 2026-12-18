import { Link } from "react-router";
import { cn } from "@/lib/cn";

type LogoSize = "sm" | "md" | "lg";

const sizes: Record<LogoSize, { mark: number; word: string; gap: string }> = {
  sm: { mark: 34, word: "text-[19px]", gap: "gap-2.5" },
  md: { mark: 44, word: "text-[24px]", gap: "gap-3" },
  lg: { mark: 60, word: "text-[34px]", gap: "gap-4" },
};

/**
 * Wordmark: big white ZENTRIX with a small ice-blue GOLD PULSE line underneath
 * (about 70% of the ZENTRIX width). ZENTRIX is set in the logo font (Unbounded).
 */
export function Wordmark({ size = "md", className }: { size?: LogoSize; className?: string }) {
  return (
    <span className={cn("inline-flex flex-col leading-none", sizes[size].word, className)}>
      <span
        className="font-logo font-bold text-text"
        style={{ letterSpacing: "0.04em", marginRight: "-0.04em", lineHeight: 1 }}
      >
        ZENTRIX
      </span>
      <span
        className="font-display font-semibold text-mark"
        style={{
          fontSize: "0.36em",
          letterSpacing: "0.52em",
          marginRight: "-0.52em",
          marginTop: "0.6em",
          lineHeight: 1,
          whiteSpace: "nowrap",
        }}
      >
        GOLD PULSE
      </span>
    </span>
  );
}

export function LogoMark({ size = 40, className }: { size?: number; className?: string }) {
  return (
    <img
      src="/brand/logo-mark.svg"
      width={size}
      height={size}
      alt=""
      aria-hidden="true"
      className={cn("shrink-0 select-none", className)}
      draggable={false}
    />
  );
}

/** One-line wordmark: ZENTRIX and GOLD PULSE side by side (used in the navbar). */
export function WordmarkInline({ size = "sm", className }: { size?: LogoSize; className?: string }) {
  return (
    <span className={cn("inline-flex items-baseline whitespace-nowrap leading-none", sizes[size].word, className)}>
      <span className="font-logo font-bold text-text" style={{ letterSpacing: "0.04em" }}>
        ZENTRIX
      </span>
      <span
        className="font-display font-semibold text-mark"
        style={{ fontSize: "0.62em", letterSpacing: "0.22em", marginLeft: "0.6em" }}
      >
        GOLD PULSE
      </span>
    </span>
  );
}

export function Logo({
  size = "md",
  href = "/",
  inline = false,
  className,
}: {
  size?: LogoSize;
  href?: string | null;
  /** true = ZENTRIX and GOLD PULSE on one line */
  inline?: boolean;
  className?: string;
}) {
  const s = sizes[size];
  const content = (
    <span className={cn("inline-flex items-center", s.gap)}>
      <LogoMark size={s.mark} />
      {inline ? <WordmarkInline size={size} /> : <Wordmark size={size} />}
    </span>
  );
  if (href === null) {
    return (
      <span className={className} role="img" aria-label="Zentrix Gold Pulse">
        {content}
      </span>
    );
  }
  return (
    <Link to={href} className={cn("inline-flex rounded-lg", className)} aria-label="Zentrix Gold Pulse — home">
      {content}
    </Link>
  );
}
