"use client";

import Link from "next/link";
import { useCallback, useEffect, useState, type FormEvent } from "react";
import {
  AdminCard,
  AdminPageHeader,
  EmptyState,
  INPUT_CLASS,
  LABEL_CLASS,
  LoadingBlock,
  Notice,
  Pagination,
  SECONDARY_BUTTON_CLASS,
  StatusBadge,
  formatDate,
  formatDateTime,
  labelize,
} from "./AdminUI";
import {
  VERIFICATION_STATUS_OPTIONS,
  VERIFICATION_TARGET_TYPE_OPTIONS,
} from "./constants";
import { VerificationForm, type VerificationTarget } from "./VerificationForm";
import {
  listVerificationQueue,
  listVerifications,
  type Page,
  type VerificationHistory,
  type VerificationQueueItem,
  type VerificationStatus,
  type VerificationTargetType,
} from "@/lib/admin-api";
import { ApiError } from "@/lib/api";

export function AdminVerificationsClient() {
  const [queue, setQueue] = useState<Page<VerificationQueueItem> | null>(null);
  const [queueLoading, setQueueLoading] = useState(true);
  const [queueError, setQueueError] = useState<string | null>(null);
  const [queueOffset, setQueueOffset] = useState(0);
  const [queueType, setQueueType] = useState("");
  const [queueStatus, setQueueStatus] = useState("");
  const limit = 25;

  const [history, setHistory] = useState<Page<VerificationHistory> | null>(
    null
  );
  const [historyLoading, setHistoryLoading] = useState(true);
  const [historyError, setHistoryError] = useState<string | null>(null);
  const [historyOffset, setHistoryOffset] = useState(0);
  const [historyType, setHistoryType] = useState("");
  const [historyStatus, setHistoryStatus] = useState("");
  const [historyTargetIdInput, setHistoryTargetIdInput] = useState("");
  const [historyTargetId, setHistoryTargetId] = useState("");
  const [historyVerifiedByInput, setHistoryVerifiedByInput] = useState("");
  const [historyVerifiedBy, setHistoryVerifiedBy] = useState("");

  const [selectedTarget, setSelectedTarget] = useState<
    VerificationTarget | undefined
  >(undefined);

  const loadQueue = useCallback(async () => {
    try {
      const result = await listVerificationQueue({
        target_type: (queueType || undefined) as
          | VerificationTargetType
          | undefined,
        status: (queueStatus || undefined) as VerificationStatus | undefined,
        limit,
        offset: queueOffset,
      });
      setQueue(result);
      setQueueError(null);
    } catch (err) {
      setQueueError(
        err instanceof ApiError
          ? err.message
          : "Unable to load verification queue."
      );
    } finally {
      setQueueLoading(false);
    }
  }, [queueType, queueStatus, queueOffset]);

  const loadHistory = useCallback(async () => {
    try {
      const result = await listVerifications({
        target_type: (historyType || undefined) as
          | VerificationTargetType
          | undefined,
        target_id: historyTargetId || undefined,
        status: (historyStatus || undefined) as VerificationStatus | undefined,
        verified_by: historyVerifiedBy || undefined,
        limit,
        offset: historyOffset,
      });
      setHistory(result);
      setHistoryError(null);
    } catch (err) {
      setHistoryError(
        err instanceof ApiError
          ? err.message
          : "Unable to load verification history."
      );
    } finally {
      setHistoryLoading(false);
    }
  }, [
    historyType,
    historyStatus,
    historyTargetId,
    historyVerifiedBy,
    historyOffset,
  ]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void loadQueue();
  }, [loadQueue]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void loadHistory();
  }, [loadHistory]);

  function handleHistorySearch(e: FormEvent) {
    e.preventDefault();
    setHistoryOffset(0);
    setHistoryTargetId(historyTargetIdInput.trim());
    setHistoryVerifiedBy(historyVerifiedByInput.trim());
    setHistoryType(historyType);
    setHistoryStatus(historyStatus);
  }

  function pickQueueTarget(item: VerificationQueueItem) {
    setSelectedTarget({
      type: item.target_type,
      id: item.id,
      label: item.display_name,
    });
    requestAnimationFrame(() => {
      document
        .getElementById("manual-verification-card")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  function targetLink(type: VerificationTargetType, id: string) {
    if (type === "funding_opportunity") {
      return (
        <Link
          href={`/admin/funding/${id}`}
          className="text-link hover:underline no-underline font-mono text-[11px]"
        >
          {id}
        </Link>
      );
    }
    if (type === "professor") {
      return (
        <Link
          href={`/admin/professors/${id}`}
          className="text-link hover:underline no-underline font-mono text-[11px]"
        >
          {id}
        </Link>
      );
    }
    return (
      <span className="text-muted font-mono text-[11px] break-all">{id}</span>
    );
  }

  return (
    <div className="flex flex-col gap-8">
      <AdminPageHeader
        title="Verification queue & history"
        description="Review records that need attention and record manual verification checks with evidence."
      />

      <div className="grid grid-cols-1 xl:grid-cols-[1.25fr_0.75fr] gap-6 items-start">
        <AdminCard className="flex flex-col gap-4 min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-[18px] leading-[24px] font-semibold text-text">
                Verification queue
              </h2>
              <p className="text-[13px] text-muted">
                Unverified, needs re-check, and stale records, oldest first.
              </p>
            </div>
            <button
              type="button"
              onClick={() => void loadQueue()}
              className={SECONDARY_BUTTON_CLASS}
            >
              Refresh
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className={LABEL_CLASS}>
              Target type
              <select
                value={queueType}
                onChange={(e) => {
                  setQueueType(e.target.value);
                  setQueueOffset(0);
                }}
                className={INPUT_CLASS}
              >
                <option value="">All target types</option>
                {VERIFICATION_TARGET_TYPE_OPTIONS.map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </label>
            <label className={LABEL_CLASS}>
              Queue status
              <select
                value={queueStatus}
                onChange={(e) => {
                  setQueueStatus(e.target.value);
                  setQueueOffset(0);
                }}
                className={INPUT_CLASS}
              >
                <option value="">All queue statuses</option>
                <option value="unverified">Unverified</option>
                <option value="needs_recheck">Needs re-check</option>
                <option value="stale">Stale</option>
              </select>
            </label>
          </div>

          {queueError && <Notice tone="error">{queueError}</Notice>}

          {queueLoading ? (
            <LoadingBlock label="Loading queue..." />
          ) : queue && queue.items.length === 0 ? (
            <EmptyState
              title="Queue is clear"
              description="No records match these filters."
            />
          ) : queue ? (
            <>
              <div className="overflow-x-auto -mx-1 px-1">
                <table className="w-full min-w-[640px] text-left text-[13px] leading-[20px]">
                  <thead>
                    <tr className="border-b border-border text-muted">
                      <th className="py-2 pr-3 font-medium">Record</th>
                      <th className="py-2 pr-3 font-medium">Type</th>
                      <th className="py-2 pr-3 font-medium">Status</th>
                      <th className="py-2 pr-3 font-medium">Age</th>
                      <th className="py-2 font-medium text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {queue.items.map((item) => (
                      <tr
                        key={`${item.target_type}-${item.id}`}
                        className="border-b border-border last:border-0"
                      >
                        <td className="py-3 pr-3">
                          <p className="font-medium text-text max-w-[240px] truncate">
                            {item.display_name}
                          </p>
                          <div className="max-w-[240px] truncate">
                            {targetLink(item.target_type, item.id)}
                          </div>
                        </td>
                        <td className="py-3 pr-3 text-muted">
                          {labelize(item.target_type)}
                        </td>
                        <td className="py-3 pr-3">
                          <StatusBadge value={item.verification_status} />
                        </td>
                        <td className="py-3 pr-3 text-muted tabular-nums">
                          {item.age_days}d
                          <span className="block text-[11px]">
                            {formatDate(item.verified_at)}
                          </span>
                        </td>
                        <td className="py-3 text-right">
                          <button
                            type="button"
                            onClick={() => pickQueueTarget(item)}
                            className="text-[13px] font-medium text-link hover:underline cursor-pointer"
                          >
                            Verify
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <Pagination
                total={queue.total}
                limit={queue.limit}
                offset={queue.offset}
                onOffsetChange={setQueueOffset}
              />
            </>
          ) : null}
        </AdminCard>

        <AdminCard className="flex flex-col gap-4 min-w-0" >
          <div id="manual-verification-card" className="scroll-mt-24 flex flex-col gap-1">
            <h2 className="text-[18px] leading-[24px] font-semibold text-text">
              Record manual verification
            </h2>
            <p className="text-[13px] text-muted">
              {selectedTarget
                ? "Prefilled from the queue. You can change the target below if needed."
                : "Pick a record from the queue or enter a target ID manually."}
            </p>
          </div>
          <VerificationForm
            key={selectedTarget?.id ?? "manual"}
            defaultTarget={selectedTarget}
            onSuccess={() => {
              void loadQueue();
              void loadHistory();
            }}
          />
        </AdminCard>
      </div>

      <AdminCard className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-[18px] leading-[24px] font-semibold text-text">
              Verification history
            </h2>
            <p className="text-[13px] text-muted">
              Newest manual and automated verification events first.
            </p>
          </div>
          <button
            type="button"
            onClick={() => void loadHistory()}
            className={SECONDARY_BUTTON_CLASS}
          >
            Refresh
          </button>
        </div>

        <form
          onSubmit={handleHistorySearch}
          className="flex flex-col md:flex-row md:items-end flex-wrap gap-3"
        >
          <label className={`${LABEL_CLASS} md:w-[180px]`}>
            Target type
            <select
              value={historyType}
              onChange={(e) => {
                setHistoryType(e.target.value);
                setHistoryOffset(0);
              }}
              className={INPUT_CLASS}
            >
              <option value="">All target types</option>
              {VERIFICATION_TARGET_TYPE_OPTIONS.map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </label>
          <label className={`${LABEL_CLASS} md:w-[155px]`}>
            Status
            <select
              value={historyStatus}
              onChange={(e) => {
                setHistoryStatus(e.target.value);
                setHistoryOffset(0);
              }}
              className={INPUT_CLASS}
            >
              <option value="">All statuses</option>
              {VERIFICATION_STATUS_OPTIONS.map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </label>
          <label className={`${LABEL_CLASS} flex-1 min-w-[180px]`}>
            Target ID
            <input
              value={historyTargetIdInput}
              onChange={(e) => setHistoryTargetIdInput(e.target.value)}
              placeholder="UUID"
              className={`${INPUT_CLASS} font-mono text-[12px]`}
            />
          </label>
          <label className={`${LABEL_CLASS} md:w-[180px]`}>
            Verified by
            <input
              value={historyVerifiedByInput}
              onChange={(e) => setHistoryVerifiedByInput(e.target.value)}
              placeholder="Admin user UUID"
              className={`${INPUT_CLASS} font-mono text-[12px]`}
            />
          </label>
          <button type="submit" className={SECONDARY_BUTTON_CLASS}>
            Apply filters
          </button>
        </form>

        {historyError && <Notice tone="error">{historyError}</Notice>}

        {historyLoading ? (
          <LoadingBlock label="Loading verification history..." />
        ) : history && history.items.length === 0 ? (
          <EmptyState
            title="No verification history"
            description="No verification events match these filters."
          />
        ) : history ? (
          <>
            <div className="overflow-x-auto -mx-1 px-1">
              <table className="w-full min-w-[820px] text-left text-[13px] leading-[20px]">
                <thead>
                  <tr className="border-b border-border text-muted">
                    <th className="py-2 pr-3 font-medium">Target</th>
                    <th className="py-2 pr-3 font-medium">Status</th>
                    <th className="py-2 pr-3 font-medium">Method</th>
                    <th className="py-2 pr-3 font-medium">Verified at</th>
                    <th className="py-2 pr-3 font-medium">Evidence / notes</th>
                  </tr>
                </thead>
                <tbody>
                  {history.items.map((item) => (
                    <tr
                      key={item.id}
                      className="border-b border-border last:border-0 align-top"
                    >
                      <td className="py-3 pr-3">
                        <p className="font-medium text-text">
                          {labelize(item.target_type)}
                        </p>
                        <div className="max-w-[220px] truncate">
                          {targetLink(item.target_type, item.target_id)}
                        </div>
                      </td>
                      <td className="py-3 pr-3">
                        <StatusBadge value={item.verification_status} />
                      </td>
                      <td className="py-3 pr-3 text-muted">
                        {labelize(item.verification_method)}
                      </td>
                      <td className="py-3 pr-3 text-muted">
                        {formatDateTime(item.verified_at)}
                      </td>
                      <td className="py-3 pr-3 max-w-[320px]">
                        {item.evidence_url ? (
                          <a
                            href={item.evidence_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-link hover:underline no-underline break-all text-[12px]"
                          >
                            {item.evidence_url}
                          </a>
                        ) : (
                          <span className="text-muted text-[12px]">
                            No evidence URL
                          </span>
                        )}
                        {item.notes && (
                          <p className="mt-1 text-[12px] leading-[18px] text-muted">
                            {item.notes}
                          </p>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <Pagination
              total={history.total}
              limit={history.limit}
              offset={history.offset}
              onOffsetChange={setHistoryOffset}
            />
          </>
        ) : null}
      </AdminCard>
    </div>
  );
}
