import type { CSSProperties } from "react";
import { contours, LOGO_HEIGHT, LOGO_WIDTH, type LogoPart } from "@/components/logo/paths";
import { SplashController } from "./controller";

/**
 * When each part of the logo draws (ms from first paint). `spread` staggers the
 * outlines inside a part, in the order the trace script sorted them: the cross
 * largest outline first, the rat and every word left to right. Parts overlap
 * so the drawing reads as one continuous motion; all outlines finish by
 * ~2.5s (LINES_DONE_AT in ./controller.tsx).
 */
const timing: Record<LogoPart, { start: number; spread: number; dur: number }> = {
  cross: { start: 150, spread: 300, dur: 1300 },
  rat: { start: 500, spread: 700, dur: 900 },
  shriji: { start: 600, spread: 520, dur: 1000 },
  biomed: { start: 800, spread: 600, dur: 1000 },
  tagline: { start: 1150, spread: 600, dur: 750 },
};

/**
 * Loading splash: outlines trace every part of the logo, the artwork fills in
 * behind them, a sheen passes once, then the logo glides into the header. If
 * something holds the splash when the animation ends, a loading line runs
 * under the logo until it is released. Pure CSS from first paint (see
 * `.splash` in globals.css); the controller only handles waiting, the hand-off
 * and skipping.
 *
 * Fill, sheen and outlines are separate layers so the fade, sheen and glide
 * run on the compositor and only the thin outlines repaint while drawing.
 */
export function Splash() {
  const viewBox = `0 0 ${LOGO_WIDTH} ${LOGO_HEIGHT}`;
  return (
    <div className="splash" aria-hidden>
      <div className="splash__bg" />
      <div className="splash__stage">
        {/* The header shows the full logo, so the hand-off glides the whole logo onto it (no
            data-mark: the controller then lands the full box). */}
        <div className="splash__logo" style={{ aspectRatio: `${LOGO_WIDTH} / ${LOGO_HEIGHT}` }}>
          <svg className="splash__fill" viewBox={viewBox}>
            <use href="#sb-logo-mark" width={LOGO_WIDTH} height={LOGO_HEIGHT} />
            <use href="#sb-logo-word" width={LOGO_WIDTH} height={LOGO_HEIGHT} />
          </svg>
          <div className="splash__sheen" />
          <svg className="splash__lines" viewBox={viewBox}>
            {contours.map(({ d, part, at }, i) => {
              const t = timing[part];
              return (
                <path
                  key={i}
                  d={d}
                  pathLength={1}
                  style={{ "--d": `${Math.round(t.start + at * t.spread)}ms`, "--t": `${t.dur}ms` } as CSSProperties}
                />
              );
            })}
          </svg>
        </div>
        {/* Shown only if something still holds the splash once the animation has played. */}
        <div className="splash__wait" />
      </div>
      <SplashController />
    </div>
  );
}
