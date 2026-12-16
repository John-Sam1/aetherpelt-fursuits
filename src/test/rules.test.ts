import { beforeEach, describe, expect, it, vi } from "vitest";
import { answerQuestion } from "@/lib/companion";
import { listInquiries, saveInquiry, validateInquiry, type InquiryInput } from "@/lib/inquiries";
import { kindInfo, portfolio } from "@/lib/portfolio";

const base: InquiryInput = {
  type: "fursuit",
  name: "Robin",
  email: "robin@example.com",
  consent: true,
  fields: {},
  files: [],
};

describe("inquiries", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    window.localStorage.clear();
  });

  it("needs a valid email and the customer's permission", () => {
    expect(validateInquiry({ ...base, email: "robin" })["email"]).toBeTruthy();
    expect(validateInquiry({ ...base, consent: false })["consent"]).toBeTruthy();
    expect(validateInquiry(base)).toEqual({});
  });

  it("stores a valid inquiry as New", () => {
    const result = saveInquiry(base);
    expect(result.ok).toBe(true);
    expect(listInquiries()[0]?.status).toBe("New");
  });

  it("never reports success when saving fails", () => {
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("full");
    });
    const result = saveInquiry(base);
    expect(result.ok).toBe(false);
    expect(listInquiries()).toHaveLength(0);
  });
});

describe("Furry Companion", () => {
  it.each(["How much does a full suit cost?", "When will my suit be delivered?", "Do you offer a guarantee?"])(
    "hands %s to a human without inventing an answer",
    (question) => {
      const reply = answerQuestion(question);
      expect(reply.handoff).toBe(true);
      expect(reply.text).not.toMatch(/[$€£]|\d/);
    },
  );

  it("hands over when it does not know", () => {
    expect(answerQuestion("zxqv blorp").handoff).toBe(true);
  });

  it("answers a known topic itself", () => {
    expect(answerQuestion("Tell me about kemono suits").handoff).toBe(false);
  });
});

describe("picture labels", () => {
  it("never shows a generated picture as a real photograph or finished project", () => {
    for (const item of portfolio) {
      expect(["concept", "ai"]).toContain(item.kind);
      expect(kindInfo[item.kind].label).toMatch(/AI-generated/);
    }
  });
});
