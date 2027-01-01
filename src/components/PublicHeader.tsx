"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { MouseEvent } from "react";
import { useAuthSession } from "@/lib/api";
import { ThemeCycleToggle } from "./ThemeToggle";

interface PublicHeaderProps {
  active?: "landing" | "browse" | "professors" | "login" | "register";
}

export function PublicHeader({ active }: PublicHeaderProps) {
  const session = useAuthSession();
  const pathname = usePathname();

  function handleBrandClick(event: MouseEvent<HTMLAnchorElement>) {
    if (pathname !== "/") return;
    event.preventDefault();
    window.history.replaceState(window.history.state, "", "/");
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  }

  return (
    <header className="site-header w-full">
      <div className="max-w-[1100px] mx-auto px-3 sm:px-6 min-h-[68px] py-2 flex items-center justify-between gap-3">
        <Link
          href="/"
          aria-label="Funded home"
          onClick={handleBrandClick}
          className="group inline-flex items-center gap-2.5 text-text no-underline min-h-[44px] shrink-0"
        >
          <span
            aria-hidden="true"
            className="brand-mark inline-flex h-8 w-8 items-center justify-center rounded-[10px] font-serif text-[19px] italic leading-none"
          >
            F
          </span>
          <span className="hidden sm:inline text-[19px] leading-[24px] font-semibold tracking-[-0.03em]">
            Funded
          </span>
        </Link>

        <nav
          aria-label="Primary"
          className="flex items-center gap-0 sm:gap-2 shrink-0"
        >
          <Link
            href="/browse"
            aria-current={active === "browse" ? "page" : undefined}
            className="nav-link no-underline inline-flex items-center px-2 sm:px-2.5 min-h-[44px] text-[13px] sm:text-[14px] leading-[20px] font-medium"
          >
            Browse
          </Link>
          <Link
            href="/professors"
            aria-current={active === "professors" ? "page" : undefined}
            className="nav-link no-underline inline-flex items-center px-2 sm:px-2.5 min-h-[44px] text-[13px] sm:text-[14px] leading-[20px] font-medium"
          >
            Professors
          </Link>
          {session?.is_admin && (
            <Link
              href="/admin"
              className="nav-link hidden sm:inline-flex no-underline items-center px-2 sm:px-2.5 min-h-[44px] text-[13px] sm:text-[14px] leading-[20px] font-medium"
            >
              Admin
            </Link>
          )}
          <ThemeCycleToggle className="mx-0.5 sm:mx-1" />
          {session ? (
            <Link
              href="/directory"
              className="primary-cta inline-flex items-center justify-center bg-accent text-accent-text-on hover:bg-accent-hover transition-all duration-200 ease-out rounded-full px-3.5 sm:px-5 min-h-[42px] no-underline font-semibold text-[13px] sm:text-[14px] leading-[20px] active:scale-[0.98] motion-reduce:transform-none"
            >
              <span className="sm:hidden">Workspace</span>
              <span className="hidden sm:inline">Open workspace</span>
            </Link>
          ) : (
            <Link
              href="/login"
              aria-current={active === "login" ? "page" : undefined}
              className="primary-cta inline-flex items-center justify-center bg-accent text-accent-text-on hover:bg-accent-hover transition-all duration-200 ease-out rounded-full px-3.5 sm:px-5 min-h-[42px] no-underline font-semibold text-[13px] sm:text-[14px] leading-[20px] active:scale-[0.98] motion-reduce:transform-none"
            >
              Log in
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
