import { expect, test } from "@playwright/test";
import {
  parseInquiryForm,
  processInquiry,
  toWebsiteInquiryRow,
  type InquiryInput,
} from "../../src/lib/inquiry";

function sampleInquiry(overrides: Partial<InquiryInput> = {}): InquiryInput {
  return {
    source: "website",
    firstName: "Quincy",
    lastName: "Audit",
    role: "Commencement Director",
    organization: "Audit University",
    email: "qa@example.edu",
    phone: "9095550100",
    eventType: "Commencement",
    eventDate: "May 2027",
    venue: "Main Arena",
    graduateCount: "1200",
    services: ["Professional Name Reading"],
    message: "Please contact us about readers.",
    ...overrides,
  };
}

test.describe("inquiry processing", () => {
  test("rejects missing required fields before persistence", async () => {
    const persist = async () => {
      throw new Error("persist should not run");
    };
    const sendEmail = async () => {
      throw new Error("email should not run");
    };

    const result = await processInquiry(sampleInquiry({ firstName: "", email: "" }), {
      persist,
      sendEmail,
    });

    expect(result.status).toBe(400);
    expect(result.body).toEqual({
      ok: false,
      error: "Please complete the required fields.",
    });
  });

  test("rejects an invalid email before persistence", async () => {
    let persisted = false;
    const result = await processInquiry(sampleInquiry({ email: "not-an-email" }), {
      persist: async () => {
        persisted = true;
        return true;
      },
      sendEmail: async () => true,
    });

    expect(persisted).toBe(false);
    expect(result.status).toBe(400);
    expect(result.body.error).toBe("Please enter a valid email address.");
  });

  test("maps form fields onto website_inquiries columns", async () => {
    const form = new FormData();
    form.set("firstName", "Quincy");
    form.set("lastName", "Audit");
    form.set("role", "Director");
    form.set("organization", "Audit University");
    form.set("email", "qa@example.edu");
    form.set("phone", "9095550100");
    form.set("eventType", "Commencement");
    form.set("eventDate", "May 2027");
    form.set("venue", "Main Arena");
    form.set("graduateCount", "1200");
    form.append("services", "Professional Name Reading");
    form.append("services", "Recording of Names");
    form.set("message", "Please contact us about readers.");
    form.set("source", "website");

    expect(toWebsiteInquiryRow(parseInquiryForm(form))).toEqual({
      source: "website",
      first_name: "Quincy",
      last_name: "Audit",
      role: "Director",
      organization: "Audit University",
      email: "qa@example.edu",
      phone: "9095550100",
      event_type: "Commencement",
      event_date: "May 2027",
      venue: "Main Arena",
      graduate_count: "1200",
      services: ["Professional Name Reading", "Recording of Names"],
      message: "Please contact us about readers.",
    });
  });

  test("persists first, then sends internal and visitor emails", async () => {
    const events: string[] = [];
    const emails: string[] = [];

    const result = await processInquiry(sampleInquiry(), {
      persist: async (row) => {
        events.push("persist");
        expect(row.email).toBe("qa@example.edu");
        expect(row.first_name).toBe("Quincy");
        return true;
      },
      sendEmail: async (message) => {
        events.push(`email:${message.to}`);
        emails.push(message.to);
        return true;
      },
    });

    expect(events[0]).toBe("persist");
    expect(emails).toContain("qa@example.edu");
    expect(emails.filter((address) => address !== "qa@example.edu")).toHaveLength(1);
    expect(result).toEqual({
      status: 200,
      body: { ok: true, emailed: true, acknowledged: true },
    });
  });

  test("keeps a saved enquiry when email delivery fails", async () => {
    let persisted = false;
    const result = await processInquiry(sampleInquiry(), {
      persist: async () => {
        persisted = true;
        return true;
      },
      sendEmail: async () => false,
    });

    expect(persisted).toBe(true);
    expect(result).toEqual({
      status: 200,
      body: { ok: true, emailed: false, acknowledged: false },
    });
  });

  test("treats a saved enquiry as successful when only the visitor email fails", async () => {
    let persistCount = 0;
    const result = await processInquiry(sampleInquiry(), {
      persist: async () => {
        persistCount += 1;
        return true;
      },
      sendEmail: async (message) => message.to !== "qa@example.edu",
    });

    expect(persistCount).toBe(1);
    expect(result).toEqual({
      status: 200,
      body: { ok: true, emailed: true, acknowledged: false },
    });
  });

  test("does not send email when persistence fails", async () => {
    let emailed = false;
    const result = await processInquiry(sampleInquiry(), {
      persist: async () => false,
      sendEmail: async () => {
        emailed = true;
        return true;
      },
    });

    expect(emailed).toBe(false);
    expect(result.status).toBe(503);
    expect(result.body).toEqual({
      ok: false,
      error: "Unable to send your inquiry.",
    });
  });

  test("does not expose raw persistence errors", async () => {
    const result = await processInquiry(sampleInquiry(), {
      persist: async () => {
        throw new Error("column website_inquiries.firstName does not exist");
      },
      sendEmail: async () => true,
    });

    expect(result.status).toBe(503);
    expect(JSON.stringify(result.body)).not.toContain("column");
    expect(result.body.error).toBe("Unable to send your inquiry.");
  });
});
