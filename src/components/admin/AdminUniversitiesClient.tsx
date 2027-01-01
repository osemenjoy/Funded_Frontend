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
  PRIMARY_BUTTON_CLASS,
  SECONDARY_BUTTON_CLASS,
  StatusBadge,
  TEXTAREA_CLASS,
  formatDate,
  labelize,
} from "./AdminUI";
import { PlusIcon } from "../Icons";
import { PROVINCE_OPTIONS, provinceLabel } from "./constants";
import {
  activateUniversity,
  createUniversity,
  deactivateUniversity,
  listUniversities,
  type Page,
  type University,
  type UniversityPayload,
} from "@/lib/admin-api";
import { ApiError } from "@/lib/api";

interface UniversityFormState {
  name: string;
  slug: string;
  country: string;
  province: string;
  city: string;
  website_url: string;
  logo_url: string;
  description: string;
  institution_type: string;
}

const EMPTY_FORM: UniversityFormState = {
  name: "",
  slug: "",
  country: "Canada",
  province: "",
  city: "",
  website_url: "",
  logo_url: "",
  description: "",
  institution_type: "",
};

function buildUniversityPayload(
  form: UniversityFormState,
  isCreate: boolean
): UniversityPayload {
  const country = form.country.trim();
  const province = form.province.trim();
  const payload: UniversityPayload = {
    name: form.name.trim(),
    country,
    province: province ? province.toUpperCase() : null,
    city: form.city.trim() || null,
    website_url: form.website_url.trim() || null,
    logo_url: form.logo_url.trim() || null,
    description: form.description.trim() || null,
    institution_type: form.institution_type.trim() || null,
  };
  const slug = form.slug.trim();
  if (isCreate) {
    if (slug) payload.slug = slug;
    else payload.slug = null;
  } else {
    payload.slug = slug || null;
  }
  return payload;
}

