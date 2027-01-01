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
  PRIMARY_BUTTON_CLASS,
  SECONDARY_BUTTON_CLASS,
  StatusBadge,
  TEXTAREA_CLASS,
  formatDateTime,
  labelize,
} from "./AdminUI";
import {
  CYCLE_RECRUITMENT_STATUS_OPTIONS,
  CYCLE_STATUS_OPTIONS,
  FUNDING_TYPE_OPTIONS,
  INTERNATIONAL_ELIGIBILITY_OPTIONS,
  provinceLabel,
} from "./constants";
import {
  EMPTY_CYCLE_FORM,
  buildCycleCreatePayload,
  buildCycleUpdatePayload,
  cycleToForm,
  type CycleFormState,
} from "./cycleForm";
import {
  opportunityToForm,
  buildOpportunityPayload,
  type OpportunityFormState,
} from "./fundingForm";
import { VerificationForm } from "./VerificationForm";
import { PlusIcon } from "../Icons";
import {
  archiveOpportunity,
  closeCycle,
  createCycle,
  getOpportunity,
  listCycles,
  listProfessors,
  listUniversities,
  publishOpportunity,
  updateCycle,
  updateOpportunity,
  type FundingCycle,
  type FundingOpportunityDetail,
  type FundingType,
  type InternationalEligibility,
  type Professor,
  type University,
} from "@/lib/admin-api";
import { ApiError } from "@/lib/api";

