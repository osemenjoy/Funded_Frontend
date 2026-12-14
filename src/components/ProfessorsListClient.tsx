"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { NeutralChip, RecruitmentBadge } from "./Badges";
import { ExternalLinkIcon, SearchIcon } from "./Icons";
import { PROFESSORS } from "@/data/professors";

const STATUS_PILLS: { value: string; label: string }[] = [
  { value: "", label: "All" },
  { value: "recruiting", label: "Explicitly recruiting" },
  { value: "not-recruiting", label: "Not recruiting" },
  { value: "unknown", label: "Unknown" },
];

interface ProfessorsListClientProps {
  workspace?: boolean;
  searchValue?: string;
  onSearchChange?: (value: string) => void;
}

export function ProfessorsListClient({
  workspace = false,
  searchValue,
  onSearchChange,
}: ProfessorsListClientProps = {}) {
  const [localQuery, setLocalQuery] = useState("");
  const query = searchValue !== undefined ? searchValue : localQuery;

  function updateQuery(next: string) {
    if (onSearchChange) {
      onSearchChange(next);
    } else {
      setLocalQuery(next);
    }
  }

  const [uniFilter, setUniFilter] = useState("");
  const [areaFilter, setAreaFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  const filteredProfessors = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROFESSORS.filter((prof) => {
      const haystack =
        `${prof.name} ${prof.institutionLine} ${prof.roleTitle} ${prof.topics.join(" ")}`.toLowerCase();
      const matchQ = !q || haystack.includes(q);
      const matchUni = !uniFilter || prof.university === uniFilter;
      const matchArea =
        !areaFilter ||
        prof.areas.includes(
          areaFilter as "ml" | "nlp" | "climate" | "robotics" | "health"
        );
      const matchStatus = !statusFilter || prof.status === statusFilter;
      return matchQ && matchUni && matchArea && matchStatus;
    });
  }, [query, uniFilter, areaFilter, statusFilter]);

  function resetFilters() {
    updateQuery("");
    setUniFilter("");
    setAreaFilter("");
    setStatusFilter("");
  }

  const hasActiveFilters = Boolean(query.trim() || uniFilter || areaFilter || statusFilter);

  return (
    <>
      {/* Page Title */}
      <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <div className="flex flex-col gap-1">
          <h1 className="text-[28px] leading-[34px] md:text-[40px] md:leading-[46px] tracking-[-0.4px] md:tracking-[-0.8px] font-medium text-text">
            Professors directory
          </h1>
          <p className="text-[16px] leading-[26px] text-muted">
            Canadian faculty members and labs with verified recruitment status
            and funded positions.
          </p>
        </div>
        <p className="font-medium text-[14px] leading-[20px] text-muted tabular-nums">
          Showing {filteredProfessors.length} professor
          {filteredProfessors.length === 1 ? "" : "s"}
        </p>
      </div>

      {/* Search and Filters */}
      <section
        aria-label="Search and filters"
        className="bg-surface border border-border rounded-[12px] p-5 sm:p-7 mb-8 flex flex-col gap-4"
      >
        <form
          className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
          onSubmit={(e) => e.preventDefault()}
        >
          <label className="w-full sm:flex-1 min-w-0">
            <span className="sr-only">Search professors</span>
            <div className="relative flex items-center">
              <SearchIcon className="w-5 h-5 absolute left-4 text-muted pointer-events-none" />
              <input
                id="prof-search"
                type="search"
                value={query}
                onChange={(e) => updateQuery(e.target.value)}
                placeholder="Search by professor name, lab, or research topic..."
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

        <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-border">
          <span className="font-medium text-[13px] leading-[18px] text-muted mr-1">
            Recruitment
          </span>
          {STATUS_PILLS.map((pill) => {
            const active = statusFilter === pill.value;
            return (
              <button
                key={pill.value || "all"}
                type="button"
                onClick={() => setStatusFilter(pill.value)}
                aria-pressed={active}
                className={`inline-flex items-center justify-center rounded-full px-3 min-h-[36px] text-[13px] leading-[18px] font-medium border transition-colors duration-150 ease-out cursor-pointer ${
                  active
                    ? "bg-tint text-tint-text border-border"
                    : "bg-page text-muted border-border hover:text-text hover:border-accent"
                }`}
              >
                {pill.label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <label className="flex flex-col gap-1">
            <span className="font-medium text-[13px] leading-[18px] text-muted">
              University
            </span>
            <select
              id="prof-uni"
              value={uniFilter}
              onChange={(e) => setUniFilter(e.target.value)}
              className="min-h-[44px] px-3 bg-page border border-border rounded-[8px] text-[15px] leading-[24px] text-text focus:outline-none focus:border-accent transition-colors duration-150 ease-out"
            >
              <option value="">All universities</option>
              <option value="waterloo">University of Waterloo</option>
              <option value="uoft">University of Toronto</option>
              <option value="mcgill">McGill University</option>
              <option value="ubc">University of British Columbia</option>
              <option value="ualberta">University of Alberta</option>
              <option value="sfu">Simon Fraser University</option>
            </select>
          </label>

          <label className="flex flex-col gap-1">
            <span className="font-medium text-[13px] leading-[18px] text-muted">
              Research area
            </span>
            <select
              id="prof-area"
              value={areaFilter}
              onChange={(e) => setAreaFilter(e.target.value)}
              className="min-h-[44px] px-3 bg-page border border-border rounded-[8px] text-[15px] leading-[24px] text-text focus:outline-none focus:border-accent transition-colors duration-150 ease-out"
            >
              <option value="">All research areas</option>
              <option value="ml">Machine learning</option>
              <option value="nlp">Natural language processing</option>
              <option value="climate">Climate systems</option>
              <option value="robotics">Robotics</option>
              <option value="health">Computational biology</option>
            </select>
          </label>
        </div>

        {hasActiveFilters && (
          <div className="flex justify-end">
            <button
              type="button"
              onClick={resetFilters}
              className="font-medium text-[14px] leading-[20px] text-link hover:underline cursor-pointer min-h-[44px] px-2"
            >
              Clear all filters
            </button>
          </div>
        )}
      </section>

      {/* Professors Grid */}
      {filteredProfessors.length > 0 ? (
        <section
          aria-label="Professors list"
          className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch"
        >
          {filteredProfessors.map((prof) => {
            const profileHref = workspace
              ? `/directory/professors/${prof.slug}`
              : `/professors/${prof.slug}`;
            return (
              <article
                key={prof.slug}
                className="bg-surface border border-border hover:border-accent rounded-[12px] p-7 flex flex-col justify-between gap-6 h-full transition-colors duration-150 ease-out"
              >
                <div className="flex flex-col gap-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <RecruitmentBadge
                      status={prof.status}
                      label={prof.statusLabel}
                    />
                    <span className="text-[13px] leading-[18px] text-muted tabular-nums">
                      Verified {prof.verifiedDate}
                    </span>
                  </div>

                  <h2 className="text-[20px] leading-[26px] font-medium text-text mt-1">
                    <Link
                      href={profileHref}
                      className="text-text hover:text-link no-underline transition-colors duration-150 ease-out"
                    >
                      {prof.name}
                    </Link>
                  </h2>

                  <p className="text-[15px] leading-[24px] text-muted">
                    {prof.institutionLine}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-2">
                    {prof.topics.map((topic) => (
                      <NeutralChip key={topic}>{topic}</NeutralChip>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-4">
                  <a
                    href={prof.officialProfileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-[14px] leading-[20px] text-link hover:underline no-underline min-h-[44px]"
                  >
                    <span>Official profile</span>
                    <ExternalLinkIcon className="w-4 h-4" />
                  </a>

                  <Link
                    href={profileHref}
                    className="font-medium text-[14px] leading-[20px] text-text hover:text-link no-underline inline-flex items-center min-h-[44px] transition-colors duration-150 ease-out"
                  >
                    View details
                  </Link>
                </div>
              </article>
            );
          })}
        </section>
      ) : (
        <div className="bg-surface border border-border rounded-[12px] p-10 sm:p-12 text-center flex flex-col items-center gap-5 mt-4">
          <div className="w-11 h-11 rounded-full bg-tint text-tint-text flex items-center justify-center">
            <SearchIcon className="w-5 h-5" />
          </div>
          <div className="flex flex-col gap-1 max-w-md">
            <p className="font-medium text-[16px] leading-[24px] text-text">
              No professors found
            </p>
            <p className="text-[15px] leading-[24px] text-muted">
              Try a different name, research topic, university, or recruitment
              status.
            </p>
          </div>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center justify-center bg-accent text-accent-text-on hover:bg-accent-hover rounded-[8px] px-5 min-h-[44px] cursor-pointer font-medium text-[14px] leading-[20px] transition-colors duration-150 ease-out"
          >
            Clear all filters
          </button>
        </div>
      )}
    </>
  );
}
