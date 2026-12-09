// The two contact-form emails: the admin notification and the client thank-you.
// Shared by the server action (real sends) and the dev preview page.
import { PAGES } from "@/config/site";
import { esc, escLines, fill, oneLine } from "../escape";
import { button, detailRows, emailLayout, eyebrow, heading, para, quote, textFooter, type EmailCopy } from "./layout";

export type Enquiry = {
  name: string;
  email: string;
  organization?: string;
  phone?: string;
  service?: string;
  message: string;
};

export type BuiltEmail = { subject: string; html: string; text: string };

type Options = { origin: string; logoSrc: string; copy: EmailCopy; submittedAt: Date };

const ist = (d: Date) =>
  `${new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" }).format(d)} IST`;

export function buildEnquiryEmails(e: Enquiry, { origin, logoSrc, copy, submittedAt }: Options) {
  const f = copy.fields;
  const name = oneLine(e.name);
  const service = oneLine(e.service || f.generalEnquiry);
  const or = (v?: string) => (v ? esc(v) : `<span style="color:#999999;">${esc(f.notProvided)}</span>`);

  // --- Admin notification ---------------------------------------------------------------
  const a = copy.admin;
  const adminSubject = oneLine(fill(a.subject, { name, service }));
  const adminBody = [
    eyebrow(esc(a.eyebrow)),
    heading(esc(fill(a.title, { name }))),
    para(esc(fill(a.intro, { name })), "#666666"),
    detailRows([
      [esc(f.name), esc(name)],
      [esc(f.email), `<a target="_blank" rel="noopener" href="mailto:${esc(e.email)}" style="color:#202020;">${esc(e.email)}</a>`],
      [esc(f.organization), or(e.organization)],
      [esc(f.phone), e.phone ? `<a target="_blank" rel="noopener" href="tel:${esc(e.phone.replace(/[^\d+]/g, ""))}" style="color:#202020;">${esc(e.phone)}</a>` : or()],
      [esc(f.service), esc(service)],
      [esc(f.submitted), esc(ist(submittedAt))],
    ]),
    `<p style="margin:0 0 8px;font:400 13px/20px Inter,Arial,sans-serif;color:#666666;">${esc(f.message)}</p>`,
    quote(escLines(e.message)),
    button(`mailto:${e.email}?subject=${encodeURIComponent(`Re: ${adminSubject}`)}`, esc(fill(a.reply, { name }))),
  ].join("");
  const admin: BuiltEmail = {
    subject: adminSubject,
    html: emailLayout({ title: esc(adminSubject), preheader: esc(fill(a.preheader, { name })), body: adminBody, origin, logoSrc, copy }),
    text: [
      fill(a.title, { name }),
      "",
      `${f.name}: ${name}`,
      `${f.email}: ${e.email}`,
      `${f.organization}: ${e.organization || f.notProvided}`,
      `${f.phone}: ${e.phone || f.notProvided}`,
      `${f.service}: ${service}`,
      `${f.submitted}: ${ist(submittedAt)}`,
      "",
      `${f.message}:`,
      e.message,
      "",
      textFooter(origin, copy),
    ].join("\n"),
  };

  // --- Client thank-you -----------------------------------------------------------------
  const c = copy.client;
  const clientBody = [
    eyebrow(esc(c.eyebrow)),
    heading(esc(fill(c.greeting, { name }))),
    para(esc(c.p1)),
    para(esc(c.summary), "#666666"),
    detailRows([
      [esc(f.service), esc(service)],
      [esc(f.message), escLines(e.message)],
    ]),
    quote(esc(c.quote), esc(c.quoteBy)),
    button(`${origin}${PAGES.services}`, esc(c.cta)),
    `<p style="margin:24px 0 0;font:400 15px/24px Inter,Arial,sans-serif;color:#202020;">${esc(c.signoff)}<br>${esc(c.team)}</p>`,
  ].join("");
  const client: BuiltEmail = {
    subject: c.subject,
    html: emailLayout({ title: esc(c.subject), preheader: esc(c.preheader), body: clientBody, origin, logoSrc, copy }),
    text: [
      fill(c.greeting, { name }),
      "",
      c.p1,
      "",
      c.summary,
      `${f.service}: ${service}`,
      `${f.message}:`,
      e.message,
      "",
      `“${c.quote}”`,
      c.quoteBy,
      "",
      `${c.cta}: ${origin}${PAGES.services}`,
      "",
      c.signoff,
      c.team,
      "",
      textFooter(origin, copy),
    ].join("\n"),
  };

  return { admin, client };
}
