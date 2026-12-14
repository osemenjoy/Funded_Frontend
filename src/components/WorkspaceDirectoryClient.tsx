"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useMemo, useState } from "react";
import { InternationalBadge, NeutralChip } from "./Badges";
import {
  ExternalLinkIcon,
  MailIcon,
  SearchIcon,
} from "./Icons";
import { ProfessorsListClient } from "./ProfessorsListClient";
import { ThemeToggle } from "./ThemeToggle";
import { WorkspaceShell, type WorkspaceNavKey } from "./WorkspaceShell";
import {
  FUNDING_RECORDS,
  type DegreeLevel,
  type FundingType,
  type InternationalEligibility,
  type ProvinceCode,
} from "@/data/funding";
import { PROFESSORS } from "@/data/professors";
import { useAuthSession, deriveDisplayName, signOut } from "@/lib/api";
import { useWorkspaceStore } from "@/lib/workspace-store";

const DIRECTORY_RECORDS = FUNDING_RECORDS.filter((r) => r.inWorkspaceDirectory);

function DirectoryParamsSync({
  onQuery,
  onTab,
}: {
  onQuery: (q: string) => void;
  onTab: (tab: string) => void;
}) {
  const searchParams = useSearchParams();
  const q = searchParams.get("q") ?? "";
  const tab = searchParams.get("tab") ?? "funding";

  useEffect(() => {
    if (q) onQuery(q);
  }, [q, onQuery]);

  useEffect(() => {
    onTab(tab);
  }, [tab, onTab]);

  return null;
}

