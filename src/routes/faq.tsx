import { createFileRoute, Link } from "@tanstack/react-router";
import { Gallery } from "@/components/site/Gallery";
import { InquiryForm } from "@/components/site/InquiryForm";
import { MyRequests } from "@/components/site/MyRequests";
import { Reveal } from "@/components/site/Reveal";
import { Container, PageHero } from "@/components/site/Section";
import { pageMeta, type AppPath } from "@/lib/brand";
import { itemsIn } from "@/lib/portfolio";

export const Route = createFileRoute("/faq")({
  head: () => ({ meta: pageMeta("Frequently Asked Questions", "Short answers. For prices, timing and availability, a person at the studio will reply to you directly.") }),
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
      <PageHero eyebrow={"FAQ"} title={"Questions We Hear Often"} intro={"Short answers. For prices, timing and availability, a person at the studio will reply to you directly."} />
      <Container className="space-y-10 py-16">
        <Prose items={[["What is the difference between a full suit and a partial?","A full suit covers the whole body. A partial is the head, paws, feet and tail worn with your own clothes."],["Do I need a reference sheet?","It helps a lot. If you do not have one, we can design one as an artwork commission first."],["How much does a suit cost?","It depends on the design. We do not publish a figure we cannot stand behind, so send a request and a person will quote it."],["Are the pictures on this site real suits?","Pictures show styles and design ideas. Your own suit is made to your design, and the studio can send progress photos of it."]]} />
      </Container>
    </>
  );
}
