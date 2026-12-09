import path from "node:path";
import nodemailer, { type Transporter } from "nodemailer";

export class MailNotConfiguredError extends Error {}

/** SMTP settings from .env.local (see .env.example). Throws if any is missing. */
export function mailConfig() {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, MAIL_FROM, ADMIN_EMAIL } = process.env;
  if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASS || !MAIL_FROM || !ADMIN_EMAIL) {
    throw new MailNotConfiguredError("Email is not configured: set SMTP_* , MAIL_FROM and ADMIN_EMAIL in .env.local");
  }
  return { host: SMTP_HOST, port: Number(SMTP_PORT), user: SMTP_USER, pass: SMTP_PASS, from: MAIL_FROM, admin: ADMIN_EMAIL };
}

let transport: Transporter | undefined;

/** One pooled SMTP connection for the server process (Gmail: smtp.gmail.com:465 with an App Password). */
export function getTransport() {
  const c = mailConfig();
  transport ??= nodemailer.createTransport({
    host: c.host,
    port: c.port,
    secure: c.port === 465,
    auth: { user: c.user, pass: c.pass },
    pool: true,
  });
  return transport;
}

/** The logo, attached inline so it shows without loading remote images. Templates use `cid:${LOGO_CID}`. */
export const LOGO_CID = "logo@shrijibiomed";
export const logoAttachment = () => ({
  filename: "shriji-biomed-logo.png",
  path: path.join(process.cwd(), "public/brand/logo.png"),
  cid: LOGO_CID,
});