function CycleFormFields({
  form,
  onChange,
  universities,
  showStatus,
}: {
  form: CycleFormState;
  onChange: (next: CycleFormState) => void;
  universities: University[];
  showStatus?: boolean;
}) {
  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <label className={LABEL_CLASS}>
          Cycle name
          <input
            value={form.cycle_name}
            onChange={(e) => onChange({ ...form, cycle_name: e.target.value })}
            placeholder="Fall intake"
            className={INPUT_CLASS}
          />
        </label>
        <label className={LABEL_CLASS}>
          Academic year
          <input
            value={form.academic_year}
            onChange={(e) =>
              onChange({ ...form, academic_year: e.target.value })
            }
            placeholder="2027/2028"
            className={INPUT_CLASS}
          />
        </label>
        <label className={LABEL_CLASS}>
          Intake
          <input
            value={form.intake}
            onChange={(e) => onChange({ ...form, intake: e.target.value })}
            placeholder="Fall 2027"
            className={INPUT_CLASS}
          />
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <label className={LABEL_CLASS}>
          Applications open
          <input
            type="date"
            value={form.application_open_date}
            onChange={(e) =>
              onChange({ ...form, application_open_date: e.target.value })
            }
            className={INPUT_CLASS}
          />
        </label>
        <label className={LABEL_CLASS}>
          Application deadline
          <input
            type="date"
            value={form.application_deadline}
            onChange={(e) =>
              onChange({ ...form, application_deadline: e.target.value })
            }
            className={INPUT_CLASS}
          />
        </label>
        <label className={LABEL_CLASS}>
          Start date
          <input
            type="date"
            value={form.start_date}
            onChange={(e) => onChange({ ...form, start_date: e.target.value })}
            className={INPUT_CLASS}
          />
        </label>
        <label className={LABEL_CLASS}>
          End date
          <input
            type="date"
            value={form.end_date}
            onChange={(e) => onChange({ ...form, end_date: e.target.value })}
            className={INPUT_CLASS}
          />
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <label className={LABEL_CLASS}>
          Amount min
          <input
            type="number"
            step="0.01"
            value={form.amount_min}
            onChange={(e) => onChange({ ...form, amount_min: e.target.value })}
            className={INPUT_CLASS}
          />
        </label>
        <label className={LABEL_CLASS}>
          Amount max
          <input
            type="number"
            step="0.01"
            value={form.amount_max}
            onChange={(e) => onChange({ ...form, amount_max: e.target.value })}
            className={INPUT_CLASS}
          />
        </label>
        <label className={LABEL_CLASS}>
          Currency
          <input
            maxLength={3}
            value={form.currency}
            onChange={(e) =>
              onChange({ ...form, currency: e.target.value.toUpperCase() })
            }
            placeholder="CAD"
            className={INPUT_CLASS}
          />
        </label>
        <label className={LABEL_CLASS}>
          International eligibility
          <select
            value={form.international_eligibility}
            onChange={(e) =>
              onChange({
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
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className={LABEL_CLASS}>
          Recruitment status
          <select
            value={form.recruitment_status}
            onChange={(e) =>
              onChange({
                ...form,
                recruitment_status: e.target
                  .value as CycleFormState["recruitment_status"],
              })
            }
            className={INPUT_CLASS}
          >
            {CYCLE_RECRUITMENT_STATUS_OPTIONS.map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>
        {showStatus && (
          <label className={LABEL_CLASS}>
            Cycle status
            <select
              value={form.status}
              onChange={(e) =>
                onChange({
                  ...form,
                  status: e.target.value as CycleFormState["status"],
                })
              }
              className={INPUT_CLASS}
            >
              {CYCLE_STATUS_OPTIONS.map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </label>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className={LABEL_CLASS}>
          Application URL
          <input
            type="url"
            value={form.application_url}
            onChange={(e) =>
              onChange({ ...form, application_url: e.target.value })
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
            onChange={(e) => onChange({ ...form, source_url: e.target.value })}
            placeholder="https://official-source..."
            className={INPUT_CLASS}
          />
        </label>
      </div>

      <label className={LABEL_CLASS}>
        Coverage details
        <textarea
          rows={2}
          value={form.coverage_details}
          onChange={(e) =>
            onChange({ ...form, coverage_details: e.target.value })
          }
          className={TEXTAREA_CLASS}
        />
      </label>

      <label className={LABEL_CLASS}>
        Eligibility details
        <textarea
          rows={2}
          value={form.eligibility_details}
          onChange={(e) =>
            onChange({ ...form, eligibility_details: e.target.value })
          }
          className={TEXTAREA_CLASS}
        />
      </label>

      <label className={LABEL_CLASS}>
        Eligible universities
        <select
          multiple
          size={Math.min(5, Math.max(2, universities.length))}
          value={form.university_ids}
          onChange={(e) =>
            onChange({
              ...form,
              university_ids: Array.from(
                e.target.selectedOptions,
                (option) => option.value
              ),
            })
          }
          className={INPUT_CLASS}
        >
          {universities.map((university) => (
            <option key={university.id} value={university.id}>
              {university.name}
              {university.province ? ` (${university.province})` : ""}
            </option>
          ))}
        </select>
        <span className="text-[12px] font-normal text-muted">
          Hold Ctrl/Cmd to select multiple universities.
          {universities.length === 0 && (
            <>
              {" "}
              No active universities found —{" "}
              <Link href="/admin/universities" className="text-link underline">
                create one first
              </Link>
              .
            </>
          )}
        </span>
      </label>
    </div>
  );
}

export function AdminFundingDetailClient({ id }: { id: string }) {
  const [opportunity, setOpportunity] =
    useState<FundingOpportunityDetail | null>(null);
  const [form, setForm] = useState<OpportunityFormState | null>(null);
  const [cycles, setCycles] = useState<FundingCycle[]>([]);
  const [professors, setProfessors] = useState<Professor[]>([]);
  const [universities, setUniversities] = useState<University[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [actionBusy, setActionBusy] = useState<string | null>(null);

  const [showCycleForm, setShowCycleForm] = useState(false);
  const [newCycleForm, setNewCycleForm] =
    useState<CycleFormState>(EMPTY_CYCLE_FORM);
  const [editingCycleId, setEditingCycleId] = useState<string | null>(null);
  const [editCycleForm, setEditCycleForm] =
    useState<CycleFormState>(EMPTY_CYCLE_FORM);
  const [verifyCycleId, setVerifyCycleId] = useState<string | null>(null);

  const refreshDetail = useCallback(
    async (updateForm: boolean) => {
      const detail = await getOpportunity(id);
      const cyclesPage = await listCycles(id, { limit: 100 });
      setOpportunity(detail);
      setCycles(cyclesPage.items);
      if (updateForm) {
        setForm(
          opportunityToForm(
            detail,
            detail.professors.map((professor) => professor.id)
          )
        );
      }
      return detail;
    },
    [id]
  );

  const load = useCallback(async () => {
    try {
      const [detail, cyclesPage, professorsPage, universitiesPage] =
        await Promise.all([
          getOpportunity(id),
          listCycles(id, { limit: 100 }),
          listProfessors({ limit: 100 }),
          listUniversities({ limit: 100 }),
        ]);
      setOpportunity(detail);
      setCycles(cyclesPage.items);
      setProfessors(professorsPage.items);
      setUniversities(universitiesPage.items);
      setForm(
        opportunityToForm(
          detail,
          detail.professors.map((professor) => professor.id)
        )
      );
      setError(null);
    } catch (err) {
      setError(
        err instanceof ApiError
          ? err.message
          : "Unable to load funding opportunity."
      );
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void load();
  }, [load]);

  async function handleSave(e: FormEvent) {
    e.preventDefault();
    if (!form) return;
    setSaving(true);
    setError(null);
    setNotice(null);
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
      await updateOpportunity(id, buildOpportunityPayload(form));
      await refreshDetail(true);
      setNotice("Funding opportunity saved.");
    } catch (err) {
      setError(
        err instanceof ApiError
          ? err.message
          : "Unable to update funding opportunity."
      );
    } finally {
      setSaving(false);
    }
  }

  async function handlePublish() {
    setActionBusy("publish");
    setError(null);
    setNotice(null);
    try {
      await publishOpportunity(id);
      await refreshDetail(false);
      setNotice("Funding opportunity published.");
    } catch (err) {
      setError(
        err instanceof ApiError
          ? err.message
          : "Unable to publish funding opportunity."
      );
    } finally {
      setActionBusy(null);
    }
  }

  async function handleArchive() {
    if (
      typeof window !== "undefined" &&
      !window.confirm("Archive this funding opportunity?")
    ) {
      return;
    }
    setActionBusy("archive");
    setError(null);
    setNotice(null);
    try {
      await archiveOpportunity(id);
      await refreshDetail(false);
      setNotice("Funding opportunity archived.");
    } catch (err) {
      setError(
        err instanceof ApiError
          ? err.message
          : "Unable to archive funding opportunity."
      );
    } finally {
      setActionBusy(null);
    }
  }

  async function handleCreateCycle(e: FormEvent) {
    e.preventDefault();
    setActionBusy("create-cycle");
    setError(null);
    setNotice(null);
    try {
      await createCycle(id, buildCycleCreatePayload(newCycleForm));
      setNewCycleForm(EMPTY_CYCLE_FORM);
      setShowCycleForm(false);
      await refreshDetail(false);
      setNotice("Cycle created.");
    } catch (err) {
      setError(
        err instanceof ApiError ? err.message : "Unable to create cycle."
      );
    } finally {
      setActionBusy(null);
    }
  }

  async function handleUpdateCycle(e: FormEvent, cycleId: string) {
    e.preventDefault();
    setActionBusy(`cycle-${cycleId}`);
    setError(null);
    setNotice(null);
    try {
      await updateCycle(cycleId, buildCycleUpdatePayload(editCycleForm));
      setEditingCycleId(null);
      await refreshDetail(false);
      setNotice("Cycle updated.");
    } catch (err) {
      setError(
        err instanceof ApiError ? err.message : "Unable to update cycle."
      );
    } finally {
      setActionBusy(null);
    }
  }

  async function handleCloseCycle(cycleId: string) {
    setActionBusy(`cycle-${cycleId}`);
    setError(null);
    setNotice(null);
    try {
      await closeCycle(cycleId);
      if (editingCycleId === cycleId) setEditingCycleId(null);
      await refreshDetail(false);
      setNotice("Cycle closed.");
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Unable to close cycle.");
    } finally {
      setActionBusy(null);
    }
  }

  const universityName = (universityId: string) =>
    universities.find((university) => university.id === universityId)?.name ??
    universityId;

  return (
    <div className="flex flex-col gap-6">
      <div>
        <Link
          href="/admin/funding"
          className="text-[13px] font-medium text-muted hover:text-text no-underline inline-flex items-center min-h-[32px]"
        >
          ← Back to funding opportunities
        </Link>
      </div>

      {loading && <LoadingBlock label="Loading funding opportunity..." />}
      {!loading && error && !opportunity && (
        <Notice tone="error">
          {error}{" "}
          <button
            type="button"
            onClick={() => void load()}
            className="font-medium underline cursor-pointer"
          >
            Retry
          </button>
        </Notice>
      )}

      {!loading && opportunity && form && (
        <>
          <AdminPageHeader
            title={opportunity.title}
            description={`${opportunity.slug} · ${labelize(opportunity.funding_type)}${opportunity.provider_name ? ` · ${opportunity.provider_name}` : ""}`}
            actions={
              <>
                <StatusBadge value={opportunity.status} />
                <StatusBadge value={opportunity.verification_status} />
                {opportunity.status !== "published" && (
                  <button
                    type="button"
                    disabled={actionBusy !== null}
                    onClick={() => void handlePublish()}
                    className={PRIMARY_BUTTON_CLASS}
                  >
                    {actionBusy === "publish" ? "Publishing..." : "Publish"}
                  </button>
                )}
                {opportunity.status !== "archived" && (
                  <button
                    type="button"
                    disabled={actionBusy !== null}
                    onClick={() => void handleArchive()}
                    className={SECONDARY_BUTTON_CLASS}
                  >
                    {actionBusy === "archive" ? "Archiving..." : "Archive"}
                  </button>
                )}
              </>
            }
          />

          {notice && <Notice tone="success">{notice}</Notice>}
          {error && <Notice tone="error">{error}</Notice>}

          <div className="grid grid-cols-1 xl:grid-cols-[1.5fr_0.7fr] gap-6 items-start">
            <div className="flex flex-col gap-6 min-w-0">
              <AdminCard>
                <form onSubmit={handleSave} className="flex flex-col gap-5">
                  <h2 className="text-[18px] leading-[24px] font-semibold text-text">
                    Edit opportunity
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className={`${LABEL_CLASS} sm:col-span-2`}>
                      Title *
                      <input
                        required
                        value={form.title}
                        onChange={(e) =>
                          setForm({ ...form, title: e.target.value })
                        }
                        className={INPUT_CLASS}
                      />
                    </label>
                    <label className={LABEL_CLASS}>
                      Slug *
                      <input
                        required
                        value={form.slug}
                        onChange={(e) =>
                          setForm({ ...form, slug: e.target.value })
                        }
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
                        className={INPUT_CLASS}
                      />
                    </label>
                    <label className={LABEL_CLASS}>
                      Funding coverage
                      <input
                        maxLength={100}
                        value={form.funding_coverage}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            funding_coverage: e.target.value,
                          })
                        }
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
                        {INTERNATIONAL_ELIGIBILITY_OPTIONS.map(
                          ([value, label]) => (
                            <option key={value} value={value}>
                              {label}
                            </option>
                          )
                        )}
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
                        setForm({
                          ...form,
                          general_eligibility: e.target.value,
                        })
                      }
                      className={TEXTAREA_CLASS}
                    />
                  </label>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className={LABEL_CLASS}>
                      Eligible degree levels
                      <div className="flex flex-wrap gap-3 min-h-[42px] items-center">
                        {["masters", "phd"].map((degree) => {
                          const checked =
                            form.eligible_degree_levels.includes(degree);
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
                        placeholder="Comma-separated"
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
                        Hold Ctrl/Cmd to select multiple professors.
                      </span>
                    </label>
                  )}

                  <div className="flex justify-end">
                    <button
                      type="submit"
                      disabled={saving}
                      className={PRIMARY_BUTTON_CLASS}
                    >
                      {saving ? "Saving..." : "Save changes"}
                    </button>
                  </div>
                </form>
              </AdminCard>

              <AdminCard className="flex flex-col gap-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="text-[18px] leading-[24px] font-semibold text-text">
                      Cycles
                    </h2>
                    <p className="text-[13px] text-muted">
                      Intake windows and deadlines linked to this opportunity.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowCycleForm((prev) => !prev)}
                    className={SECONDARY_BUTTON_CLASS}
                  >
                    <PlusIcon className="w-4 h-4" />
                    {showCycleForm ? "Close" : "Add cycle"}
                  </button>
                </div>

                {showCycleForm && (
                  <form
                    onSubmit={handleCreateCycle}
                    className="rounded-2xl border border-border bg-page p-4 sm:p-5 flex flex-col gap-4"
                  >
                    <h3 className="text-[15px] font-semibold text-text">
                      New cycle
                    </h3>
                    <CycleFormFields
                      form={newCycleForm}
                      onChange={setNewCycleForm}
                      universities={universities}
                    />
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setShowCycleForm(false);
                          setNewCycleForm(EMPTY_CYCLE_FORM);
                        }}
                        className={SECONDARY_BUTTON_CLASS}
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        disabled={actionBusy === "create-cycle"}
                        className={PRIMARY_BUTTON_CLASS}
                      >
                        {actionBusy === "create-cycle"
                          ? "Creating..."
                          : "Create cycle"}
                      </button>
                    </div>
                  </form>
                )}

                {cycles.length === 0 ? (
                  <EmptyState
                    title="No cycles yet"
                    description="Add an intake cycle with deadlines, amounts, and eligible universities."
                  />
                ) : (
                  <div className="flex flex-col gap-4">
                    {cycles.map((cycle) => {
                      const isEditing = editingCycleId === cycle.id;
                      const isVerifying = verifyCycleId === cycle.id;
                      const busy = actionBusy === `cycle-${cycle.id}`;
                      return (
                        <div
                          key={cycle.id}
                          className="rounded-2xl border border-border bg-page p-4 sm:p-5 flex flex-col gap-3"
                        >
                          <div className="flex flex-wrap items-start justify-between gap-3">
                            <div className="flex flex-col gap-1">
                              <div className="flex flex-wrap items-center gap-2">
                                <h3 className="text-[15px] font-semibold text-text">
                                  {cycle.cycle_name ||
                                    cycle.intake ||
                                    "Unnamed cycle"}
                                </h3>
                                <StatusBadge value={cycle.status} />
                                <StatusBadge
                                  value={cycle.verification_status}
                                />
                              </div>
                              <p className="text-[12px] text-muted">
                                {[
                                  cycle.academic_year,
                                  cycle.intake,
                                  cycle.application_deadline
                                    ? `Deadline ${cycle.application_deadline}`
                                    : null,
                                ]
                                  .filter(Boolean)
                                  .join(" · ") || "No cycle details"}
                              </p>
                              {cycle.university_ids.length > 0 && (
                                <p className="text-[12px] text-muted">
                                  Universities:{" "}
                                  {cycle.university_ids
                                    .map(universityName)
                                    .join(", ")}
                                </p>
                              )}
                            </div>
                            <div className="flex flex-wrap items-center gap-2">
                              <button
                                type="button"
                                onClick={() => {
                                  setVerifyCycleId(
                                    isVerifying ? null : cycle.id
                                  );
                                  setEditingCycleId(null);
                                }}
                                className="text-[13px] font-medium text-link hover:underline cursor-pointer"
                              >
                                {isVerifying ? "Close verify" : "Verify"}
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  if (isEditing) {
                                    setEditingCycleId(null);
                                  } else {
                                    setEditingCycleId(cycle.id);
                                    setEditCycleForm(cycleToForm(cycle));
                                    setVerifyCycleId(null);
                                  }
                                }}
                                className="text-[13px] font-medium text-link hover:underline cursor-pointer"
                              >
                                {isEditing ? "Cancel edit" : "Edit"}
                              </button>
                              {cycle.status !== "closed" && (
                                <button
                                  type="button"
                                  disabled={busy}
                                  onClick={() => void handleCloseCycle(cycle.id)}
                                  className="text-[13px] font-medium text-muted hover:text-error cursor-pointer disabled:opacity-50"
                                >
                                  {busy ? "..." : "Close cycle"}
                                </button>
                              )}
                            </div>
                          </div>

                          {isEditing && (
                            <form
                              onSubmit={(e) => void handleUpdateCycle(e, cycle.id)}
                              className="border-t border-border pt-4 flex flex-col gap-4"
                            >
                              <CycleFormFields
                                form={editCycleForm}
                                onChange={setEditCycleForm}
                                universities={universities}
                                showStatus
                              />
                              <div className="flex justify-end gap-2">
                                <button
                                  type="button"
                                  onClick={() => setEditingCycleId(null)}
                                  className={SECONDARY_BUTTON_CLASS}
                                >
                                  Cancel
                                </button>
                                <button
                                  type="submit"
                                  disabled={busy}
                                  className={PRIMARY_BUTTON_CLASS}
                                >
                                  {busy ? "Saving..." : "Save cycle"}
                                </button>
                              </div>
                            </form>
                          )}

                          {isVerifying && (
                            <div className="border-t border-border pt-4">
                              <VerificationForm
                                fixedTarget={{
                                  type: "funding_cycle",
                                  id: cycle.id,
                                  label:
                                    cycle.cycle_name ||
                                    cycle.intake ||
                                    cycle.id,
                                }}
                                onSuccess={() => {
                                  void refreshDetail(false).then(() =>
                                    setNotice("Verification recorded.")
                                  );
                                }}
                              />
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </AdminCard>
            </div>

            <div className="flex flex-col gap-6 min-w-0">
              <AdminCard className="flex flex-col gap-4">
                <h2 className="text-[16px] leading-[22px] font-semibold text-text">
                  Record verification
                </h2>
                <VerificationForm
                  fixedTarget={{
                    type: "funding_opportunity",
                    id: opportunity.id,
                    label: opportunity.title,
                  }}
                  onSuccess={() => {
                    void refreshDetail(false).then(() =>
                      setNotice("Verification recorded.")
                    );
                  }}
                />
              </AdminCard>

              <AdminCard className="flex flex-col gap-4">
                <h2 className="text-[16px] leading-[22px] font-semibold text-text">
                  Record details
                </h2>
                <dl className="flex flex-col gap-3 text-[13px] leading-[20px]">
                  <div>
                    <dt className="text-muted">Opportunity ID</dt>
                    <dd className="font-mono text-text break-all">
                      {opportunity.id}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted">Verified at</dt>
                    <dd className="text-text">
                      {formatDateTime(opportunity.verified_at)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted">Created</dt>
                    <dd className="text-text">
                      {formatDateTime(opportunity.created_at)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted">Linked professors</dt>
                    <dd className="text-text flex flex-col gap-1 mt-1">
                      {opportunity.professors.length === 0
                        ? "None"
                        : opportunity.professors.map((professor) => (
                            <Link
                              key={professor.id}
                              href={`/admin/professors/${professor.id}`}
                              className="text-link hover:underline no-underline"
                            >
                              {professor.full_name}
                            </Link>
                          ))}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted">Linked universities</dt>
                    <dd className="text-text flex flex-col gap-1 mt-1">
                      {opportunity.universities.length === 0
                        ? "None"
                        : opportunity.universities.map((university) => (
                            <Link
                              key={university.id}
                              href={`/admin/universities/${university.id}`}
                              className="text-link hover:underline no-underline"
                            >
                              {university.name}
                              {university.province
                                ? ` (${provinceLabel(university.province)})`
                                : ""}
                            </Link>
                          ))}
                    </dd>
                  </div>
                </dl>
              </AdminCard>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
