import { cn } from "@/lib/utils";

type HeadingProps = {
  kicker: string;
  /** Use "\n" for a line break. The last word sits on a highlighter stroke. */
  text: string;
  tone?: "dark" | "light";
  align?: "center" | "left";
  highlight?: "coral" | "cream" | "sun";
  /** Kicker colour. Coral by default; cream on coral backgrounds. */
  kickerTone?: "coral" | "cream";
  className?: string;
  id?: string;
};

const HIGHLIGHT = {
  coral: "var(--coral)",
  cream: "var(--cream)",
  sun: "var(--sun)",
};

export function Heading({
  kicker,
  text,
  tone = "dark",
  align = "center",
  highlight = "sun",
  kickerTone = "coral",
  className,
  id,
}: HeadingProps) {
  const lines = text.split("\n");
  return (
    <div
      data-reveal
      className={cn("relative z-10", align === "center" ? "text-center" : "text-left", className)}
    >
      <p
        className={cn(
          "font-script text-3xl md:text-4xl",
          kickerTone === "cream" ? "text-cream" : "text-coral",
        )}
      >
        {kicker}
      </p>
      <h2
        id={id}
        className={cn(
          "font-display mt-1 text-4xl sm:text-5xl md:text-6xl lg:text-7xl",
          tone === "light" ? "text-white" : "text-ink",
        )}
      >
        {lines.map((line, li) => {
          const words = line.split(" ");
          const isLastLine = li === lines.length - 1;
          const last = words.pop();
          return (
            <span key={li} className="block">
              {words.join(" ")}
              {words.length > 0 && " "}
              {isLastLine ? (
                <span className="relative inline-block">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 200 40"
                    preserveAspectRatio="none"
                    className="absolute -left-[4%] bottom-[0.02em] -z-10 h-[0.45em] w-[108%]"
                  >
                    <path
                      d="M4 26 C40 14 80 30 120 20 S180 14 196 22 L194 36 C150 30 110 40 70 34 S20 38 6 36 Z"
                      fill={HIGHLIGHT[highlight]}
                    />
                  </svg>
                  {last}
                </span>
              ) : (
                last
              )}
            </span>
          );
        })}
      </h2>
    </div>
  );
}
