import { createFileRoute, Link } from "@tanstack/react-router";
import { Gallery } from "@/components/site/Gallery";
import { InquiryForm } from "@/components/site/InquiryForm";
import { MyRequests } from "@/components/site/MyRequests";
import { Reveal } from "@/components/site/Reveal";
import { Container, PageHero } from "@/components/site/Section";
import { pageMeta, type AppPath } from "@/lib/brand";
import { itemsIn } from "@/lib/portfolio";

export const Route = createFileRoute("/terms")({
  head: () => ({ meta: pageMeta("Terms and Conditions", "Draft wording that the studio must review before the site goes live. Payment, refund and delivery terms are not set yet.") }),
  component: Page,
});

function Prose({ items }: { items: [string, string][] }) {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {items.map(([title, text], i) => (
        <Reveal key={title} delay={i * 0.06} className="glass rounded-3xl p-6">
          <h2 className="text-xl font-semibold">{title}</h2>
          <p className="mt-2 leading-relaxed text-muted-foreground">{text}</p>
        </Reveal>
      ))}
    </div>
  );
}

function Cta({ to, label }: { to: AppPath; label: string }) {
  return (
    <div className="text-center">
      <Link to={to} className="btn-rainbow">
        {label}
      </Link>
    </div>
  );
}

void [Gallery, InquiryForm, MyRequests, Prose, Cta, itemsIn];

function Page() {
  return (
    <>
      <PageHero eyebrow={"Terms"} title={"Terms and Conditions"} intro={"Draft wording that the studio must review before the site goes live. Payment, refund and delivery terms are not set yet."} />
      <Container className="space-y-10 py-16">
        <Prose items={[["Requests","Sending a request does not create an order. An order begins only when you and the studio agree a design and quote in writing."],["Pictures","Pictures show styles and design ideas. Your finished piece is made to your own design and will differ."],["Your Character","You keep the rights to your own character designs."]]} />
      </Container>
    </>
  );
}
