"use server";

import { getMessages } from "next-intl/server";
import { headers } from "next/headers";
import { enquirySchema, type EnquiryErrorKey, type EnquiryField, type EnquiryState } from "@/features/contact/schema";
import { oneLine } from "@/lib/mail/escape";
import { isRateLimited } from "@/lib/mail/rate-limit";
import { buildEnquiryEmails } from "@/lib/mail/templates/enquiry-emails";
import type { EmailCopy } from "@/lib/mail/templates/layout";
import { getTransport, LOGO_CID, logoAttachment, mailConfig } from "@/lib/mail/transport";
import { requestOrigin } from "@/lib/origin";

const FIELDS: EnquiryField[] = ["name", "email", "organization", "phone", "service", "message"];

export async function sendEnquiry(_prev: EnquiryState, formData: FormData): Promise<EnquiryState> {
  // Honeypot: people never see this field; bots fill it. Pretend success and drop it.
  if (formData.get("website")) return { status: "ok" };

  // Echoed back on any unsuccessful attempt so the visitor never retypes their message.
  const values = Object.fromEntries(FIELDS.map((k) => [k, String(formData.get(k) ?? "")])) as Record<EnquiryField, string>;

  const parsed = enquirySchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    const errors: Partial<Record<EnquiryField, EnquiryErrorKey>> = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0] as EnquiryField;
      errors[field] ??= issue.message as EnquiryErrorKey;
    }
    return { status: "error", errors, values };
  }

  const h = await headers();
  const ip = (h.get("x-forwarded-for") ?? h.get("x-real-ip") ?? "unknown").split(",")[0].trim();
  if (isRateLimited(ip)) return { status: "limited", values };

  try {
    const config = mailConfig();
    const transport = getTransport();
    const copy = (await getMessages()).Emails as EmailCopy;
    const data = parsed.data;
    const { admin, client } = buildEnquiryEmails(data, {
      origin: await requestOrigin(),
      logoSrc: `cid:${LOGO_CID}`,
      copy,
      submittedAt: new Date(),
    });
    const visitor = { name: oneLine(data.name), address: data.email };

    const [adminResult, clientResult] = await Promise.allSettled([
      // Admin notification: replying goes straight to the visitor.
      transport.sendMail({ from: config.from, to: config.admin, replyTo: visitor, ...admin, attachments: [logoAttachment()] }),
      // Thank-you to the visitor: replies come to the admin inbox.
      transport.sendMail({ from: config.from, to: visitor, replyTo: config.admin, ...client, attachments: [logoAttachment()] }),
    ]);

    if (adminResult.status === "rejected") throw adminResult.reason;
    if (clientResult.status === "rejected") console.error("[contact] thank-you email failed", clientResult.reason);
    return { status: "ok" };
  } catch (error) {
    // Never report success when the enquiry didn't reach the admin inbox.
    console.error("[contact] enquiry email failed", error);
    return { status: "failed", values };
  }
}
