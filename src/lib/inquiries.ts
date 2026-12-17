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
  fursuit: "Fursuit order",
  commission: "Commission request",
  contact: "Contact message",
  handoff: "Needs a human",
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