export function WorkspaceDirectoryClient() {
  const router = useRouter();
  const session = useAuthSession();
  const displayName = deriveDisplayName(session);
  const displayEmail = session?.email ?? "amina.khan@university.edu";
  const [query, setQuery] = useState("");
  const [tabParam, setTabParam] = useState("funding");

  async function handleLogout() {
    await signOut();
    router.push("/login");
  }

  const activeNav: WorkspaceNavKey =
    tabParam === "overview" ||
    tabParam === "professors" ||
    tabParam === "applications" ||
    tabParam === "outreach" ||
    tabParam === "saved" ||
    tabParam === "settings"
      ? tabParam
      : "funding";

  const [degreeFilter, setDegreeFilter] = useState<"" | DegreeLevel>("");
  const [provinceFilter, setProvinceFilter] = useState<"" | ProvinceCode>("");
  const [typeFilter, setTypeFilter] = useState<"" | FundingType>("");
  const [intlFilter, setIntlFilter] = useState<"" | InternationalEligibility>(
    ""
  );
  const [sortBy, setSortBy] = useState<"relevance" | "deadline" | "verified">(
    "relevance"
  );

  const { savedSlugs, trackedSlugs, outreachProfSlugs } = useWorkspaceStore();

  const hasActiveFilters = Boolean(
    query.trim() || degreeFilter || provinceFilter || typeFilter || intlFilter
  );

  function resetFilters() {
    setQuery("");
    setDegreeFilter("");
    setProvinceFilter("");
    setTypeFilter("");
    setIntlFilter("");
  }

  const DEGREE_LABELS: Record<DegreeLevel, string> = {
    masters: "Master's (MSc / MA)",
    phd: "PhD / Doctoral",
  };
  const PROVINCE_LABELS: Record<ProvinceCode, string> = {
    ontario: "Ontario",
    bc: "British Columbia",
    quebec: "Quebec",
    alberta: "Alberta",
  };
  const TYPE_LABELS: Record<FundingType, string> = {
    studentship: "Studentship",
    supervisor: "Supervisor-funded",
    waiver: "Tuition waiver",
    fellowship: "Fellowship",
  };
  const INTL_LABELS: Record<InternationalEligibility, string> = {
    yes: "International: Yes",
    no: "International: No",
    unknown: "International: Unknown",
  };

  const baseRecords = useMemo(() => {
    if (activeNav === "saved") {
      return FUNDING_RECORDS.filter((r) => savedSlugs.includes(r.slug));
    }
    if (activeNav === "applications") {
      return FUNDING_RECORDS.filter((r) => trackedSlugs.includes(r.slug));
    }
    return DIRECTORY_RECORDS;
  }, [activeNav, savedSlugs, trackedSlugs]);

  const filteredRecords = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = baseRecords.filter((item) => {
      const haystack =
        `${item.title} ${item.providerLine} ${item.typeLabel} ${item.amountShort}`.toLowerCase();
      const matchQ = !q || haystack.includes(q);
      const matchDeg = !degreeFilter || item.degrees.includes(degreeFilter);
      const matchProv =
        !provinceFilter || item.provinces.includes(provinceFilter);
      const matchType = !typeFilter || item.type === typeFilter;
      const matchIntl = !intlFilter || item.international === intlFilter;
      return matchQ && matchDeg && matchProv && matchType && matchIntl;
    });
    if (sortBy === "deadline") {
      return [...filtered].sort(
        (a, b) => a.deadlineSortOrder - b.deadlineSortOrder
      );
    }
    if (sortBy === "verified") {
      return [...filtered].sort(
        (a, b) => a.verifiedSortOrder - b.verifiedSortOrder
      );
    }
    return filtered;
  }, [
    baseRecords,
    query,
    degreeFilter,
    provinceFilter,
    typeFilter,
    intlFilter,
    sortBy,
  ]);

  const upcomingDeadlines = useMemo(() => {
    const activeSlugs = new Set([...savedSlugs, ...trackedSlugs]);
    return FUNDING_RECORDS.filter((r) => activeSlugs.has(r.slug))
      .sort((a, b) => a.deadlineSortOrder - b.deadlineSortOrder)
      .slice(0, 3);
  }, [savedSlugs, trackedSlugs]);

  const outreachProfessors = useMemo(
    () => PROFESSORS.filter((p) => outreachProfSlugs.includes(p.slug)),
    [outreachProfSlugs]
  );

  const pageHeading =
    activeNav === "saved"
      ? "Saved funding"
      : activeNav === "applications"
        ? "Applications"
        : activeNav === "overview"
          ? "Workspace overview"
          : activeNav === "outreach"
            ? "Outreach log"
            : activeNav === "settings"
              ? "Account settings"
              : activeNav === "professors"
                ? "Professors directory"
                : "Funding Directory";

  const pageSubtitle =
    activeNav === "saved"
      ? "Funding records bookmarked from your workspace."
      : activeNav === "applications"
        ? "Opportunities you are actively tracking across intake cycles."
        : activeNav === "overview"
          ? "Summary of your saved awards, tracked cycles, and verified opportunities."
          : activeNav === "outreach"
            ? "Keep a record of prospective supervisor inquiries and responses."
            : activeNav === "settings"
              ? "Manage your profile details and display preferences."
              : activeNav === "professors"
                ? "Canadian faculty members and labs with verified recruitment status and funded positions."
                : "Verified Canadian Master's and PhD scholarships, tuition waivers, and supervisor-funded positions.";

  return (
    <WorkspaceShell
      activeNav={activeNav}
      searchValue={query}
      onSearchChange={setQuery}
    >
      <Suspense fallback={null}>
        <DirectoryParamsSync onQuery={setQuery} onTab={setTabParam} />
      </Suspense>

      {/* Page Header */}
      {activeNav !== "professors" && (
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div className="flex flex-col gap-1">
            <h1 className="text-[28px] leading-[34px] md:text-[40px] md:leading-[46px] tracking-[-0.4px] md:tracking-[-0.8px] font-medium text-text">
              {pageHeading}
            </h1>
            <p className="text-[16px] leading-[26px] text-muted">
              {pageSubtitle}
            </p>
          </div>
          {(activeNav === "funding" ||
            activeNav === "saved" ||
            activeNav === "applications") && (
            <div className="flex flex-wrap items-center gap-4">
              <p className="font-medium text-[14px] leading-[20px] text-muted tabular-nums">
                Showing {filteredRecords.length} funding record
                {filteredRecords.length === 1 ? "" : "s"}
              </p>
              <label className="inline-flex items-center gap-2">
                <span className="text-[14px] leading-[20px] text-muted">
                  Sort by
                </span>
                <select
                  value={sortBy}
                  onChange={(e) =>
                    setSortBy(
                      e.target.value as "relevance" | "deadline" | "verified"
                    )
                  }
                  className="min-h-[44px] px-3 bg-surface border border-border rounded-[8px] font-medium text-[14px] leading-[20px] text-text focus:outline-none focus:border-accent transition-colors duration-150 ease-out"
                >
                  <option value="relevance">Relevance</option>
                  <option value="deadline">Deadline (soonest)</option>
                  <option value="verified">Recently verified</option>
                </select>
              </label>
            </div>
          )}
        </div>
      )}

      {/* Search + Horizontal Dropdown Filters (matching Browse layout) */}
      {(activeNav === "funding" ||
        activeNav === "saved" ||
        activeNav === "applications") && (
        <section
          aria-label="Search and filters"
          className="bg-surface border border-border rounded-[12px] p-5 sm:p-7 mb-8 flex flex-col gap-4"
        >
          <form
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
            onSubmit={(e) => e.preventDefault()}
          >
            <label className="w-full sm:flex-1 min-w-0">
              <span className="sr-only">Filter directory</span>
              <div className="relative flex items-center">
                <SearchIcon className="w-5 h-5 absolute left-4 text-muted pointer-events-none" />
                <input
                  id="dir-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Filter by keyword, university, or provider (e.g., Vector, UBC, AI)"
                  className="w-full min-h-[44px] pl-11 pr-4 bg-page border border-border rounded-[8px] text-[16px] leading-[26px] text-text placeholder:text-muted focus:outline-none focus:border-accent transition-colors duration-150 ease-out"
                />
              </div>
            </label>
            <button
              type="submit"
              className="w-full sm:w-auto inline-flex items-center justify-center bg-accent text-accent-text-on hover:bg-accent-hover transition-colors duration-150 ease-out rounded-[8px] px-6 min-h-[44px] font-medium text-[15px] leading-[20px] cursor-pointer active:scale-[0.99] motion-reduce:transform-none shrink-0"
            >
              Search
            </button>
          </form>

          {/* Dropdown Filter Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-3 border-t border-border">
            <label className="flex flex-col gap-1">
              <span className="font-medium text-[13px] leading-[18px] text-muted">
                Degree level
              </span>
              <select
                id="dir-filter-degree"
                value={degreeFilter}
                onChange={(e) =>
                  setDegreeFilter(e.target.value as "" | DegreeLevel)
                }
                className="min-h-[44px] px-3 bg-page border border-border rounded-[8px] text-[15px] leading-[24px] text-text focus:outline-none focus:border-accent transition-colors duration-150 ease-out"
              >
                <option value="">All degrees</option>
                <option value="masters">Master&apos;s (MSc / MA)</option>
                <option value="phd">PhD / Doctoral</option>
              </select>
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-medium text-[13px] leading-[18px] text-muted">
                Province
              </span>
              <select
                id="dir-filter-province"
                value={provinceFilter}
                onChange={(e) =>
                  setProvinceFilter(e.target.value as "" | ProvinceCode)
                }
                className="min-h-[44px] px-3 bg-page border border-border rounded-[8px] text-[15px] leading-[24px] text-text focus:outline-none focus:border-accent transition-colors duration-150 ease-out"
              >
                <option value="">All provinces</option>
                <option value="ontario">Ontario</option>
                <option value="bc">British Columbia</option>
                <option value="quebec">Quebec</option>
                <option value="alberta">Alberta</option>
              </select>
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-medium text-[13px] leading-[18px] text-muted">
                Funding type
              </span>
              <select
                id="dir-filter-type"
                value={typeFilter}
                onChange={(e) =>
                  setTypeFilter(e.target.value as "" | FundingType)
                }
                className="min-h-[44px] px-3 bg-page border border-border rounded-[8px] text-[15px] leading-[24px] text-text focus:outline-none focus:border-accent transition-colors duration-150 ease-out"
              >
                <option value="">All types</option>
                <option value="studentship">Studentship</option>
                <option value="supervisor">Supervisor-funded</option>
                <option value="waiver">Tuition waiver</option>
                <option value="fellowship">Fellowship</option>
              </select>
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-medium text-[13px] leading-[18px] text-muted">
                International eligibility
              </span>
              <select
                id="dir-filter-intl"
                value={intlFilter}
                onChange={(e) =>
                  setIntlFilter(
                    e.target.value as "" | InternationalEligibility
                  )
                }
                className="min-h-[44px] px-3 bg-page border border-border rounded-[8px] text-[15px] leading-[24px] text-text focus:outline-none focus:border-accent transition-colors duration-150 ease-out"
              >
                <option value="">Any eligibility</option>
                <option value="yes">International: Yes</option>
                <option value="no">International: No</option>
                <option value="unknown">International: Unknown</option>
              </select>
            </label>
          </div>

          {hasActiveFilters && (
            <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-border">
              <span className="font-medium text-[13px] leading-[18px] text-muted">
                Active filters
              </span>
              {query.trim() && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="inline-flex items-center gap-1.5 rounded-full bg-tint text-tint-text px-3 min-h-[32px] text-[13px] leading-[18px] font-medium cursor-pointer"
                >
                  <span>&ldquo;{query.trim()}&rdquo;</span>
                  <span aria-hidden="true">×</span>
                  <span className="sr-only">Remove search filter</span>
                </button>
              )}
              {degreeFilter && (
                <button
                  type="button"
                  onClick={() => setDegreeFilter("")}
                  className="inline-flex items-center gap-1.5 rounded-full bg-tint text-tint-text px-3 min-h-[32px] text-[13px] leading-[18px] font-medium cursor-pointer"
                >
                  <span>{DEGREE_LABELS[degreeFilter]}</span>
                  <span aria-hidden="true">×</span>
                  <span className="sr-only">Remove degree filter</span>
                </button>
              )}
              {provinceFilter && (
                <button
                  type="button"
                  onClick={() => setProvinceFilter("")}
                  className="inline-flex items-center gap-1.5 rounded-full bg-tint text-tint-text px-3 min-h-[32px] text-[13px] leading-[18px] font-medium cursor-pointer"
                >
                  <span>{PROVINCE_LABELS[provinceFilter]}</span>
                  <span aria-hidden="true">×</span>
                  <span className="sr-only">Remove province filter</span>
                </button>
              )}
              {typeFilter && (
                <button
                  type="button"
                  onClick={() => setTypeFilter("")}
                  className="inline-flex items-center gap-1.5 rounded-full bg-tint text-tint-text px-3 min-h-[32px] text-[13px] leading-[18px] font-medium cursor-pointer"
                >
                  <span>{TYPE_LABELS[typeFilter]}</span>
                  <span aria-hidden="true">×</span>
                  <span className="sr-only">Remove funding type filter</span>
                </button>
              )}
              {intlFilter && (
                <button
                  type="button"
                  onClick={() => setIntlFilter("")}
                  className="inline-flex items-center gap-1.5 rounded-full bg-tint text-tint-text px-3 min-h-[32px] text-[13px] leading-[18px] font-medium cursor-pointer"
                >
                  <span>{INTL_LABELS[intlFilter]}</span>
                  <span aria-hidden="true">×</span>
                  <span className="sr-only">
                    Remove international eligibility filter
                  </span>
                </button>
              )}
              <button
                type="button"
                onClick={resetFilters}
                className="font-medium text-[14px] leading-[20px] text-link hover:underline cursor-pointer min-h-[36px] px-2 ml-auto"
              >
                Clear all
              </button>
            </div>
          )}
        </section>
      )}

      {activeNav === "overview" && (
        <div className="flex flex-col gap-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <Link
              href="/directory"
              className="bg-surface border border-border hover:border-accent rounded-[12px] p-6 sm:p-7 flex flex-col gap-2 no-underline transition-colors duration-150 ease-out"
            >
              <span className="text-[13px] leading-[18px] text-muted font-medium">
                Verified records
              </span>
              <span className="text-[32px] leading-[38px] font-medium text-text tabular-nums">
                {DIRECTORY_RECORDS.length}
              </span>
              <span className="text-[14px] leading-[20px] text-link font-medium">
                Browse directory
              </span>
            </Link>
            <Link
              href="/directory?tab=applications"
              className="bg-surface border border-border hover:border-accent rounded-[12px] p-6 sm:p-7 flex flex-col gap-2 no-underline transition-colors duration-150 ease-out"
            >
              <span className="text-[13px] leading-[18px] text-muted font-medium">
                Tracked applications
              </span>
              <span className="text-[32px] leading-[38px] font-medium text-text tabular-nums">
                {trackedSlugs.length}
              </span>
              <span className="text-[14px] leading-[20px] text-link font-medium">
                View applications
              </span>
            </Link>
            <Link
              href="/directory?tab=saved"
              className="bg-surface border border-border hover:border-accent rounded-[12px] p-6 sm:p-7 flex flex-col gap-2 no-underline transition-colors duration-150 ease-out"
            >
              <span className="text-[13px] leading-[18px] text-muted font-medium">
                Saved records
              </span>
              <span className="text-[32px] leading-[38px] font-medium text-text tabular-nums">
                {savedSlugs.length}
              </span>
              <span className="text-[14px] leading-[20px] text-link font-medium">
                View saved
              </span>
            </Link>
          </div>

          <section className="flex flex-col gap-4">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2 className="text-[20px] leading-[26px] font-medium text-text">
                  Upcoming deadlines
                </h2>
                <p className="text-[15px] leading-[24px] text-muted">
                  From your saved and tracked opportunities.
                </p>
              </div>
            </div>
            {upcomingDeadlines.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {upcomingDeadlines.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/directory/${item.slug}`}
                    className="bg-surface border border-border hover:border-accent rounded-[12px] p-5 flex flex-col gap-2 no-underline transition-colors duration-150 ease-out"
                  >
                    <span className="font-medium text-[15px] leading-[22px] text-text">
                      {item.title}
                    </span>
                    <span className="text-[13px] leading-[18px] text-muted">
                      {item.providerLine}
                    </span>
                    <span className="mt-auto pt-2 text-[13px] leading-[18px] font-medium text-link tabular-nums">
                      {item.deadlineLabel}
                    </span>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="bg-surface border border-border rounded-[12px] p-6 flex flex-wrap items-center justify-between gap-4">
                <p className="text-[15px] leading-[24px] text-muted">
                  Save or track an opportunity to see your next deadlines here.
                </p>
                <Link
                  href="/directory"
                  className="inline-flex items-center justify-center bg-surface border border-border hover:border-accent text-text rounded-[8px] px-4 min-h-[44px] no-underline font-medium text-[14px] leading-[20px] transition-colors duration-150 ease-out"
                >
                  Browse funding
                </Link>
              </div>
            )}
          </section>
        </div>
      )}

      {activeNav === "outreach" && (
        <>
          {outreachProfessors.length > 0 ? (
            <section className="flex flex-col gap-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="font-medium text-[14px] leading-[20px] text-muted tabular-nums">
                  Logged outreach with {outreachProfessors.length} professor
                  {outreachProfessors.length === 1 ? "" : "s"}
                </p>
                <Link
                  href="/directory?tab=professors"
                  className="inline-flex items-center justify-center bg-surface border border-border hover:border-accent text-text rounded-[8px] px-4 min-h-[44px] no-underline font-medium text-[14px] leading-[20px] transition-colors duration-150 ease-out"
                >
                  Find more professors
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {outreachProfessors.map((prof) => (
                  <Link
                    key={prof.slug}
                    href={`/directory/professors/${prof.slug}`}
                    className="bg-surface border border-border hover:border-accent rounded-[12px] p-6 flex flex-col gap-2 no-underline transition-colors duration-150 ease-out"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-medium text-[16px] leading-[24px] text-text">
                        {prof.name}
                      </span>
                      <NeutralChip>Outreach logged</NeutralChip>
                    </div>
                    <span className="text-[14px] leading-[20px] text-muted">
                      {prof.institutionLine}
                    </span>
                    <span className="text-[13px] leading-[18px] text-link font-medium pt-1">
                      View professor profile
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          ) : (
            <section className="bg-surface border border-border rounded-[12px] p-10 sm:p-12 text-center flex flex-col items-center gap-5">
              <div className="w-11 h-11 rounded-full bg-tint text-tint-text flex items-center justify-center">
                <MailIcon className="w-5 h-5" />
              </div>
              <div className="flex flex-col gap-1 max-w-md">
                <p className="font-medium text-[16px] leading-[24px] text-text">
                  No outreach logged yet
                </p>
                <p className="text-[15px] leading-[24px] text-muted">
                  Browse recruiting faculty members to inspect their lab pages
                  and log your first supervisor inquiry.
                </p>
              </div>
              <Link
                href="/directory?tab=professors"
                className="inline-flex items-center justify-center bg-accent text-accent-text-on hover:bg-accent-hover rounded-[8px] px-5 min-h-[44px] no-underline font-medium text-[14px] leading-[20px] transition-colors duration-150 ease-out"
              >
                Browse professors
              </Link>
            </section>
          )}
        </>
      )}

      {activeNav === "settings" && (
        <div className="flex flex-col gap-6 max-w-[640px]">
          <section className="bg-surface border border-border rounded-[12px] p-6 sm:p-7 flex flex-col gap-4">
            <div>
              <h2 className="text-[20px] leading-[26px] font-medium text-text">
                Profile
              </h2>
              <p className="text-[14px] leading-[20px] text-muted">
                Your account details.
              </p>
            </div>
            <dl className="flex flex-col gap-3 text-[15px] leading-[24px]">
              <div className="flex flex-wrap justify-between gap-2 border-b border-border pb-3">
                <dt className="text-muted">Name</dt>
                <dd className="font-medium text-text">{displayName}</dd>
              </div>
              <div className="flex flex-wrap justify-between gap-2">
                <dt className="text-muted">Email</dt>
                <dd className="font-medium text-text">{displayEmail}</dd>
              </div>
            </dl>
          </section>

          <section className="bg-surface border border-border rounded-[12px] p-6 sm:p-7 flex flex-col gap-4">
            <div>
              <h2 className="text-[20px] leading-[26px] font-medium text-text">
                Appearance
              </h2>
              <p className="text-[14px] leading-[20px] text-muted">
                Choose how Funded looks on this device.
              </p>
            </div>
            <ThemeToggle />
          </section>

          <section className="bg-surface border border-border rounded-[12px] p-6 sm:p-7 flex flex-col gap-4">
            <div>
              <h2 className="text-[20px] leading-[26px] font-medium text-text">
                Account
              </h2>
              <p className="text-[14px] leading-[20px] text-muted">
                Sign out of this device or switch accounts.
              </p>
            </div>
            <div>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center justify-center bg-surface border border-border hover:border-accent text-text rounded-[8px] px-5 min-h-[44px] cursor-pointer font-medium text-[14px] leading-[20px] transition-colors duration-150 ease-out"
              >
                Log out
              </button>
            </div>
          </section>
        </div>
      )}

      {activeNav === "professors" && (
        <ProfessorsListClient
          workspace
          searchValue={query}
          onSearchChange={setQuery}
        />
      )}

      {/* Main Results Grid (full width without side filter panel) */}
      {(activeNav === "funding" ||
        activeNav === "saved" ||
        activeNav === "applications") && (
        <section aria-label="Funding results" className="flex flex-col gap-6">
          {filteredRecords.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
              {filteredRecords.map((item) => (
                <article
                  key={item.slug}
                  className="bg-surface border border-border hover:border-accent rounded-[12px] p-6 sm:p-7 flex flex-col justify-between gap-6 h-full transition-colors duration-150 ease-out"
                >
                  <div className="flex flex-col gap-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <NeutralChip>{item.typeLabel}</NeutralChip>
                      <InternationalBadge
                        status={item.international}
                        label={item.internationalLabel}
                      />
                    </div>

                    <h2 className="text-[20px] leading-[26px] font-medium text-text mt-2 text-balance">
                      <Link
                        href={`/directory/${item.slug}`}
                        className="text-text hover:text-link no-underline transition-colors duration-150 ease-out"
                      >
                        {item.title}
                      </Link>
                    </h2>

                    <p className="text-[15px] leading-[24px] text-muted text-balance">
                      {item.providerLine}
                    </p>
                  </div>

                  <div className="flex flex-col gap-2 border-t border-border pt-4">
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="font-medium text-[15px] leading-[20px] text-text tabular-nums">
                        {item.amountShort}
                      </p>
                      <p className="text-[13px] leading-[18px] text-muted tabular-nums">
                        {item.deadlineLabel}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[13px] leading-[18px] text-muted tabular-nums">
                          Verified {item.verifiedDate}
                        </span>
                        {item.needsRecheck && (
                          <NeutralChip>Needs re-check</NeutralChip>
                        )}
                      </div>
                      <a
                        href={item.officialSourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-[13px] leading-[18px] text-link hover:underline no-underline min-h-[44px]"
                      >
                        <span>Official source</span>
                        <ExternalLinkIcon className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="bg-surface border border-border rounded-[12px] p-10 sm:p-12 text-center flex flex-col items-center gap-6">
              <p className="text-[16px] leading-[26px] text-muted max-w-md">
                {activeNav === "saved"
                  ? "No saved funding records yet. Open any opportunity to save it here."
                  : activeNav === "applications"
                    ? "No tracked applications yet. Open any opportunity and select Track application."
                    : "No verified funding records match your current search and filter selections."}
              </p>
              {activeNav === "funding" ? (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center justify-center bg-accent text-accent-text-on hover:bg-accent-hover rounded-[8px] px-5 min-h-[44px] cursor-pointer font-medium text-[14px] leading-[20px] transition-colors duration-150 ease-out"
                >
                  Clear all filters
                </button>
              ) : (
                <Link
                  href="/directory"
                  className="inline-flex items-center justify-center bg-accent text-accent-text-on hover:bg-accent-hover rounded-[8px] px-5 min-h-[44px] no-underline font-medium text-[14px] leading-[20px] transition-colors duration-150 ease-out"
                >
                  Browse Funding Directory
                </Link>
              )}
            </div>
          )}
        </section>
      )}
    </WorkspaceShell>
  );
}
