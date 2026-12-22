/** Wavy "dripping" divider. `from` is the colour of the section above, `to` the one below. */
export function Drip({ from, to, flip = false }: { from: string; to: string; flip?: boolean }) {
  return (
    <div aria-hidden="true" className="relative -mt-px leading-[0]" style={{ background: to }}>
      <svg
        viewBox="0 0 1440 110"
        preserveAspectRatio="none"
        className="block h-[60px] w-full md:h-[110px]"
        style={flip ? { transform: "scaleX(-1)" } : undefined}
      >
        <path
          fill={from}
          d="M0 0 H1440 V38 C1410 38 1404 52 1396 74 C1388 96 1364 96 1358 74 C1352 52 1340 40 1300 40 C1250 40 1240 50 1232 60 C1222 72 1204 72 1198 58 C1190 42 1170 40 1120 40 C1060 40 1050 56 1044 84 C1038 108 1012 108 1006 84 C1000 58 990 42 930 42 C870 42 860 48 852 58 C844 68 826 68 820 56 C812 42 790 38 740 38 C690 38 680 54 674 78 C668 100 642 100 636 78 C630 54 620 40 560 40 C500 40 490 48 482 62 C474 76 456 76 450 62 C442 46 420 38 370 38 C320 38 308 52 302 72 C296 92 270 92 264 72 C258 52 246 40 196 40 C150 40 140 48 132 60 C124 72 106 72 100 58 C92 42 70 38 40 38 C20 38 8 40 0 42 Z"
        />
      </svg>
    </div>
  );
}
