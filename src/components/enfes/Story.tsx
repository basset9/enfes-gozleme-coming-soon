import { useCallback, useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { Link } from "@tanstack/react-router";

import { STORY } from "@/config/content";
import { photoMedia, storyVideo } from "@/config/media";

import { DoodleField } from "./Doodle";
import { Heading } from "./Heading";
import { Photo } from "./Photo";

export function Story() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [inView, setInView] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(true);

  // Fetch only when visible, then pause off-screen without losing the loaded clip.
  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        const visible = !!entry?.isIntersecting && entry.intersectionRatio >= 0.15;
        setInView(visible);
        if (visible) setLoaded(true);
      },
      { threshold: 0.15 },
    );
    io.observe(box);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  const tryAutoplay = useCallback(() => {
    const video = videoRef.current;
    if (!video || !loaded || !inView || userPaused || reducedMotion || document.hidden) return;
    // Set both the native properties and attributes before asking mobile browsers to play.
    video.defaultMuted = true;
    video.muted = true;
    video.setAttribute("muted", "");
    video.setAttribute("playsinline", "");
    void video.play().catch(() => setPlaying(false));
  }, [inView, loaded, userPaused, reducedMotion]);

  useEffect(() => {
    if (inView && !userPaused && !reducedMotion && !document.hidden) tryAutoplay();
    else videoRef.current?.pause();
  }, [inView, userPaused, reducedMotion, tryAutoplay]);

  useEffect(() => {
    const visibility = () => {
      if (document.hidden) videoRef.current?.pause();
      else tryAutoplay();
    };
    // A trusted touch can unlock playback if the browser rejected the initial request.
    const retry = () => { if (videoRef.current?.paused) tryAutoplay(); };
    document.addEventListener("visibilitychange", visibility);
    document.addEventListener("touchend", retry, { passive: true });
    return () => {
      document.removeEventListener("visibilitychange", visibility);
      document.removeEventListener("touchend", retry);
    };
  }, [tryAutoplay]);

  const toggle = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      setUserPaused(false);
      v.muted = true;
      void v.play().catch(() => setPlaying(false));
    } else {
      setUserPaused(true);
      v.pause();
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
          <Link data-reveal to="/our-story" className="pill mt-8 bg-cream text-ink">
            Read Mert’s story
          </Link>
        </div>
      </div>
      <div ref={boxRef} className="relative min-h-[420px] overflow-hidden bg-ink md:min-h-[640px]">
        {videoFailed ? (
          <Photo
            slot={STORY.poster}
            alt="Gözleme cooking on the hot plate"
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          <video
            ref={videoRef}
            className="absolute inset-0 h-full w-full object-cover"
            {...(loaded ? { src: storyVideo } : {})}
            poster={photoMedia(STORY.poster).src}
            autoPlay={!reducedMotion && !userPaused && inView}
            muted
            loop
            playsInline
            preload="none"
            onError={() => setVideoFailed(true)}
            onLoadedData={tryAutoplay}
            onCanPlay={tryAutoplay}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            aria-label="Mert cooking gözleme on the sac"
          />
        )}
        {!videoFailed && loaded && (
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
