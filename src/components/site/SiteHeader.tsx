import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";

const nav = [
  { to: "/universe", label: "Universe" },
  { to: "/fursuits", label: "Fursuits" },
  { to: "/artwork", label: "Artwork" },
  { to: "/accessories", label: "Accessories" },
  { to: "/commissions", label: "Commissions" },
  { to: "/quality-guide", label: "Quality guide" },
  { to: "/about", label: "About" },
] as const;

const more = [
  { to: "/care-guide", label: "Care guide" },
  { to: "/faq", label: "FAQ" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled || open ? "border-b border-border bg-background/80 backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <div className="mx-auto grid h-18 max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 sm:px-8 xl:flex xl:justify-between">
        <Link to="/" aria-label="Aetherpelt home" onClick={() => setOpen(false)} className="min-w-0">
          <Logo />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-6 xl:flex">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              activeProps={{ className: "text-foreground" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link to="/order" className="btn-rainbow hidden px-5! py-2.5! text-sm sm:inline-flex">
            Order your fursuit
          </Link>
          <button
            type="button"
            className="btn-glass p-3! xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden xl:hidden"
          >
            <ul className="grid gap-1 px-5 pb-6 sm:grid-cols-2 sm:px-8">
              {[...nav, ...more].map((n) => (
                <li key={n.to}>
                  <Link
                    to={n.to}
                    onClick={() => setOpen(false)}
                    className="block rounded-2xl px-4 py-3 text-lg font-medium hover:bg-secondary"
                    activeProps={{ className: "bg-secondary" }}
                  >
                    {n.label}
                  </Link>
                </li>
              ))}
              <li className="sm:col-span-2">
                <Link to="/order" onClick={() => setOpen(false)} className="btn-rainbow mt-2 w-full">
                  Order your fursuit
                </Link>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
