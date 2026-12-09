import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { LOGO_HEIGHT, LOGO_WIDTH } from "@/components/logo/paths";
import { routing } from "@/i18n/routing";

/** Rendered once per locale at build time: the card is identical for every page and request. */
export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const alt = "Shriji Biomed: Scientific Excellence. Regulatory Confidence. Trusted Expertise.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Cached: an uncached async file read would stop prerendering and re-render the card per request.
async function logoDataUrl() {
  "use cache";
  const logo = await readFile(path.join(process.cwd(), "public/brand/logo.png"));
  return `data:image/png;base64,${logo.toString("base64")}`;
}

/** Share card for every page: the logo on the site's background with the tagline. */
export default async function OpengraphImage() {
  const src = await logoDataUrl();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 48,
          background: "#fafafa",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse renders plain <img> */}
        <img src={src} width={600} height={Math.round((600 * LOGO_HEIGHT) / LOGO_WIDTH)} alt="" />
        <div
          style={{
            display: "flex",
            fontSize: 34,
            letterSpacing: "-0.02em",
            backgroundImage: "linear-gradient(90deg, #054cab, #d8060d)",
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          Scientific Excellence. Regulatory Confidence. Trusted Expertise.
        </div>
      </div>
    ),
    size,
  );
}
