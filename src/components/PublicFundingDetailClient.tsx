"use client";

import Link from "next/link";
import { useState } from "react";
import { InternationalBadge, NeutralChip, StatusChip } from "./Badges";
import {
  ArrowForwardIcon,
  BookmarkIcon,
  CheckCircleIcon,
  ChecklistIcon,
  ExternalLinkIcon,
  VerifiedIcon,
} from "./Icons";
import { LoginPromptBanner } from "./LoginPromptBanner";
import type { FundingRecord } from "@/data/funding";

export function PublicFundingDetailClient({ item }: { item: FundingRecord }) {
  const [promptAction, setPromptAction] = useState<string | null>(null);

  function promptFor(action: string) {
    setPromptAction(action);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <>
      <div className="pb-24 lg:pb-0">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex flex-wrap items-center gap-2 font-medium text-[14px] leading-[20px] text-muted"
      >
        <Link
          href="/browse"
          className="text-muted hover:text-link no-underline inline-flex items-center min-h-[44px] transition-colors duration-150 ease-out"
        >
          Browse
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-muted">{item.typeLabel}</span>
        <span aria-hidden="true">/</span>
        <span className="text-text">{item.title}</span>
      </nav>

      {/* Login Prompt Banner */}
      <LoginPromptBanner
        actionText={promptAction}
        onDismiss={() => setPromptAction(null)}
      />

      {/* Two-Column Layout */}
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

            <div className="flex flex-wrap items-center gap-6 pt-2">
              <a
                href={item.officialSourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-accent text-accent-text-on hover:bg-accent-hover rounded-[8px] px-6 min-h-[44px] no-underline font-medium text-[15px] leading-[20px] transition-colors duration-150 ease-out active:scale-[0.99] motion-reduce:transform-none"
              >
                <span>Official source</span>
                <ExternalLinkIcon className="w-[18px] h-[18px]" />
              </a>

              <span className="inline-flex items-center gap-1.5 font-medium text-[14px] leading-[20px] text-muted tabular-nums">
                <VerifiedIcon className="w-[18px] h-[18px] text-link" />
                <span>Verified {item.verifiedDate}</span>
              </span>
            </div>
          </header>

          {/* Overview */}
          <section className="flex flex-col gap-3">
            <h2 className="text-[20px] leading-[26px] font-medium text-text">
              Overview
            </h2>
            <p className="text-[16px] leading-[26px] text-muted max-w-prose text-pretty">
              {item.overview}
            </p>
          </section>

          {/* Coverage and amount */}
          <section className="flex flex-col gap-3 border-t border-border pt-8">
            <h2 className="text-[20px] leading-[26px] font-medium text-text">
              Coverage and amount
            </h2>
            <div className="bg-surface border border-border rounded-[12px] p-7 flex flex-col gap-2">
              <p className="text-[20px] leading-[26px] font-medium text-text tabular-nums">
                {item.amountDetail}
              </p>
              <p className="text-[16px] leading-[26px] text-muted text-pretty">
                {item.coverageDescription}
              </p>
            </div>
          </section>

          {/* Eligibility */}
          <section className="flex flex-col gap-3 border-t border-border pt-8">
            <h2 className="text-[20px] leading-[26px] font-medium text-text">
              Eligibility
            </h2>
            <div
              className={`rounded-[12px] p-4 flex items-start gap-3 ${
                item.international === "yes"
                  ? "bg-tint text-tint-text"
                  : "bg-surface border border-border text-text"
              }`}
            >
              <CheckCircleIcon
                className={`w-5 h-5 mt-0.5 ${
                  item.international === "yes" ? "text-tint-text" : "text-muted"
                }`}
              />
              <div className="flex flex-col gap-1">
                <p className="font-medium text-[14px] leading-[20px]">
                  {item.internationalLabel.replace("International:", "International students:")}
                </p>
                <p
                  className={`text-[15px] leading-[24px] ${
                    item.international === "yes"
                      ? "text-tint-text"
                      : "text-muted"
                  }`}
                >
                  {item.internationalEligibilityNote}
                </p>
              </div>
            </div>
            <ul className="flex flex-col gap-2 text-[16px] leading-[26px] text-muted max-w-prose list-disc pl-5 pt-2">
              {item.eligibilityBullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </section>

          {/* Application cycles table */}
          <section className="flex flex-col gap-3 border-t border-border pt-8">
            <h2 className="text-[20px] leading-[26px] font-medium text-text">
              Application cycles
            </h2>
            <div className="bg-surface border border-border rounded-[12px] overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-border bg-page">
                    <th className="px-4 py-3 font-medium text-[13px] leading-[18px] text-muted">
                      Cycle
                    </th>
                    <th className="px-4 py-3 font-medium text-[13px] leading-[18px] text-muted">
                      Open date
                    </th>
                    <th className="px-4 py-3 font-medium text-[13px] leading-[18px] text-muted">
                      Deadline
                    </th>
                    <th className="px-4 py-3 font-medium text-[13px] leading-[18px] text-muted">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border text-[15px] leading-[24px]">
                  {item.cycles.map((row) => (
                    <tr key={row.cycle}>
                      <td className="px-4 py-3 text-text">{row.cycle}</td>
                      <td className="px-4 py-3 text-muted tabular-nums">
                        {row.openDate}
                      </td>
                      <td className="px-4 py-3 text-muted tabular-nums">
                        {row.deadline}
                      </td>
                      <td className="px-4 py-3">
                        <StatusChip highlight={row.status === "Open"}>
                          {row.status}
                        </StatusChip>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Linked universities */}
          <section className="flex flex-col gap-3 border-t border-border pt-8">
            <h2 className="text-[20px] leading-[26px] font-medium text-text">
              Linked universities
            </h2>
            <div className="bg-surface border border-border rounded-[12px] p-7 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="font-medium text-[15px] leading-[20px] text-text">
                  {item.hostInstitution.name}
                </p>
                <p className="text-[15px] leading-[24px] text-muted mt-1">
                  {item.hostInstitution.departmentLine}
                </p>
              </div>
              <NeutralChip>{item.hostInstitution.badge}</NeutralChip>
            </div>
          </section>

          {/* Linked professor card */}
          {item.linkedProfessorSlug && item.linkedProfessorName && (
            <section className="flex flex-col gap-3 border-t border-border pt-8">
              <h2 className="text-[20px] leading-[26px] font-medium text-text">
                Linked supervisor
              </h2>
              <Link
                href={`/professors/${item.linkedProfessorSlug}`}
                className="group bg-surface border border-border hover:border-accent rounded-[12px] p-7 flex flex-wrap items-center justify-between gap-4 no-underline transition-colors duration-150 ease-out"
              >
                <div className="flex flex-col gap-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[20px] leading-[26px] font-medium text-text">
                      {item.linkedProfessorName}
                    </span>
                    {item.linkedProfessorRecruiting && (
                      <StatusChip
                        highlight={
                          item.linkedProfessorRecruiting ===
                          "Explicitly recruiting"
                        }
                      >
                        {item.linkedProfessorRecruiting}
                      </StatusChip>
                    )}
                  </div>
                  <p className="text-[15px] leading-[24px] text-muted">
                    {item.linkedProfessorTitle}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 font-medium text-[14px] leading-[20px] text-link">
                  <span>View professor profile</span>
                  <ArrowForwardIcon className="w-[18px] h-[18px] transition-transform duration-150 ease-out group-hover:translate-x-0.5 motion-reduce:transform-none" />
                </span>
              </Link>
            </section>
          )}
        </article>

        {/* Right Column */}
        <aside className="order-first lg:order-none flex flex-col gap-6">
          <div className="hidden lg:flex bg-surface border border-border rounded-[12px] p-7 flex-col gap-3">
            <button
              type="button"
              onClick={() =>
                promptFor("start tracking this application")
              }
              className="w-full inline-flex items-center justify-center gap-2 bg-accent text-accent-text-on hover:bg-accent-hover rounded-[8px] px-5 min-h-[44px] cursor-pointer font-medium text-[15px] leading-[20px] transition-colors duration-150 ease-out active:scale-[0.99] motion-reduce:transform-none"
            >
              <ChecklistIcon className="w-[18px] h-[18px]" />
              <span>Start application</span>
            </button>

            <button
              type="button"
              onClick={() => promptFor("save this funding record")}
              className="w-full inline-flex items-center justify-center gap-2 bg-surface border border-border hover:border-accent text-text rounded-[8px] px-5 min-h-[44px] cursor-pointer font-medium text-[15px] leading-[20px] transition-colors duration-150 ease-out"
            >
              <BookmarkIcon className="w-[18px] h-[18px]" />
              <span>Save</span>
            </button>
          </div>

          <div className="bg-surface border border-border rounded-[12px] p-7 flex flex-col gap-3">
            <h2 className="text-[20px] leading-[26px] font-medium text-text border-b border-border pb-3">
              Key facts
            </h2>
            <dl className="flex flex-col gap-3 text-[15px] leading-[24px]">
              <div className="flex items-baseline justify-between gap-2">
                <dt className="text-muted">Amount</dt>
                <dd className="font-medium text-[14px] leading-[20px] text-text tabular-nums">
                  {item.amountShort}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-2">
                <dt className="text-muted">Degree</dt>
                <dd className="font-medium text-[14px] leading-[20px] text-text">
                  {item.degreeLabel}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-2">
                <dt className="text-muted">International</dt>
                <dd
                  className={`font-medium text-[14px] leading-[20px] ${
                    item.international === "yes"
                      ? "text-tint-text"
                      : "text-text"
                  }`}
                >
                  {item.international === "yes"
                    ? "Yes"
                    : item.international === "no"
                      ? "No"
                      : "Unknown"}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-2">
                <dt className="text-muted">Deadline</dt>
                <dd className="font-medium text-[14px] leading-[20px] text-text">
                  {item.deadlineShort}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-2 border-t border-border pt-3">
                <dt className="text-muted">Verified</dt>
                <dd className="font-medium text-[14px] leading-[20px] text-text tabular-nums">
                  {item.verifiedDate}
                </dd>
              </div>
            </dl>
          </div>
        </aside>
      </div>
      </div>

      {/* Mobile sticky action bar */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-surface border-t border-border px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] flex items-center gap-2">
        <button
          type="button"
          onClick={() => promptFor("start tracking this application")}
          className="flex-1 inline-flex items-center justify-center gap-2 bg-accent text-accent-text-on hover:bg-accent-hover rounded-[8px] px-4 min-h-[44px] cursor-pointer font-medium text-[14px] leading-[20px] transition-colors duration-150 ease-out"
        >
          <ChecklistIcon className="w-[18px] h-[18px]" />
          <span>Start application</span>
        </button>
        <button
          type="button"
          onClick={() => promptFor("save this funding record")}
          className="inline-flex items-center justify-center gap-2 bg-surface border border-border hover:border-accent text-text rounded-[8px] px-4 min-h-[44px] cursor-pointer font-medium text-[14px] leading-[20px] transition-colors duration-150 ease-out"
        >
          <BookmarkIcon className="w-[18px] h-[18px]" />
          <span>Save</span>
        </button>
      </div>
    </>
  );
}
