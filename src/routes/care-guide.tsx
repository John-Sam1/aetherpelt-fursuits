import { createFileRoute, Link } from "@tanstack/react-router";
import { Gallery } from "@/components/site/Gallery";
import { InquiryForm } from "@/components/site/InquiryForm";
import { MyRequests } from "@/components/site/MyRequests";
import { Reveal } from "@/components/site/Reveal";
import { Container, PageHero } from "@/components/site/Section";
import { pageMeta, type AppPath } from "@/lib/brand";
import { itemsIn } from "@/lib/portfolio";

export const Route = createFileRoute("/care-guide")({
  head: () => ({ meta: pageMeta("Fursuit Care Guide", "General care advice. Always follow the notes that come with your own suit.") }),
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
      <PageHero eyebrow={"Care Guide"} title={"Keep Your Suit Looking New"} intro={"General care advice. Always follow the notes that come with your own suit."} />
      <Container className="space-y-10 py-16">
        <Prose items={[["After Every Wear","Turn the suit inside out where you can and dry it fully with moving air before storing it."],["Brushing","Brush gently in the direction of the fur with a soft pet brush, starting at the tips."],["Cleaning","Spot-clean first. Ask the maker before machine washing, and never use heat on synthetic fur."],["Storage","Keep it cool, dry and out of sunlight, with the head supported so it holds its shape."]]} />
      </Container>
    </>
  );
}
