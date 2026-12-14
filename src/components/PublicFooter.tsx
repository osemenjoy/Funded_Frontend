import Link from "next/link";

export function PublicFooter() {
  return (
    <footer className="border-t border-border bg-surface mt-12">
      <div className="max-w-[1100px] mx-auto px-4 sm:px-6 py-8 flex flex-wrap items-center justify-between gap-4 text-[14px] leading-[20px] text-muted">
        <span>Funded · 2026</span>
        <nav aria-label="Footer" className="flex flex-wrap items-center gap-4 sm:gap-6">
          <Link
            href="/#how"
            className="text-muted hover:text-link no-underline hover:underline inline-flex items-center min-h-[44px] transition-colors duration-150 ease-out"
          >
            About
          </Link>
          <Link
            href="/#trust"
            className="text-muted hover:text-link no-underline hover:underline inline-flex items-center min-h-[44px] transition-colors duration-150 ease-out"
          >
            Sources
          </Link>
          <Link
            href="/#trust"
            className="text-muted hover:text-link no-underline hover:underline inline-flex items-center min-h-[44px] transition-colors duration-150 ease-out"
          >
            Privacy
          </Link>
          <Link
            href="/#cta"
            className="text-muted hover:text-link no-underline hover:underline inline-flex items-center min-h-[44px] transition-colors duration-150 ease-out"
          >
            Contact
          </Link>
        </nav>
      </div>
    </footer>
  );
}
