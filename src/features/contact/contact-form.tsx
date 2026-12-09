"use client";

import { useTranslations } from "next-intl";
import { useActionState } from "react";
import { sendEnquiry } from "@/app/[locale]/contact/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { site } from "@/config/site";
import type { EnquiryField, EnquiryState } from "./schema";

const label = "mb-2 block text-[13px] leading-5 text-ink";

/** Enquiry form; validated on the server with the shared zod schema. `services` are translated titles. */
export function ContactForm({ services }: { services: string[] }) {
  const t = useTranslations("Contact.form");
  const [state, action, pending] = useActionState<EnquiryState, FormData>(sendEnquiry, { status: "idle" });

  if (state.status === "ok") {
    return (
      <p role="status" className="text-[15px] leading-6">
        {t("success")}
      </p>
    );
  }

  const error = (field: EnquiryField) => state.errors?.[field];
  const fieldProps = (field: EnquiryField) => ({
    id: field,
    name: field,
    "aria-invalid": error(field) ? true : undefined,
    "aria-describedby": error(field) ? `${field}-error` : undefined,
    // React resets the form after each submit; refill what was sent if it didn't go through.
    defaultValue: state.values?.[field],
  });
  const message = (field: EnquiryField) =>
    error(field) && (
      <p id={`${field}-error`} className="mt-1.5 text-[13px] leading-5 text-brand-red">
        {t(`errors.${error(field)!}`)}
      </p>
    );

  return (
    <form action={action} noValidate className="grid gap-5 sm:grid-cols-2 [&>*]:min-w-0">
      {state.status !== "idle" && (
        <p role="alert" className="text-[13px] leading-5 text-brand-red sm:col-span-2">
          {state.status === "failed"
            ? t("sendFailed", { email: site.email, phone: site.phone })
            : state.status === "limited"
              ? t("rateLimited")
              : t("failed")}
        </p>
      )}
      <div>
        <label htmlFor="name" className={label}>{t("name")}</label>
        <Input {...fieldProps("name")} autoComplete="name" required />
        {message("name")}
      </div>
      <div>
        <label htmlFor="email" className={label}>{t("email")}</label>
        <Input {...fieldProps("email")} type="email" autoComplete="email" required />
        {message("email")}
      </div>
      <div>
        <label htmlFor="organization" className={label}>{t("organization")}</label>
        <Input {...fieldProps("organization")} autoComplete="organization" />
      </div>
      <div>
        <label htmlFor="phone" className={label}>{t("phone")}</label>
        <Input {...fieldProps("phone")} type="tel" autoComplete="tel" />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="service" className={label}>{t("service")}</label>
        <Select
          {...fieldProps("service")}
          options={[{ value: "", label: t("serviceAny") }, ...services.map((s) => ({ value: s, label: s }))]}
        />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="message" className={label}>{t("message")}</label>
        <Textarea {...fieldProps("message")} required />
        {message("message")}
      </div>
      {/* Honeypot: hidden from people and assistive tech. */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <div className="sm:col-span-2">
        <Button type="submit" size="md" loading={pending}>
          {pending ? t("sending") : t("submit")}
        </Button>
      </div>
    </form>
  );
}
