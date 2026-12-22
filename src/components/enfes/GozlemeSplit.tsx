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

/**
 * Pinned scroll moment: the gözleme is cut into triangle pieces that slide apart,
 * then the menu line rises up between them.
 */
export function GozlemeSplit() {
  const ref = useRef<HTMLDivElement>(null);
  const photoPieces = MENU_SECTION.splitPieces;
  const usePhotos = photoPieces.length > 0;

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
    const photoApart = {
      xPercent: (i: number) => photoPieces[i]?.apart.xPercent ?? 0,
      yPercent: (i: number) => photoPieces[i]?.apart.yPercent ?? 0,
      rotate: (i: number) => photoPieces[i]?.apart.rotate ?? 0,
    };
    mm.add(
      FULL_MOTION,
      () => {
        if (usePhotos) {
          const tl = gsap.timeline({
            scrollTrigger: { trigger: el, start: "top top", end: "+=140%", scrub: 0.6, pin: true },
          });
          tl.to(gsap.utils.toArray<HTMLElement>("[data-photo-piece]", el), {
            ...photoApart,
            duration: 1,
            ease: "power2.inOut",
          }).from("[data-split-line]", { y: 80, opacity: 0, duration: 0.5 }, "-=0.3");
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
        if (usePhotos) {
          gsap.set(gsap.utils.toArray<HTMLElement>("[data-photo-piece]", el), photoApart);
        } else {
          gsap.set(gsap.utils.toArray<SVGGElement>("[data-piece]", el), apart);
        }
      },
      el,
    );
    return () => mm.revert();
  }, [photoPieces, usePhotos]);

  return (
    <div ref={ref} className="relative flex h-[100svh] items-center justify-center overflow-hidden">
      {usePhotos ? (
        <div
          className="relative w-[min(86vw,820px)]"
          style={{ aspectRatio: MENU_SECTION.splitPiecesRatio }}
          aria-hidden="true"
        >
          {photoPieces.map((p) => (
            <img
              key={p.src}
              data-photo-piece
              src={`/images/${p.src}`}
              alt=""
              loading="lazy"
              decoding="async"
              className="absolute h-auto"
              style={{ left: `${p.left}%`, top: `${p.top}%`, width: `${p.width}%` }}
            />
          ))}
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
      <p
        data-split-line
        className="font-display absolute left-1/2 top-1/2 w-[min(80vw,560px)] -translate-x-1/2 -translate-y-1/2 text-center text-2xl text-ink md:text-4xl"
      >
        {MENU_INTRO}
      </p>
    </div>
  );
}
