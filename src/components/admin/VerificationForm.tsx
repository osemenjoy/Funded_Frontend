"use client";

import { useState, type FormEvent } from "react";
import {
  INPUT_CLASS,
  LABEL_CLASS,
  Notice,
  PRIMARY_BUTTON_CLASS,
  TEXTAREA_CLASS,
} from "./AdminUI";
import { VERIFICATION_TARGET_TYPE_OPTIONS } from "./constants";
import {
  createVerification,
  type VerificationResponse,
  type VerificationStatus,
  type VerificationTargetType,
} from "@/lib/admin-api";
import { ApiError } from "@/lib/api";

const MANUAL_STATUS_OPTIONS: {
  value: Exclude<VerificationStatus, "stale">;
  label: string;
}[] = [
  { value: "verified", label: "Verified" },
  { value: "needs_recheck", label: "Needs re-check" },
  { value: "rejected", label: "Rejected" },
  { value: "unverified", label: "Unverified" },
];

export interface VerificationTarget {
  type: VerificationTargetType;
  id: string;
  label?: string;
}

export function VerificationForm({
  fixedTarget,
  defaultTarget,
  onSuccess,
}: {
  fixedTarget?: VerificationTarget;
  defaultTarget?: VerificationTarget;
  onSuccess?: (result: VerificationResponse) => void;
}) {
  const [targetType, setTargetType] = useState<VerificationTargetType>(
    fixedTarget?.type ?? defaultTarget?.type ?? "funding_opportunity"
  );
  const [targetId, setTargetId] = useState(
    fixedTarget?.id ?? defaultTarget?.id ?? ""
  );
  const [status, setStatus] =
    useState<Exclude<VerificationStatus, "stale">>("verified");
  const [evidenceUrl, setEvidenceUrl] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const activeType = fixedTarget?.type ?? targetType;
  const activeId = fixedTarget?.id ?? targetId;
  const targetLabel = fixedTarget?.label ?? defaultTarget?.label;

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setSuccess(null);
    try {
      if (!activeId.trim()) {
        throw new ApiError(400, "Target ID is required.");
      }
      if (status === "verified" && !evidenceUrl.trim()) {
        throw new ApiError(
          400,
          "Evidence URL is required when marking a record as verified."
        );
      }
      if (status !== "verified" && !notes.trim()) {
        throw new ApiError(
          400,
          "Notes are required when status is rejected, needs_recheck, or unverified."
        );
      }
      const result = await createVerification({
        target_type: activeType,
        target_id: activeId.trim(),
        status,
        evidence_url: evidenceUrl.trim() || null,
        notes: notes.trim() || null,
      });
      setSuccess(
        `Verification recorded — status is now ${result.verification_status}.`
      );
      setEvidenceUrl("");
      setNotes("");
      onSuccess?.(result);
    } catch (err) {
      setError(
        err instanceof ApiError
          ? err.message
          : "Unable to record verification."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      {targetLabel && (
        <p className="text-[13px] leading-[20px] text-muted">
          Target: <span className="font-medium text-text">{targetLabel}</span>
        </p>
      )}

      {!fixedTarget && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className={LABEL_CLASS}>
            Target type *
            <select
              value={targetType}
              onChange={(e) => {
                setTargetType(e.target.value as VerificationTargetType);
                if (!targetId) setTargetId("");
              }}
              className={INPUT_CLASS}
            >
              {VERIFICATION_TARGET_TYPE_OPTIONS.map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </label>
          <label className={LABEL_CLASS}>
            Target ID *
            <input
              required
              value={targetId}
              onChange={(e) => setTargetId(e.target.value)}
              placeholder="UUID of the record"
              className={`${INPUT_CLASS} font-mono text-[12px]`}
            />
          </label>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className={LABEL_CLASS}>
          New status *
          <select
            value={status}
            onChange={(e) =>
              setStatus(
                e.target.value as Exclude<VerificationStatus, "stale">
              )
            }
            className={INPUT_CLASS}
          >
            {MANUAL_STATUS_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
        <label className={LABEL_CLASS}>
          Evidence URL {status === "verified" ? "*" : "(optional)"}
          <input
            type="url"
            value={evidenceUrl}
            onChange={(e) => setEvidenceUrl(e.target.value)}
            placeholder="https://official-source..."
            className={INPUT_CLASS}
          />
        </label>
      </div>

      <label className={LABEL_CLASS}>
        Notes {status !== "verified" ? "*" : "(optional)"}
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows={3}
          placeholder={
            status === "verified"
              ? "What did you confirm?"
              : "Explain why this record is not verified..."
          }
          className={TEXTAREA_CLASS}
        />
      </label>

      <p className="text-[12px] leading-[18px] text-muted">
        Manual verification rules: verified requires a valid http(s) evidence
        URL; rejected, needs_recheck, and unverified require notes. Stale is
        reserved for automated checks. Verifying a funding opportunity or cycle
        also requires it to have a source URL.
      </p>

      {error && <Notice tone="error">{error}</Notice>}
      {success && <Notice tone="success">{success}</Notice>}

      <div className="flex justify-end">
        <button type="submit" disabled={submitting} className={PRIMARY_BUTTON_CLASS}>
          {submitting ? "Recording..." : "Record verification"}
        </button>
      </div>
    </form>
  );
}
