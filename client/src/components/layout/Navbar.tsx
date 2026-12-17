import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router";
import { Logo } from "@/components/brand/Logo";
import { BuyButton } from "@/components/ui/BuyButton";
import { RiskLine } from "@/components/ui/RiskLine";

const NAV_LINKS = [
  { to: "/#engines", label: "Engines" },
  { to: "/#safe-mode", label: "Safe Mode" },
  { to: "/#pricing", label: "Pricing" },
  { to: "/#faq", label: "FAQ" },
  { to: "/docs", label: "Setup guide" },
];

export function Navbar() {
  const location = useLocation();
  // The menu is "open for this location": any navigation closes it automatically.
  const [openKey, setOpenKey] = useState<string | null>(null);
  const open = openKey === location.key;
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    menuRef.current?.querySelector<HTMLElement>("a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenKey(null);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/75 backdrop-blur-xl">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-[#06101f]"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-[68px] w-full max-w-[1120px] items-center justify-between gap-4 px-5 sm:px-8">
        <Logo size="sm" />

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {NAV_LINKS.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-[15px] text-text-2 transition hover:text-text">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <BuyButton size="sm" className="hidden sm:inline-flex" />
          <button
            ref={toggleRef}
            type="button"
            className="grid size-11 place-items-center rounded-full text-text md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpenKey(open ? null : location.key)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" ref={menuRef} className="animate-slide-down border-t border-line bg-bg md:hidden">
          <nav aria-label="Mobile" className="px-5 pb-6 pt-2">
            <ul className="divide-y divide-line">
              {NAV_LINKS.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="block py-4 text-[17px] text-text-2 transition hover:text-text">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <BuyButton className="mt-4 w-full" />
            <RiskLine className="mt-3" />
          </nav>
        </div>
      )}
    </header>
  );
}
