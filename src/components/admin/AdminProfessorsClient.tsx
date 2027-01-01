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
} from "./AdminUI";
import {
  RECRUITMENT_STATUS_OPTIONS,
  VERIFICATION_STATUS_OPTIONS,
} from "./constants";
import {
  EMPTY_PROFESSOR_FORM,
  buildProfessorPayload,
  type ProfessorFormState,
} from "./professorForm";
import { PlusIcon } from "../Icons";
import {
  createProfessor,
  listProfessors,
  listUniversities,
  type Page,
  type Professor,
  type RecruitmentStatus,
  type University,
  type VerificationStatus,
} from "@/lib/admin-api";
import { ApiError } from "@/lib/api";

export function AdminProfessorsClient() {
  const router = useRouter();
  const [data, setData] = useState<Page<Professor> | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [offset, setOffset] = useState(0);
  const limit = 25;

  const [queryInput, setQueryInput] = useState("");
  const [q, setQ] = useState("");
  const [areaInput, setAreaInput] = useState("");
  const [researchArea, setResearchArea] = useState("");
  const [universityId, setUniversityId] = useState("");
  const [recruitmentStatus, setRecruitmentStatus] = useState("");
  const [verificationStatus, setVerificationStatus] = useState("");
  const [universities, setUniversities] = useState<University[]>([]);

  const [showCreate, setShowCreate] = useState(false);
  const [form, setForm] = useState<ProfessorFormState>(EMPTY_PROFESSOR_FORM);
  const [creating, setCreating] = useState(false);
  const [createError, setCreateError] = useState<string | null>(null);

  useEffect(() => {
    listUniversities({ limit: 100 })
      .then((res) => setUniversities(res.items))
      .catch(() => setUniversities([]));
  }, []);

  const load = useCallback(async () => {
    try {
      const result = await listProfessors({
        q: q || undefined,
        university_id: universityId || undefined,
        research_area: researchArea || undefined,
        recruitment_status: (recruitmentStatus || undefined) as
          | RecruitmentStatus
          | undefined,
        verification_status: (verificationStatus || undefined) as
          | VerificationStatus
          | undefined,
        limit,
        offset,
      });
      setData(result);
      setError(null);
    } catch (err) {
      setError(
        err instanceof ApiError ? err.message : "Unable to load professors."
      );
    } finally {
      setLoading(false);
    }
  }, [
    q,
    researchArea,
    universityId,
    recruitmentStatus,
    verificationStatus,
    offset,
  ]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void load();
  }, [load]);

  function handleSearch(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setOffset(0);
    setQ(queryInput.trim());
    setResearchArea(areaInput.trim());
  }

  function updateFilter(setter: (value: string) => void, value: string) {
    setLoading(true);
    setter(value);
    setOffset(0);
  }

  const activeFilters = Boolean(
    q || researchArea || universityId || recruitmentStatus || verificationStatus
  );

  async function handleCreate(e: FormEvent) {
    e.preventDefault();
    setCreateError(null);
    setCreating(true);
    try {
      const created = await createProfessor(buildProfessorPayload(form));
      router.push(`/admin/professors/${created.id}`);
    } catch (err) {
      setCreateError(
        err instanceof ApiError ? err.message : "Unable to create professor."
      );
    } finally {
      setCreating(false);
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <AdminPageHeader
        title="Professors"
        description="Manage faculty records, affiliations, research areas, and linked supervisor-funded positions."
        actions={
          <button
            type="button"
            onClick={() => setShowCreate((prev) => !prev)}
            className={PRIMARY_BUTTON_CLASS}
          >
            <PlusIcon className="w-4 h-4" />
            {showCreate ? "Close form" : "New professor"}
          </button>
        }
      />

      {error && <Notice tone="error">{error}</Notice>}

      {showCreate && (
        <AdminCard>
          <form onSubmit={handleCreate} className="flex flex-col gap-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-[18px] leading-[24px] font-semibold text-text">
                Create professor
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
              <label className={LABEL_CLASS}>
                Full name *
                <input
                  required
                  value={form.full_name}
                  onChange={(e) =>
                    setForm({ ...form, full_name: e.target.value })
                  }
                  placeholder="Dr. Priya Nair"
                  className={INPUT_CLASS}
                />
              </label>
              <label className={LABEL_CLASS}>
                Email
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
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
                  placeholder="https://..."
                  className={INPUT_CLASS}
                />
              </label>
              <label className={LABEL_CLASS}>
                Personal website
                <input
                  type="url"
                  value={form.personal_website}
                  onChange={(e) =>
                    setForm({ ...form, personal_website: e.target.value })
                  }
                  placeholder="https://..."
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
                  placeholder="Comma-separated, e.g. Machine learning, Health AI"
                  className={INPUT_CLASS}
                />
              </label>
              <label className={LABEL_CLASS}>
                Recruitment status
                <select
                  value={form.recruitment_status}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      recruitment_status: e.target.value as RecruitmentStatus,
                    })
                  }
                  className={INPUT_CLASS}
                >
                  {RECRUITMENT_STATUS_OPTIONS.filter(
                    ([value]) => value !== "explicitly_recruiting"
                  ).map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
                <span className="text-[12px] font-normal text-muted">
                  Explicitly recruiting can be set after linking a
                  supervisor-funded position with a source URL.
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
                disabled={creating}
                className={PRIMARY_BUTTON_CLASS}
              >
                {creating ? "Creating..." : "Create professor"}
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
          <label className={`${LABEL_CLASS} flex-1 min-w-[170px]`}>
            Search
            <input
              type="search"
              value={queryInput}
              onChange={(e) => setQueryInput(e.target.value)}
              placeholder="Name, email..."
              className={INPUT_CLASS}
            />
          </label>
          <label className={`${LABEL_CLASS} md:w-[170px]`}>
            Research area
            <input
              value={areaInput}
              onChange={(e) => setAreaInput(e.target.value)}
              placeholder="e.g. Machine learning"
              className={INPUT_CLASS}
            />
          </label>
          <label className={`${LABEL_CLASS} md:w-[200px]`}>
            University
            <select
              value={universityId}
              onChange={(e) =>
                updateFilter(setUniversityId, e.target.value)
              }
              className={INPUT_CLASS}
            >
              <option value="">All universities</option>
              {universities.map((university) => (
                <option key={university.id} value={university.id}>
                  {university.name}
                </option>
              ))}
            </select>
          </label>
          <label className={`${LABEL_CLASS} md:w-[165px]`}>
            Recruitment
            <select
              value={recruitmentStatus}
              onChange={(e) =>
                updateFilter(setRecruitmentStatus, e.target.value)
              }
              className={INPUT_CLASS}
            >
              <option value="">All</option>
              {RECRUITMENT_STATUS_OPTIONS.map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </label>
          <label className={`${LABEL_CLASS} md:w-[155px]`}>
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
                  setAreaInput("");
                  setResearchArea("");
                  setUniversityId("");
                  setRecruitmentStatus("");
                  setVerificationStatus("");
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
          <LoadingBlock label="Loading professors..." />
        ) : data && data.items.length === 0 ? (
          <EmptyState
            title="No professors found"
            description="Adjust the filters, or create a new professor."
          />
        ) : data ? (
          <>
            <div className="overflow-x-auto -mx-1 px-1">
              <table className="w-full min-w-[760px] text-left text-[13px] leading-[20px]">
                <thead>
                  <tr className="border-b border-border text-muted">
                    <th className="py-2 pr-3 font-medium">Professor</th>
                    <th className="py-2 pr-3 font-medium">Recruitment</th>
                    <th className="py-2 pr-3 font-medium">Verification</th>
                    <th className="py-2 pr-3 font-medium">Recruitment verified</th>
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
                          href={`/admin/professors/${item.id}`}
                          className="font-medium text-text hover:text-link no-underline"
                        >
                          {item.full_name}
                        </Link>
                        <p className="text-[12px] text-muted">
                          {item.email ?? "No email"}
                        </p>
                      </td>
                      <td className="py-3 pr-3">
                        <StatusBadge value={item.recruitment_status} />
                      </td>
                      <td className="py-3 pr-3">
                        <StatusBadge value={item.verification_status} />
                      </td>
                      <td className="py-3 pr-3 text-muted">
                        {formatDate(item.recruitment_verified_at)}
                      </td>
                      <td className="py-3 pr-3 text-muted">
                        {formatDate(item.updated_at ?? item.created_at)}
                      </td>
                      <td className="py-3 text-right">
                        <Link
                          href={`/admin/professors/${item.id}`}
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
