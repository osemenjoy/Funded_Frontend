"use client";

import type { ReactNode } from "react";

export function labelize(value: string): string {
  if (!value) return "";
  return value
    .split("_")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export function formatDate(value?: string | null): string {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function formatDateTime(value?: string | null): string {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function AdminPageHeader({
  title,
  description,
  actions,
}: {
  title: string;
  description?: string;
  actions?: ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
      <div className="flex flex-col gap-1 max-w-[720px]">
        <h1 className="text-[28px] leading-[34px] md:text-[36px] md:leading-[42px] tracking-[-0.02em] font-semibold text-text">
          {title}
        </h1>
        {description && (
          <p className="text-[15px] leading-[24px] text-muted">{description}</p>
        )}
      </div>
      {actions && (
        <div className="flex flex-wrap items-center gap-2">{actions}</div>
      )}
    </div>
  );
}

export function AdminCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={`bg-surface border border-border rounded-2xl p-5 sm:p-6 ${className}`}
    >
      {children}
    </section>
  );
}

export function Notice({
  tone = "info",
  children,
}: {
  tone?: "error" | "success" | "info";
  children: ReactNode;
}) {
  const styles =
    tone === "error"
      ? "border-error text-error bg-page"
      : tone === "success"
        ? "border-border bg-tint text-tint-text"
        : "border-border bg-page text-muted";
  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className={`rounded-xl border px-3.5 py-2.5 text-[14px] leading-[21px] ${styles}`}
    >
      {children}
    </div>
  );
}

export function LoadingBlock({ label = "Loading..." }: { label?: string }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex items-center gap-3 rounded-2xl border border-border bg-surface px-5 py-8 text-[14px] text-muted"
    >
      <span
        aria-hidden="true"
        className="h-4 w-4 rounded-full border-2 border-border-strong border-t-accent animate-spin"
      />
      {label}
    </div>
  );
}

export function EmptyState({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <div className="rounded-2xl border border-dashed border-border bg-surface px-5 py-10 text-center flex flex-col items-center gap-1.5">
      <p className="text-[15px] font-medium text-text">{title}</p>
      {description && (
        <p className="text-[13px] leading-[20px] text-muted max-w-[420px]">
          {description}
        </p>
      )}
    </div>
  );
}

export function Pagination({
  total,
  limit,
  offset,
  onOffsetChange,
}: {
  total: number;
  limit: number;
  offset: number;
  onOffsetChange: (offset: number) => void;
}) {
  if (total <= limit) {
    return (
      <p className="text-[13px] leading-[20px] text-muted tabular-nums">
        {total} {total === 1 ? "result" : "results"}
      </p>
    );
  }
  const page = Math.floor(offset / limit) + 1;
  const pages = Math.max(1, Math.ceil(total / limit));
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <p className="text-[13px] leading-[20px] text-muted tabular-nums">
        Showing {offset + 1}–{Math.min(offset + limit, total)} of {total}
      </p>
      <div className="flex items-center gap-2">
        <button
          type="button"
          disabled={offset === 0}
          onClick={() => onOffsetChange(Math.max(0, offset - limit))}
          className="inline-flex items-center justify-center min-h-[38px] px-3 rounded-lg border border-border bg-surface text-[13px] font-medium text-text hover:border-border-strong disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
        >
          Previous
        </button>
        <span className="text-[13px] text-muted tabular-nums">
          Page {page} of {pages}
        </span>
        <button
          type="button"
          disabled={offset + limit >= total}
          onClick={() => onOffsetChange(offset + limit)}
          className="inline-flex items-center justify-center min-h-[38px] px-3 rounded-lg border border-border bg-surface text-[13px] font-medium text-text hover:border-border-strong disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
        >
          Next
        </button>
      </div>
    </div>
  );
}

const POSITIVE_STATUSES = new Set([
  "verified",
  "published",
  "open",
  "active",
  "explicitly_recruiting",
]);

const NEGATIVE_STATUSES = new Set(["rejected", "archived", "closed", "not_recruiting"]);

export function StatusBadge({
  value,
  label,
}: {
  value: string;
  label?: string;
}) {
  const tone = POSITIVE_STATUSES.has(value)
    ? "bg-tint text-tint-text"
    : NEGATIVE_STATUSES.has(value)
      ? "border border-error text-error bg-page"
      : "border border-border bg-page text-muted";
  const display =
    label ??
    (value === "is_active" ? "Active" : labelize(value));
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-[12px] leading-[16px] font-medium whitespace-nowrap ${tone}`}
    >
      {display}
    </span>
  );
}

export const INPUT_CLASS =
  "w-full min-h-[42px] px-3 bg-page border border-border rounded-lg text-[14px] leading-[22px] text-text placeholder:text-muted focus:outline-none focus:border-accent transition-colors duration-150 ease-out";

export const LABEL_CLASS =
  "flex flex-col gap-1.5 text-[13px] leading-[18px] font-medium text-text";

export const TEXTAREA_CLASS =
  "w-full min-h-[92px] px-3 py-2.5 bg-page border border-border rounded-lg text-[14px] leading-[22px] text-text placeholder:text-muted focus:outline-none focus:border-accent transition-colors duration-150 ease-out resize-y";

export const PRIMARY_BUTTON_CLASS =
  "inline-flex items-center justify-center gap-1.5 bg-accent text-accent-text-on hover:bg-accent-hover rounded-lg px-4 min-h-[42px] text-[14px] leading-[20px] font-semibold transition-colors duration-150 ease-out cursor-pointer disabled:opacity-55 disabled:cursor-not-allowed";

export const SECONDARY_BUTTON_CLASS =
  "inline-flex items-center justify-center gap-1.5 border border-border bg-surface text-text hover:border-border-strong rounded-lg px-4 min-h-[42px] text-[14px] leading-[20px] font-medium transition-colors duration-150 ease-out cursor-pointer disabled:opacity-55 disabled:cursor-not-allowed";

export const DANGER_BUTTON_CLASS =
  "inline-flex items-center justify-center gap-1.5 border border-error text-error bg-page hover:bg-tint rounded-lg px-4 min-h-[42px] text-[14px] leading-[20px] font-medium transition-colors duration-150 ease-out cursor-pointer disabled:opacity-55 disabled:cursor-not-allowed";
