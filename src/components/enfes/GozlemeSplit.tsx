import { useEffect, useRef } from "react";
import gsap from "gsap";

import { MENU_SECTION } from "@/config/content";
import { MENU_INTRO } from "@/config/menu";
import { FULL_MOTION, REDUCED_MOTION, registerGsap } from "@/hooks/use-enfes-motion";

// A long folded gözleme seen from above, cut in a zig-zag into triangle pieces,
// the way it's served at the stall.
const X0 = 20;
const X1 = 380;
const Y0 = 95;
const Y1 = 205;
// The cut shapes reach a little past the bread so the filling at the edges stays visible.
const CY0 = Y0 - 14;
const CY1 = Y1 + 14;
const TOP = [20, 140, 260, 380];
const BOTTOM = [20, 80, 200, 320, 380];

const PIECES: [number, number][][] = [
  [
    [TOP[0]!, CY0],
    [BOTTOM[1]!, CY1],
    [BOTTOM[0]!, CY1],
  ],
  [
    [TOP[0]!, CY0],
    [TOP[1]!, CY0],
    [BOTTOM[1]!, CY1],
  ],
  [
    [TOP[1]!, CY0],
    [BOTTOM[2]!, CY1],
    [BOTTOM[1]!, CY1],
  ],
  [
    [TOP[1]!, CY0],
    [TOP[2]!, CY0],
    [BOTTOM[2]!, CY1],
  ],
  [
    [TOP[2]!, CY0],
    [BOTTOM[3]!, CY1],
    [BOTTOM[2]!, CY1],
  ],
  [
    [TOP[2]!, CY0],
    [TOP[3]!, CY0],
    [BOTTOM[3]!, CY1],
  ],
  [
    [TOP[3]!, CY0],
    [BOTTOM[4]!, CY1],
    [BOTTOM[3]!, CY1],
  ],
];

const centroid = (pts: [number, number][]) => [
  pts.reduce((a, p) => a + p[0], 0) / pts.length,
  pts.reduce((a, p) => a + p[1], 0) / pts.length,
];

// Stable pseudo-random numbers, so the server and the browser draw the same spots.
const rand = (n: number) => {
  const v = Math.sin(n * 12.9898) * 43758.5453;
  return v - Math.floor(v);
};

// Grill marks: dark toasted spots scattered over the top.
const SPOTS = Array.from({ length: 52 }, (_, i) => ({
  x: X0 + 16 + rand(i + 1) * (X1 - X0 - 32),
  y: Y0 + 14 + rand(i + 101) * (Y1 - Y0 - 28),
  rx: 3 + rand(i + 201) * 8,
  ry: 2 + rand(i + 301) * 4,
  rot: Math.round(rand(i + 401) * 180),
}));

// Filling peeking out along the folded edges: spinach and cheese.
const EDGE = Array.from({ length: 30 }, (_, i) => ({
  x: X0 + 18 + (i % 15) * 23 + rand(i + 501) * 8,
  top: i < 15,
  green: rand(i + 601) > 0.35,
}));

function GozlemeArt() {
  return (
    <>
      {EDGE.map((e, i) => (
        <ellipse
          key={`e${i}`}
          cx={e.x}
          cy={e.top ? Y0 + 3 : Y1 - 3}
          rx={10}
          ry={7}
          fill={e.green ? "oklch(0.55 0.14 145)" : "oklch(0.97 0.03 95)"}
        />
      ))}
      <rect
        x={X0}
        y={Y0 + 4}
        width={X1 - X0}
        height={Y1 - Y0 - 8}
        rx={22}
        fill="oklch(0.86 0.09 80)"
        stroke="var(--ink)"
        strokeWidth="2.5"
      />
      {/* fold line, a little lighter */}
      <rect
        x={X0 + 10}
        y={(Y0 + Y1) / 2 - 3}
        width={X1 - X0 - 20}
        height={6}
        rx={3}
        fill="oklch(0.92 0.06 85)"
      />
      {SPOTS.map((s, i) => (
        <ellipse
          key={`s${i}`}
          cx={s.x}
          cy={s.y}
          rx={s.rx}
          ry={s.ry}
          transform={`rotate(${s.rot} ${s.x} ${s.y})`}
          fill="oklch(0.42 0.07 55)"
          opacity={0.55 + (i % 3) * 0.12}
        />
      ))}
    </>
  );
}

// Juice drops: where each flies (in % of the lemon box) before falling, and its size.
const JUICE = [
  { x: -260, y: -140, size: 0.9 },
  { x: -180, y: -220, size: 0.6 },
  { x: -320, y: -60, size: 0.7 },
  { x: -120, y: -260, size: 0.5 },
  { x: -380, y: -180, size: 0.55 },
  { x: -220, y: -40, size: 0.8 },
  { x: -60, y: -200, size: 0.45 },
  { x: -300, y: -260, size: 0.5 },
  { x: -140, y: -120, size: 0.65 },
];

