"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { InternationalBadge, NeutralChip } from "./Badges";
import {
  ArrowBackIcon,
  BookmarkIcon,
  CheckCircleIcon,
  ChecklistIcon,
  ExternalLinkIcon,
  VerifiedIcon,
} from "./Icons";
import { Toast } from "./Toast";
import { WorkspaceShell } from "./WorkspaceShell";
import type { FundingRecord } from "@/data/funding";
import { useWorkspaceStore } from "@/lib/workspace-store";

export function WorkspaceFundingDetailClient({ item }: { item: FundingRecord }) {
  const { savedSlugs, trackedSlugs, toggleSaved, toggleTracked } =
    useWorkspaceStore();

  const isTracked = trackedSlugs.includes(item.slug);
  const isSaved = savedSlugs.includes(item.slug);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  function handleToggleTracked() {
    toggleTracked(item.slug);
    setToast(
      isTracked
        ? "Removed from tracked applications"
        : "Tracked in Applications"
    );
  }

  function handleToggleSaved() {
    toggleSaved(item.slug);
    setToast(isSaved ? "Removed from saved funding" : "Saved to your workspace");
  }

  return (
    <WorkspaceShell activeNav="funding">
      <div className="pb-24 lg:pb-0">
      {/* Back link */}
      <div className="mb-6">
        <Link
          href="/directory"
          className="group inline-flex items-center gap-2 font-medium text-[14px] leading-[20px] text-muted hover:text-link no-underline min-h-[44px] transition-colors duration-150 ease-out"
        >
          <ArrowBackIcon className="w-[18px] h-[18px] transition-transform duration-150 ease-out group-hover:-translate-x-0.5 motion-reduce:transform-none" />
          <span>Back to Funding Directory</span>
        </Link>
      </div>

      {/* Two-Column Detail Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6 items-start">
        {/* Main Content */}
        <article className="flex flex-col gap-8">
          <header className="flex flex-col gap-3 border-b border-border pb-8">
            <div className="flex flex-wrap items-center gap-2">
              <NeutralChip>{item.typeLabel}</NeutralChip>
              <InternationalBadge
                status={item.international}
                label={item.internationalLabel}
              />
              {item.needsRecheck && <NeutralChip>Needs re-check</NeutralChip>}
            </div>

            <h1 className="text-[28px] leading-[34px] md:text-[40px] md:leading-[46px] tracking-[-0.4px] md:tracking-[-0.8px] font-medium text-text text-balance">
              {item.title}
            </h1>

            <p className="text-[18px] leading-[29px] text-muted">
              {item.providerDetailLine}
            </p>
          </header>

          {/* Key Facts Grid */}
          <section
            aria-label="Key funding details"
            className="grid grid-cols-2 sm:grid-cols-4 gap-3"
          >
            <div className="bg-surface border border-border rounded-[12px] p-4 flex flex-col gap-1">
              <span className="text-[13px] leading-[18px] text-muted">
                Award amount
              </span>
              <span className="text-[20px] leading-[26px] font-medium text-text tabular-nums">
                {item.amountCard}
              </span>
            </div>
            <div className="bg-surface border border-border rounded-[12px] p-4 flex flex-col gap-1">
              <span className="text-[13px] leading-[18px] text-muted">
                Degree level
              </span>
              <span className="text-[20px] leading-[26px] font-medium text-text">
                {item.degreeLabel}
              </span>
            </div>
            <div className="bg-surface border border-border rounded-[12px] p-4 flex flex-col gap-1">
              <span className="text-[13px] leading-[18px] text-muted">
                Deadline
              </span>
              <span className="text-[20px] leading-[26px] font-medium text-text tabular-nums">
                {item.deadlineShort}
              </span>
            </div>
            <div className="bg-surface border border-border rounded-[12px] p-4 flex flex-col gap-1">
              <span className="text-[13px] leading-[18px] text-muted">
                Duration
              </span>
              <span className="text-[20px] leading-[26px] font-medium text-text">
                {item.duration}
              </span>
            </div>
          </section>

          {/* Overview */}
          <section className="flex flex-col gap-3">
            <h2 className="text-[20px] leading-[26px] font-medium text-text">
              Overview
            </h2>
            <p className="text-[16px] leading-[26px] text-muted max-w-prose text-pretty">
              {item.overview}
            </p>
          </section>

          {/* Eligibility */}
          <section className="flex flex-col gap-3 border-t border-border pt-8">
            <h2 className="text-[20px] leading-[26px] font-medium text-text">
              Eligibility
            </h2>
            <ul className="flex flex-col gap-2 text-[16px] leading-[26px] text-muted max-w-prose list-disc pl-5">
              {item.eligibilityBullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </section>

          {/* How to apply */}
          <section className="flex flex-col gap-3 border-t border-border pt-8">
            <h2 className="text-[20px] leading-[26px] font-medium text-text">
              How to apply
            </h2>
            <p className="text-[16px] leading-[26px] text-muted max-w-prose text-pretty">
              {item.howToApply}
            </p>
          </section>
        </article>

        {/* Right Sidebar */}
        <aside className="order-first lg:order-none flex flex-col gap-6">
          <div className="hidden lg:flex bg-surface border border-border rounded-[12px] p-7 flex-col gap-3">
            <button
              type="button"
              onClick={handleToggleTracked}
              aria-pressed={isTracked}
              className={`w-full inline-flex items-center justify-center gap-2 rounded-[8px] px-5 min-h-[44px] cursor-pointer font-medium text-[15px] leading-[20px] transition-colors duration-150 ease-out active:scale-[0.99] motion-reduce:transform-none ${
                isTracked
                  ? "bg-tint text-tint-text border border-border"
                  : "bg-accent text-accent-text-on hover:bg-accent-hover"
              }`}
            >
              <ChecklistIcon className="w-[18px] h-[18px]" />
              <span>
                {isTracked ? "Tracking in Applications" : "Track application"}
              </span>
            </button>

            <button
              type="button"
              onClick={handleToggleSaved}
              aria-pressed={isSaved}
              className="w-full inline-flex items-center justify-center gap-2 bg-surface border border-border hover:border-accent text-text transition-colors duration-150 ease-out rounded-[8px] px-5 min-h-[44px] cursor-pointer font-medium text-[15px] leading-[20px]"
            >
              <BookmarkIcon
                filled={isSaved}
                className={`w-[18px] h-[18px] ${isSaved ? "text-link" : ""}`}
              />
              <span>{isSaved ? "Saved" : "Save"}</span>
            </button>
          </div>

          <div className="bg-surface border border-border rounded-[12px] p-7 flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-[20px] leading-[26px] font-medium text-text">
                Source &amp; Verification
              </h2>
              <VerifiedIcon className="w-5 h-5 text-link" />
            </div>

            <div className="bg-tint text-tint-text rounded-[8px] px-3 py-2 flex items-center gap-2">
              <CheckCircleIcon className="w-4 h-4" />
              <span className="font-medium text-[14px] leading-[20px] tabular-nums">
                Verified {item.verifiedDate}
              </span>
            </div>

            <div className="flex flex-col gap-1">
              <span className="text-[13px] leading-[18px] text-muted">
                Official source
              </span>
              <a
                href={item.officialSourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-[14px] leading-[20px] text-link hover:underline no-underline min-h-[44px]"
              >
                <span>Official source</span>
                <ExternalLinkIcon className="w-4 h-4" />
              </a>
            </div>

            <p className="text-[15px] leading-[24px] text-muted border-t border-border pt-4 text-pretty">
              {item.verificationNote}
            </p>
          </div>
        </aside>
      </div>
      </div>

      {/* Mobile sticky action bar */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-surface border-t border-border px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] flex items-center gap-2">
        <button
          type="button"
          onClick={handleToggleTracked}
          aria-pressed={isTracked}
          className={`flex-1 inline-flex items-center justify-center gap-2 rounded-[8px] px-4 min-h-[44px] cursor-pointer font-medium text-[14px] leading-[20px] transition-colors duration-150 ease-out ${
            isTracked
              ? "bg-tint text-tint-text border border-border"
              : "bg-accent text-accent-text-on hover:bg-accent-hover"
          }`}
        >
          <ChecklistIcon className="w-[18px] h-[18px]" />
          <span>{isTracked ? "Tracking" : "Track application"}</span>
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
