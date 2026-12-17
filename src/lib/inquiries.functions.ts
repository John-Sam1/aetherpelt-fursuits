import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { inquirySchema, inquiryStatuses, type Inquiry, type InquiryStatus, type InquiryType } from "./inquiries";
import { insertInquiry } from "./inquiries.server";

/** Public: a visitor sends a form. */
export const submitInquiry = createServerFn({ method: "POST" })
  .inputValidator((d) => inquirySchema.parse(d))
  .handler(async ({ data }) => insertInquiry(data));

/** Owner only. The database rules also refuse anyone who is not the owner. */
export const listInquiries = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }): Promise<{ owner: boolean; items: Inquiry[] }> => {
    const { data: owner } = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "admin",
    });
    if (!owner) return { owner: false, items: [] };
    const { data, error } = await context.supabase
      .from("inquiries")
      .select("id, reference, type, name, email, consent, fields, files, status, created_at")
      .order("created_at", { ascending: false })
      .limit(500);
    if (error) throw new Error("Could not load requests.");
    return {
      owner: true,
      items: data.map((r) => ({
        id: r.id,
        reference: r.reference,
        type: r.type as InquiryType,
        name: r.name,
        email: r.email,
        consent: r.consent,
        fields: (r.fields ?? {}) as Record<string, string>,
        files: r.files,
        status: r.status as InquiryStatus,
        createdAt: r.created_at,
      })),
    };
  });

export const setInquiryStatus = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) => z.object({ id: z.string().uuid(), status: z.enum(inquiryStatuses) }).parse(d))
  .handler(async ({ data, context }) => {
    const { data: rows, error } = await context.supabase
      .from("inquiries")
      .update({ status: data.status })
      .eq("id", data.id)
      .select("id");
    if (error || rows.length === 0) throw new Error("Could not update the request.");
    return { ok: true };
  });

export const deleteInquiry = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) => z.object({ id: z.string().uuid() }).parse(d))
  .handler(async ({ data, context }) => {
    const { data: rows, error } = await context.supabase
      .from("inquiries")
      .delete()
      .eq("id", data.id)
      .select("id");
    if (error || rows.length === 0) throw new Error("Could not delete the request.");
    return { ok: true };
  });
