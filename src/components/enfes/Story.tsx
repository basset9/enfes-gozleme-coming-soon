import { Link } from "@tanstack/react-router";

import { STORY } from "@/config/content";

import { DoodleField } from "./Doodle";
import { Heading } from "./Heading";

export function Story() {
  return (
    <section
      id="story"
      aria-labelledby="story-heading"
      className="bg-cream-light"
    >
      <div className="relative flex items-center overflow-hidden bg-coral px-6 py-20 text-white md:px-14 md:py-28">
        <DoodleField
          className="text-white/30"
          items={[
            { name: "tea", className: "right-6 top-8 h-20 w-20", speed: 0.4, rotate: 12 },
            { name: "spinach", className: "bottom-10 left-6 h-16 w-16", speed: 0.6, rotate: -20 },
          ]}
        />
        <div className="relative mx-auto w-full max-w-3xl">
          <Heading
            id="story-heading"
            kicker={STORY.kicker}
            text={STORY.heading}
            tone="light"
            align="left"
            kickerTone="cream"
            highlight="sun"
          />
          {STORY.paragraphs.map((p) => (
            <p key={p} data-reveal className="mt-6 text-base leading-relaxed md:text-lg">
              {p}
            </p>
          ))}
          <Link data-reveal to="/our-story" className="pill mt-8 bg-cream text-ink">
            Read Mert’s story
          </Link>
        </div>
      </div>
    </section>
  );
}
