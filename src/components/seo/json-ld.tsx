import { Suspense } from "react";
import { requestOrigin } from "@/lib/origin";

type Build = (origin: string) => object | object[];

/**
 * Structured data for the current page. It reads the request origin, so it is
 * rendered at request time inside Suspense while the rest of the page prerenders.
 */
export function JsonLd({ build }: { build: Build }) {
  return (
    <Suspense>
      <JsonLdScript build={build} />
    </Suspense>
  );
}

async function JsonLdScript({ build }: { build: Build }) {
  const data = build(await requestOrigin());
  // `<` is escaped so content can never close the script tag.
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
