"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import {
  ArrowForwardIcon,
  BookmarkIcon,
  CloseIcon,
  DashboardIcon,
  MenuIcon,
  PersonSearchIcon,
  SchoolIcon,
  SettingsIcon,
  VerifiedIcon,
} from "./Icons";
import { ThemeCycleToggle } from "./ThemeToggle";
import {
  ApiError,
  clearAuthSession,
  getAuthSession,
  getCurrentUser,
  refreshAuthSessionIfNeeded,
  signOut,
  updateAuthSessionUser,
  useAuthSession,
  type MeResponse,
} from "@/lib/api";

const NAV_GROUPS: {
  label?: string;
  items: {
    href: string;
    label: string;
    icon: typeof DashboardIcon;
    exact?: boolean;
  }[];
}[] = [
  {
    items: [
      {
        href: "/admin",
        label: "Overview",
        icon: DashboardIcon,
        exact: true,
      },
    ],
  },
  {
    label: "Content",
    items: [
      {
        href: "/admin/universities",
        label: "Universities",
        icon: SchoolIcon,
      },
      {
        href: "/admin/funding",
        label: "Funding opportunities",
        icon: BookmarkIcon,
      },
      {
        href: "/admin/professors",
        label: "Professors",
        icon: PersonSearchIcon,
      },
    ],
  },
  {
    label: "Verification",
    items: [
      {
        href: "/admin/verifications",
        label: "Queue & history",
        icon: VerifiedIcon,
      },
    ],
  },
];

