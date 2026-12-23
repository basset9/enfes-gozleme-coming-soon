import { useCallback, useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { STORY } from "@/config/content";
import { photoMedia, storyVideo } from "@/config/media";
import { Photo } from "./Photo";

export function StoryVideo() {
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
      <div ref={boxRef} className="relative aspect-[4/3] overflow-hidden bg-ink md:aspect-video">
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
  );
}
