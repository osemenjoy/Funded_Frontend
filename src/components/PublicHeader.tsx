"use client";

import Link from "next/link";
import { useAuthSession } from "@/lib/api";

interface PublicHeaderProps {
  active?: "landing" | "browse" | "professors" | "login" | "register";
}

export function PublicHeader({ active }: PublicHeaderProps) {
  const session = useAuthSession();

  return (
    <header className="w-full bg-surface border-b border-border">
      <div className="max-w-[1100px] mx-auto px-4 sm:px-6 min-h-[72px] py-3 md:py-0 flex flex-wrap items-center justify-between gap-3 sm:gap-4">
        <Link
          href="/"
          className="text-[20px] leading-[26px] font-medium text-text no-underline hover:text-link transition-colors duration-150 ease-out inline-flex items-center min-h-[44px]"
        >
          Funded
        </Link>

        <nav
          aria-label="Primary"
          className="flex flex-wrap items-center gap-4 sm:gap-6"
        >
          <Link
            href="/browse"
            aria-current={active === "browse" ? "page" : undefined}
            className={`no-underline inline-flex items-center min-h-[44px] transition-colors duration-150 ease-out ${
              active === "browse"
                ? "text-[15px] leading-[20px] font-medium text-link border-b-2 border-link"
                : "text-[15px] leading-[24px] text-muted hover:text-text"
            }`}
          >
            Browse
          </Link>
          <Link
            href="/professors"
            aria-current={active === "professors" ? "page" : undefined}
            className={`no-underline inline-flex items-center min-h-[44px] transition-colors duration-150 ease-out ${
              active === "professors"
                ? "text-[15px] leading-[20px] font-medium text-link border-b-2 border-link"
                : "text-[15px] leading-[24px] text-muted hover:text-text"
            }`}
          >
            Professors
          </Link>
          {session ? (
            <Link
              href="/directory"
              className="inline-flex items-center justify-center bg-accent text-accent-text-on hover:bg-accent-hover transition-colors duration-150 ease-out rounded-[8px] px-5 min-h-[44px] no-underline font-medium text-[14px] leading-[20px] active:scale-[0.99] motion-reduce:transform-none"
            >
              Open workspace
            </Link>
          ) : (
            <Link
              href="/login"
              aria-current={active === "login" ? "page" : undefined}
              className="inline-flex items-center justify-center bg-accent text-accent-text-on hover:bg-accent-hover transition-colors duration-150 ease-out rounded-[8px] px-5 min-h-[44px] no-underline font-medium text-[14px] leading-[20px] active:scale-[0.99] motion-reduce:transform-none"
            >
              Log in
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
