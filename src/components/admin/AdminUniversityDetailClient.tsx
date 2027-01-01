"use client";

import Link from "next/link";
import { useCallback, useEffect, useState, type FormEvent } from "react";
import {
  AdminCard,
  AdminPageHeader,
  DANGER_BUTTON_CLASS,
  INPUT_CLASS,
  LABEL_CLASS,
  LoadingBlock,
  Notice,
  PRIMARY_BUTTON_CLASS,
  SECONDARY_BUTTON_CLASS,
  StatusBadge,
  TEXTAREA_CLASS,
  formatDateTime,
} from "./AdminUI";
import { PROVINCE_OPTIONS, provinceLabel } from "./constants";
import {
  activateUniversity,
  deactivateUniversity,
  getUniversity,
  updateUniversity,
  type University,
} from "@/lib/admin-api";
import { ApiError } from "@/lib/api";

interface FormState {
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

function toForm(item: University): FormState {
  return {
    name: item.name,
    slug: item.slug,
    country: item.country,
    province: item.province ?? "",
    city: item.city ?? "",
    website_url: item.website_url ?? "",
    logo_url: item.logo_url ?? "",
    description: item.description ?? "",
    institution_type: item.institution_type ?? "",
  };
}

export function AdminUniversityDetailClient({ id }: { id: string }) {
  const [item, setItem] = useState<University | null>(null);
  const [form, setForm] = useState<FormState | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [toggling, setToggling] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      const result = await getUniversity(id);
      setItem(result);
      setForm(toForm(result));
      setError(null);
    } catch (err) {
      setError(
        err instanceof ApiError ? err.message : "Unable to load university."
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
    if (!form || !item) return;
    setSaving(true);
    setError(null);
    setNotice(null);
    try {
      const country = form.country.trim();
      const province = form.province.trim();
      if (country.toLowerCase() === "canada" && !province) {
        throw new ApiError(
          400,
          "Province is required when country is Canada (e.g. ON)."
        );
      }
      const updated = await updateUniversity(id, {
        name: form.name.trim(),
        slug: form.slug.trim() || item.slug,
        country,
        province: province ? province.toUpperCase() : null,
        city: form.city.trim() || null,
        website_url: form.website_url.trim() || null,
        logo_url: form.logo_url.trim() || null,
        description: form.description.trim() || null,
        institution_type: form.institution_type.trim() || null,
      });
      setItem(updated);
      setForm(toForm(updated));
      setNotice("University saved.");
    } catch (err) {
      setError(
        err instanceof ApiError ? err.message : "Unable to update university."
      );
    } finally {
      setSaving(false);
    }
  }

  async function handleToggleActive() {
    if (!item) return;
    setToggling(true);
    setError(null);
    setNotice(null);
    try {
      const updated = item.is_active
        ? await deactivateUniversity(item.id)
        : await activateUniversity(item.id);
      setItem(updated);
      setNotice(
        updated.is_active
          ? "University activated."
          : "University deactivated."
      );
    } catch (err) {
      setError(
        err instanceof ApiError
          ? err.message
          : "Unable to update university status."
      );
    } finally {
      setToggling(false);
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <Link
          href="/admin/universities"
          className="text-[13px] font-medium text-muted hover:text-text no-underline inline-flex items-center min-h-[32px]"
        >
          ← Back to universities
        </Link>
      </div>

      {loading && <LoadingBlock label="Loading university..." />}
      {!loading && error && !item && (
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

      {!loading && item && form && (
        <>
          <AdminPageHeader
            title={item.name}
            description={`${item.slug} · ${[item.city, provinceLabel(item.province), item.country].filter(Boolean).join(", ")}`}
            actions={
              <>
                <StatusBadge
                  value={item.is_active ? "active" : "closed"}
                  label={item.is_active ? "Active" : "Inactive"}
                />
                <button
                  type="button"
                  onClick={() => void handleToggleActive()}
                  disabled={toggling}
                  className={
                    item.is_active
                      ? DANGER_BUTTON_CLASS
                      : SECONDARY_BUTTON_CLASS
                  }
                >
                  {toggling
                    ? "Updating..."
                    : item.is_active
                      ? "Deactivate"
                      : "Activate"}
                </button>
              </>
            }
          />

          {notice && <Notice tone="success">{notice}</Notice>}
          {error && <Notice tone="error">{error}</Notice>}

          <div className="grid grid-cols-1 xl:grid-cols-[1.4fr_0.6fr] gap-6 items-start">
            <AdminCard>
              <form onSubmit={handleSave} className="flex flex-col gap-5">
                <h2 className="text-[18px] leading-[24px] font-semibold text-text">
                  Edit university
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className={LABEL_CLASS}>
                    Name *
                    <input
                      required
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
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
                      list="ca-province-codes-detail"
                      value={form.province}
                      onChange={(e) =>
                        setForm({ ...form, province: e.target.value })
                      }
                      className={INPUT_CLASS}
                    />
                  </label>
                  <label className={LABEL_CLASS}>
                    City
                    <input
                      value={form.city}
                      onChange={(e) =>
                        setForm({ ...form, city: e.target.value })
                      }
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
                      className={INPUT_CLASS}
                    />
                  </label>
                </div>
                <label className={LABEL_CLASS}>
                  Description
                  <textarea
                    rows={4}
                    value={form.description}
                    onChange={(e) =>
                      setForm({ ...form, description: e.target.value })
                    }
                    className={TEXTAREA_CLASS}
                  />
                </label>
                <datalist id="ca-province-codes-detail">
                  {PROVINCE_OPTIONS.map(([code, name]) => (
                    <option key={code} value={code}>
                      {name}
                    </option>
                  ))}
                </datalist>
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
              <h2 className="text-[16px] leading-[22px] font-semibold text-text">
                Record details
              </h2>
              <dl className="flex flex-col gap-3 text-[13px] leading-[20px]">
                <div>
                  <dt className="text-muted">University ID</dt>
                  <dd className="font-mono text-text break-all">{item.id}</dd>
                </div>
                <div>
                  <dt className="text-muted">Created</dt>
                  <dd className="text-text">{formatDateTime(item.created_at)}</dd>
                </div>
                <div>
                  <dt className="text-muted">Updated</dt>
                  <dd className="text-text">
                    {formatDateTime(item.updated_at)}
                  </dd>
                </div>
              </dl>
              <div className="border-t border-border pt-4 flex flex-col gap-1.5">
                <Link
                  href="/admin/professors"
                  className="text-[13px] font-medium text-link hover:underline no-underline"
                >
                  Manage professors
                </Link>
                <Link
                  href="/admin/verifications"
                  className="text-[13px] font-medium text-link hover:underline no-underline"
                >
                  Open verification center
                </Link>
              </div>
            </AdminCard>
          </div>
        </>
      )}
    </div>
  );
}
