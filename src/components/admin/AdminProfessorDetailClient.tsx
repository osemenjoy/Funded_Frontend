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
  formatDate,
  formatDateTime,
} from "./AdminUI";
import { RECRUITMENT_STATUS_OPTIONS } from "./constants";
import {
  buildProfessorPayload,
  professorToForm,
  type ProfessorFormState,
} from "./professorForm";
import { VerificationForm } from "./VerificationForm";
import { PlusIcon } from "../Icons";
import {
  addAffiliation,
  getProfessor,
  linkPosition,
  listOpportunities,
  listUniversities,
  removeAffiliation,
  unlinkPosition,
  updateAffiliation,
  updateProfessor,
  type Affiliation,
  type FundingOpportunity,
  type ProfessorDetail,
  type RecruitmentStatus,
  type University,
} from "@/lib/admin-api";
import { ApiError } from "@/lib/api";

interface AffiliationFormState {
  university_id: string;
  department: string;
  position: string;
  is_primary: boolean;
  start_date: string;
  end_date: string;
  profile_url: string;
}

const EMPTY_AFFILIATION_FORM: AffiliationFormState = {
  university_id: "",
  department: "",
  position: "",
  is_primary: false,
  start_date: "",
  end_date: "",
  profile_url: "",
};

function affiliationToForm(affiliation: Affiliation): AffiliationFormState {
  return {
    university_id: affiliation.university_id,
    department: affiliation.department ?? "",
    position: affiliation.position ?? "",
    is_primary: affiliation.is_primary,
    start_date: affiliation.start_date ?? "",
    end_date: affiliation.end_date ?? "",
    profile_url: affiliation.profile_url ?? "",
  };
}

function affiliationPayload(form: AffiliationFormState) {
  return {
    university_id: form.university_id,
    department: form.department.trim() || null,
    position: form.position.trim() || null,
    is_primary: form.is_primary,
    start_date: form.start_date || null,
    end_date: form.end_date || null,
    profile_url: form.profile_url.trim() || null,
  };
}

function AffiliationFields({
  form,
  onChange,
  universities,
  prefix,
}: {
  form: AffiliationFormState;
  onChange: (next: AffiliationFormState) => void;
  universities: University[];
  prefix: string;
}) {
  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className={LABEL_CLASS}>
          University *
          <select
            required
            value={form.university_id}
            onChange={(e) => onChange({ ...form, university_id: e.target.value })}
            className={INPUT_CLASS}
          >
            <option value="">Select a university</option>
            {universities.map((university) => (
              <option key={university.id} value={university.id}>
                {university.name}
              </option>
            ))}
          </select>
        </label>
        <label className={LABEL_CLASS}>
          Department
          <input
            value={form.department}
            onChange={(e) => onChange({ ...form, department: e.target.value })}
            placeholder="Department of Computer Science"
            className={INPUT_CLASS}
          />
        </label>
        <label className={LABEL_CLASS}>
          Position
          <input
            value={form.position}
            onChange={(e) => onChange({ ...form, position: e.target.value })}
            placeholder="Associate Professor"
            className={INPUT_CLASS}
          />
        </label>
        <label className={LABEL_CLASS}>
          Profile URL
          <input
            type="url"
            value={form.profile_url}
            onChange={(e) => onChange({ ...form, profile_url: e.target.value })}
            placeholder="https://..."
            className={INPUT_CLASS}
          />
        </label>
        <label className={LABEL_CLASS}>
          Start date
          <input
            id={`${prefix}-start`}
            type="date"
            value={form.start_date}
            onChange={(e) => onChange({ ...form, start_date: e.target.value })}
            className={INPUT_CLASS}
          />
        </label>
        <label className={LABEL_CLASS}>
          End date
          <input
            id={`${prefix}-end`}
            type="date"
            value={form.end_date}
            onChange={(e) => onChange({ ...form, end_date: e.target.value })}
            className={INPUT_CLASS}
          />
        </label>
      </div>
      <label className="inline-flex items-center gap-2 text-[14px] font-medium text-text">
        <input
          type="checkbox"
          checked={form.is_primary}
          onChange={(e) =>
            onChange({ ...form, is_primary: e.target.checked })
          }
        />
        Primary affiliation
      </label>
    </div>
  );
}

