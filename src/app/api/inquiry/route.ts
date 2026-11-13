import { NextResponse } from "next/server";
import { sendResendEmail } from "@/lib/inquiry-email";
import { persistWebsiteInquiry } from "@/lib/inquiry-persist";
import {
  parseInquiryForm,
  processInquiry,
  visitorSafeError,
  VISITOR_ERRORS,
} from "@/lib/inquiry";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const form = await request.formData();
    const result = await processInquiry(parseInquiryForm(form), {
      persist: persistWebsiteInquiry,
      sendEmail: sendResendEmail,
    });

    return NextResponse.json(
      {
        ok: result.body.ok,
        emailed: result.body.emailed,
        acknowledged: result.body.acknowledged,
        error: result.body.error ? visitorSafeError(result.body.error) : undefined,
      },
      { status: result.status },
    );
  } catch (error) {
    console.error("[inquiry] unhandled error", error);
    return NextResponse.json(
      { ok: false, error: VISITOR_ERRORS.generic },
      { status: 500 },
    );
  }
}
