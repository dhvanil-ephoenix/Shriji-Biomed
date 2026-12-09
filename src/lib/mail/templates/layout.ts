// Email layout matching the website: #fafafa page, white rounded card with a hairline
// (no decorative top bar), grey pill tags like the site's card tags, Inter-like type,
// ink #202020 / muted #666, hairlines #dedede, brand red only on quote rules, and a
// footer card like the site footer. Tables + inline styles only, so it renders in
// Gmail, Outlook and Apple Mail. Visitor input must be escaped (./escape) before it
// reaches any helper here. Every link has target="_blank" so it opens in a new tab
// (webmail and the preview page frame the email).
import { PAGES, site } from "@/config/site";
import type messages from "../../../../messages/en.json";
import { esc, fill } from "../escape";

export type EmailCopy = (typeof messages)["Emails"];

const FONT = "Inter,-apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";
const INK = "#202020";
const MUTED = "#666666";
const LINE = "#dedede";
const BRAND_RED = "#d8060d";

/** Agency credit with UTM tags (same campaign as the site footer, medium = email). */
const CREDIT_URL =
  "https://ephoenixsolutions.com/?utm_source=shrijibiomed&utm_medium=email&utm_campaign=client_site_credit&utm_content=email_footer";

// --- Building blocks (arguments are trusted/escaped HTML) ------------------------------

/** Grey pill tag, like the site's card tags ("GLP", "Toxicology"…). */
export const eyebrow = (text: string) =>
  `<p style="margin:0 0 18px;"><span style="display:inline-block;padding:6px 14px;border-radius:999px;background:#efefef;font:400 13px/18px ${FONT};color:${INK};">${text}</span></p>`;

export const heading = (text: string) =>
  `<h1 style="margin:0 0 16px;font:400 26px/32px ${FONT};letter-spacing:-0.02em;color:${INK};">${text}</h1>`;

export const para = (text: string, color = INK) =>
  `<p style="margin:0 0 16px;font:400 15px/24px ${FONT};color:${color};">${text}</p>`;

/** Dark pill button, as on the site (bulletproof: the whole cell is the link background). */
export const button = (href: string, label: string) => `
<table role="presentation" cellpadding="0" cellspacing="0" style="margin:8px 0 8px;"><tr>
  <td style="border-radius:999px;background:${INK};">
    <a target="_blank" rel="noopener" href="${esc(href)}" style="display:inline-block;padding:12px 22px;font:500 14px/20px ${FONT};color:#ffffff;text-decoration:none;border-radius:999px;">${label} &#8599;</a>
  </td>
</tr></table>`;

/** Label / value rows with hairlines, like the site's accordion rows. */
export const detailRows = (rows: [string, string][]) => `
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:8px 0 24px;border-top:1px solid ${LINE};">
${rows
  .map(
    ([label, value]) => `<tr>
  <td valign="top" style="width:38%;padding:12px 12px 12px 0;border-bottom:1px solid ${LINE};font:400 13px/20px ${FONT};color:${MUTED};">${label}</td>
  <td valign="top" style="padding:12px 0;border-bottom:1px solid ${LINE};font:400 15px/22px ${FONT};color:${INK};word-break:break-word;">${value}</td>
</tr>`,
  )
  .join("")}
</table>`;

/** Quoted block with the brand-red rule (message copy, leader quote). */
export const quote = (html: string, by?: string) => `
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:8px 0 24px;"><tr>
  <td style="border-left:3px solid ${BRAND_RED};padding:4px 0 4px 18px;font:400 15px/24px ${FONT};color:${INK};">
    ${html}${by ? `<br><span style="font-size:13px;color:${MUTED};">${by}</span>` : ""}
  </td>
</tr></table>`;

// --- Page ---------------------------------------------------------------------------------

export function emailLayout({
  title,
  preheader,
  body,
  origin,
  logoSrc,
  copy,
}: {
  title: string;
  preheader: string;
  body: string;
  origin: string;
  /** `cid:...` when sending, an https URL in the preview. */
  logoSrc: string;
  copy: EmailCopy;
}) {
  const link = (path: string, label: string) =>
    `<a target="_blank" rel="noopener" href="${esc(origin + path)}" style="color:${INK};text-decoration:none;">${esc(label)}</a>`;
  const links = (["services", "expertise", "industries", "about", "contact"] as const)
    .map((k) => link(PAGES[k], copy.links[k]))
    .join(`<span style="color:${LINE};">&nbsp;&nbsp;&bull;&nbsp;&nbsp;</span>`);

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light">
<meta name="supported-color-schemes" content="light">
<title>${title}</title>
</head>
<body style="margin:0;padding:0;background:#fafafa;-webkit-text-size-adjust:100%;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">${preheader}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#fafafa;">
<tr><td align="center" style="padding:32px 12px;">
  <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;">

    <tr><td align="center" style="padding:0 0 24px;">
      <a target="_blank" rel="noopener" href="${esc(origin)}/"><img src="${esc(logoSrc)}" width="150" height="50" alt="Shriji Biomed: Serving Excellence" style="display:block;width:150px;height:auto;border:0;"></a>
    </td></tr>

    <tr><td style="background:#ffffff;border:1px solid ${LINE};border-radius:24px;overflow:hidden;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
        <td style="padding:36px 36px 28px;">${body}</td>
      </tr></table>
    </td></tr>

    <tr><td style="padding:20px 0 0;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f5f5f5;border-radius:24px;"><tr>
        <td style="padding:28px 32px;">
          <p style="margin:0 0 14px;font:400 18px/26px ${FONT};letter-spacing:-0.01em;color:${INK};">${esc(copy.footerTagline)}</p>
          <p style="margin:0 0 14px;font:400 13px/22px ${FONT};color:${MUTED};">
            ${esc(site.address.street)}, ${esc(site.address.locality)} ${esc(site.address.postalCode)}<br>
            <a target="_blank" rel="noopener" href="mailto:${site.email}" style="color:${MUTED};text-decoration:none;">${site.email}</a>
            &nbsp;&bull;&nbsp;
            <a target="_blank" rel="noopener" href="${site.phoneHref}" style="color:${MUTED};text-decoration:none;">${site.phone}</a>
          </p>
          <p style="margin:0;font:400 13px/22px ${FONT};">${links}</p>
        </td>
      </tr></table>
    </td></tr>

    <tr><td style="padding:16px 8px 0;font:400 12px/20px ${FONT};color:${MUTED};">
      ${esc(fill(copy.copyright, { year: String(new Date().getFullYear()) }))}
      &nbsp;&bull;&nbsp; ${esc(copy.credit)} <a target="_blank" rel="noopener" href="${CREDIT_URL}" style="color:${INK};text-decoration:none;">ePhoenix</a>
    </td></tr>

  </table>
</td></tr>
</table>
</body>
</html>`;
}

/** Plain-text footer for the text/plain part. */
export const textFooter = (origin: string, copy: EmailCopy) =>
  [
    "--",
    copy.footerTagline,
    `${site.address.street}, ${site.address.locality} ${site.address.postalCode}`,
    `${site.email} · ${site.phone}`,
    `${origin}/`,
  ].join("\n");
