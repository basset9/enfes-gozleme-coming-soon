import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "@tanstack/react-router";

import { QUOTE_URL, SITE } from "@/config/site";

const LINKS = [
  { href: "#menu", label: "Menu" },
  { href: "#next-stops", label: "Next stops" },
  { href: "#quote", label: "Contact us" },
];

function Logo({
  className,
  light = false,
  ink = false,
}: {
  className?: string;
  light?: boolean;
  ink?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, []);
  if (failed) {
    return <span className={`font-display text-lg text-coral ${className ?? ""}`}>Enfes</span>;
  }
  return (
    <img
      ref={ref}
      src={light ? SITE.logoLight : ink ? SITE.logoInk : SITE.logo}
      alt="Enfes Gözleme"
      className={className}
      onError={() => setFailed(true)}
    />
  );
}

export { Logo };

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-3 z-50 flex justify-center px-3 md:top-5">
      <nav
        aria-label="Main"
        className="hard-shadow flex w-full max-w-3xl items-center justify-between gap-4 rounded-full border-2 border-ink bg-cream py-2 pl-4 pr-2"
      >
        <Link to="/" hash="top" className="flex items-center" aria-label="Enfes Gözleme, back to top">
          <Logo ink className="h-12 w-auto md:h-9" />
        </Link>
        <ul className="hidden items-center gap-6 md:flex">
          <li>
            <Link to="/our-story" className="text-sm font-semibold uppercase tracking-wide text-ink hover:text-coral" activeProps={{ className: "text-coral" }}>Our story</Link>
          </li>
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link
                to="/"
                hash={l.href.slice(1)}
                className="text-sm font-semibold uppercase tracking-wide text-ink hover:text-coral"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <a
            href={QUOTE_URL}
            className="pill bg-ink px-4 py-2 text-xs text-cream md:px-5 md:text-sm"
          >
            Get a quote
          </a>
          <button
            type="button"
            className="round-btn h-10 w-10 bg-white md:hidden!"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>
      {open && (
        <div
          id="mobile-menu"
          className="hard-shadow absolute inset-x-3 top-[5.25rem] rounded-3xl border-2 border-ink bg-cream p-4 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            <li>
              <Link to="/our-story" onClick={() => setOpen(false)} className="block rounded-2xl px-4 py-3 text-base font-bold uppercase text-ink hover:bg-white">Our story</Link>
            </li>
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  to="/"
                  hash={l.href.slice(1)}
                  onClick={() => setOpen(false)}
                  className="block rounded-2xl px-4 py-3 text-base font-bold uppercase text-ink hover:bg-white"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
