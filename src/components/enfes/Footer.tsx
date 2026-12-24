import { Link } from "@tanstack/react-router";
import { Facebook, Instagram } from "lucide-react";

import { SITE } from "@/config/site";

import { DoodleField } from "./Doodle";
import { Logo } from "./Navbar";

const FOOTER_LINKS = [
  { label: "Menu", to: "/", hash: "menu" },
  { label: "Find us next", to: "/", hash: "next-stops" },
  { label: "FAQ", to: "/", hash: "faq" },
] as const;

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink pb-28 pt-12 text-cream">
      <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-6 px-6">
        <Logo light className="h-24 w-auto" />
        <div className="flex items-center gap-3">
          <a
            href={SITE.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="round-btn h-11 w-11 border-cream bg-coral text-white"
          >
            <Instagram size={20} />
          </a>
          <a
            href={SITE.facebook}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="round-btn h-11 w-11 border-cream bg-coral text-white"
          >
            <Facebook size={20} />
          </a>
        </div>
        <nav
          aria-label="Footer"
          className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-semibold"
        >
          {FOOTER_LINKS.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              hash={link.hash}
              className="underline-offset-4 hover:underline"
            >
              {link.label}
            </Link>
          ))}
          <Link to="/catering" className="underline-offset-4 hover:underline">
            Catering
          </Link>
          <Link to="/our-story" className="underline-offset-4 hover:underline">
            Our story
          </Link>
          <Link to="/privacy" className="underline-offset-4 hover:underline">
            Privacy
          </Link>
        </nav>
        <div className="grid w-full grid-cols-1 items-center gap-2 border-t border-cream/20 pt-6 text-center text-sm text-cream/70 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] md:gap-6">
          <p className="md:text-left">
            © 2026 {SITE.legalName}. All rights reserved.
          </p>
          <p className="font-bold text-cream">ABN {SITE.abn}</p>
          <p className="md:text-right">
            Website by{" "}
            <a
              href="https://foodtrucker.com.au/marketing"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4"
            >
              FoodTrucker
            </a>
          </p>
        </div>
      </div>
      <DoodleField
        className="top-auto h-24 text-cream/30"
        items={[
          { name: "tea", className: "bottom-2 left-[6%] h-14 w-14", speed: 0 },
          { name: "gozleme", className: "bottom-1 left-[22%] h-16 w-16", speed: 0, rotate: 12 },
          { name: "spinach", className: "bottom-2 left-[40%] h-14 w-14", speed: 0, rotate: -20 },
          { name: "rollingPin", className: "bottom-0 left-[58%] h-16 w-16", speed: 0, rotate: 15 },
          { name: "lemon", className: "bottom-2 left-[76%] h-12 w-12", speed: 0 },
          { name: "sac", className: "bottom-1 left-[90%] h-14 w-14", speed: 0 },
        ]}
      />
    </footer>
  );
}