export function AdminUniversitiesClient() {
  const [data, setData] = useState<Page<University> | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [offset, setOffset] = useState(0);
  const [limit] = useState(25);

  const [queryInput, setQueryInput] = useState("");
  const [q, setQ] = useState("");
  const [province, setProvince] = useState("");
  const [activeFilter, setActiveFilter] = useState("");

  const [showCreate, setShowCreate] = useState(false);
  const [form, setForm] = useState<UniversityFormState>(EMPTY_FORM);
  const [creating, setCreating] = useState(false);
  const [createError, setCreateError] = useState<string | null>(null);
  const [actionId, setActionId] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      const result = await listUniversities({
        q: q || undefined,
        province: province.trim() || undefined,
        is_active:
          activeFilter === "true"
            ? true
            : activeFilter === "false"
              ? false
              : undefined,
        limit,
        offset,
      });
      setData(result);
      setError(null);
    } catch (err) {
      setError(
        err instanceof ApiError
          ? err.message
          : "Unable to load universities."
      );
    } finally {
      setLoading(false);
    }
  }, [q, province, activeFilter, limit, offset]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void load();
  }, [load]);

  function handleSearch(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setOffset(0);
    setQ(queryInput.trim());
  }

  function handleProvinceChange(value: string) {
    setLoading(true);
    setProvince(value);
    setOffset(0);
  }

  function handleActiveChange(value: string) {
    setLoading(true);
    setActiveFilter(value);
    setOffset(0);
  }

  async function handleCreate(e: FormEvent) {
    e.preventDefault();
    setCreateError(null);
    setCreating(true);
    try {
      const country = form.country.trim();
      if (country.toLowerCase() === "canada" && !form.province.trim()) {
        setCreateError("Province is required when country is Canada (e.g. ON).");
        return;
      }
      const created = await createUniversity(buildUniversityPayload(form, true));
      setNotice(`Created ${created.name}.`);
      setForm(EMPTY_FORM);
      setShowCreate(false);
      setOffset(0);
      await load();
    } catch (err) {
      setCreateError(
        err instanceof ApiError ? err.message : "Unable to create university."
      );
    } finally {
      setCreating(false);
    }
  }

  async function toggleActive(university: University) {
    setActionId(university.id);
    setError(null);
    setNotice(null);
    try {
      if (university.is_active) {
        await deactivateUniversity(university.id);
        setNotice(`Deactivated ${university.name}.`);
      } else {
        await activateUniversity(university.id);
        setNotice(`Activated ${university.name}.`);
      }
      await load();
    } catch (err) {
      setError(
        err instanceof ApiError
          ? err.message
          : "Unable to update university status."
      );
    } finally {
      setActionId(null);
    }
  }

  const activeFilters = Boolean(q || province.trim() || activeFilter);

  return (
    <div className="flex flex-col gap-6">
      <AdminPageHeader
        title="Universities"
        description="Create and maintain the Canadian institutions referenced by funding cycles and professor affiliations."
        actions={
          <button
            type="button"
            onClick={() => setShowCreate((prev) => !prev)}
            className={PRIMARY_BUTTON_CLASS}
          >
            <PlusIcon className="w-4 h-4" />
            {showCreate ? "Close form" : "New university"}
          </button>
        }
      />

      {notice && <Notice tone="success">{notice}</Notice>}
      {error && <Notice tone="error">{error}</Notice>}

      {showCreate && (
        <AdminCard>
          <form onSubmit={handleCreate} className="flex flex-col gap-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-[18px] leading-[24px] font-semibold text-text">
                Create university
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
                Name *
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="University of Waterloo"
                  className={INPUT_CLASS}
                />
              </label>
              <label className={LABEL_CLASS}>
                Slug
                <input
                  value={form.slug}
                  onChange={(e) => setForm({ ...form, slug: e.target.value })}
                  placeholder="Generated from name if omitted"
                  className={INPUT_CLASS}
                />
              </label>
              <label className={LABEL_CLASS}>
                Country *
                <input
                  required
                  value={form.country}
                  onChange={(e) =>
                    setForm({ ...form, country: e.target.value })
                  }
                  className={INPUT_CLASS}
                />
              </label>
              <label className={LABEL_CLASS}>
                Province / territory
                <input
                  list="ca-province-codes"
                  value={form.province}
                  onChange={(e) =>
                    setForm({ ...form, province: e.target.value })
                  }
                  placeholder="ON"
                  className={INPUT_CLASS}
                />
              </label>
              <label className={LABEL_CLASS}>
                City
                <input
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  placeholder="Waterloo"
                  className={INPUT_CLASS}
                />
              </label>
              <label className={LABEL_CLASS}>
                Institution type
                <input
                  value={form.institution_type}
                  onChange={(e) =>
                    setForm({ ...form, institution_type: e.target.value })
                  }
                  placeholder="public"
                  className={INPUT_CLASS}
                />
              </label>
              <label className={LABEL_CLASS}>
                Website URL
                <input
                  type="url"
                  value={form.website_url}
                  onChange={(e) =>
                    setForm({ ...form, website_url: e.target.value })
                  }
                  placeholder="https://uwaterloo.ca"
                  className={INPUT_CLASS}
                />
              </label>
              <label className={LABEL_CLASS}>
                Logo URL
                <input
                  type="url"
                  value={form.logo_url}
                  onChange={(e) =>
                    setForm({ ...form, logo_url: e.target.value })
                  }
                  placeholder="https://..."
                  className={INPUT_CLASS}
                />
              </label>
            </div>
            <label className={LABEL_CLASS}>
              Description
              <textarea
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                rows={3}
                className={TEXTAREA_CLASS}
              />
            </label>
            <div className="flex justify-end">
              <button
                type="submit"
                disabled={creating}
                className={PRIMARY_BUTTON_CLASS}
              >
                {creating ? "Creating..." : "Create university"}
              </button>
            </div>
            <datalist id="ca-province-codes">
              {PROVINCE_OPTIONS.map(([code, name]) => (
                <option key={code} value={code}>
                  {name}
                </option>
              ))}
            </datalist>
          </form>
        </AdminCard>
      )}

      <AdminCard className="flex flex-col gap-4">
        <form
          onSubmit={handleSearch}
          className="flex flex-col md:flex-row md:items-end gap-3"
        >
          <label className={`${LABEL_CLASS} flex-1`}>
            Search
            <input
              type="search"
              value={queryInput}
              onChange={(e) => setQueryInput(e.target.value)}
              placeholder="Search by name..."
              className={INPUT_CLASS}
            />
          </label>
          <label className={`${LABEL_CLASS} md:w-[180px]`}>
            Province
            <input
              value={province}
              onChange={(e) => handleProvinceChange(e.target.value)}
              placeholder="e.g. ON"
              list="ca-province-codes-filter"
              className={INPUT_CLASS}
            />
          </label>
          <label className={`${LABEL_CLASS} md:w-[170px]`}>
            Status
            <select
              value={activeFilter}
              onChange={(e) => handleActiveChange(e.target.value)}
              className={INPUT_CLASS}
            >
              <option value="">All statuses</option>
              <option value="true">Active</option>
              <option value="false">Inactive</option>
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
                  setProvince("");
                  setActiveFilter("");
                  setLoading(true);
                  setOffset(0);
                }}
                className={SECONDARY_BUTTON_CLASS}
              >
                Clear
              </button>
            )}
          </div>
          <datalist id="ca-province-codes-filter">
            {PROVINCE_OPTIONS.map(([code, name]) => (
              <option key={code} value={code}>
                {name}
              </option>
            ))}
          </datalist>
        </form>

        {loading ? (
          <LoadingBlock label="Loading universities..." />
        ) : data && data.items.length === 0 ? (
          <EmptyState
            title="No universities found"
            description="Try clearing filters, or create a new university."
          />
        ) : data ? (
          <>
            <div className="overflow-x-auto -mx-1 px-1">
              <table className="w-full min-w-[720px] text-left text-[13px] leading-[20px]">
                <thead>
                  <tr className="border-b border-border text-muted">
                    <th className="py-2 pr-3 font-medium">University</th>
                    <th className="py-2 pr-3 font-medium">Location</th>
                    <th className="py-2 pr-3 font-medium">Type</th>
                    <th className="py-2 pr-3 font-medium">Status</th>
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
                          href={`/admin/universities/${item.id}`}
                          className="font-medium text-text hover:text-link no-underline"
                        >
                          {item.name}
                        </Link>
                        <p className="text-[11px] text-muted font-mono">
                          {item.slug}
                        </p>
                      </td>
                      <td className="py-3 pr-3 text-muted">
                        {[item.city, provinceLabel(item.province), item.country]
                          .filter(Boolean)
                          .join(", ")}
                      </td>
                      <td className="py-3 pr-3 text-muted">
                        {item.institution_type
                          ? labelize(item.institution_type)
                          : "—"}
                      </td>
                      <td className="py-3 pr-3">
                        <StatusBadge
                          value={item.is_active ? "active" : "closed"}
                          label={item.is_active ? "Active" : "Inactive"}
                        />
                      </td>
                      <td className="py-3 pr-3 text-muted">
                        {formatDate(item.updated_at ?? item.created_at)}
                      </td>
                      <td className="py-3 text-right">
                        <div className="inline-flex items-center gap-2">
                          <Link
                            href={`/admin/universities/${item.id}`}
                            className="text-[13px] font-medium text-link hover:underline no-underline"
                          >
                            Open
                          </Link>
                          <button
                            type="button"
                            disabled={actionId === item.id}
                            onClick={() => void toggleActive(item)}
                            className={
                              item.is_active
                                ? "text-[13px] font-medium text-muted hover:text-error cursor-pointer disabled:opacity-50"
                                : "text-[13px] font-medium text-link hover:underline cursor-pointer disabled:opacity-50"
                            }
                          >
                            {actionId === item.id
                              ? "..."
                              : item.is_active
                                ? "Deactivate"
                                : "Activate"}
                          </button>
                        </div>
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
