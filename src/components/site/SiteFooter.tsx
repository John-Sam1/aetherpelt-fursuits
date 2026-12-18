import { Link } from "@tanstack/react-router";
import { brand } from "@/lib/brand";
import { Logo } from "./Logo";

const groups = [
  {
    title: "Create",
    links: [
      { to: "/fursuits", label: "Fursuit Collection" },
      { to: "/artwork", label: "Artwork Gallery" },
      { to: "/accessories", label: "Accessories Shop" },
      { to: "/commissions", label: "Custom Commissions" },
      { to: "/order", label: "Order Your Fursuit" },
    ],
  },
  {
    title: "Learn",
    links: [
      { to: "/universe", label: "Explore Our Universe" },
      { to: "/quality-guide", label: "Real vs. Fake Quality Guide" },
      { to: "/care-guide", label: "Fursuit Care Guide" },
      { to: "/faq", label: "Frequently Asked Questions" },
    ],
  },
  {
    title: "Studio",
    links: [
      { to: "/about", label: "About Our Brand" },
      { to: "/contact", label: "Contact & Support" },
      { to: "/privacy", label: "Privacy Policy" },
      { to: "/terms", label: "Terms & Conditions" },
    ],
  },
] as const;

export function SiteFooter() {
  return (
    <footer className="relative mt-24 border-t border-border bg-surface">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
            {brand.tagline} Custom fursuits, original artwork and accessories, made with care.
          </p>
        </div>
        {groups.map((g) => (
          <nav key={g.title} aria-label={g.title}>
            <h2 className="font-sans text-sm font-semibold uppercase tracking-widest text-cyan">{g.title}</h2>
            <ul className="mt-4 space-y-2.5">
              {g.links.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <p className="border-t border-border px-5 py-5 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} {brand.full}. Pictures show styles and design ideas; every piece is made to order.
      </p>
    </footer>
  );
}
