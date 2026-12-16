import { createFileRoute } from "@tanstack/react-router";
import { Container, DemoNote, PageHero } from "@/components/site/Section";
import { useInquiries } from "@/components/site/useInquiries";
import { pageMeta } from "@/lib/brand";
import { inquiryStatuses, removeInquiry, typeLabel, updateInquiryStatus, type InquiryStatus } from "@/lib/inquiries";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [...pageMeta("Owner dashboard", "Manage inquiries."), { name: "robots", content: "noindex" }],
  }),
  component: Admin,
});

function Admin() {
  const items = useInquiries();
  return (
    <>
      <PageHero eyebrow="Owner" title="Owner dashboard" intro="Review requests, commission inquiries and questions passed on by the Furry Companion." />
      <Container className="space-y-6 py-16">
        <DemoNote>
          There is no owner sign-in yet and this page shows only requests made in this browser.
          Managing the portfolio, products, FAQs and assistant knowledge is not built yet.
        </DemoNote>
        {items.length === 0 && <p className="text-muted-foreground">No requests saved in this browser yet.</p>}
        {items.map((i) => (
          <article key={i.id} className="glass rounded-3xl p-6">
            <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4">
              <div className="min-w-0">
                <h2 className="truncate font-sans text-lg font-semibold">
                  {typeLabel[i.type]} · {i.id}
                </h2>
                <p className="truncate text-sm text-muted-foreground">
                  {i.name} · {i.email} · {new Date(i.createdAt).toLocaleString()}
                </p>
              </div>
              <select
                aria-label={`Status of ${i.id}`}
                className="field w-auto"
                value={i.status}
                onChange={(e) => updateInquiryStatus(i.id, e.target.value as InquiryStatus)}
              >
                {inquiryStatuses.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </div>
            <dl className="mt-4 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
              {Object.entries(i.fields).map(([k, v]) => (
                <div key={k}>
                  <dt className="text-muted-foreground">{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
              {i.files.length > 0 && (
                <div>
                  <dt className="text-muted-foreground">Reference files (names only)</dt>
                  <dd>{i.files.join(", ")}</dd>
                </div>
              )}
            </dl>
            <button type="button" className="btn-glass mt-4 px-4! py-2! text-sm" onClick={() => removeInquiry(i.id)}>
              Delete request
            </button>
          </article>
        ))}
      </Container>
    </>
  );
}
