import { supabaseAdmin } from "@/integrations/supabase/client.server";
import { validateInquiry, type InquiryInput, type SubmitResult } from "./inquiries";

const failed = "Your request could not be saved. Nothing was sent. Please try again.";

/** Stores a visitor's inquiry. Visitors have no database access of their own. */
export async function insertInquiry(input: InquiryInput): Promise<SubmitResult> {
  const first = Object.values(validateInquiry(input))[0];
  if (first) return { ok: false, error: first };
  const reference = `AP-${crypto.randomUUID().replace(/-/g, "").slice(0, 8).toUpperCase()}`;
  const { data, error } = await supabaseAdmin
    .from("inquiries")
    .insert({
      reference,
      type: input.type,
      name: input.name.trim(),
      email: input.email.trim(),
      consent: input.consent,
      fields: input.fields,
      files: input.files,
    })
    .select("reference")
    .single();
  if (error || !data) {
    console.error("inquiry insert failed", error);
    return { ok: false, error: failed };
  }
  return { ok: true, reference: data.reference };
}
