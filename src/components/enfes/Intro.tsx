import { INTRO } from "@/config/content";
import { Doodle } from "./Doodle";
import { StoryVideo } from "./StoryVideo";

export function Intro() {
  return (
    <section id="intro" aria-labelledby="intro-heading" className="relative overflow-hidden bg-cream-light px-6 pb-16 pt-8 md:pb-24 md:pt-12">
      <div className="mx-auto max-w-4xl">
        <div className="card-24 border-2 border-ink bg-cream p-2 shadow-[6px_6px_0_var(--ink)] md:p-3">
          <div className="overflow-hidden rounded-[18px] border border-ink/20"><StoryVideo /></div>
          <div className="px-4 py-6 text-center md:py-8">
            <div aria-hidden="true" className="mb-3 flex items-center justify-center gap-4 text-coral-dark"><span className="h-px w-12 bg-coral-dark/40" /><Doodle name="rollingPin" className="h-8 w-8" /><span className="h-px w-12 bg-coral-dark/40" /></div>
            <h2 id="intro-heading" lang="tr" className="font-script text-3xl leading-tight text-coral-dark md:text-5xl">{INTRO.turkish}</h2>
            <p lang="en" className="mt-3 text-sm font-medium text-ink/80 md:text-base">{INTRO.english}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
