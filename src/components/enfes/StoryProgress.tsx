import { useEffect, useRef, useState } from "react";

import { FOUNDER_STORY } from "@/config/founder";

export function StoryProgress() {
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState<string | null>(null);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const article = document.getElementById("top");
    if (!article) return;
    let frame = 0;
    const update = () => {
      const rect = article.getBoundingClientRect();
      const distance = rect.height - window.innerHeight;
      setProgress(distance > 0 ? Math.round(Math.min(1, Math.max(0, -rect.top / distance)) * 100) : 100);
      const readingLine = (barRef.current?.getBoundingClientRect().bottom ?? 180) + 64;
      let current: string | null = null;
      for (const chapter of FOUNDER_STORY.chapters) {
        const section = document.getElementById(`chapter-${chapter.number}`);
        if (section && section.getBoundingClientRect().top <= readingLine) current = chapter.number;
      }
      // A tall screen can show the ending before the final chapter reaches the reading line.
      if (rect.bottom <= window.innerHeight) current = FOUNDER_STORY.chapters.at(-1)?.number ?? current;
      setActive(current);
    };
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    const observer = new ResizeObserver(schedule);
    observer.observe(article);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    update();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  const current = FOUNDER_STORY.chapters.find((chapter) => chapter.number === active);

  return (
    <div ref={barRef} className="fixed inset-x-3 top-[5.5rem] z-40 mx-auto max-w-3xl overflow-hidden rounded-2xl border-2 border-ink bg-cream-light shadow-sm md:top-24">
      <div className="flex items-center justify-between gap-3 px-4 pt-2">
        <p className="min-w-0 truncate text-xs font-semibold text-ink">{current ? current.title : "Mert’s story"}</p>
        <span className="shrink-0 text-xs font-bold tabular-nums text-coral-dark" aria-hidden="true">{progress}% read</span>
      </div>
      <nav aria-label="Reading chapters" className="flex items-center justify-between gap-2 px-4 py-2">
        <span className="text-xs font-semibold text-ink/70">Chapters</span>
        {FOUNDER_STORY.chapters.map((chapter) => (
          <a
            key={chapter.number}
            href={`#chapter-${chapter.number}`}
            aria-label={`Chapter ${chapter.number}: ${chapter.title}`}
            aria-current={active === chapter.number ? "location" : undefined}
            title={chapter.title}
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-xs font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${active === chapter.number ? "border-coral bg-coral text-white" : "border-ink/20 bg-cream text-ink hover:border-coral hover:bg-coral hover:text-white"}`}
          >
            {chapter.number}
          </a>
        ))}
      </nav>
      <div role="progressbar" aria-label="Story reading progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress} className="h-1 bg-ink/10">
        <div className="h-full origin-left bg-coral" style={{ transform: `scaleX(${progress / 100})` }} />
      </div>
    </div>
  );
}