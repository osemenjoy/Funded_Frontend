"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import {
  AdminCard,
  AdminPageHeader,
  EmptyState,
  LoadingBlock,
  Notice,
  StatusBadge,
  formatDateTime,
  labelize,
} from "./AdminUI";
import { ArrowForwardIcon, CheckCircleIcon, PlusIcon } from "../Icons";
import {
  listOpportunities,
  listProfessors,
  listUniversities,
  listVerificationQueue,
  listVerifications,
  type Page,
  type VerificationHistory,
  type VerificationQueueItem,
} from "@/lib/admin-api";
import { ApiError, getHealth } from "@/lib/api";

interface DashboardData {
  universities: number;
  opportunities: number;
  published: number;
  professors: number;
  recruiting: number;
  queueTotal: number;
  queue: Page<VerificationQueueItem>;
  history: Page<VerificationHistory>;
  apiStatus: string | null;
}

export function AdminDashboardClient() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      const [
        universities,
        opportunities,
        published,
        professors,
        recruiting,
        queue,
        history,
        health,
      ] = await Promise.all([
        listUniversities({ limit: 1 }),
        listOpportunities({ limit: 1 }),
        listOpportunities({ status: "published", limit: 1 }),
        listProfessors({ limit: 1 }),
        listProfessors({ recruitment_status: "explicitly_recruiting", limit: 1 }),
        listVerificationQueue({ limit: 5 }),
        listVerifications({ limit: 6 }),
        getHealth().catch(() => null),
      ]);

      setData({
        universities: universities.total,
        opportunities: opportunities.total,
        published: published.total,
        professors: professors.total,
        recruiting: recruiting.total,
        queueTotal: queue.total,
        queue,
        history,
        apiStatus: health ? `${health.status} · db ${health.db}` : null,
      });
      setError(null);
    } catch (err) {
      setError(
        err instanceof ApiError
          ? err.message
          : "Unable to load the admin dashboard."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void load();
  }, [load]);

  const stats = data
    ? [
        {
          label: "Universities",
          value: data.universities,
          sub: "all institutions",
          href: "/admin/universities",
        },
        {
          label: "Funding opportunities",
          value: data.opportunities,
          sub: `${data.published} published`,
          href: "/admin/funding",
        },
        {
          label: "Professors",
          value: data.professors,
          sub: `${data.recruiting} explicitly recruiting`,
          href: "/admin/professors",
        },
        {
          label: "Needs verification",
          value: data.queueTotal,
          sub: "in the verification queue",
          href: "/admin/verifications",
        },
      ]
    : [];

  return (
    <div className="flex flex-col gap-8">
      <AdminPageHeader
        title="Admin overview"
        description="Manage the Funded directory and keep records verified and publish-ready."
        actions={
          <>
            <Link
              href="/admin/funding"
              className="inline-flex items-center justify-center gap-1.5 bg-accent text-accent-text-on hover:bg-accent-hover rounded-lg px-4 min-h-[42px] text-[14px] font-semibold no-underline transition-colors duration-150 ease-out"
            >
              <PlusIcon className="w-4 h-4" />
              New opportunity
            </Link>
            <Link
              href="/admin/verifications"
              className="inline-flex items-center justify-center gap-1.5 border border-border bg-surface text-text hover:border-border-strong rounded-lg px-4 min-h-[42px] text-[14px] font-medium no-underline transition-colors duration-150 ease-out"
            >
              Open verification queue
              <ArrowForwardIcon className="w-4 h-4" />
            </Link>
          </>
        }
      />

      {loading && <LoadingBlock label="Loading dashboard..." />}
      {!loading && error && (
        <Notice tone="error">
          {error}{" "}
          <button
            type="button"
            onClick={() => {
              setLoading(true);
              void load();
            }}
            className="underline font-medium cursor-pointer"
          >
            Try again
          </button>
        </Notice>
      )}

      {!loading && data && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            {stats.map((stat) => (
              <Link
                key={stat.label}
                href={stat.href}
                className="bg-surface border border-border hover:border-border-strong rounded-2xl p-5 flex flex-col gap-2 no-underline transition-colors duration-150 ease-out"
              >
                <span className="text-[13px] font-medium text-muted">
                  {stat.label}
                </span>
                <span className="text-[32px] leading-[36px] font-semibold tracking-[-0.03em] text-text tabular-nums">
                  {stat.value}
                </span>
                <span className="text-[12px] leading-[18px] text-muted">
                  {stat.sub}
                </span>
              </Link>
            ))}
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-[1.1fr_0.9fr] gap-6">
            <AdminCard className="flex flex-col gap-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-[18px] leading-[24px] font-semibold text-text">
                    Verification queue
                  </h2>
                  <p className="text-[13px] text-muted">
                    Oldest records needing attention first.
                  </p>
                </div>
                <Link
                  href="/admin/verifications"
                  className="text-[13px] font-medium text-link hover:underline no-underline inline-flex items-center gap-1"
                >
                  View all
                  <ArrowForwardIcon className="w-3.5 h-3.5" />
                </Link>
              </div>

              {data.queue.items.length === 0 ? (
                <EmptyState
                  title="Queue is clear"
                  description="No records are currently unverified, stale, or flagged for re-check."
                />
              ) : (
                <div className="overflow-x-auto -mx-1 px-1">
                  <table className="w-full text-left text-[13px] leading-[20px]">
                    <thead>
                      <tr className="border-b border-border text-muted">
                        <th className="py-2 pr-3 font-medium">Record</th>
                        <th className="py-2 pr-3 font-medium">Type</th>
                        <th className="py-2 pr-3 font-medium">Status</th>
                        <th className="py-2 font-medium text-right">Age</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.queue.items.map((item) => (
                        <tr
                          key={`${item.target_type}-${item.id}`}
                          className="border-b border-border last:border-0"
                        >
                          <td className="py-2.5 pr-3">
                            <p className="font-medium text-text max-w-[240px] truncate">
                              {item.display_name}
                            </p>
                            <p className="text-[11px] text-muted font-mono truncate max-w-[220px]">
                              {item.id}
                            </p>
                          </td>
                          <td className="py-2.5 pr-3 text-muted">
                            {labelize(item.target_type)}
                          </td>
                          <td className="py-2.5 pr-3">
                            <StatusBadge value={item.verification_status} />
                          </td>
                          <td className="py-2.5 text-right text-muted tabular-nums">
                            {item.age_days}d
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </AdminCard>

            <AdminCard className="flex flex-col gap-4">
              <div>
                <h2 className="text-[18px] leading-[24px] font-semibold text-text">
                  Recent verification activity
                </h2>
                <p className="text-[13px] text-muted">
                  Latest manual and automated checks.
                </p>
              </div>

              {data.history.items.length === 0 ? (
                <EmptyState
                  title="No verification history yet"
                  description="Record a manual verification from a record page to see it here."
                />
              ) : (
                <ul className="flex flex-col divide-y divide-border">
                  {data.history.items.map((item) => (
                    <li
                      key={item.id}
                      className="py-3 first:pt-0 last:pb-0 flex flex-col gap-1"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[13px] font-medium text-text">
                          {labelize(item.target_type)}
                        </span>
                        <StatusBadge value={item.verification_status} />
                      </div>
                      <p className="text-[12px] text-muted">
                        {formatDateTime(item.verified_at)} ·{" "}
                        {labelize(item.verification_method)}
                      </p>
                      {item.notes && (
                        <p className="text-[12px] leading-[18px] text-muted line-clamp-2">
                          {item.notes}
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </AdminCard>
          </div>

          <AdminCard className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-tint text-tint-text">
                <CheckCircleIcon className="w-[18px] h-[18px]" />
              </span>
              <div>
                <p className="text-[14px] font-medium text-text">
                  API connection
                </p>
                <p className="text-[13px] text-muted">
                  {data.apiStatus
                    ? `Healthy (${data.apiStatus})`
                    : "Health endpoint did not respond"}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link
                href="/admin/universities"
                className="text-[13px] font-medium text-link hover:underline no-underline"
              >
                Manage universities
              </Link>
              <span className="text-muted">·</span>
              <Link
                href="/admin/professors"
                className="text-[13px] font-medium text-link hover:underline no-underline"
              >
                Manage professors
              </Link>
              <span className="text-muted">·</span>
              <button
                type="button"
                onClick={() => void load()}
                className="text-[13px] font-medium text-link hover:underline cursor-pointer"
              >
                Refresh dashboard
              </button>
            </div>
          </AdminCard>
        </>
      )}
    </div>
  );
}
