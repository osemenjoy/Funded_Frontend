"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  BellIcon,
  BookmarkIcon,
  ChevronDownIcon,
  CloseIcon,
  DashboardIcon,
  KanbanIcon,
  MailIcon,
  MenuIcon,
  PersonSearchIcon,
  SchoolIcon,
  SearchIcon,
  SettingsIcon,
} from "./Icons";
import {
  deriveDisplayName,
  getInitials,
  refreshAuthSessionIfNeeded,
  signOut,
  useAuthSession,
} from "@/lib/api";

export type WorkspaceNavKey =
  | "overview"
  | "funding"
  | "professors"
  | "applications"
  | "outreach"
  | "saved"
  | "settings";

const SIDEBAR_KEY = "funded-sidebar-open";
const SIDEBAR_EVENT = "funded-sidebar-change";

function subscribeSidebar(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(SIDEBAR_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(SIDEBAR_EVENT, callback);
  };
}

function getSidebarSnapshot(): boolean {
  try {
    return window.localStorage.getItem(SIDEBAR_KEY) !== "false";
  } catch {
    return true;
  }
}

function getSidebarServerSnapshot(): boolean {
  return true;
}

function toggleSidebarPreference() {
  const next = !getSidebarSnapshot();
  try {
    window.localStorage.setItem(SIDEBAR_KEY, String(next));
  } catch {
    // ignore storage errors
  }
  window.dispatchEvent(new Event(SIDEBAR_EVENT));
}

interface WorkspaceShellProps {
  activeNav?: WorkspaceNavKey;
  searchValue?: string;
  onSearchChange?: (val: string) => void;
  children: React.ReactNode;
}