/**
 * Pinned scroll moment: the gözleme is cut into triangle pieces that slide apart,
 * then the menu line rises up between them.
 */
export function GozlemeSplit() {
  const ref = useRef<HTMLDivElement>(null);
  const plate = MENU_SECTION.plate;
  const usePhotos = plate.pieces.length > 0;
  const lemon = plate.pieces.find((p) => p.src.includes("lemon"));

  useEffect(() => {
    registerGsap();
    const el = ref.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    const apart = {
      x: (i: number) => {
        const c = centroid(PIECES[i]!);
        return (c[0]! - 200) * 0.85;
      },
      y: (i: number) => (i % 2 === 0 ? 85 : -85) + (i === 3 ? -20 : 0),
      rotate: (i: number) => [-28, 18, -12, 8, 14, -20, 30][i] ?? 0,
    };
    // Each piece moves straight out from the middle of the photo, sized to the box on screen.
    const photoApart = (box: HTMLElement) => ({
      x: (i: number) => {
        const p = plate.pieces[i];
        if (!p) return 0;
        const dx = p.cx - 50;
        const n = Math.hypot(dx, p.cy - 50) || 1;
        return (dx / n) * box.offsetWidth * 0.46;
      },
      y: (i: number) => {
        const p = plate.pieces[i];
        if (!p) return 0;
        const dy = p.cy - 50;
        const n = Math.hypot(p.cx - 50, dy) || 1;
        return (dy / n) * box.offsetHeight * 0.22;
      },
      rotate: (i: number) => [7, -9, -6, 5, -4, 8, 6, 22][i % 8] ?? 0,
    });
    mm.add(
      FULL_MOTION,
      () => {
        if (usePhotos) {
          const box = el.querySelector<HTMLElement>("[data-plate]");
          if (!box) return;
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: el,
              start: "top top",
              end: "+=160%",
              scrub: 0.6,
              pin: true,
              invalidateOnRefresh: true,
            },
          });
          // The lemon is squeezed and juice bursts out, before anything moves.
          tl.to(
            "[data-lemon]",
            {
              scaleX: 0.78,
              scaleY: 1.1,
              rotate: -6,
              transformOrigin: "60% 60%",
              duration: 0.18,
              ease: "power2.in",
            },
            0,
          )
            .to(
              "[data-lemon]",
              { scaleX: 1, scaleY: 1, duration: 0.2, ease: "elastic.out(1, 0.5)" },
              0.2,
            )
            .to(
              "[data-juice]",
              {
                opacity: 1,
                xPercent: (i: number) => JUICE[i]?.x ?? 0,
                yPercent: (i: number) => JUICE[i]?.y ?? 0,
                duration: 0.2,
                ease: "power2.out",
                stagger: 0.01,
              },
              0.1,
            )
            .to(
              "[data-juice]",
              {
                yPercent: "+=520",
                opacity: 0,
                duration: 0.35,
                ease: "power2.in",
                stagger: 0.015,
              },
              0.3,
            );
          tl.to("[data-plate-bg]", { opacity: 0, duration: 0.3, ease: "power1.in" }, 0.32)
            .to(
              gsap.utils.toArray<HTMLElement>("[data-photo-piece]", el),
              {
                ...photoApart(box),
                filter: "drop-shadow(6px 10px 12px rgba(40,25,10,0.35))",
                duration: 1,
                ease: "power2.inOut",
                stagger: 0.03,
              },
              0.32,
            )
            .from(
              "[data-plate-word]",
              {
                y: 60,
                opacity: 0,
                scale: 0.8,
                duration: 0.35,
                stagger: 0.18,
                ease: "back.out(1.6)",
              },
              ">-0.2",
            );
          return;
        }
        const pieces = gsap.utils.toArray<SVGGElement>("[data-piece]", el);
        const tl = gsap.timeline({
          scrollTrigger: { trigger: el, start: "top top", end: "+=140%", scrub: 0.6, pin: true },
        });
        tl.to("[data-cutlines]", { opacity: 1, duration: 0.25 })
          .to(pieces, { ...apart, duration: 1, ease: "power2.inOut" }, ">")
          .to("[data-cutlines]", { opacity: 0, duration: 0.2 }, "<")
          .from("[data-split-line]", { y: 80, opacity: 0, duration: 0.5 }, "-=0.3");
      },
      el,
    );
    // Reduced motion: no pin, just show the end state (pieces apart, line in the middle).
    mm.add(
      REDUCED_MOTION,
      () => {
        const box = el.querySelector<HTMLElement>("[data-plate]");
        if (usePhotos && box) {
          gsap.set("[data-plate-bg]", { opacity: 0 });
          gsap.set(gsap.utils.toArray<HTMLElement>("[data-photo-piece]", el), photoApart(box));
        } else {
          gsap.set(gsap.utils.toArray<SVGGElement>("[data-piece]", el), apart);
        }
      },
      el,
    );
    return () => mm.revert();
  }, [plate, usePhotos]);

  return (
    <div ref={ref} className="relative flex h-[100svh] items-center justify-center overflow-hidden">
      {usePhotos ? (
        <div
          data-plate
          className="relative h-auto w-[min(78vw,60svh)]"
          style={{ aspectRatio: plate.ratio }}
        >
          <img
            data-plate-bg
            src={`/images/${plate.base.src}`}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="absolute h-auto"
            style={{
              left: `${plate.base.left}%`,
              top: `${plate.base.top}%`,
              width: `${plate.base.width}%`,
            }}
          />
          <span className="sr-only">
            Cheese and spinach gözleme cut into pieces, with a lemon wedge
          </span>
          {plate.pieces.map((p) => (
            <img
              key={p.src}
              data-photo-piece
              data-lemon={p.src.includes("lemon") ? "" : undefined}
              src={`/images/${p.src}`}
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              className="absolute h-auto"
              style={{ left: `${p.left}%`, top: `${p.top}%`, width: `${p.width}%` }}
            />
          ))}
          {/* Lemon juice: drops burst from the squeezed lemon and fall over the gözleme */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute h-[10%] w-[10%] overflow-visible"
            style={{ left: `${lemon ? lemon.cx - 5 : 70}%`, top: `${lemon ? lemon.cy - 5 : 35}%` }}
            viewBox="0 0 100 100"
          >
            {JUICE.map((d, i) => (
              <g key={i} data-juice style={{ opacity: 0 }}>
                <path
                  d="M50 20 C60 38 68 50 68 62 A18 18 0 0 1 32 62 C32 50 40 38 50 20 Z"
                  fill="oklch(0.92 0.15 100 / 0.85)"
                  stroke="oklch(0.78 0.15 90)"
                  strokeWidth="2"
                  transform={`scale(${d.size})`}
                  style={{ transformOrigin: "50px 50px" }}
                />
                <circle
                  cx="44"
                  cy="58"
                  r="4"
                  fill="white"
                  opacity="0.8"
                  transform={`scale(${d.size})`}
                  style={{ transformOrigin: "50px 50px" }}
                />
              </g>
            ))}
          </svg>
          <p className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2 text-center">
            {plate.words.map((w) => (
              <span key={w.text} data-plate-word className="block">
                <span
                  className={
                    w.style === "script"
                      ? "font-script block text-6xl text-coral md:text-8xl"
                      : "font-display block whitespace-nowrap text-4xl text-ink md:text-6xl"
                  }
                >
                  {w.text}
                </span>
                {w.note && (
                  <span className="mt-1 block text-sm font-semibold uppercase tracking-[0.2em] text-ink/60">
                    {w.note}
                  </span>
                )}
              </span>
            ))}
          </p>
        </div>
      ) : (
        <svg
          viewBox="0 0 400 300"
          className="h-auto w-[min(92vw,760px)] overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <clipPath id="gozleme-bread">
              <rect x={X0} y={Y0 + 4} width={X1 - X0} height={Y1 - Y0 - 8} rx={22} />
            </clipPath>
            {PIECES.map((pts, i) => (
              <clipPath key={i} id={`gozleme-piece-${i}`}>
                <polygon points={pts.map((p) => p.join(",")).join(" ")} />
              </clipPath>
            ))}
          </defs>
          {PIECES.map((pts, i) => {
            const c = centroid(pts);
            return (
              <g
                key={i}
                data-piece
                style={{ transformOrigin: `${c[0]}px ${c[1]}px`, transformBox: "view-box" }}
              >
                <g clipPath={`url(#gozleme-piece-${i})`}>
                  <GozlemeArt />
                </g>
                <g clipPath="url(#gozleme-bread)">
                  <polygon
                    points={pts.map((p) => p.join(",")).join(" ")}
                    fill="none"
                    stroke="var(--ink)"
                    strokeWidth="2"
                    strokeLinejoin="round"
                    opacity="0.7"
                  />
                </g>
              </g>
            );
          })}
          <g
            data-cutlines
            opacity="0"
            stroke="var(--coral)"
            strokeWidth="3"
            strokeDasharray="6 6"
            strokeLinecap="round"
          >
            {[1, 2, 3, 4, 5, 6].map((k) => {
              const pts = PIECES[k]!;
              return <line key={k} x1={pts[0]![0]} y1={Y0 - 6} x2={pts[2]![0]} y2={Y1 + 6} />;
            })}
          </g>
        </svg>
      )}
      {!usePhotos && (
        <p
          data-split-line
          className="font-display absolute left-1/2 top-1/2 w-[min(80vw,560px)] -translate-x-1/2 -translate-y-1/2 text-center text-2xl text-ink md:text-4xl"
        >
          {MENU_INTRO}
        </p>
      )}
    </div>
  );
}
