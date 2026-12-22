import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

import { STORY } from "@/config/content";

import { DoodleField } from "./Doodle";
import { Heading } from "./Heading";
import { Photo } from "./Photo";

export function Story() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(true);
  const [videoFailed, setVideoFailed] = useState(false);
  const [inView, setInView] = useState(false);

  // Lazy-load: only attach the video source once the panel is near the viewport.
  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { rootMargin: "300px" },
    );
    io.observe(box);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      videoRef.current?.pause();
      setPlaying(false);
    }
  }, [inView]);

  const toggle = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      void v.play();
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  return (
    <section
      id="story"
      aria-labelledby="story-heading"
      className="grid bg-cream-light md:grid-cols-2"
    >
      <div className="relative flex items-center overflow-hidden bg-coral px-6 py-20 text-white md:px-14 md:py-28">
        <DoodleField
          className="text-white/30"
          items={[
            { name: "tea", className: "right-6 top-8 h-20 w-20", speed: 0.4, rotate: 12 },
            { name: "spinach", className: "bottom-10 left-6 h-16 w-16", speed: 0.6, rotate: -20 },
          ]}
        />
        <div className="relative max-w-lg">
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
          <a data-reveal href="#menu" className="pill mt-8 bg-cream text-ink">
            See the menu
          </a>
        </div>
      </div>
      <div ref={boxRef} className="relative min-h-[420px] overflow-hidden bg-ink md:min-h-[640px]">
        {videoFailed || !inView ? (
          <Photo
            slot={STORY.poster}
            alt="Gözleme cooking on the hot plate"
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          <video
            ref={videoRef}
            className="absolute inset-0 h-full w-full object-cover"
            src={STORY.video}
            poster={`/images/${STORY.poster}`}
            autoPlay
            muted
            loop
            playsInline
            preload="none"
            onError={() => setVideoFailed(true)}
            aria-label="Mert cooking gözleme on the sac"
          />
        )}
        {!videoFailed && inView && (
          <button
            type="button"
            onClick={toggle}
            aria-label={playing ? "Pause video" : "Play video"}
            className="round-btn absolute bottom-5 right-5 h-12 w-12 bg-cream text-ink"
          >
            {playing ? <Pause size={18} /> : <Play size={18} />}
          </button>
        )}
      </div>
    </section>
  );
}
