import { Logo } from "@/components/site/Logo";
import { CTA } from "@/components/site/CTA";
import { BOOKING_URL } from "@/lib/site-config";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const links = [
  { label: "The Offering", href: "#what" },
  { label: "The Process", href: "#process" },
  { label: "Listen", href: "#listen" },
  { label: "About", href: "#about" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-700",
        scrolled
          ? "bg-ivory/85 py-3 backdrop-blur-md shadow-[0_1px_0_oklch(0.885_0.022_82/0.6)]"
          : "bg-transparent py-5",
      )}
    >
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          className={cn(
            "flex items-center gap-3 transition-colors",
            scrolled ? "text-charcoal" : "text-ivory",
          )}
        >
          <Logo className="h-7" />
          <span className="font-serif text-lg tracking-wide-sm">Mother Codes</span>
        </a>

        <nav className="hidden items-center gap-9 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={cn(
                "font-sans text-[0.7rem] uppercase tracking-wide-sm transition-colors",
                scrolled
                  ? "text-charcoal/70 hover:text-charcoal"
                  : "text-ivory/80 hover:text-ivory",
              )}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <CTA
          href={BOOKING_URL}
          external
          variant={scrolled ? "solid" : "light"}
          className="hidden px-6 py-2.5 sm:inline-flex"
        >
          Book a Call
        </CTA>
      </div>
    </header>
  );
}
