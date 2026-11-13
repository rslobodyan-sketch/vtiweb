import type { EmailMessage } from "@/lib/inquiry";

export async function sendResendEmail(message: EmailMessage): Promise<boolean> {
  const resendKey = process.env.RESEND_API_KEY;
  if (!resendKey) {
    console.error("[inquiry] email skipped: RESEND_API_KEY is not set");
    return false;
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.INQUIRY_FROM_EMAIL || "VTI Website <noreply@voicetalent.llc>",
        to: [message.to],
        reply_to: message.replyTo,
        subject: message.subject,
        text: message.text,
      }),
    });

    if (!response.ok) {
      const payload = (await response.json().catch(() => null)) as
        | { name?: string; message?: string }
        | null;
      console.error(
        "[inquiry] Resend responded",
        response.status,
        payload?.name || "unknown_error",
        payload?.message || "no message",
      );
      return false;
    }

    return true;
  } catch (error) {
    console.error("[inquiry] Resend request failed", error);
    return false;
  }
}
