import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { site } from "@/content/site";

export async function POST(request: Request) {
  const form = await request.formData();
  const firstName = String(form.get("firstName") ?? "").trim();
  const lastName = String(form.get("lastName") ?? "").trim();
  const organization = String(form.get("organization") ?? "").trim();
  const email = String(form.get("email") ?? "").trim();
  const phone = String(form.get("phone") ?? "").trim();
  const eventDate = String(form.get("eventDate") ?? "").trim();
  const graduateCount = String(form.get("graduateCount") ?? "").trim();
  const message = String(form.get("message") ?? "").trim();
  const requestedServices = form
    .getAll("services")
    .map((value) => String(value))
    .filter(Boolean);

  if (!firstName || !lastName || !organization || !email || !phone || !message) {
    return NextResponse.json(
      { ok: false, error: "Please complete the required fields." },
      { status: 400 },
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 400 },
    );
  }

  const inquiry = {
    firstName,
    lastName,
    organization,
    email,
    phone,
    eventDate,
    graduateCount,
    services: requestedServices,
    message,
    receivedAt: new Date().toISOString(),
  };

  const directory = path.join(process.cwd(), "data", "inquiries");
  await mkdir(directory, { recursive: true });
  const filename = `${inquiry.receivedAt.replace(/[:.]/g, "-")}-${lastName.toLowerCase()}.json`;
  await writeFile(path.join(directory, filename), `${JSON.stringify(inquiry, null, 2)}\n`, "utf8");

  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey) {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.INQUIRY_FROM_EMAIL ?? "VTI Website <noreply@voicetalent.llc>",
        to: [process.env.INQUIRY_TO_EMAIL ?? site.email],
        subject: `Commencement inquiry from ${organization}`,
        text: [
          `${firstName} ${lastName}`,
          organization,
          email,
          phone,
          `Ceremony date: ${eventDate || "Not provided"}`,
          `Estimated graduates: ${graduateCount || "Not provided"}`,
          `Services: ${requestedServices.join(", ") || "Not specified"}`,
          "",
          message,
        ].join("\n"),
      }),
    });

    if (!response.ok) {
      return NextResponse.json(
        { ok: false, error: "The inquiry was saved, but email delivery is not configured correctly." },
        { status: 502 },
      );
    }
  }

  return NextResponse.json({ ok: true });
}
