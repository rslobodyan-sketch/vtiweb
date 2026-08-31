"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { services } from "@/content/services";
import { site } from "@/content/site";

const fields = [
  { name: "firstName", label: "First name", type: "text", autoComplete: "given-name", required: true },
  { name: "lastName", label: "Last name", type: "text", autoComplete: "family-name", required: true },
  { name: "organization", label: "University / organization", type: "text", autoComplete: "organization", required: true },
  { name: "email", label: "Email", type: "email", autoComplete: "email", required: true },
  { name: "phone", label: "Phone", type: "tel", autoComplete: "tel", required: true },
  { name: "eventDate", label: "Event / ceremony date", type: "text", autoComplete: "off", required: false },
  { name: "graduateCount", label: "Estimated number of graduates", type: "text", autoComplete: "off", required: false },
] as const;

export function InquiryForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setError("");

    const form = event.currentTarget;
    const data = new FormData(form);

    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        body: data,
      });
      const payload = (await response.json()) as { ok?: boolean; error?: string };

      if (!response.ok || !payload.ok) {
        throw new Error(payload.error ?? "Unable to send your inquiry.");
      }

      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Unable to send your inquiry.");
    }
  }

  if (status === "success") {
    return (
      <div className="border border-navy/10 bg-ivory px-7 py-10">
        <p className="eyebrow">Inquiry received</p>
        <h2 className="display-md mt-4 text-navy">Thank you. We’ll be in touch.</h2>
        <p className="mt-4 text-base leading-7 text-ink/75">
          Your commencement inquiry has been received. If you need to speak with
          someone immediately, call {site.phone.display} or write{" "}
          <a className="text-navy underline" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="border border-navy/10 bg-paper p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        {fields.map((field) => (
          <label key={field.name} className="block">
            <span className="text-[0.72rem] font-semibold tracking-[0.14em] uppercase text-navy">
              {field.label}
              {field.required ? "" : " (optional)"}
            </span>
            <input
              name={field.name}
              type={field.type}
              autoComplete={field.autoComplete}
              required={field.required}
              className="mt-2 w-full border border-navy/15 bg-ivory px-4 py-3 text-base text-ink outline-none focus:border-orange"
            />
          </label>
        ))}
      </div>

      <fieldset className="mt-6">
        <legend className="text-[0.72rem] font-semibold tracking-[0.14em] uppercase text-navy">
          Services needed
        </legend>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {services.map((service) => (
            <label key={service.slug} className="flex items-start gap-3 text-sm text-ink/80">
              <input
                type="checkbox"
                name="services"
                value={service.title}
                className="mt-1 accent-orange"
              />
              {service.navTitle}
            </label>
          ))}
        </div>
      </fieldset>

      <label className="mt-6 block">
        <span className="text-[0.72rem] font-semibold tracking-[0.14em] uppercase text-navy">
          Message
        </span>
        <textarea
          name="message"
          required
          rows={5}
          className="mt-2 w-full border border-navy/15 bg-ivory px-4 py-3 text-base text-ink outline-none focus:border-orange"
        />
      </label>

      {status === "error" ? (
        <p className="mt-4 text-sm text-orange" role="alert">
          {error} You can also call {site.phone.display} or email {site.email}.
        </p>
      ) : null}

      <div className="mt-8">
        <Button type="submit" disabled={status === "submitting"}>
          {status === "submitting" ? "Sending…" : "Request a Consultation"}
        </Button>
      </div>
    </form>
  );
}
