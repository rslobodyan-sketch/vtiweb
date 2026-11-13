import type { WebsiteInquiryRow } from "./inquiry";
import { getSupabaseAdmin } from "./supabase/admin";

export async function persistWebsiteInquiry(row: WebsiteInquiryRow): Promise<boolean> {
  // Expected public.website_inquiries columns:
  // source, first_name, last_name, role, organization, email, phone,
  // event_type, event_date, venue, graduate_count, services text[], message
  try {
    const supabase = getSupabaseAdmin();
    const { error } = await supabase.from("website_inquiries").insert(row);

    if (error) {
      console.error("[inquiry] Supabase insert failed", error.message);
      return false;
    }

    return true;
  } catch (error) {
    console.error("[inquiry] persist failed", error);
    return false;
  }
}
