"use client";

import { useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { visitorSafeError } from "@/lib/inquiry-errors";

const fields = [
  { name: "firstName", label: "First name", type: "text", autoComplete: "given-name", required: true },
  { name: "lastName", label: "Last name", type: "text", autoComplete: "family-name", required: true },
  { name: "role", label: "Role / title", type: "text", autoComplete: "organization-title", required: false },
  { name: "organization", label: "University / organization", type: "text", autoComplete: "organization", required: true },
  { name: "email", label: "Email", type: "email", autoComplete: "email", required: true },
  { name: "phone", label: "Phone", type: "tel", autoComplete: "tel", required: true },
  { name: "eventDate", label: "Expected ceremony date", type: "text", autoComplete: "off", required: false },
  { name: "venue", label: "Venue / city", type: "text", autoComplete: "off", required: false },
  { name: "graduateCount", label: "Estimated number of graduates", type: "text", autoComplete: "off", required: false },
] as const;

const requiredNames = fields.filter((field) => field.required).map((field) => field.name);

export function InquiryForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [emailed, setEmailed] = useState(false);
  const [acknowledged, setAcknowledged] = useState(false);
  const [error, setError] = useState("");
  const [invalid, setInvalid] = useState<string[]>([]);
  const submittingRef = useRef(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submittingRef.current) return;
    submittingRef.current = true;
    setStatus("submitting");
    setError("");
    setInvalid([]);

    const form = event.currentTarget;
    const data = new FormData(form);
    const emptyRequired = requiredNames.filter(
      (name) => !String(data.get(name) ?? "").trim(),
    );
    const messageEmpty = !String(data.get("message") ?? "").trim();
    const failed = messageEmpty ? [...emptyRequired, "message"] : emptyRequired;

    if (failed.length > 0) {
      setInvalid(failed);
      setStatus("error");
      setError("Please complete the required fields.");
      submittingRef.current = false;
      return;
    }

    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        body: data,
      });
      const text = await response.text();
      let payload: {
        ok?: boolean;
        error?: string;
        emailed?: boolean;
        acknowledged?: boolean;
      } = {};
      if (text) {
        try {
          payload = JSON.parse(text) as typeof payload;
        } catch {
          throw new Error("Unable to send your inquiry.");
        }
      }

      if (!response.ok || !payload.ok) {
        const message = visitorSafeError(payload.error);
        if (message.includes("email")) setInvalid(["email"]);
        else setInvalid(["message"]);
        throw new Error(message);
      }

      setEmailed(Boolean(payload.emailed));
      setAcknowledged(Boolean(payload.acknowledged));
      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(visitorSafeError(err instanceof Error ? err.message : undefined));
    } finally {
      submittingRef.current = false;
    }
  }

  if (status === "success") {
    return (
      <div className="border border-navy/10 bg-ivory px-7 py-10" role="status">
        <p className="eyebrow">Inquiry received</p>
        <h2 className="display-md mt-4 text-navy">
          {emailed
            ? "Thank you. The VTI team has been notified."
            : "Thank you. Your inquiry has been received and is ready for the VTI team to review."}
        </h2>
        <p className="mt-4 text-base leading-7 text-ink/75">
          {acknowledged
            ? "Your commencement inquiry has been received and a confirmation has been sent to the address you provided. If you need to speak with someone immediately, call "
            : emailed
              ? "Your commencement inquiry has been received and the team has been notified. If you need to speak with someone immediately, call "
              : "Your commencement inquiry has been received for the VTI team to review. If you need to speak with someone immediately, call "}
          {site.phone.display} or write{" "}
          <a className="text-navy underline" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          .
        </p>
      </div>
    );
  }

  const describedBy = status === "error" ? "inquiry-error" : undefined;

  return (
    <form onSubmit={onSubmit} noValidate className="border border-navy/10 bg-paper p-6 sm:p-8">
      <input type="hidden" name="source" value="website" />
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
              aria-invalid={invalid.includes(field.name)}
              aria-describedby={invalid.includes(field.name) ? describedBy : undefined}
              className="mt-2 w-full border border-navy/15 bg-ivory px-4 py-3 text-base text-ink outline-none focus:border-orange"
            />
          </label>
        ))}
      </div>

      <label className="mt-6 block">
        <span className="text-[0.72rem] font-semibold tracking-[0.14em] uppercase text-navy">
          Event type
        </span>
        <select
          name="eventType"
          defaultValue="Commencement"
          className="mt-2 w-full border border-navy/15 bg-ivory px-4 py-3 text-base text-ink outline-none focus:border-orange"
        >
          <option>Commencement</option>
          <option>Department convocation</option>
          <option>Other academic ceremony</option>
        </select>
      </label>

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
          aria-invalid={invalid.includes("message")}
          aria-describedby={invalid.includes("message") ? describedBy : undefined}
          className="mt-2 w-full border border-navy/15 bg-ivory px-4 py-3 text-base text-ink outline-none focus:border-orange"
        />
      </label>

      {status === "error" ? (
        <p id="inquiry-error" className="mt-4 text-sm text-orange" role="alert">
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
