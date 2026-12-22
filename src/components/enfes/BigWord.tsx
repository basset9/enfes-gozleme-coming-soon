import { cn } from "@/lib/utils";

/** The huge faint word behind a section. It slides sideways a little on scroll. */
export function BigWord({
  word,
  className,
  color,
}: {
  word: string;
  className?: string;
  color: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-x-0 overflow-hidden", className)}
    >
      <div data-bigword className="big-word relative" style={{ color }}>
        {word}
      </div>
    </div>
  );
}
