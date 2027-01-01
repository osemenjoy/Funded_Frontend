"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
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
  PRIMARY_BUTTON_CLASS,
  SECONDARY_BUTTON_CLASS,
  StatusBadge,
  TEXTAREA_CLASS,
  formatDate,
  labelize,
} from "./AdminUI";
import {
  FUNDING_TYPE_OPTIONS,
  INTERNATIONAL_ELIGIBILITY_OPTIONS,
  OPPORTUNITY_STATUS_OPTIONS,
  VERIFICATION_STATUS_OPTIONS,
} from "./constants";
import {
  EMPTY_OPPORTUNITY_FORM,
  buildOpportunityPayload,
  type OpportunityFormState,
} from "./fundingForm";
import { PlusIcon } from "../Icons";
import {
  createOpportunity,
  listOpportunities,
  listProfessors,
  type FundingOpportunity,
  type FundingType,
  type InternationalEligibility,
  type OpportunityStatus,
  type Page,
  type Professor,
  type VerificationStatus,
} from "@/lib/admin-api";
import { ApiError } from "@/lib/api";

export function AdminFundingListClient() {
  const router = useRouter();
  const [data, setData] = useState<Page<FundingOpportunity> | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [offset, setOffset] = useState(0);
  const limit = 25;

  const [queryInput, setQueryInput] = useState("");
  const [q, setQ] = useState("");
  const [fundingType, setFundingType] = useState("");
  const [status, setStatus] = useState("");
  const [verificationStatus, setVerificationStatus] = useState("");
  const [international, setInternational] = useState("");

  const [showCreate, setShowCreate] = useState(false);
  const [form, setForm] = useState<OpportunityFormState>(
    EMPTY_OPPORTUNITY_FORM
  );
  const [professors, setProfessors] = useState<Professor[]>([]);
  const [creating, setCreating] = useState(false);
  const [createError, setCreateError] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      const result = await listOpportunities({
        q: q || undefined,
        funding_type: (fundingType || undefined) as FundingType | undefined,
        status: (status || undefined) as OpportunityStatus | undefined,
        verification_status: (verificationStatus || undefined) as
          | VerificationStatus
          | undefined,
        international_eligibility: (international || undefined) as
          | InternationalEligibility
          | undefined,
        limit,
        offset,
      });
      setData(result);
      setError(null);
    } catch (err) {
      setError(
        err instanceof ApiError
          ? err.message
          : "Unable to load funding opportunities."
      );
    } finally {
      setLoading(false);
    }
  }, [q, fundingType, status, verificationStatus, international, offset]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void load();
  }, [load]);

  useEffect(() => {
    if (!showCreate || professors.length > 0) return;
    listProfessors({ limit: 100 })
      .then((res) => setProfessors(res.items))
      .catch(() => setProfessors([]));
  }, [showCreate, professors.length]);

  function handleSearch(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setOffset(0);
    setQ(queryInput.trim());
  }

  function updateFilter(setter: (value: string) => void, value: string) {
    setLoading(true);
    setter(value);
    setOffset(0);
  }

  const activeFilters = Boolean(
    q || fundingType || status || verificationStatus || international
  );

  async function handleCreate(e: FormEvent) {
    e.preventDefault();
    setCreateError(null);
    setCreating(true);
    try {
      if (
        form.funding_type === "supervisor_funded_position" &&
        form.professor_ids.length === 0
      ) {
        throw new ApiError(
          400,
          "Supervisor-funded positions require at least one linked professor."
        );
      }
      const created = await createOpportunity(buildOpportunityPayload(form));
      router.push(`/admin/funding/${created.id}`);
    } catch (err) {
      setCreateError(
        err instanceof ApiError
          ? err.message
          : "Unable to create funding opportunity."
      );
    } finally {
      setCreating(false);
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <AdminPageHeader
        title="Funding opportunities"
        description="Create opportunities, manage intake cycles, and publish records once they are verified."
        actions={
          <button
            type="button"
            onClick={() => setShowCreate((prev) => !prev)}
            className={PRIMARY_BUTTON_CLASS}
          >
            <PlusIcon className="w-4 h-4" />
            {showCreate ? "Close form" : "New opportunity"}
          </button>
        }
      />

      {error && <Notice tone="error">{error}</Notice>}

      {showCreate && (
        <AdminCard>
          <form onSubmit={handleCreate} className="flex flex-col gap-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-[18px] leading-[24px] font-semibold text-text">
                Create funding opportunity
              </h2>
              <button
                type="button"
                onClick={() => {
                  setShowCreate(false);
                  setCreateError(null);
                }}
                className="text-[13px] text-muted hover:text-text cursor-pointer"
              >
                Cancel
              </button>
            </div>

            {createError && <Notice tone="error">{createError}</Notice>}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className={`${LABEL_CLASS} sm:col-span-2`}>
                Title *
                <input
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="Funded MSc in Applied Machine Learning"
                  className={INPUT_CLASS}
                />
              </label>
              <label className={LABEL_CLASS}>
                Slug
                <input
                  value={form.slug}
                  onChange={(e) => setForm({ ...form, slug: e.target.value })}
                  placeholder="Generated from title if empty"
                  className={INPUT_CLASS}
                />
              </label>
              <label className={LABEL_CLASS}>
                Funding type *
                <select
                  value={form.funding_type}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      funding_type: e.target.value as FundingType,
                      professor_ids:
                        e.target.value === "supervisor_funded_position"
                          ? form.professor_ids
                          : [],
                    })
                  }
                  className={INPUT_CLASS}
                >
                  {FUNDING_TYPE_OPTIONS.map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
              </label>
              <label className={LABEL_CLASS}>
                Provider name
                <input
                  value={form.provider_name}
                  onChange={(e) =>
                    setForm({ ...form, provider_name: e.target.value })
                  }
                  placeholder="Vector Institute"
                  className={INPUT_CLASS}
                />
              </label>
              <label className={LABEL_CLASS}>
                Provider type
                <input
                  value={form.provider_type}
                  onChange={(e) =>
                    setForm({ ...form, provider_type: e.target.value })
                  }
                  placeholder="university, government, foundation..."
                  className={INPUT_CLASS}
                />
              </label>
              <label className={LABEL_CLASS}>
                Funding coverage
                <input
                  maxLength={100}
                  value={form.funding_coverage}
                  onChange={(e) =>
                    setForm({ ...form, funding_coverage: e.target.value })
                  }
                  placeholder="Full tuition + stipend"
                  className={INPUT_CLASS}
                />
              </label>
              <label className={LABEL_CLASS}>
                International eligibility
                <select
                  value={form.international_eligibility}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      international_eligibility: e.target
                        .value as InternationalEligibility,
                    })
                  }
                  className={INPUT_CLASS}
                >
                  {INTERNATIONAL_ELIGIBILITY_OPTIONS.map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
              </label>
              <label className={LABEL_CLASS}>
                Official URL
                <input
                  type="url"
                  value={form.official_url}
                  onChange={(e) =>
                    setForm({ ...form, official_url: e.target.value })
                  }
                  placeholder="https://..."
                  className={INPUT_CLASS}
                />
              </label>
              <label className={LABEL_CLASS}>
                Source URL
                <input
                  type="url"
                  value={form.source_url}
                  onChange={(e) =>
                    setForm({ ...form, source_url: e.target.value })
                  }
                  placeholder="https://official-source..."
                  className={INPUT_CLASS}
                />
              </label>
            </div>

            <label className={LABEL_CLASS}>
              Description
              <textarea
                rows={3}
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                className={TEXTAREA_CLASS}
              />
            </label>

            <label className={LABEL_CLASS}>
              General eligibility
              <textarea
                rows={3}
                value={form.general_eligibility}
                onChange={(e) =>
                  setForm({ ...form, general_eligibility: e.target.value })
                }
                className={TEXTAREA_CLASS}
              />
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className={LABEL_CLASS}>
                Eligible degree levels
                <div className="flex flex-wrap gap-3 min-h-[42px] items-center">
                  {["masters", "phd"].map((degree) => {
                    const checked = form.eligible_degree_levels.includes(degree);
                    return (
                      <label
                        key={degree}
                        className="inline-flex items-center gap-2 text-[14px] font-normal text-text"
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={(e) =>
                            setForm({
                              ...form,
                              eligible_degree_levels: e.target.checked
                                ? [...form.eligible_degree_levels, degree]
                                : form.eligible_degree_levels.filter(
                                    (item) => item !== degree
                                  ),
                            })
                          }
                        />
                        {degree === "masters" ? "Master's" : "PhD"}
                      </label>
                    );
                  })}
                </div>
              </div>
              <label className={LABEL_CLASS}>
                Eligible nationalities
                <input
                  value={form.eligible_nationalities}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      eligible_nationalities: e.target.value,
                    })
                  }
                  placeholder="Comma-separated, e.g. domestic, international"
                  className={INPUT_CLASS}
                />
              </label>
            </div>

            <label className="inline-flex items-center gap-2 text-[14px] font-medium text-text">
              <input
                type="checkbox"
                checked={form.is_recurring}
                onChange={(e) =>
                  setForm({ ...form, is_recurring: e.target.checked })
                }
              />
              Recurring opportunity
            </label>

            {form.funding_type === "supervisor_funded_position" && (
              <label className={LABEL_CLASS}>
                Linked professors *
                <select
                  multiple
                  required
                  size={Math.min(5, Math.max(2, professors.length))}
                  value={form.professor_ids}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      professor_ids: Array.from(
                        e.target.selectedOptions,
                        (option) => option.value
                      ),
                    })
                  }
                  className={INPUT_CLASS}
                >
                  {professors.map((professor) => (
                    <option key={professor.id} value={professor.id}>
                      {professor.full_name}
                    </option>
                  ))}
                </select>
                <span className="text-[12px] font-normal text-muted">
                  Supervisor-funded positions require at least one professor.
                  Hold Ctrl/Cmd to select more than one.
                  {professors.length === 0 && (
                    <>
                      {" "}
                      No professors found —{" "}
                      <Link href="/admin/professors" className="text-link underline">
                        create one first
                      </Link>
                      .
                    </>
                  )}
                </span>
              </label>
            )}

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={creating}
                className={PRIMARY_BUTTON_CLASS}
              >
                {creating ? "Creating..." : "Create opportunity"}
              </button>
            </div>
          </form>
        </AdminCard>
      )}

      <AdminCard className="flex flex-col gap-4">
        <form
          onSubmit={handleSearch}
          className="flex flex-col md:flex-row md:items-end flex-wrap gap-3"
        >
          <label className={`${LABEL_CLASS} flex-1 min-w-[180px]`}>
            Search
            <input
              type="search"
              value={queryInput}
              onChange={(e) => setQueryInput(e.target.value)}
              placeholder="Search by title..."
              className={INPUT_CLASS}
            />
          </label>
          <label className={`${LABEL_CLASS} md:w-[170px]`}>
            Type
            <select
              value={fundingType}
              onChange={(e) => updateFilter(setFundingType, e.target.value)}
              className={INPUT_CLASS}
            >
              <option value="">All types</option>
              {FUNDING_TYPE_OPTIONS.map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </label>
          <label className={`${LABEL_CLASS} md:w-[140px]`}>
            Status
            <select
              value={status}
              onChange={(e) => updateFilter(setStatus, e.target.value)}
              className={INPUT_CLASS}
            >
              <option value="">All statuses</option>
              {OPPORTUNITY_STATUS_OPTIONS.map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </label>
          <label className={`${LABEL_CLASS} md:w-[160px]`}>
            Verification
            <select
              value={verificationStatus}
              onChange={(e) =>
                updateFilter(setVerificationStatus, e.target.value)
              }
              className={INPUT_CLASS}
            >
              <option value="">All</option>
              {VERIFICATION_STATUS_OPTIONS.map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </label>
          <label className={`${LABEL_CLASS} md:w-[150px]`}>
            International
            <select
              value={international}
              onChange={(e) => updateFilter(setInternational, e.target.value)}
              className={INPUT_CLASS}
            >
              <option value="">Any</option>
              {INTERNATIONAL_ELIGIBILITY_OPTIONS.map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </label>
          <div className="flex items-center gap-2">
            <button type="submit" className={PRIMARY_BUTTON_CLASS}>
              Apply
            </button>
            {activeFilters && (
              <button
                type="button"
                onClick={() => {
                  setQueryInput("");
                  setQ("");
                  setFundingType("");
                  setStatus("");
                  setVerificationStatus("");
                  setInternational("");
                  setLoading(true);
                  setOffset(0);
                }}
                className={SECONDARY_BUTTON_CLASS}
              >
                Clear
              </button>
            )}
          </div>
        </form>

        {loading ? (
          <LoadingBlock label="Loading funding opportunities..." />
        ) : data && data.items.length === 0 ? (
          <EmptyState
            title="No funding opportunities found"
            description="Adjust the filters, or create a new opportunity."
          />
        ) : data ? (
          <>
            <div className="overflow-x-auto -mx-1 px-1">
              <table className="w-full min-w-[860px] text-left text-[13px] leading-[20px]">
                <thead>
                  <tr className="border-b border-border text-muted">
                    <th className="py-2 pr-3 font-medium">Opportunity</th>
                    <th className="py-2 pr-3 font-medium">Type</th>
                    <th className="py-2 pr-3 font-medium">Provider</th>
                    <th className="py-2 pr-3 font-medium">Status</th>
                    <th className="py-2 pr-3 font-medium">Verification</th>
                    <th className="py-2 pr-3 font-medium">International</th>
                    <th className="py-2 pr-3 font-medium">Updated</th>
                    <th className="py-2 font-medium text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {data.items.map((item) => (
                    <tr
                      key={item.id}
                      className="border-b border-border last:border-0"
                    >
                      <td className="py-3 pr-3">
                        <Link
                          href={`/admin/funding/${item.id}`}
                          className="font-medium text-text hover:text-link no-underline"
                        >
                          {item.title}
                        </Link>
                        <p className="text-[11px] text-muted font-mono">
                          {item.slug}
                        </p>
                      </td>
                      <td className="py-3 pr-3 text-muted">
                        {labelize(item.funding_type)}
                      </td>
                      <td className="py-3 pr-3 text-muted">
                        {item.provider_name ?? "—"}
                      </td>
                      <td className="py-3 pr-3">
                        <StatusBadge value={item.status} />
                      </td>
                      <td className="py-3 pr-3">
                        <StatusBadge value={item.verification_status} />
                      </td>
                      <td className="py-3 pr-3 text-muted">
                        {labelize(item.international_eligibility)}
                      </td>
                      <td className="py-3 pr-3 text-muted">
                        {formatDate(item.updated_at ?? item.created_at)}
                      </td>
                      <td className="py-3 text-right">
                        <Link
                          href={`/admin/funding/${item.id}`}
                          className="text-[13px] font-medium text-link hover:underline no-underline"
                        >
                          Open
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <Pagination
              total={data.total}
              limit={data.limit}
              offset={data.offset}
              onOffsetChange={(next) => {
                setLoading(true);
                setOffset(next);
              }}
            />
          </>
        ) : null}
      </AdminCard>
    </div>
  );
}
