import { ChevronDown } from "lucide-react";
import { useId, useState } from "react";
import { cn } from "@/lib/cn";

export interface AccordionItem {
  q: string;
  a: string;
}

/** Accessible accordion (button + region, one open at a time). */
export function Accordion({ items, className }: { items: AccordionItem[]; className?: string }) {
  const [open, setOpen] = useState<number | null>(0);
  const uid = useId();

  return (
    <div className={cn("divide-y divide-line rounded-2xl border border-line bg-surface/60", className)}>
      {items.map((item, i) => {
        const isOpen = open === i;
        const btnId = `${uid}-b${i}`;
        const panelId = `${uid}-p${i}`;
        return (
          <div key={item.q}>
            <h3 className="m-0 font-sans text-[16px] font-semibold tracking-normal text-text">
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition hover:text-accent-hi sm:px-6"
              >
                <span>{item.q}</span>
                <ChevronDown
                  size={20}
                  className={cn("shrink-0 text-text-3 transition-transform duration-300", isOpen && "rotate-180 text-accent")}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              hidden={!isOpen}
              className="px-5 pb-5 text-[16px] leading-relaxed text-text-2 sm:px-6"
            >
              {item.a}
            </div>
          </div>
        );
      })}
    </div>
  );
}