export function WorkspaceShell({
  activeNav = "funding",
  searchValue,
  onSearchChange,
  children,
}: WorkspaceShellProps) {
  const router = useRouter();
  const pathname = usePathname();
  const session = useAuthSession();
  const displayName = deriveDisplayName(session);
  const initials = getInitials(displayName);
  const [localSearch, setLocalSearch] = useState(searchValue ?? "");
  const displayedSearch = searchValue !== undefined ? searchValue : localSearch;
  const desktopSidebarOpen = useSyncExternalStore(
    subscribeSidebar,
    getSidebarSnapshot,
    getSidebarServerSnapshot
  );
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);
  const userRef = useRef<HTMLDivElement>(null);
  const [lastPathname, setLastPathname] = useState(pathname);

  if (lastPathname !== pathname) {
    setLastPathname(pathname);
    setMobileNavOpen(false);
    setNotifOpen(false);
    setUserMenuOpen(false);
  }

  useEffect(() => {
    void refreshAuthSessionIfNeeded();
  }, []);

  async function handleLogout() {
    setUserMenuOpen(false);
    await signOut();
    router.push("/login");
  }

  function toggleDesktopSidebar() {
    toggleSidebarPreference();
  }

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setMobileNavOpen(false);
        setNotifOpen(false);
        setUserMenuOpen(false);
      }
    }
    function handleClickOutside(e: MouseEvent) {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
      if (userRef.current && !userRef.current.contains(e.target as Node)) {
        setUserMenuOpen(false);
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  function handleGlobalSearchInput(val: string) {
    setLocalSearch(val);
    if (onSearchChange) {
      onSearchChange(val);
    }
  }

  function handleGlobalSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!onSearchChange) {
      const q = localSearch.trim();
      router.push(q ? `/directory?q=${encodeURIComponent(q)}` : "/directory");
    }
  }

  const navLinkClass = (key: WorkspaceNavKey) =>
    `flex items-center gap-3 px-3 min-h-[44px] rounded-[8px] font-medium text-[14px] leading-[20px] no-underline transition-colors duration-150 ease-out whitespace-nowrap ${
      activeNav === key
        ? "bg-tint text-tint-text"
        : "text-muted hover:text-text hover:bg-page"
    }`;

  const renderSidebarNav = (isMobile: boolean) => (
    <>
      <div className="flex flex-col gap-8">
        <div className="flex items-center justify-between px-3">
          <Link
            href="/"
            className="text-[20px] leading-[26px] font-medium text-text no-underline hover:text-link transition-colors duration-150 ease-out inline-flex items-center min-h-[44px]"
          >
            Funded
          </Link>
          {isMobile && (
            <button
              type="button"
              aria-label="Close navigation menu"
              onClick={() => setMobileNavOpen(false)}
              className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-[8px] text-muted hover:text-text hover:bg-page cursor-pointer"
            >
              <CloseIcon className="w-5 h-5" />
            </button>
          )}
        </div>

        <nav aria-label="Workspace main" className="flex flex-col gap-6">
          <div className="flex flex-col gap-1">
            <Link
              href="/directory?tab=overview"
              aria-current={activeNav === "overview" ? "page" : undefined}
              onClick={() => setMobileNavOpen(false)}
              className={navLinkClass("overview")}
            >
              <DashboardIcon className="w-[18px] h-[18px]" />
              <span>Overview</span>
            </Link>
          </div>

          <div className="flex flex-col gap-1">
            <p className="px-3 pb-1 font-medium text-[13px] leading-[18px] text-muted">
              Discover
            </p>
            <Link
              href="/directory"
              aria-current={activeNav === "funding" ? "page" : undefined}
              onClick={() => setMobileNavOpen(false)}
              className={navLinkClass("funding")}
            >
              <SchoolIcon className="w-[18px] h-[18px]" />
              <span>Funding</span>
            </Link>
            <Link
              href="/directory?tab=professors"
              aria-current={activeNav === "professors" ? "page" : undefined}
              onClick={() => setMobileNavOpen(false)}
              className={navLinkClass("professors")}
            >
              <PersonSearchIcon className="w-[18px] h-[18px]" />
              <span>Professors</span>
            </Link>
          </div>

          <div className="flex flex-col gap-1">
            <p className="px-3 pb-1 font-medium text-[13px] leading-[18px] text-muted">
              My journey
            </p>
            <Link
              href="/directory?tab=applications"
              aria-current={activeNav === "applications" ? "page" : undefined}
              onClick={() => setMobileNavOpen(false)}
              className={navLinkClass("applications")}
            >
              <KanbanIcon className="w-[18px] h-[18px]" />
              <span>Applications</span>
            </Link>
            <Link
              href="/directory?tab=outreach"
              aria-current={activeNav === "outreach" ? "page" : undefined}
              onClick={() => setMobileNavOpen(false)}
              className={navLinkClass("outreach")}
            >
              <MailIcon className="w-[18px] h-[18px]" />
              <span>Outreach</span>
            </Link>
            <Link
              href="/directory?tab=saved"
              aria-current={activeNav === "saved" ? "page" : undefined}
              onClick={() => setMobileNavOpen(false)}
              className={navLinkClass("saved")}
            >
              <BookmarkIcon className="w-[18px] h-[18px]" />
              <span>Saved</span>
            </Link>
          </div>
        </nav>
      </div>

      <div className="border-t border-border pt-4 flex flex-col gap-1">
        {session?.is_admin && (
          <Link
            href="/admin"
            onClick={() => setMobileNavOpen(false)}
            className="flex items-center gap-3 px-3 min-h-[44px] rounded-[8px] font-medium text-[14px] leading-[20px] text-muted hover:text-text hover:bg-page no-underline transition-colors duration-150 ease-out whitespace-nowrap"
          >
            <DashboardIcon className="w-[18px] h-[18px]" />
            <span>Admin dashboard</span>
          </Link>
        )}
        <Link
          href="/directory?tab=settings"
          aria-current={activeNav === "settings" ? "page" : undefined}
          onClick={() => setMobileNavOpen(false)}
          className={navLinkClass("settings")}
        >
          <SettingsIcon className="w-[18px] h-[18px]" />
          <span>Settings</span>
        </Link>
      </div>
    </>
  );

  return (
    <div className="min-h-screen flex bg-page text-text">
      {/* Desktop Sticky Collapsible Sidebar (240px) */}
      <aside
        aria-label="Sidebar navigation"
        aria-hidden={!desktopSidebarOpen}
        className={`hidden lg:flex shrink-0 bg-surface flex-col justify-between sticky top-0 h-screen overflow-y-auto transition-[width,padding,border-color] duration-150 ease-out motion-reduce:transition-none ${
          desktopSidebarOpen
            ? "w-[240px] border-r border-border px-6 pt-6 pb-20"
            : "w-0 border-r-0 px-0 pt-6 pb-20 overflow-hidden pointer-events-none"
        }`}
      >
        {renderSidebarNav(false)}
      </aside>

      {/* Mobile Drawer */}
      {mobileNavOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-text/25"
            aria-hidden="true"
            onClick={() => setMobileNavOpen(false)}
          />
          <aside
            aria-label="Mobile sidebar navigation"
            className="relative z-10 w-[260px] max-w-[85vw] bg-surface border-r border-border flex flex-col justify-between px-6 pt-6 pb-20 overflow-y-auto"
          >
            {renderSidebarNav(true)}
          </aside>
        </div>
      )}

      {/* Main Column */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Sticky Slim Top Bar */}
        <header className="sticky top-0 z-20 min-h-[64px] py-2 bg-surface border-b border-border px-4 sm:px-6 flex items-center justify-between gap-3 sm:gap-4">
          <div className="flex items-center gap-2 sm:gap-3 flex-1 min-w-0 max-w-[520px]">
            {/* Desktop Hamburger */}
            <button
              type="button"
              aria-label={
                desktopSidebarOpen ? "Close sidebar" : "Open sidebar"
              }
              aria-expanded={desktopSidebarOpen}
              onClick={toggleDesktopSidebar}
              className="hidden lg:inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-[8px] border border-border text-text hover:border-accent cursor-pointer transition-colors duration-150 ease-out shrink-0"
            >
              <MenuIcon className="w-5 h-5" />
            </button>

            {/* Mobile Hamburger */}
            <button
              type="button"
              aria-label="Open navigation menu"
              aria-expanded={mobileNavOpen}
              onClick={() => setMobileNavOpen(true)}
              className="lg:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-[8px] border border-border text-text hover:border-accent cursor-pointer transition-colors duration-150 ease-out shrink-0"
            >
              <MenuIcon className="w-5 h-5" />
            </button>

            <form
              className="flex-1 min-w-0"
              onSubmit={handleGlobalSearchSubmit}
            >
              <label className="block">
                <span className="sr-only">Global search</span>
                <div className="relative flex items-center">
                  <SearchIcon className="w-[18px] h-[18px] absolute left-3 text-muted pointer-events-none" />
                  <input
                    id="global-search"
                    type="search"
                    value={displayedSearch}
                    onChange={(e) => handleGlobalSearchInput(e.target.value)}
                    placeholder="Search funding, professors, or universities..."
                    className="w-full min-h-[44px] pl-10 pr-3 bg-page border border-border rounded-[8px] text-[15px] leading-[24px] text-text placeholder:text-muted focus:outline-none focus:border-accent transition-colors duration-150 ease-out"
                  />
                </div>
              </label>
            </form>
          </div>

          <div className="flex items-center gap-1 sm:gap-3 shrink-0">
            <div className="relative" ref={notifRef}>
              <button
                type="button"
                aria-label="Notifications"
                aria-expanded={notifOpen}
                onClick={() => {
                  setNotifOpen((prev) => !prev);
                  setUserMenuOpen(false);
                }}
                className="relative inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-[8px] text-muted hover:text-text hover:bg-page transition-colors duration-150 ease-out cursor-pointer"
              >
                <BellIcon className="w-5 h-5" />
              </button>
              {notifOpen && (
                <div
                  role="region"
                  aria-label="Recent notifications"
                  className="absolute right-0 mt-2 w-[280px] bg-surface border border-border rounded-[12px] p-4 z-30 flex flex-col gap-3"
                >
                  <p className="font-medium text-[14px] text-text">
                    Verification updates
                  </p>
                  <p className="text-[13px] leading-[18px] text-muted">
                    Vector Institute AI Research Studentship verified 3 Dec 2026.
                  </p>
                  <p className="text-[13px] leading-[18px] text-muted border-t border-border pt-2">
                    Pacific Climate Systems Doctoral Fellowship flagged for re-check.
                  </p>
                </div>
              )}
            </div>

            <div className="relative" ref={userRef}>
              <button
                type="button"
                aria-label="User menu"
                aria-expanded={userMenuOpen}
                onClick={() => {
                  setUserMenuOpen((prev) => !prev);
                  setNotifOpen(false);
                }}
                className="flex items-center gap-2 min-h-[44px] px-2 rounded-[8px] hover:bg-page transition-colors duration-150 ease-out cursor-pointer"
              >
                <span className="w-8 h-8 rounded-full bg-tint text-tint-text flex items-center justify-center font-medium text-[13px]">
                  {initials}
                </span>
                <span className="hidden sm:inline font-medium text-[14px] text-text">
                  {displayName}
                </span>
                <ChevronDownIcon className="w-4 h-4 text-muted" />
              </button>
              {userMenuOpen && (
                <div
                  role="menu"
                  className="absolute right-0 mt-2 w-[200px] bg-surface border border-border rounded-[12px] p-2 z-30 flex flex-col gap-1"
                >
                  {session?.is_admin && (
                    <Link
                      href="/admin"
                      role="menuitem"
                      onClick={() => setUserMenuOpen(false)}
                      className="flex items-center min-h-[44px] px-3 rounded-[8px] text-[14px] text-text hover:bg-page no-underline"
                    >
                      Admin dashboard
                    </Link>
                  )}
                  <Link
                    href="/browse"
                    role="menuitem"
                    onClick={() => setUserMenuOpen(false)}
                    className="flex items-center min-h-[44px] px-3 rounded-[8px] text-[14px] text-text hover:bg-page no-underline"
                  >
                    View public site
                  </Link>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={handleLogout}
                    className="flex items-center min-h-[44px] px-3 rounded-[8px] text-[14px] text-muted hover:text-text hover:bg-page cursor-pointer text-left"
                  >
                    Log out
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Content Area (max 1100px, 24px side padding) */}
        <main
          id="main-content"
          className="flex-1 max-w-[1100px] w-full mx-auto px-6 pt-8 pb-24"
        >
          {children}
        </main>
      </div>
    </div>
  );
}
