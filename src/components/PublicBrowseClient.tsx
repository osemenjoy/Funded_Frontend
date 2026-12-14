"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useMemo, useState } from "react";
import { InternationalBadge, NeutralChip } from "./Badges";
import { BookmarkIcon, SearchIcon } from "./Icons";
import { LoginPromptBanner } from "./LoginPromptBanner";
import { FUNDING_RECORDS } from "@/data/funding";

const PUBLIC_RECORDS = FUNDING_RECORDS.filter((r) => r.inPublicBrowse);

function BrowseQuerySync({ onInitQuery }: { onInitQuery: (q: string) => void }) {
  const searchParams = useSearchParams();
  const q = searchParams.get("q") ?? "";

  useEffect(() => {
    if (q) onInitQuery(q);
  }, [q, onInitQuery]);

  return null;
}

export function PublicBrowseClient() {
  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [intlFilter, setIntlFilter] = useState("");
  const [degreeFilter, setDegreeFilter] = useState("");
  const [provinceFilter, setProvinceFilter] = useState("");
  const [uniFilter, setUniFilter] = useState("");
  const [deadlineFilter, setDeadlineFilter] = useState("");
  const [sortBy, setSortBy] = useState<"relevance" | "deadline" | "verified">(
    "relevance"
  );
  const [expanded, setExpanded] = useState(false);
  const [showMoreFilters, setShowMoreFilters] = useState(false);
  const [promptAction, setPromptAction] = useState<string | null>(null);

  const hasActiveFilters = Boolean(
    query.trim() ||
      typeFilter ||
      intlFilter ||
      degreeFilter ||
      provinceFilter ||
      uniFilter ||
      deadlineFilter
  );

  const moreFilterCount = [provinceFilter, uniFilter, deadlineFilter].filter(
    Boolean
  ).length;

  const TYPE_LABELS: Record<string, string> = {
    studentship: "Studentship",
    supervisor: "Supervisor-funded",
    waiver: "Tuition waiver",
    fellowship: "Fellowship",
  };
  const INTL_LABELS: Record<string, string> = {
    yes: "International: Yes",
    no: "International: No",
    unknown: "International: Unknown",
  };
  const DEGREE_LABELS: Record<string, string> = {
    masters: "Master's",
    phd: "PhD",
  };
  const PROVINCE_LABELS: Record<string, string> = {
    ontario: "Ontario",
    bc: "British Columbia",
    quebec: "Quebec",
    alberta: "Alberta",
  };
  const UNI_LABELS: Record<string, string> = {
    uoft: "University of Toronto",
    waterloo: "University of Waterloo",
    ubc: "University of British Columbia",
    mcgill: "McGill University",
    ualberta: "University of Alberta",
  };
  const DEADLINE_LABELS: Record<string, string> = {
    "30days": "Next 60 days",
    "90days": "Next 90 days",
    rolling: "Open until filled",
  };

  const filteredRecords = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = PUBLIC_RECORDS.filter((item) => {
      if (item.publicBrowseExtra && !expanded) return false;
      const haystack = `${item.title} ${item.providerLine} ${item.summary} ${item.typeLabel}`.toLowerCase();
      const matchQ = !q || haystack.includes(q);
      const matchType = !typeFilter || item.type === typeFilter;
      const matchIntl = !intlFilter || item.international === intlFilter;
      const matchDeg =
        !degreeFilter ||
        item.degrees.includes(degreeFilter as "masters" | "phd");
      const matchProv =
        !provinceFilter ||
        item.provinces.includes(
          provinceFilter as "ontario" | "bc" | "quebec" | "alberta"
        );
      const matchUni =
        !uniFilter ||
        item.universities.includes(
          uniFilter as "uoft" | "waterloo" | "ubc" | "mcgill" | "ualberta"
        );
      const matchDeadline =
        !deadlineFilter || item.deadlineWindow === deadlineFilter;

      return (
        matchQ &&
        matchType &&
        matchIntl &&
        matchDeg &&
        matchProv &&
        matchUni &&
        matchDeadline
      );
    });

    if (sortBy === "deadline") {
      return [...list].sort(
        (a, b) => a.deadlineSortOrder - b.deadlineSortOrder
      );
    }
    if (sortBy === "verified") {
      return [...list].sort(
        (a, b) => a.verifiedSortOrder - b.verifiedSortOrder
      );
    }
    return list;
  }, [
    query,
    typeFilter,
    intlFilter,
    degreeFilter,
    provinceFilter,
    uniFilter,
    deadlineFilter,
    sortBy,
    expanded,
  ]);

  function resetFilters() {
    setQuery("");
    setTypeFilter("");
    setIntlFilter("");
    setDegreeFilter("");
    setProvinceFilter("");
    setUniFilter("");
    setDeadlineFilter("");
  }

  return (
    <>
      <Suspense fallback={null}>
        <BrowseQuerySync onInitQuery={setQuery} />
      </Suspense>
      {/* Page Title */}
      <div className="flex flex-col gap-1 mb-6">
        <h1 className="text-[28px] leading-[34px] md:text-[40px] md:leading-[46px] tracking-[-0.4px] md:tracking-[-0.8px] font-medium text-text">
          Funding search results
        </h1>
        <p className="text-[16px] leading-[26px] text-muted">
          Scholarships, fellowships, tuition waivers, and supervisor-funded
          positions across Canada.
        </p>
      </div>

      {/* Search Bar + Filter Row */}
      <section
        aria-label="Search and filters"
        className="bg-surface border border-border rounded-[12px] p-5 sm:p-7 mb-6 flex flex-col gap-4"
      >
        <form
          className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
          onSubmit={(e) => e.preventDefault()}
        >
          <label className="w-full sm:flex-1 min-w-0">
            <span className="sr-only">Search funding</span>
            <div className="relative flex items-center">
              <SearchIcon className="w-5 h-5 absolute left-4 text-muted pointer-events-none" />
              <input
                id="search-input"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by keyword, scholarship, or university (e.g., Machine learning, Waterloo)"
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

        {/* Primary filter row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-border">
          <label className="flex flex-col gap-1">
            <span className="font-medium text-[13px] leading-[18px] text-muted">
              Funding type
            </span>
            <select
              id="filter-type"
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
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
              International
            </span>
            <select
              id="filter-intl"
              value={intlFilter}
              onChange={(e) => setIntlFilter(e.target.value)}
              className="min-h-[44px] px-3 bg-page border border-border rounded-[8px] text-[15px] leading-[24px] text-text focus:outline-none focus:border-accent transition-colors duration-150 ease-out"
            >
              <option value="">Any</option>
              <option value="yes">Yes</option>
              <option value="no">No</option>
              <option value="unknown">Unknown</option>
            </select>
          </label>

          <label className="flex flex-col gap-1">
            <span className="font-medium text-[13px] leading-[18px] text-muted">
              Degree level
            </span>
            <select
              id="filter-degree"
              value={degreeFilter}
              onChange={(e) => setDegreeFilter(e.target.value)}
              className="min-h-[44px] px-3 bg-page border border-border rounded-[8px] text-[15px] leading-[24px] text-text focus:outline-none focus:border-accent transition-colors duration-150 ease-out"
            >
              <option value="">All degrees</option>
              <option value="masters">Master&apos;s</option>
              <option value="phd">PhD</option>
            </select>
          </label>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setShowMoreFilters((prev) => !prev)}
            aria-expanded={showMoreFilters}
            className="inline-flex items-center gap-2 min-h-[44px] px-3 rounded-[8px] border border-border bg-page text-[14px] leading-[20px] font-medium text-text hover:border-accent cursor-pointer transition-colors duration-150 ease-out"
          >
            <span>{showMoreFilters ? "Hide filters" : "More filters"}</span>
            {moreFilterCount > 0 && !showMoreFilters && (
              <span className="inline-flex items-center justify-center min-w-[20px] h-[20px] rounded-full bg-tint text-tint-text text-[12px] font-medium">
                {moreFilterCount}
              </span>
            )}
          </button>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="font-medium text-[14px] leading-[20px] text-link hover:underline cursor-pointer min-h-[44px] px-2"
            >
              Clear all filters
            </button>
          )}
        </div>

        {showMoreFilters && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-border">
            <label className="flex flex-col gap-1">
              <span className="font-medium text-[13px] leading-[18px] text-muted">
                Province
              </span>
              <select
                id="filter-province"
                value={provinceFilter}
                onChange={(e) => setProvinceFilter(e.target.value)}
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
                University
              </span>
              <select
                id="filter-uni"
                value={uniFilter}
                onChange={(e) => setUniFilter(e.target.value)}
                className="min-h-[44px] px-3 bg-page border border-border rounded-[8px] text-[15px] leading-[24px] text-text focus:outline-none focus:border-accent transition-colors duration-150 ease-out"
              >
                <option value="">All universities</option>
                <option value="uoft">University of Toronto</option>
                <option value="waterloo">University of Waterloo</option>
                <option value="ubc">University of British Columbia</option>
                <option value="mcgill">McGill University</option>
                <option value="ualberta">University of Alberta</option>
              </select>
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-medium text-[13px] leading-[18px] text-muted">
                Deadline window
              </span>
              <select
                id="filter-deadline"
                value={deadlineFilter}
                onChange={(e) => setDeadlineFilter(e.target.value)}
                className="min-h-[44px] px-3 bg-page border border-border rounded-[8px] text-[15px] leading-[24px] text-text focus:outline-none focus:border-accent transition-colors duration-150 ease-out"
              >
                <option value="">Any deadline</option>
                <option value="30days">Next 60 days</option>
                <option value="90days">Next 90 days</option>
                <option value="rolling">Open until filled</option>
              </select>
            </label>
          </div>
        )}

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
                <span className="sr-only">Remove international filter</span>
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
            {uniFilter && (
              <button
                type="button"
                onClick={() => setUniFilter("")}
                className="inline-flex items-center gap-1.5 rounded-full bg-tint text-tint-text px-3 min-h-[32px] text-[13px] leading-[18px] font-medium cursor-pointer"
              >
                <span>{UNI_LABELS[uniFilter]}</span>
                <span aria-hidden="true">×</span>
                <span className="sr-only">Remove university filter</span>
              </button>
            )}
            {deadlineFilter && (
              <button
                type="button"
                onClick={() => setDeadlineFilter("")}
                className="inline-flex items-center gap-1.5 rounded-full bg-tint text-tint-text px-3 min-h-[32px] text-[13px] leading-[18px] font-medium cursor-pointer"
              >
                <span>{DEADLINE_LABELS[deadlineFilter]}</span>
                <span aria-hidden="true">×</span>
                <span className="sr-only">Remove deadline filter</span>
              </button>
            )}
          </div>
        )}
      </section>

      {/* Login Prompt Banner */}
      <LoginPromptBanner
        actionText={promptAction}
        onDismiss={() => setPromptAction(null)}
      />

      {/* Total Count & Sort Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <p className="font-medium text-[14px] leading-[20px] text-text tabular-nums">
          Showing {filteredRecords.length} of {PUBLIC_RECORDS.length} verified
          opportunities
        </p>
        <label className="inline-flex items-center gap-2">
          <span className="text-[15px] leading-[24px] text-muted">Sort by</span>
          <select
            id="sort-select"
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

      {/* Results List */}
      {filteredRecords.length > 0 ? (
        <section aria-label="Funding results" className="flex flex-col gap-3">
          {filteredRecords.map((item) => (
            <article
              key={item.slug}
              className="bg-surface border border-border hover:border-accent rounded-[12px] p-7 flex flex-col md:flex-row md:items-center justify-between gap-6 transition-colors duration-150 ease-out"
            >
              <div className="flex-1 flex flex-col gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <NeutralChip>{item.typeLabel}</NeutralChip>
                  <InternationalBadge
                    status={item.international}
                    label={item.internationalLabel}
                  />
                  {item.needsRecheck && (
                    <NeutralChip>Needs re-check</NeutralChip>
                  )}
                </div>

                <h2 className="text-[20px] leading-[26px] font-medium text-text">
                  <Link
                    href={`/funding/${item.slug}`}
                    className="text-text hover:text-link no-underline transition-colors duration-150 ease-out"
                  >
                    {item.title}
                  </Link>
                </h2>

                <p className="text-[15px] leading-[24px] text-muted">
                  {item.providerLine}
                </p>

                <p className="text-[15px] leading-[24px] text-text">
                  {item.summary}
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-1 text-[13px] leading-[18px] text-muted tabular-nums">
                  <span>{item.deadlineLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>Verified {item.verifiedDate}</span>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setPromptAction(`save ${item.title}`)}
                  className="inline-flex items-center justify-center gap-1.5 bg-surface border border-border hover:border-accent text-text rounded-[8px] px-4 min-h-[44px] cursor-pointer transition-colors duration-150 ease-out"
                >
                  <BookmarkIcon className="w-[18px] h-[18px]" />
                  <span className="font-medium text-[14px] leading-[20px]">
                    Save
                  </span>
                </button>
              </div>
            </article>
          ))}
        </section>
      ) : (
        <div className="bg-surface border border-border rounded-[12px] p-12 text-center flex flex-col items-center gap-6 mt-4">
          <p className="text-[16px] leading-[26px] text-muted max-w-md">
            No funding opportunities match your current search and filter
            selections.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center justify-center bg-accent text-accent-text-on hover:bg-accent-hover rounded-[8px] px-5 min-h-[44px] cursor-pointer font-medium text-[14px] leading-[20px] transition-colors duration-150 ease-out"
          >
            Clear all filters
          </button>
        </div>
      )}

      {/* Cursor Load More */}
      {!expanded && (
        <div className="flex justify-center mt-8">
          <button
            type="button"
            onClick={() => setExpanded(true)}
            className="inline-flex items-center justify-center bg-surface border border-border hover:border-accent text-text rounded-[8px] px-6 min-h-[44px] cursor-pointer font-medium text-[14px] leading-[20px] transition-colors duration-150 ease-out"
          >
            Load more
          </button>
        </div>
      )}
    </>
  );
}
