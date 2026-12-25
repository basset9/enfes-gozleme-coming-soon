import { BriefcaseBusiness, Mail, Phone } from "lucide-react";
import type { ReactNode } from "react";

import { SITE } from "@/config/site";

import { DoodleField } from "./Doodle";
import { Drip } from "./Drip";
import { useEmail } from "./SafeEmail";

function ContactLine({
  href,
  icon,
  label,
  value,
}: {
  href?: string | undefined;
  icon: ReactNode;
  label?: string;
  value: string;
}) {
  return (
    <li>
      <a href={href} className="inline-flex items-center gap-3 text-left hover:underline">
        <span className="round-btn h-11 w-11 shrink-0 bg-cream text-ink">{icon}</span>
        <span className="flex flex-col leading-tight">
          {label && <span className="text-sm font-medium text-white/80">{label}</span>}
          <span className="text-lg font-semibold">{value}</span>
        </span>
      </a>
    </li>
  );
}

export function Quote() {
  const catering = useEmail(SITE.emailUser, SITE.emailDomain);
  const business = useEmail(SITE.businessEmailUser, SITE.emailDomain);
  return (
    <>
      <section
        id="quote"
        aria-labelledby="quote-heading"
        className="relative overflow-hidden bg-coral pb-16 pt-20 text-white md:pb-20"
      >
        <DoodleField
          className="text-white/70"
          items={[
            { name: "gozleme", className: "left-[4%] top-4 h-16 w-16", speed: 0.2, rotate: -10 },
            { name: "rollingPin", className: "left-[24%] top-2 h-16 w-16", speed: 0.3, rotate: 20 },
            { name: "tea", className: "left-[46%] top-5 h-14 w-14", speed: 0.2 },
            { name: "lemon", className: "left-[66%] top-3 h-12 w-12", speed: 0.4 },
            { name: "spinach", className: "left-[86%] top-4 h-14 w-14", speed: 0.3, rotate: 30 },
          ]}
        />
        <div className="relative mx-auto max-w-5xl px-6">
          <h2 id="quote-heading" className="sr-only">
            Contact Enfes
          </h2>
          <ul
            data-reveal
            className="flex flex-col items-start gap-5 sm:items-center md:flex-row md:justify-center md:gap-12"
          >
            <ContactLine href={SITE.phoneHref} icon={<Phone size={18} />} value={SITE.phone} />
            <ContactLine
              href={catering.href}
              icon={<Mail size={18} />}
              label="Catering enquiries"
              value={catering.text}
            />
            <ContactLine
              href={business.href}
              icon={<BriefcaseBusiness size={18} />}
              label="Business enquiries"
              value={business.text}
            />
          </ul>
        </div>
      </section>
      <Drip from="var(--coral)" to="var(--ink)" flip />
    </>
  );
}
