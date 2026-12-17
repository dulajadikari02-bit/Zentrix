import { TriangleAlert } from "lucide-react";
import { Link } from "react-router";
import { site } from "@shared/site";
import { cn } from "@/lib/cn";

/** Short risk warning shown near every Buy button and in the footer. */
export function RiskLine({ className, center = false }: { className?: string; center?: boolean }) {
  return (
    <p
      className={cn(
        "flex gap-2 text-[13px] leading-relaxed text-text-3",
        center && "justify-center text-center",
        className,
      )}
    >
      <TriangleAlert size={15} className="mt-[3px] shrink-0 text-warn" aria-hidden="true" />
      <span>
        {site.riskLine}{" "}
        <Link to="/legal/risk-disclaimer" className="text-text-2 underline decoration-line-strong underline-offset-2 hover:text-accent-hi">
          Risk Disclaimer
        </Link>
      </span>
    </p>
  );
}
