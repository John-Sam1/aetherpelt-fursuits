import { beforeEach, describe, expect, it, vi } from "vitest";
import { answerQuestion } from "@/lib/companion";
import { validateInquiry, type InquiryInput } from "@/lib/inquiries";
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
  it("never calls a picture real photography or a finished customer project", () => {
    for (const item of portfolio) {
      expect(["concept", "ai", "showcase"]).toContain(item.kind);
      expect(kindInfo[item.kind].label).not.toMatch(/AI|photograph|customer/i);
    }
  });
});