function isActivePath(pathname: string, href: string, exact?: boolean) {
  if (exact) return pathname === href;
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const session = useAuthSession();
  const [status, setStatus] = useState<
    "checking" | "ready" | "anon" | "forbidden" | "error"
  >("checking");
  const [user, setUser] = useState<MeResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const checkAccess = useCallback(async () => {
    await Promise.resolve();
    setStatus("checking");
    setError(null);
    await refreshAuthSessionIfNeeded();
    const current = getAuthSession();
    if (!current) {
      setStatus("anon");
      return;
    }
    try {
      const me = await getCurrentUser(current.access_token);
      updateAuthSessionUser({ full_name: me.full_name, is_admin: me.is_admin });
      setUser(me);
      setStatus(me.is_admin ? "ready" : "forbidden");
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        clearAuthSession();
        setStatus("anon");
        return;
      }
      setError(
        err instanceof ApiError
          ? err.message
          : "Unable to verify your admin access right now."
      );
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    // Async access check; all state updates happen after awaiting the API.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void checkAccess();
  }, [checkAccess, session?.access_token]);

  const [lastPathname, setLastPathname] = useState(pathname);
  if (lastPathname !== pathname) {
    setLastPathname(pathname);
    setMobileNavOpen(false);
  }

  async function handleLogout() {
    await signOut();
    router.push("/login");
  }

  if (status !== "ready") {
    const nextPath = encodeURIComponent(pathname || "/admin");
    return (
      <div className="min-h-screen bg-page text-text flex flex-col">
        <div className="border-b border-border bg-surface px-4 sm:px-6 min-h-[64px] flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 text-text no-underline min-h-[44px]"
          >
            <span
              aria-hidden="true"
              className="brand-mark inline-flex h-8 w-8 items-center justify-center rounded-[10px] font-serif text-[19px] italic leading-none"
            >
              F
            </span>
            <span className="text-[18px] leading-[24px] font-semibold tracking-[-0.03em]">
              Funded <span className="text-muted font-normal">Admin</span>
            </span>
          </Link>
          <ThemeCycleToggle />
        </div>
        <main className="flex-1 flex items-center justify-center px-4 py-16">
          <div className="w-full max-w-[460px] bg-surface border border-border rounded-2xl p-6 sm:p-8 flex flex-col gap-4">
            {status === "checking" && (
              <>
                <h1 className="text-[22px] leading-[28px] font-semibold text-text">
                  Checking admin access
                </h1>
                <p className="text-[14px] leading-[22px] text-muted">
                  Verifying your session with the Funded API...
                </p>
              </>
            )}

            {status === "anon" && (
              <>
                <h1 className="text-[22px] leading-[28px] font-semibold text-text">
                  Admin sign-in required
                </h1>
                <p className="text-[14px] leading-[22px] text-muted">
                  The admin area uses your Funded account. Sign in with an
                  administrator account to manage universities, funding, and
                  professors.
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  <Link
                    href={`/login?next=${nextPath}`}
                    className="inline-flex items-center justify-center bg-accent text-accent-text-on hover:bg-accent-hover rounded-lg px-4 min-h-[42px] text-[14px] font-semibold no-underline transition-colors duration-150 ease-out"
                  >
                    Log in
                  </Link>
                  <Link
                    href="/"
                    className="inline-flex items-center justify-center border border-border bg-surface text-text hover:border-border-strong rounded-lg px-4 min-h-[42px] text-[14px] font-medium no-underline transition-colors duration-150 ease-out"
                  >
                    Back to site
                  </Link>
                </div>
              </>
            )}

            {status === "forbidden" && (
              <>
                <h1 className="text-[22px] leading-[28px] font-semibold text-text">
                  Admin access required
                </h1>
                <p className="text-[14px] leading-[22px] text-muted">
                  You are signed in as{" "}
                  <span className="font-medium text-text">
                    {user?.email ?? session?.email}
                  </span>
                  , but this account does not have administrator privileges.
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  <Link
                    href="/directory"
                    className="inline-flex items-center justify-center bg-accent text-accent-text-on hover:bg-accent-hover rounded-lg px-4 min-h-[42px] text-[14px] font-semibold no-underline transition-colors duration-150 ease-out"
                  >
                    Go to workspace
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="inline-flex items-center justify-center border border-border bg-surface text-text hover:border-border-strong rounded-lg px-4 min-h-[42px] text-[14px] font-medium cursor-pointer transition-colors duration-150 ease-out"
                  >
                    Log out
                  </button>
                </div>
              </>
            )}

            {status === "error" && (
              <>
                <h1 className="text-[22px] leading-[28px] font-semibold text-text">
                  Could not verify admin access
                </h1>
                <p className="text-[14px] leading-[22px] text-error">
                  {error}
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => void checkAccess()}
                    className="inline-flex items-center justify-center bg-accent text-accent-text-on hover:bg-accent-hover rounded-lg px-4 min-h-[42px] text-[14px] font-semibold cursor-pointer transition-colors duration-150 ease-out"
                  >
                    Try again
                  </button>
                  <Link
                    href="/"
                    className="inline-flex items-center justify-center border border-border bg-surface text-text hover:border-border-strong rounded-lg px-4 min-h-[42px] text-[14px] font-medium no-underline transition-colors duration-150 ease-out"
                  >
                    Back to site
                  </Link>
                </div>
              </>
            )}
          </div>
        </main>
      </div>
    );
  }

  const renderNav = () => (
    <div className="flex flex-col gap-7">
      <Link
        href="/admin"
        className="inline-flex items-center gap-2.5 px-2 text-text no-underline min-h-[44px]"
      >
        <span
          aria-hidden="true"
          className="brand-mark inline-flex h-8 w-8 items-center justify-center rounded-[10px] font-serif text-[19px] italic leading-none"
        >
          F
        </span>
        <span className="text-[18px] leading-[24px] font-semibold tracking-[-0.03em]">
          Funded <span className="text-muted font-normal">Admin</span>
        </span>
      </Link>

      <nav aria-label="Admin navigation" className="flex flex-col gap-5">
        {NAV_GROUPS.map((group, groupIndex) => (
          <div key={group.label ?? groupIndex} className="flex flex-col gap-1">
            {group.label && (
              <p className="px-3 pb-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                {group.label}
              </p>
            )}
            {group.items.map((item) => {
              const Icon = item.icon;
              const active = isActivePath(pathname, item.href, item.exact);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setMobileNavOpen(false)}
                  className={`flex items-center gap-3 px-3 min-h-[42px] rounded-lg text-[14px] leading-[20px] font-medium no-underline transition-colors duration-150 ease-out ${
                    active
                      ? "bg-tint text-tint-text"
                      : "text-muted hover:text-text hover:bg-page"
                  }`}
                >
                  <Icon className="w-[18px] h-[18px]" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
        ))}
      </nav>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-page text-text">
      <aside
        aria-label="Admin sidebar"
        className="hidden lg:flex w-[248px] shrink-0 bg-surface border-r border-border sticky top-0 h-screen flex-col justify-between px-4 py-5 overflow-y-auto"
      >
        {renderNav()}
        <div className="flex flex-col gap-2 border-t border-border pt-4">
          <Link
            href="/"
            className="flex items-center gap-3 px-3 min-h-[42px] rounded-lg text-[14px] font-medium text-muted hover:text-text hover:bg-page no-underline transition-colors duration-150 ease-out"
          >
            <ArrowForwardIcon className="w-[18px] h-[18px] rotate-180" />
            Back to site
          </Link>
          <div className="flex items-center justify-between gap-2 px-3 pt-1">
            <div className="min-w-0">
              <p className="text-[13px] font-medium text-text truncate">
                {user?.full_name ?? "Admin"}
              </p>
              <p className="text-[12px] text-muted truncate">{user?.email}</p>
            </div>
            <ThemeCycleToggle />
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="flex items-center gap-3 px-3 min-h-[42px] rounded-lg text-[14px] font-medium text-muted hover:text-text hover:bg-page cursor-pointer text-left transition-colors duration-150 ease-out"
          >
            <SettingsIcon className="w-[18px] h-[18px]" />
            Log out
          </button>
        </div>
      </aside>

      {mobileNavOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-text/25"
            aria-hidden="true"
            onClick={() => setMobileNavOpen(false)}
          />
          <aside
            aria-label="Mobile admin navigation"
            className="relative z-10 w-[272px] max-w-[85vw] bg-surface border-r border-border flex flex-col justify-between px-4 py-5 overflow-y-auto"
          >
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <span className="text-[13px] font-semibold uppercase tracking-[0.14em] text-muted px-2">
                  Admin menu
                </span>
                <button
                  type="button"
                  aria-label="Close admin navigation"
                  onClick={() => setMobileNavOpen(false)}
                  className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-lg text-muted hover:text-text hover:bg-page cursor-pointer"
                >
                  <CloseIcon className="w-5 h-5" />
                </button>
              </div>
              {renderNav()}
            </div>
            <div className="flex flex-col gap-2 border-t border-border pt-4">
              <Link
                href="/"
                className="flex items-center gap-3 px-3 min-h-[42px] rounded-lg text-[14px] font-medium text-muted hover:text-text hover:bg-page no-underline"
              >
                <ArrowForwardIcon className="w-[18px] h-[18px] rotate-180" />
                Back to site
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="flex items-center gap-3 px-3 min-h-[42px] rounded-lg text-[14px] font-medium text-muted hover:text-text hover:bg-page cursor-pointer text-left"
              >
                <SettingsIcon className="w-[18px] h-[18px]" />
                Log out
              </button>
            </div>
          </aside>
        </div>
      )}

      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-20 min-h-[64px] py-2 bg-surface border-b border-border px-4 sm:px-6 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              aria-label="Open admin navigation"
              aria-expanded={mobileNavOpen}
              onClick={() => setMobileNavOpen(true)}
              className="lg:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-lg border border-border text-text hover:border-border-strong cursor-pointer shrink-0"
            >
              <MenuIcon className="w-5 h-5" />
            </button>
            <span className="text-[14px] font-medium text-text truncate">
              Funded Admin
            </span>
          </div>
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <Link
              href="/"
              className="hidden sm:inline-flex items-center gap-1.5 min-h-[40px] px-2 text-[13px] font-medium text-muted hover:text-text no-underline transition-colors duration-150 ease-out"
            >
              View site
              <ArrowForwardIcon className="w-3.5 h-3.5" />
            </Link>
            <ThemeCycleToggle />
          </div>
        </header>

        <main
          id="main-content"
          className="flex-1 max-w-[1180px] w-full mx-auto px-4 sm:px-6 py-8"
        >
          {children}
        </main>
      </div>
    </div>
  );
}
