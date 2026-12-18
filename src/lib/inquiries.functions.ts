import { createServerFn } from "@tanstack/react-start";
import { inquirySchema, uploadRequestSchema } from "./inquiries";
import { insertInquiry, signUploads } from "./inquiries.server";

/** Public: a visitor sends a form. */
export const submitInquiry = createServerFn({ method: "POST" })
  .inputValidator((d) => inquirySchema.parse(d))
  .handler(async ({ data }) => insertInquiry(data));

/** Public: one-time upload slots for a visitor's reference pictures (private storage). */
export const prepareUploads = createServerFn({ method: "POST" })
  .inputValidator((d) => uploadRequestSchema.parse(d))
  .handler(async ({ data }) => signUploads(data.files));
