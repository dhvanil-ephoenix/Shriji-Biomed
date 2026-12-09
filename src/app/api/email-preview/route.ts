import { getMessages } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { esc } from "@/lib/mail/escape";
import { buildEnquiryEmails } from "@/lib/mail/templates/enquiry-emails";
import { requestOrigin } from "@/lib/origin";
import type { EmailCopy } from "@/lib/mail/templates/layout";

const SAMPLE = {
  name: "Priya Shah",
  email: "priya.shah@example.com",
  organization: "Example Pharma Pvt. Ltd.",
  phone: "+91 98765 43210",
  service: "Permitted Daily Exposure (PDE) Assessment",
  message:
    "Hello,\nWe need PDE assessments for three APIs for our multi-product facility.\nCould you share your approach, timelines and an indicative quote?\n\nThanks,\nPriya",
};

const html = (body: string, status = 200) => new Response(body, { status, headers: { "content-type": "text/html; charset=utf-8" } });

/**
 * Dev-only preview of the contact-form emails with sample data:
 *   /api/email-preview            both, side by side
 *   /api/email-preview?t=admin    admin notification, full size
 *   /api/email-preview?t=client   client thank-you, full size
 * The logo loads from the site here; real sends attach it inline.
 */
export async function GET(request: Request) {
  if (process.env.NODE_ENV !== "development") return html("Not found", 404);

  const url = new URL(request.url);
  // The public host (e.g. a tunnel), not Next's internal request URL, so the logo and links work when shared.
  const origin = await requestOrigin();
  const copy = (await getMessages({ locale: routing.defaultLocale })).Emails as EmailCopy;
  const emails = buildEnquiryEmails(SAMPLE, {
    origin,
    logoSrc: `${origin}/brand/logo.png`,
    copy,
    submittedAt: new Date(),
  });

  const only = url.searchParams.get("t");
  if (only === "admin" || only === "client") return html(emails[only].html);

  const frame = (key: "admin" | "client", label: string) => `
    <section>
      <p class="label">${label} · <a href="?t=${key}" target="_blank">open full size</a></p>
      <p class="subject">Subject: <strong>${esc(emails[key].subject)}</strong></p>
      <iframe title="${label}" srcdoc="${esc(emails[key].html)}"></iframe>
    </section>`;

  return html(`<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Email preview · Shriji Biomed</title>
<style>
  body{margin:0;padding:24px;background:#e9ecee;font:14px/1.5 Inter,Arial,sans-serif;color:#202020}
  h1{margin:0 0 4px;font-weight:500;font-size:18px} .note{margin:0 0 20px;color:#666}
  main{display:grid;grid-template-columns:repeat(auto-fit,minmax(420px,1fr));gap:24px}
  .label{margin:0;color:#666} .subject{margin:2px 0 8px}
  iframe{width:100%;height:1500px;border:1px solid #dedede;border-radius:12px;background:#fafafa}
</style></head><body>
<h1>Contact form emails</h1>
<p class="note">Development preview with sample data. Real emails attach the logo inline and include a plain-text version.</p>
<main>${frame("admin", "Admin notification → shrijibiovet@gmail.com")}${frame("client", "Thank-you → visitor")}</main>
</body></html>`);
}
