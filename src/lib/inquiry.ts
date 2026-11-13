import { site } from "../content/site";
import { VISITOR_ERRORS } from "./inquiry-errors";

export { VISITOR_ERRORS, visitorSafeError } from "./inquiry-errors";

export type InquiryInput = {
  source: string;
  firstName: string;
  lastName: string;
  role: string;
  organization: string;
  email: string;
  phone: string;
  eventType: string;
  eventDate: string;
  venue: string;
  graduateCount: string;
  services: string[];
  message: string;
};

export type WebsiteInquiryRow = {
  source: string;
  first_name: string;
  last_name: string;
  role: string | null;
  organization: string;
  email: string;
  phone: string;
  event_type: string | null;
  event_date: string | null;
  venue: string | null;
  graduate_count: string | null;
  services: string[];
  message: string;
};

export type EmailMessage = {
  to: string;
  subject: string;
  text: string;
  replyTo?: string;
};

export type InquiryDeps = {
  persist: (row: WebsiteInquiryRow) => Promise<boolean>;
  sendEmail: (message: EmailMessage) => Promise<boolean>;
};

export type InquiryResult = {
  status: number;
  body: {
    ok: boolean;
    error?: string;
    emailed?: boolean;
    acknowledged?: boolean;
  };
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function parseInquiryForm(form: FormData): InquiryInput {
  return {
    source: String(form.get("source") ?? "website").trim() || "website",
    firstName: String(form.get("firstName") ?? "").trim(),
    lastName: String(form.get("lastName") ?? "").trim(),
    role: String(form.get("role") ?? "").trim(),
    organization: String(form.get("organization") ?? "").trim(),
    email: String(form.get("email") ?? "").trim(),
    phone: String(form.get("phone") ?? "").trim(),
    eventType: String(form.get("eventType") ?? "").trim(),
    eventDate: String(form.get("eventDate") ?? "").trim(),
    venue: String(form.get("venue") ?? "").trim(),
    graduateCount: String(form.get("graduateCount") ?? "").trim(),
    services: form
      .getAll("services")
      .map((value) => String(value).trim())
      .filter(Boolean),
    message: String(form.get("message") ?? "").trim(),
  };
}

export function validateInquiry(input: InquiryInput): InquiryResult | null {
  if (
    !input.firstName ||
    !input.lastName ||
    !input.organization ||
    !input.email ||
    !input.phone ||
    !input.message
  ) {
    return {
      status: 400,
      body: { ok: false, error: VISITOR_ERRORS.required },
    };
  }

  if (!emailPattern.test(input.email)) {
    return {
      status: 400,
      body: { ok: false, error: VISITOR_ERRORS.email },
    };
  }

  return null;
}

export function toWebsiteInquiryRow(input: InquiryInput): WebsiteInquiryRow {
  return {
    source: input.source,
    first_name: input.firstName,
    last_name: input.lastName,
    role: input.role || null,
    organization: input.organization,
    email: input.email,
    phone: input.phone,
    event_type: input.eventType || null,
    event_date: input.eventDate || null,
    venue: input.venue || null,
    graduate_count: input.graduateCount || null,
    services: input.services,
    message: input.message,
  };
}

export function internalInquiryEmail(input: InquiryInput): EmailMessage {
  return {
    to: process.env.INQUIRY_TO_EMAIL || site.email,
    replyTo: input.email,
    subject: `Commencement inquiry from ${input.organization}`,
    text: [
      `${input.firstName} ${input.lastName}`,
      input.role ? `Role: ${input.role}` : null,
      input.organization,
      input.email,
      input.phone,
      `Event type: ${input.eventType || "Not specified"}`,
      `Ceremony date: ${input.eventDate || "Not provided"}`,
      input.venue ? `Venue: ${input.venue}` : null,
      `Estimated graduates: ${input.graduateCount || "Not provided"}`,
      `Services: ${input.services.join(", ") || "Not specified"}`,
      "",
      input.message,
    ]
      .filter((line) => line !== null)
      .join("\n"),
  };
}

export function visitorInquiryEmail(input: InquiryInput): EmailMessage {
  return {
    to: input.email,
    replyTo: process.env.INQUIRY_TO_EMAIL || site.email,
    subject: "We received your commencement inquiry",
    text: [
      `Dear ${input.firstName},`,
      "",
      "Thank you for contacting Voice Talent International. Your commencement inquiry has been received and the team will review it.",
      "",
      `Organization: ${input.organization}`,
      input.eventType ? `Event type: ${input.eventType}` : null,
      input.eventDate ? `Ceremony date: ${input.eventDate}` : null,
      "",
      `If you need to speak with someone immediately, call ${site.phone.display} or write ${site.email}.`,
      "",
      "Voice Talent International",
      site.culture,
    ]
      .filter((line) => line !== null)
      .join("\n"),
  };
}

export async function processInquiry(
  input: InquiryInput,
  deps: InquiryDeps,
): Promise<InquiryResult> {
  const invalid = validateInquiry(input);
  if (invalid) return invalid;

  const row = toWebsiteInquiryRow(input);
  let saved = false;

  try {
    saved = await deps.persist(row);
  } catch (error) {
    console.error("[inquiry] persist threw", error);
    saved = false;
  }

  if (!saved) {
    return {
      status: 503,
      body: { ok: false, error: VISITOR_ERRORS.generic },
    };
  }

  const emailResults = await Promise.allSettled([
    deps.sendEmail(internalInquiryEmail(input)),
    deps.sendEmail(visitorInquiryEmail(input)),
  ]);

  const emailed =
    emailResults[0]?.status === "fulfilled" && emailResults[0].value === true;
  const acknowledged =
    emailResults[1]?.status === "fulfilled" && emailResults[1].value === true;

  emailResults.forEach((result, index) => {
    const label = index === 0 ? "internal notification" : "visitor acknowledgement";
    if (result.status === "rejected") {
      console.error(`[inquiry] ${label} failed`, result.reason);
    } else if (!result.value) {
      console.error(`[inquiry] ${label} was not sent`);
    }
  });

  return {
    status: 200,
    body: { ok: true, emailed, acknowledged },
  };
}
