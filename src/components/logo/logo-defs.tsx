import { fills, LOGO_HEIGHT, LOGO_WIDTH, layers, markGradient } from "./paths";

/**
 * The logo's artwork, defined once per page. Every logo on the page (header,
 * footer, splash) is a small `<use href="#sb-logo">`, so the path data is sent
 * only once and Client Components can show the logo without bundling it.
 */
export function LogoDefs() {
  return (
    <svg aria-hidden focusable="false" width="0" height="0" className="absolute size-0 overflow-hidden">
      <defs>
        <linearGradient
          id="sb-logo-mark-fill"
          gradientUnits="userSpaceOnUse"
          x1={markGradient.x1}
          y1={markGradient.y1}
          x2={markGradient.x2}
          y2={markGradient.y2}
        >
          {markGradient.stops.map(([offset, color]) => (
            <stop key={offset} offset={offset} stopColor={color} />
          ))}
        </linearGradient>
        {/* The splash's drawing outlines: brand blue across to brand red. */}
        <linearGradient id="sb-logo-stroke" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={LOGO_WIDTH} y2={LOGO_HEIGHT}>
          <stop offset="0" stopColor={fills.blue} />
          <stop offset="1" stopColor={fills.red} />
        </linearGradient>
        {/* Mark and wordmark are separate symbols (both in full-logo coordinates) so the
            header can show the mark alone and the splash can fade the wordmark on hand-off. */}
        <symbol id="sb-logo-mark" viewBox={`0 0 ${LOGO_WIDTH} ${LOGO_HEIGHT}`}>
          <path d={layers.mark} fill="url(#sb-logo-mark-fill)" fillRule="evenodd" />
        </symbol>
        <symbol id="sb-logo-word" viewBox={`0 0 ${LOGO_WIDTH} ${LOGO_HEIGHT}`}>
          <path d={layers.red} fill={fills.red} fillRule="evenodd" />
          <path d={layers.blue} fill={fills.blue} fillRule="evenodd" />
        </symbol>
        <symbol id="sb-logo" viewBox={`0 0 ${LOGO_WIDTH} ${LOGO_HEIGHT}`}>
          <use href="#sb-logo-mark" />
          <use href="#sb-logo-word" />
        </symbol>
      </defs>
    </svg>
  );
}
