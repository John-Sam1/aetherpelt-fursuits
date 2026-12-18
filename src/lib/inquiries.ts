import { z } from "zod";

/**
 * Shared inquiry rules. Inquiries are stored on Lovable Cloud through the server functions in
 * inquiries.functions.ts; this browser only remembers the references of requests it sent.
 */
export const inquiryTypes = ["fursuit", "commission", "contact", "handoff"] as const;
export type InquiryType = (typeof inquiryTypes)[number];

export const inquiryStatuses = ["New", "In review", "Replied", "Closed"] as const;
export type InquiryStatus = (typeof inquiryStatuses)[number];

export const typeLabel: Record<InquiryType, string> = {
  fursuit: "Fursuit Order",
  commission: "Commission Request",
  contact: "Contact Message",
  handoff: "Needs a Human",
};

export type InquiryInput = {
  type: InquiryType;
  name: string;
  email: string;
  consent: boolean;
  fields: Record<string, string>;
  files: string[];
};

export type Inquiry = InquiryInput & {
  id: string;
  reference: string;
  createdAt: string;
  status: InquiryStatus;
};

export const inquirySchema = z.object({
  type: z.enum(inquiryTypes),
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().max(200),
  consent: z.boolean(),
  fields: z.record(z.string().max(60), z.string().max(2000)),
  files: z.array(z.string().max(200)).max(20),
});

export const MAX_FILES = 5;
export const MAX_FILE_BYTES = 10 * 1024 * 1024;

export const uploadRequestSchema = z.object({
  files: z
    .array(
      z.object({
        name: z.string().min(1).max(200),
        type: z.string().regex(/^image\//),
        size: z.number().int().positive().max(MAX_FILE_BYTES),
      }),
    )
    .min(1)
    .max(MAX_FILES),
});

/** Returns a message when the chosen reference pictures cannot be accepted, otherwise null. */
export function checkFiles(files: { type: string; size: number }[]): string | null {
  if (files.length > MAX_FILES) return `Please choose up to ${MAX_FILES} pictures.`;
  if (files.some((f) => !f.type.startsWith("image/"))) return "Only picture files can be added.";
  if (files.some((f) => f.size > MAX_FILE_BYTES)) return "Each picture must be 10 MB or smaller.";
  return null;
}

export function validateInquiry(input: InquiryInput): Record<string, string> {
  const errors: Record<string, string> = {};
  if (input.name.trim().length < 2) errors["name"] = "Please tell us your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(input.email.trim()))
    errors["email"] = "Please enter a valid email address.";
  if (!input.consent) errors["consent"] = "We need your permission to keep these details.";
  const message = input.fields["Message"] ?? "";
  if ((input.type === "contact" || input.type === "handoff") && message.trim().length < 5)
    errors["message"] = "Please write a short message.";
  return errors;
}

export type SubmitResult = { ok: true; reference: string } | { ok: false; error: string };

/** References of requests sent from this browser, so the visitor can find them again. */
export type SentRequest = { reference: string; type: InquiryType; createdAt: string };

const KEY = "aetherpelt.sent.v1";
const EVENT = "aetherpelt:sent";

export function listSent(): SentRequest[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? (parsed as SentRequest[]) : [];
  } catch {
    return [];
  }
}

export function rememberSent(reference: string, type: InquiryType) {
  try {
    const next = [{ reference, type, createdAt: new Date().toISOString() }, ...listSent()].slice(0, 30);
    window.localStorage.setItem(KEY, JSON.stringify(next));
    window.dispatchEvent(new Event(EVENT));
  } catch {
    /* the list is a convenience only */
  }
}

export function subscribeSent(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}
