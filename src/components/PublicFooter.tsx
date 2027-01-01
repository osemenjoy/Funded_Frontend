import Link from "next/link";
import { CONTACT_EMAIL } from "@/lib/site";

const EXPLORE_LINKS = [
  { href: "/browse", label: "Browse funding" },
  { href: "/professors", label: "Recruiting professors" },
  { href: "/directory", label: "Student workspace" },
];

const LEARN_LINKS = [
  { href: "/#how", label: "How it works" },
  { href: "/#trust", label: "How we verify" },
  { href: "/#faq", label: "FAQ" },
];

export function PublicFooter() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="max-w-[1100px] mx-auto px-4 sm:px-6 py-12 md:py-14">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div className="flex flex-col gap-4 max-w-[300px]">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-text no-underline self-start"
            >
              <span
                aria-hidden="true"
                className="brand-mark inline-flex h-8 w-8 items-center justify-center rounded-[10px] font-serif text-[19px] italic leading-none"
              >
                F
              </span>
              <span className="text-[19px] leading-[24px] font-semibold tracking-[-0.03em]">
                Funded
              </span>
            </Link>
            <p className="text-[14px] leading-[22px] text-muted">
              Verified Canadian graduate funding and recruiting professors, so
              you can spend less time searching and more time applying.
            </p>
          </div>

          <nav aria-label="Explore" className="flex flex-col gap-2">
            <span className="text-[12px] font-semibold uppercase tracking-[0.16em] text-text">
              Explore
            </span>
            {EXPLORE_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[14px] leading-[20px] text-muted hover:text-link no-underline inline-flex items-center min-h-[32px] transition-colors duration-150 ease-out"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <nav aria-label="Learn" className="flex flex-col gap-2">
            <span className="text-[12px] font-semibold uppercase tracking-[0.16em] text-text">
              Learn
            </span>
            {LEARN_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[14px] leading-[20px] text-muted hover:text-link no-underline inline-flex items-center min-h-[32px] transition-colors duration-150 ease-out"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <nav aria-label="Contact" className="flex flex-col gap-2">
            <span className="text-[12px] font-semibold uppercase tracking-[0.16em] text-text">
              Contact
            </span>
            <Link
              href="/#contact"
              className="text-[14px] leading-[20px] text-muted hover:text-link no-underline inline-flex items-center min-h-[32px] transition-colors duration-150 ease-out"
            >
              Send a message
            </Link>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="text-[14px] leading-[20px] text-muted hover:text-link no-underline inline-flex items-center min-h-[32px] transition-colors duration-150 ease-out break-all"
            >
              {CONTACT_EMAIL}
            </a>
          </nav>
        </div>

        <div className="mt-10 pt-6 border-t border-border flex flex-wrap items-center justify-between gap-3 text-[13px] leading-[20px] text-muted">
          <span>© 2026 Funded. Made for graduate applicants in Canada.</span>
          <span>Every listing links back to an official source.</span>
        </div>
      </div>
    </footer>
  );
}
