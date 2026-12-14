"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { NeutralChip, RecruitmentBadge, StatusChip } from "./Badges";
import {
  BookmarkIcon,
  CheckCircleIcon,
  ExternalLinkIcon,
  MailIcon,
} from "./Icons";
import { Toast } from "./Toast";
import { WorkspaceShell } from "./WorkspaceShell";
import type { ProfessorRecord } from "@/data/professors";
import { useWorkspaceStore } from "@/lib/workspace-store";

export function WorkspaceProfessorDetailClient({
  prof,
}: {
  prof: ProfessorRecord;
}) {
  const {
    savedProfSlugs,
    outreachProfSlugs,
    toggleSavedProf,
    toggleOutreachProf,
  } = useWorkspaceStore();
  const isSaved = savedProfSlugs.includes(prof.slug);
  const hasOutreach = outreachProfSlugs.includes(prof.slug);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  function handleToggleSaved() {
    toggleSavedProf(prof.slug);
    setToast(isSaved ? `${prof.name} removed from saved` : `${prof.name} saved`);
  }

  function handleToggleOutreach() {
    toggleOutreachProf(prof.slug);
    setToast(
      hasOutreach
        ? `Outreach removed for ${prof.name}`
        : `Outreach logged for ${prof.name}`
    );
  }

  return (
    <WorkspaceShell activeNav="professors">
      <div className="pb-24 lg:pb-0">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex flex-wrap items-center gap-2 font-medium text-[14px] leading-[20px] text-muted"
        >
          <Link
            href="/directory?tab=professors"
            className="text-muted hover:text-link no-underline inline-flex items-center min-h-[44px] transition-colors duration-150 ease-out"
          >
            Professors
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-text">{prof.name}</span>
        </nav>

        {/* Two-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6 items-start">
          {/* Main Content */}
          <article className="flex flex-col gap-8">
            <header className="flex flex-col gap-3 border-b border-border pb-8">
              <div className="flex flex-wrap items-center gap-2">
                <RecruitmentBadge
                  status={prof.status}
                  label={prof.statusLabel}
                />
                <span className="text-[13px] leading-[18px] text-muted tabular-nums">
                  Verified {prof.verifiedDate}
                </span>
              </div>

              <h1 className="text-[28px] leading-[34px] md:text-[40px] md:leading-[46px] tracking-[-0.4px] md:tracking-[-0.8px] font-medium text-text">
                {prof.name}
              </h1>

              <div className="flex flex-col gap-1">
                <p className="text-[18px] leading-[29px] text-text">
                  {prof.roleTitle}
                </p>
                <p className="text-[16px] leading-[26px] text-muted">
                  {prof.departmentLine}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-2">
                <a
                  href={prof.officialProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-surface border border-border hover:border-accent text-link rounded-[8px] px-5 min-h-[44px] no-underline font-medium text-[14px] leading-[20px] transition-colors duration-150 ease-out"
                >
                  <span>Official profile</span>
                  <ExternalLinkIcon className="w-[18px] h-[18px]" />
                </a>
                <a
                  href={prof.recruitmentSourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[14px] leading-[20px] text-link hover:underline no-underline min-h-[44px]"
                >
                  <span>Recruitment source</span>
                  <ExternalLinkIcon className="w-4 h-4" />
                </a>
              </div>
            </header>

            {/* Bio */}
            <section className="flex flex-col gap-3">
              <h2 className="text-[20px] leading-[26px] font-medium text-text">
                Bio
              </h2>
              <p className="text-[16px] leading-[26px] text-muted max-w-prose text-pretty">
                {prof.bio}
              </p>
            </section>

            {/* Research areas */}
            <section className="flex flex-col gap-3 border-t border-border pt-8">
              <h2 className="text-[20px] leading-[26px] font-medium text-text">
                Research areas
              </h2>
              <div className="flex flex-wrap gap-2">
                {prof.researchAreasDetail.map((area) => (
                  <span
                    key={area}
                    className="inline-block bg-surface border border-border text-text rounded-[6px] px-3 py-1.5 text-[15px] leading-[24px]"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </section>

            {/* Advertised funded positions */}
            <section className="flex flex-col gap-3 border-t border-border pt-8">
              <h2 className="text-[20px] leading-[26px] font-medium text-text">
                Advertised funded positions
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 items-stretch">
                {prof.positions.map((pos) => (
                  <Link
                    key={pos.fundingSlug}
                    href={`/directory/${pos.fundingSlug}`}
                    className="bg-surface border border-border hover:border-accent rounded-[12px] p-7 flex flex-col justify-between gap-4 no-underline transition-colors duration-150 ease-out"
                  >
                    <div className="flex flex-col gap-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <NeutralChip>{pos.degreeTag}</NeutralChip>
                        <StatusChip
                          highlight={
                            pos.internationalLabel === "International: Yes"
                          }
                        >
                          {pos.internationalLabel}
                        </StatusChip>
                      </div>
                      <h3 className="text-[20px] leading-[26px] font-medium text-text mt-2">
                        {pos.title}
                      </h3>
                    </div>
                    <div className="flex items-baseline justify-between gap-2 border-t border-border pt-3 text-[13px] leading-[18px] text-muted tabular-nums">
                      <span className="font-medium text-text">{pos.amount}</span>
                      <span>{pos.deadline}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          </article>

          {/* Right Column */}
          <aside className="order-first lg:order-none flex flex-col gap-6">
            <div className="hidden lg:flex bg-surface border border-border rounded-[12px] p-7 flex-col gap-3">
              <button
                type="button"
                onClick={handleToggleOutreach}
                aria-pressed={hasOutreach}
                className={`w-full inline-flex items-center justify-center gap-2 rounded-[8px] px-5 min-h-[44px] cursor-pointer font-medium text-[15px] leading-[20px] transition-colors duration-150 ease-out active:scale-[0.99] motion-reduce:transform-none ${
                  hasOutreach
                    ? "bg-tint text-tint-text border border-border"
                    : "bg-accent text-accent-text-on hover:bg-accent-hover"
                }`}
              >
                <MailIcon className="w-[18px] h-[18px]" />
                <span>{hasOutreach ? "Outreach logged" : "Log outreach"}</span>
              </button>

              <button
                type="button"
                onClick={handleToggleSaved}
                aria-pressed={isSaved}
                className="w-full inline-flex items-center justify-center gap-2 bg-surface border border-border hover:border-accent text-text rounded-[8px] px-5 min-h-[44px] cursor-pointer font-medium text-[15px] leading-[20px] transition-colors duration-150 ease-out"
              >
                <BookmarkIcon
                  filled={isSaved}
                  className={`w-[18px] h-[18px] ${isSaved ? "text-link" : ""}`}
                />
                <span>{isSaved ? "Saved" : "Save"}</span>
              </button>
            </div>

            <div className="bg-surface border border-border rounded-[12px] p-7 flex flex-col gap-3">
              <h2 className="text-[20px] leading-[26px] font-medium text-text border-b border-border pb-3">
                Recruitment status
              </h2>
              <div
                className={`rounded-[8px] px-3 py-2 flex items-center gap-2 ${
                  prof.status === "recruiting"
                    ? "bg-tint text-tint-text"
                    : "bg-page border border-border text-text"
                }`}
              >
                <CheckCircleIcon className="w-4 h-4" />
                <span className="font-medium text-[14px] leading-[20px]">
                  {prof.statusLabel}
                </span>
              </div>
              <p className="text-[15px] leading-[24px] text-muted text-pretty">
                {prof.recruitmentNote}
              </p>
              <a
                href={prof.recruitmentSourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-[14px] leading-[20px] text-link hover:underline no-underline min-h-[44px]"
              >
                <span>Official source</span>
                <ExternalLinkIcon className="w-4 h-4" />
              </a>
            </div>
          </aside>
        </div>
      </div>

      {/* Mobile sticky action bar */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-surface border-t border-border px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] flex items-center gap-2">
        <button
          type="button"
          onClick={handleToggleOutreach}
          aria-pressed={hasOutreach}
          className={`flex-1 inline-flex items-center justify-center gap-2 rounded-[8px] px-4 min-h-[44px] cursor-pointer font-medium text-[14px] leading-[20px] transition-colors duration-150 ease-out ${
            hasOutreach
              ? "bg-tint text-tint-text border border-border"
              : "bg-accent text-accent-text-on hover:bg-accent-hover"
          }`}
        >
          <MailIcon className="w-[18px] h-[18px]" />
          <span>{hasOutreach ? "Outreach logged" : "Log outreach"}</span>
        </button>
        <button
          type="button"
          onClick={handleToggleSaved}
          aria-pressed={isSaved}
          className="inline-flex items-center justify-center gap-2 bg-surface border border-border hover:border-accent text-text rounded-[8px] px-4 min-h-[44px] cursor-pointer font-medium text-[14px] leading-[20px] transition-colors duration-150 ease-out"
        >
          <BookmarkIcon
            filled={isSaved}
            className={`w-[18px] h-[18px] ${isSaved ? "text-link" : ""}`}
          />
          <span>{isSaved ? "Saved" : "Save"}</span>
        </button>
      </div>

      <Toast message={toast} onDismiss={() => setToast(null)} />
    </WorkspaceShell>
  );
}