export function AdminProfessorDetailClient({ id }: { id: string }) {
  const [professor, setProfessor] = useState<ProfessorDetail | null>(null);
  const [form, setForm] = useState<ProfessorFormState | null>(null);
  const [universities, setUniversities] = useState<University[]>([]);
  const [opportunities, setOpportunities] = useState<FundingOpportunity[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [actionBusy, setActionBusy] = useState<string | null>(null);

  const [showAddAffiliation, setShowAddAffiliation] = useState(false);
  const [newAffiliation, setNewAffiliation] =
    useState<AffiliationFormState>(EMPTY_AFFILIATION_FORM);
  const [editingAffiliationId, setEditingAffiliationId] = useState<
    string | null
  >(null);
  const [editAffiliation, setEditAffiliation] =
    useState<AffiliationFormState>(EMPTY_AFFILIATION_FORM);
  const [linkOpportunityId, setLinkOpportunityId] = useState("");

  const refreshProfessor = useCallback(
    async (updateForm: boolean) => {
      const detail = await getProfessor(id);
      setProfessor(detail);
      if (updateForm) {
        setForm(
          professorToForm(
            detail,
            detail.research_areas.map((area) => area.name)
          )
        );
      }
      return detail;
    },
    [id]
  );

  const load = useCallback(async () => {
    try {
      const [detail, universitiesPage, opportunitiesPage] = await Promise.all([
        getProfessor(id),
        listUniversities({ limit: 100 }),
        listOpportunities({
          funding_type: "supervisor_funded_position",
          limit: 100,
        }),
      ]);
      setProfessor(detail);
      setUniversities(universitiesPage.items);
      setOpportunities(opportunitiesPage.items);
      setForm(
        professorToForm(detail, detail.research_areas.map((area) => area.name))
      );
      setError(null);
    } catch (err) {
      setError(
        err instanceof ApiError ? err.message : "Unable to load professor."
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
      await updateProfessor(id, buildProfessorPayload(form));
      await refreshProfessor(true);
      setNotice("Professor saved.");
    } catch (err) {
      setError(
        err instanceof ApiError ? err.message : "Unable to update professor."
      );
    } finally {
      setSaving(false);
    }
  }

  async function handleAddAffiliation(e: FormEvent) {
    e.preventDefault();
    setActionBusy("add-affiliation");
    setError(null);
    setNotice(null);
    try {
      if (!newAffiliation.university_id) {
        throw new ApiError(400, "Select a university for the affiliation.");
      }
      await addAffiliation(id, affiliationPayload(newAffiliation));
      setNewAffiliation(EMPTY_AFFILIATION_FORM);
      setShowAddAffiliation(false);
      await refreshProfessor(false);
      setNotice("Affiliation added.");
    } catch (err) {
      setError(
        err instanceof ApiError ? err.message : "Unable to add affiliation."
      );
    } finally {
      setActionBusy(null);
    }
  }

  async function handleUpdateAffiliation(
    e: FormEvent,
    affiliationId: string
  ) {
    e.preventDefault();
    setActionBusy(`affiliation-${affiliationId}`);
    setError(null);
    setNotice(null);
    try {
      if (!editAffiliation.university_id) {
        throw new ApiError(400, "Select a university for the affiliation.");
      }
      await updateAffiliation(
        id,
        affiliationId,
        affiliationPayload(editAffiliation)
      );
      setEditingAffiliationId(null);
      await refreshProfessor(false);
      setNotice("Affiliation updated.");
    } catch (err) {
      setError(
        err instanceof ApiError ? err.message : "Unable to update affiliation."
      );
    } finally {
      setActionBusy(null);
    }
  }

  async function handleRemoveAffiliation(affiliationId: string) {
    if (
      typeof window !== "undefined" &&
      !window.confirm("Remove this affiliation?")
    ) {
      return;
    }
    setActionBusy(`affiliation-${affiliationId}`);
    setError(null);
    setNotice(null);
    try {
      await removeAffiliation(id, affiliationId);
      if (editingAffiliationId === affiliationId) {
        setEditingAffiliationId(null);
      }
      await refreshProfessor(false);
      setNotice("Affiliation removed.");
    } catch (err) {
      setError(
        err instanceof ApiError ? err.message : "Unable to remove affiliation."
      );
    } finally {
      setActionBusy(null);
    }
  }

  async function handleLinkPosition(e: FormEvent) {
    e.preventDefault();
    if (!linkOpportunityId) {
      setError("Select an opportunity to link.");
      return;
    }
    setActionBusy("link-position");
    setError(null);
    setNotice(null);
    try {
      const detail = await linkPosition(id, linkOpportunityId);
      setProfessor(detail);
      setForm((prev) =>
        prev
          ? { ...prev, recruitment_status: detail.recruitment_status }
          : prev
      );
      setLinkOpportunityId("");
      setNotice("Position linked.");
    } catch (err) {
      setError(
        err instanceof ApiError ? err.message : "Unable to link position."
      );
    } finally {
      setActionBusy(null);
    }
  }

  async function handleUnlinkPosition(opportunityId: string) {
    if (
      typeof window !== "undefined" &&
      !window.confirm("Unlink this position?")
    ) {
      return;
    }
    setActionBusy(`position-${opportunityId}`);
    setError(null);
    setNotice(null);
    try {
      const detail = await unlinkPosition(id, opportunityId);
      setProfessor(detail);
      setForm((prev) =>
        prev
          ? { ...prev, recruitment_status: detail.recruitment_status }
          : prev
      );
      setNotice("Position unlinked.");
    } catch (err) {
      setError(
        err instanceof ApiError ? err.message : "Unable to unlink position."
      );
    } finally {
      setActionBusy(null);
    }
  }

  const universityName = (universityId: string) =>
    universities.find((university) => university.id === universityId)?.name ??
    universityId;

  const linkedPositionIds = new Set(
    professor?.advertised_positions.map((position) => position.id) ?? []
  );
  const linkableOpportunities = opportunities.filter(
    (opportunity) => !linkedPositionIds.has(opportunity.id)
  );

  return (
    <div className="flex flex-col gap-6">
      <div>
        <Link
          href="/admin/professors"
          className="text-[13px] font-medium text-muted hover:text-text no-underline inline-flex items-center min-h-[32px]"
        >
          ← Back to professors
        </Link>
      </div>

      {loading && <LoadingBlock label="Loading professor..." />}
      {!loading && error && !professor && (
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

      {!loading && professor && form && (
        <>
          <AdminPageHeader
            title={professor.full_name}
            description={`${professor.email ?? "No email"} · ${professor.id}`}
            actions={
              <>
                <StatusBadge value={professor.recruitment_status} />
                <StatusBadge value={professor.verification_status} />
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
                    Edit professor
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className={LABEL_CLASS}>
                      Full name *
                      <input
                        required
                        value={form.full_name}
                        onChange={(e) =>
                          setForm({ ...form, full_name: e.target.value })
                        }
                        className={INPUT_CLASS}
                      />
                    </label>
                    <label className={LABEL_CLASS}>
                      Email
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) =>
                          setForm({ ...form, email: e.target.value })
                        }
                        className={INPUT_CLASS}
                      />
                    </label>
                    <label className={LABEL_CLASS}>
                      Profile URL
                      <input
                        type="url"
                        value={form.profile_url}
                        onChange={(e) =>
                          setForm({ ...form, profile_url: e.target.value })
                        }
                        className={INPUT_CLASS}
                      />
                    </label>
                    <label className={LABEL_CLASS}>
                      Personal website
                      <input
                        type="url"
                        value={form.personal_website}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            personal_website: e.target.value,
                          })
                        }
                        className={INPUT_CLASS}
                      />
                    </label>
                    <label className={LABEL_CLASS}>
                      OpenAlex ID
                      <input
                        value={form.openalex_id}
                        onChange={(e) =>
                          setForm({ ...form, openalex_id: e.target.value })
                        }
                        className={INPUT_CLASS}
                      />
                    </label>
                    <label className={LABEL_CLASS}>
                      Research areas
                      <input
                        value={form.research_areas}
                        onChange={(e) =>
                          setForm({ ...form, research_areas: e.target.value })
                        }
                        placeholder="Comma-separated"
                        className={INPUT_CLASS}
                      />
                    </label>
                    <label className={`${LABEL_CLASS} sm:col-span-2`}>
                      Recruitment status
                      <select
                        value={form.recruitment_status}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            recruitment_status: e.target
                              .value as RecruitmentStatus,
                          })
                        }
                        className={INPUT_CLASS}
                      >
                        {RECRUITMENT_STATUS_OPTIONS.map(([value, label]) => (
                          <option key={value} value={value}>
                            {label}
                          </option>
                        ))}
                      </select>
                      <span className="text-[12px] font-normal text-muted">
                        Explicitly recruiting requires at least one linked
                        supervisor-funded position that has a source URL.
                      </span>
                    </label>
                  </div>

                  <label className={LABEL_CLASS}>
                    Biography
                    <textarea
                      rows={3}
                      value={form.biography}
                      onChange={(e) =>
                        setForm({ ...form, biography: e.target.value })
                      }
                      className={TEXTAREA_CLASS}
                    />
                  </label>

                  <label className={LABEL_CLASS}>
                    Research summary
                    <textarea
                      rows={3}
                      value={form.research_summary}
                      onChange={(e) =>
                        setForm({ ...form, research_summary: e.target.value })
                      }
                      className={TEXTAREA_CLASS}
                    />
                  </label>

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
                      Affiliations
                    </h2>
                    <p className="text-[13px] text-muted">
                      University appointments for this professor. One may be
                      marked primary.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowAddAffiliation((prev) => !prev)}
                    className={SECONDARY_BUTTON_CLASS}
                  >
                    <PlusIcon className="w-4 h-4" />
                    {showAddAffiliation ? "Close" : "Add affiliation"}
                  </button>
                </div>

                {showAddAffiliation && (
                  <form
                    onSubmit={handleAddAffiliation}
                    className="rounded-2xl border border-border bg-page p-4 sm:p-5 flex flex-col gap-4"
                  >
                    <h3 className="text-[15px] font-semibold text-text">
                      New affiliation
                    </h3>
                    <AffiliationFields
                      form={newAffiliation}
                      onChange={setNewAffiliation}
                      universities={universities}
                      prefix="new-affiliation"
                    />
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setShowAddAffiliation(false);
                          setNewAffiliation(EMPTY_AFFILIATION_FORM);
                        }}
                        className={SECONDARY_BUTTON_CLASS}
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        disabled={actionBusy === "add-affiliation"}
                        className={PRIMARY_BUTTON_CLASS}
                      >
                        {actionBusy === "add-affiliation"
                          ? "Adding..."
                          : "Add affiliation"}
                      </button>
                    </div>
                  </form>
                )}

                {professor.affiliations.length === 0 ? (
                  <EmptyState
                    title="No affiliations yet"
                    description="Add a university affiliation to place this professor in the directory."
                  />
                ) : (
                  <div className="flex flex-col gap-3">
                    {professor.affiliations.map((affiliation) => {
                      const isEditing =
                        editingAffiliationId === affiliation.id;
                      const busy =
                        actionBusy === `affiliation-${affiliation.id}`;
                      return (
                        <div
                          key={affiliation.id}
                          className="rounded-2xl border border-border bg-page p-4 flex flex-col gap-3"
                        >
                          <div className="flex flex-wrap items-start justify-between gap-3">
                            <div>
                              <div className="flex flex-wrap items-center gap-2">
                                <p className="text-[14px] font-medium text-text">
                                  {universityName(affiliation.university_id)}
                                </p>
                                {affiliation.is_primary && (
                                  <StatusBadge
                                    value="active"
                                    label="Primary"
                                  />
                                )}
                              </div>
                              <p className="text-[12px] text-muted">
                                {[
                                  affiliation.position,
                                  affiliation.department,
                                ]
                                  .filter(Boolean)
                                  .join(" · ") || "No position or department"}
                              </p>
                              {(affiliation.start_date ||
                                affiliation.end_date) && (
                                <p className="text-[12px] text-muted">
                                  {formatDate(affiliation.start_date)} –{" "}
                                  {formatDate(affiliation.end_date)}
                                </p>
                              )}
                            </div>
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => {
                                  if (isEditing) {
                                    setEditingAffiliationId(null);
                                  } else {
                                    setEditingAffiliationId(affiliation.id);
                                    setEditAffiliation(
                                      affiliationToForm(affiliation)
                                    );
                                  }
                                }}
                                className="text-[13px] font-medium text-link hover:underline cursor-pointer"
                              >
                                {isEditing ? "Cancel" : "Edit"}
                              </button>
                              <button
                                type="button"
                                disabled={busy}
                                onClick={() =>
                                  void handleRemoveAffiliation(affiliation.id)
                                }
                                className="text-[13px] font-medium text-muted hover:text-error cursor-pointer disabled:opacity-50"
                              >
                                {busy ? "..." : "Remove"}
                              </button>
                            </div>
                          </div>

                          {isEditing && (
                            <form
                              onSubmit={(e) =>
                                void handleUpdateAffiliation(e, affiliation.id)
                              }
                              className="border-t border-border pt-4 flex flex-col gap-4"
                            >
                              <AffiliationFields
                                form={editAffiliation}
                                onChange={setEditAffiliation}
                                universities={universities}
                                prefix={`edit-${affiliation.id}`}
                              />
                              <div className="flex justify-end gap-2">
                                <button
                                  type="button"
                                  onClick={() =>
                                    setEditingAffiliationId(null)
                                  }
                                  className={SECONDARY_BUTTON_CLASS}
                                >
                                  Cancel
                                </button>
                                <button
                                  type="submit"
                                  disabled={busy}
                                  className={PRIMARY_BUTTON_CLASS}
                                >
                                  {busy ? "Saving..." : "Save affiliation"}
                                </button>
                              </div>
                            </form>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </AdminCard>

              <AdminCard className="flex flex-col gap-4">
                <div>
                  <h2 className="text-[18px] leading-[24px] font-semibold text-text">
                    Advertised positions
                  </h2>
                  <p className="text-[13px] text-muted">
                    Supervisor-funded opportunities linked to this professor.
                  </p>
                </div>

                <form
                  onSubmit={handleLinkPosition}
                  className="flex flex-col sm:flex-row sm:items-end gap-3"
                >
                  <label className={`${LABEL_CLASS} flex-1`}>
                    Link an opportunity
                    <select
                      value={linkOpportunityId}
                      onChange={(e) => setLinkOpportunityId(e.target.value)}
                      className={INPUT_CLASS}
                    >
                      <option value="">Select opportunity</option>
                      {linkableOpportunities.map((opportunity) => (
                        <option key={opportunity.id} value={opportunity.id}>
                          {opportunity.title} ({opportunity.status})
                        </option>
                      ))}
                    </select>
                  </label>
                  <button
                    type="submit"
                    disabled={
                      actionBusy === "link-position" ||
                      !linkOpportunityId
                    }
                    className={PRIMARY_BUTTON_CLASS}
                  >
                    {actionBusy === "link-position"
                      ? "Linking..."
                      : "Link position"}
                  </button>
                </form>

                {opportunities.length === 0 && (
                  <p className="text-[12px] leading-[18px] text-muted">
                    No supervisor-funded opportunities exist yet.{" "}
                    <Link
                      href="/admin/funding"
                      className="text-link underline"
                    >
                      Create one
                    </Link>{" "}
                    first.
                  </p>
                )}

                {professor.advertised_positions.length === 0 ? (
                  <EmptyState
                    title="No linked positions"
                    description="Link a supervisor-funded opportunity to enable the explicit recruiting status."
                  />
                ) : (
                  <ul className="flex flex-col gap-2">
                    {professor.advertised_positions.map((position) => {
                      const busy =
                        actionBusy === `position-${position.id}`;
                      return (
                        <li
                          key={position.id}
                          className="rounded-xl border border-border bg-page px-4 py-3 flex flex-wrap items-center justify-between gap-3"
                        >
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <Link
                                href={`/admin/funding/${position.id}`}
                                className="text-[14px] font-medium text-text hover:text-link no-underline"
                              >
                                {position.title}
                              </Link>
                              <StatusBadge value={position.status} />
                            </div>
                            <p className="text-[12px] text-muted">
                              {position.source_url
                                ? "Has source URL"
                                : "No source URL"}{" "}
                              · Verified {formatDate(position.verified_at)}
                            </p>
                          </div>
                          <button
                            type="button"
                            disabled={busy}
                            onClick={() =>
                              void handleUnlinkPosition(position.id)
                            }
                            className="text-[13px] font-medium text-muted hover:text-error cursor-pointer disabled:opacity-50"
                          >
                            {busy ? "..." : "Unlink"}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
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
                    type: "professor",
                    id: professor.id,
                    label: professor.full_name,
                  }}
                  onSuccess={() => {
                    void refreshProfessor(false).then(() =>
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
                    <dt className="text-muted">Professor ID</dt>
                    <dd className="font-mono text-text break-all">
                      {professor.id}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted">Recruitment verified at</dt>
                    <dd className="text-text">
                      {formatDateTime(professor.recruitment_verified_at)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted">Verified at</dt>
                    <dd className="text-text">
                      {formatDateTime(professor.verified_at)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted">Research areas</dt>
                    <dd className="text-text">
                      {professor.research_areas.length === 0
                        ? "None"
                        : professor.research_areas
                            .map((area) => area.name)
                            .join(", ")}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted">Created</dt>
                    <dd className="text-text">
                      {formatDateTime(professor.created_at)}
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
