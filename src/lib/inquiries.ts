/**
 * The one place inquiries are read and written. Today they live in this browser only;
 * moving to Lovable Cloud means changing this file, not the screens that use it.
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
  createdAt: string;
  status: InquiryStatus;
};

export type SaveResult = { ok: true; inquiry: Inquiry } | { ok: false; error: string };

const KEY = "aetherpelt.inquiries.v1";
const EVENT = "aetherpelt:inquiries";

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

export function listInquiries(): Inquiry[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? (parsed as Inquiry[]) : [];
  } catch {
    return [];
  }
}

function write(list: Inquiry[]) {
  window.localStorage.setItem(KEY, JSON.stringify(list));
  window.dispatchEvent(new Event(EVENT));
}

/** Saves an inquiry. Reports failure honestly: a caller must not show success unless ok is true. */
export function saveInquiry(input: InquiryInput): SaveResult {
  const errors = validateInquiry(input);
  const first = Object.values(errors)[0];
  if (first) return { ok: false, error: first };
  try {
    const inquiry: Inquiry = {
      ...input,
      name: input.name.trim(),
      email: input.email.trim(),
      id: `AP-${Date.now().toString(36).toUpperCase()}`,
      createdAt: new Date().toISOString(),
      status: "New",
    };
    write([inquiry, ...listInquiries()]);
    const stored = listInquiries().some((i) => i.id === inquiry.id);
    if (!stored) return { ok: false, error: "Your request could not be saved. Nothing was sent." };
    return { ok: true, inquiry };
  } catch {
    return { ok: false, error: "Your request could not be saved. Nothing was sent." };
  }
}

export function updateInquiryStatus(id: string, status: InquiryStatus) {
  write(listInquiries().map((i) => (i.id === id ? { ...i, status } : i)));
}

export function removeInquiry(id: string) {
  write(listInquiries().filter((i) => i.id !== id));
}

export function subscribeInquiries(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}
