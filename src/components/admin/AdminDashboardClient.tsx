"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  ChevronDown,
  LogOut,
  Music2,
  Palette,
  Plus,
  RefreshCw,
  Shield,
  Trash2,
  Video,
} from "lucide-react";
import { WEB_HERITAGE_MUSIC_50 } from "@/lib/audio/kerala-heritage-tracks";
import { OPPORTUNITY_TYPES, WORKPLACE_OPTIONS } from "@/lib/careers/validation";
import type { PortfolioMediaItem } from "@/lib/portfolio/media-repository";
import {
  DEFAULT_SITE_STUDIO,
  type SiteStudioConfig,
  type StudioThemeId,
} from "@/lib/studio/site-studio";
import { doneTopLoading, notifyFeedback, startTopLoading } from "@/lib/feedback";
import { ROUTES } from "@/lib/routes";
import {
  ADMIN_MODULES,
  canAccessAdminModule,
  canChangeUserRole,
} from "@/lib/security/rbac";
import type { AdminModuleSlug } from "@/types/admin";
import type {
  AppRole,
  CareerCategoryRow,
  EmployerSubmissionRow,
  InstitutionRow,
  ProfileRow,
  VacancyRow,
} from "@/types/database";
import { AdminMfaPanel } from "./AdminMfaPanel";
import { AdminTable } from "./AdminTable";

const COMMON_COUNTRIES = [
  "India",
  "Germany",
  "United Kingdom",
  "United Arab Emirates",
  "France",
  "Italy",
  "Netherlands",
  "Switzerland",
  "United States",
  "Australia",
  "Japan",
  "Singapore",
] as const;

const CURRENCY_OPTIONS = ["INR", "USD", "EUR", "GBP", "AED"] as const;

const AFFILIATE_CATEGORIES = [
  "Museum Books",
  "Conservation Supplies",
  "Archival Storage",
  "Fieldwork Equipment",
  "Courses & Training",
  "CV & Career Guides",
] as const;

function toCleanSlug(title: string, withStamp = false): string {
  const base = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 52);
  if (!withStamp) {
    return base || "heritage-item";
  }
  const stamp = Math.random().toString(36).slice(2, 6);
  return `${base || "heritage-notice"}-${stamp}`;
}

function CountryDropdownField({
  label = "Country",
  defaultValue = "India",
  required = true,
}: {
  label?: string;
  defaultValue?: string;
  required?: boolean;
}) {
  const isPreset = COMMON_COUNTRIES.includes(defaultValue as (typeof COMMON_COUNTRIES)[number]);
  const [selected, setSelected] = useState<string>(isPreset || !defaultValue ? defaultValue || "India" : "__other__");
  const [customCountry, setCustomCountry] = useState<string>(!isPreset && defaultValue ? defaultValue : "");

  return (
    <div className="space-y-1.5">
      <label className="block text-xs font-semibold text-slate-700">{label}</label>
      <select
        value={selected}
        onChange={(e) => setSelected(e.target.value)}
        aria-label={label}
        className="field-control"
      >
        {COMMON_COUNTRIES.map((country) => (
          <option key={country} value={country}>
            {country}
          </option>
        ))}
        <option value="__other__">Other country...</option>
      </select>
      {selected === "__other__" ? (
        <input
          value={customCountry}
          onChange={(e) => setCustomCountry(e.target.value)}
          placeholder="Type country name"
          required={required}
          className="field-control"
        />
      ) : null}
      <input
        type="hidden"
        name="country"
        value={selected === "__other__" ? customCountry.trim() : selected}
      />
    </div>
  );
}

interface AdminOverviewData {
  counts: {
    vacanciesTotal: number;
    publishedVacancies: number;
    pendingSubmissions: number;
    institutions: number;
    users: number;
  };
  recentLogs: Array<{
    id: string;
    actor_email: string | null;
    action: string;
    entity_type: string;
    entity_id: string | null;
    created_at: string;
  }>;
}

interface AdminDashboardClientProps {
  currentUser: {
    id: string;
    email: string;
    fullName: string | null;
    role: AppRole;
    hasTotpMfa: boolean;
  };
  initialOverview: AdminOverviewData;
  initialCategories: CareerCategoryRow[];
}

export function AdminDashboardClient({
  currentUser,
  initialOverview,
  initialCategories,
}: AdminDashboardClientProps) {
  const router = useRouter();
  const visibleModules = ADMIN_MODULES.filter((m) =>
    canAccessAdminModule(currentUser.role, m.slug)
  );

  const [activeModule, setActiveModule] = useState<AdminModuleSlug>("overview");
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [searchText, setSearchText] = useState("");

  const [overview, setOverview] = useState<AdminOverviewData>(initialOverview);
  const [vacancies, setVacancies] = useState<VacancyRow[]>([]);
  const [submissions, setSubmissions] = useState<EmployerSubmissionRow[]>([]);
  const [institutions, setInstitutions] = useState<InstitutionRow[]>([]);
  const [users, setUsers] = useState<ProfileRow[]>([]);
  const [categories, setCategories] = useState<CareerCategoryRow[]>(initialCategories);
  const [templates, setTemplates] = useState<Array<Record<string, unknown>>>([]);
  const [ads, setAds] = useState<Array<Record<string, unknown>>>([]);
  const [affiliates, setAffiliates] = useState<Array<Record<string, unknown>>>([]);
  const [sponsored, setSponsored] = useState<Array<Record<string, unknown>>>([]);
  const [pages, setPages] = useState<Array<Record<string, unknown>>>([]);
  const [portfolioMedia, setPortfolioMedia] = useState<PortfolioMediaItem[]>([]);
  const [photoUrlInput, setPhotoUrlInput] = useState("");
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [adImageUrlInput, setAdImageUrlInput] = useState("");
  const [uploadingAdImage, setUploadingAdImage] = useState(false);
  const [adVideoUrlInput, setAdVideoUrlInput] = useState("");
  const [uploadingAdVideo, setUploadingAdVideo] = useState(false);
  const [studioConfig, setStudioConfig] = useState<SiteStudioConfig>(DEFAULT_SITE_STUDIO);
  const [uploadingStudioMedia, setUploadingStudioMedia] = useState<string | null>(null);
  const [analytics, setAnalytics] = useState<{
    events: Array<{ event_type: string }>;
    revenue: Array<Record<string, unknown>>;
  }>({ events: [], revenue: [] });
  const [logs, setLogs] = useState<Array<Record<string, unknown>>>([]);
  const [settingsRows, setSettingsRows] = useState<Array<Record<string, unknown>>>([]);

  const [showVacancyForm, setShowVacancyForm] = useState(false);
  const [editingVacancy, setEditingVacancy] = useState<VacancyRow | null>(null);
  const [quickPostOpen, setQuickPostOpen] = useState(true);
  const [quickPostKey, setQuickPostKey] = useState(0);
  const [selectedPageSlug, setSelectedPageSlug] = useState("home");

  const loadModule = useCallback(async (slug: AdminModuleSlug) => {
    setLoading(true);
    setFeedback(null);
    try {
      const res = await fetch(`/api/admin/resources/${slug}`);
      const json = await res.json();
      if (!res.ok) {
        const err = json.error || "Unable to load module data.";
        setFeedback(err);
        notifyFeedback(err, "error");
        return;
      }
      switch (slug) {
        case "overview":
          setOverview(json);
          break;
        case "vacancies":
          setVacancies(json.items ?? []);
          break;
        case "submissions":
          setSubmissions(json.items ?? []);
          break;
        case "institutions":
          setInstitutions(json.items ?? []);
          break;
        case "users":
          setUsers(json.items ?? []);
          break;
        case "categories":
          setCategories(json.items ?? []);
          break;
        case "templates":
          setTemplates(json.items ?? []);
          break;
        case "ads":
          setAds(json.items ?? []);
          break;
        case "affiliates":
          setAffiliates(json.items ?? []);
          break;
        case "sponsored":
          setSponsored(json.items ?? []);
          break;
        case "pages":
          setPages(json.items ?? []);
          if (Array.isArray(json.portfolioMedia)) {
            setPortfolioMedia(json.portfolioMedia as PortfolioMediaItem[]);
          }
          if (json.studioConfig && typeof json.studioConfig === "object") {
            setStudioConfig(json.studioConfig as SiteStudioConfig);
          }
          break;
        case "analytics":
          setAnalytics({ events: json.events ?? [], revenue: json.revenue ?? [] });
          break;
        case "logs":
          setLogs(json.items ?? []);
          break;
        case "settings":
          setSettingsRows(json.items ?? []);
          break;
      }
    } catch {
      setFeedback("Network error loading admin data.");
      notifyFeedback("Network error loading admin data.", "error");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (activeModule !== "overview") {
      void loadModule(activeModule);
    }
  }, [activeModule, loadModule]);

  const mutateResource = async (
    slug: AdminModuleSlug,
    method: "POST" | "DELETE",
    payload: Record<string, unknown>,
    successMsg: string
  ) => {
    setFeedback(null);
    startTopLoading();
    try {
      const res = await fetch(`/api/admin/resources/${slug}`, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok) {
        const err = json.error || "Action failed.";
        setFeedback(err);
        notifyFeedback(err, "error");
        return false;
      }
      setFeedback(successMsg);
      notifyFeedback(successMsg, "success");
      await loadModule(slug);
      if (activeModule === "overview" && slug !== "overview") {
        await loadModule("overview");
      }
      return true;
    } catch {
      setFeedback("Network error saving admin change.");
      notifyFeedback("Network error saving admin change.", "error");
      return false;
    } finally {
      doneTopLoading();
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.replace(ROUTES.adminLogin);
    router.refresh();
  };

  const q = searchText.trim().toLowerCase();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-8">
      {/* Top Admin Status Bar */}
      <div className="page-title-box mb-8 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[var(--border-stone)] px-6 py-4 shadow-xs">
        <div>
          <p className="text-xs font-semibold text-[var(--accent-bronze)]">
            Private administration console
          </p>
          <h1 className="editorial-h2 mt-1 font-bold text-[var(--text-ink)]">
            Admin dashboard
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#b6cabd] bg-[#edf4ef] px-3 py-1 font-semibold text-[var(--accent-forest)]">
            <Shield size={13} aria-hidden="true" />
            <span>
              {currentUser.email} ({currentUser.role})
            </span>
          </span>
          <span className="rounded-full border border-[var(--border-stone)] bg-white px-2.5 py-1 text-[var(--text-muted)]">
            2FA: {currentUser.hasTotpMfa ? "Active" : "Optional"}
          </span>
          <button
            type="button"
            onClick={() => void handleLogout()}
            className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-white px-3 py-1.5 font-semibold text-[var(--text-ink)] hover:border-[#b42318] hover:text-[#912018]"
          >
            <LogOut size={14} aria-hidden="true" />
            <span>Sign out</span>
          </button>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Mobile Quick Module Dropdown + Desktop Sidebar */}
        <aside className="lg:col-span-3">
          <div className="mb-3 lg:hidden">
            <label htmlFor="admin-mobile-module" className="block text-xs font-semibold text-slate-700">
              Select admin section
            </label>
            <select
              id="admin-mobile-module"
              value={activeModule}
              onChange={(e) => {
                setActiveModule(e.target.value as AdminModuleSlug);
                setSearchText("");
              }}
              className="field-control mt-1"
            >
              {visibleModules.map((mod) => (
                <option key={mod.slug} value={mod.slug}>
                  {mod.label}
                </option>
              ))}
            </select>
          </div>

          <nav
            aria-label="Admin Modules"
            className="hidden space-y-1 rounded-xl border border-[var(--border-stone)] bg-[var(--bg-surface)] p-3 lg:block"
          >
            {visibleModules.map((mod) => {
              const active = activeModule === mod.slug;
              return (
                <button
                  key={mod.slug}
                  type="button"
                  aria-current={active ? "page" : undefined}
                  onClick={() => {
                    setActiveModule(mod.slug);
                    setSearchText("");
                  }}
                  className={`flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-xs font-semibold transition ${
                    active
                      ? "bg-[var(--accent-forest)] text-white"
                      : "text-[var(--text-ink)] hover:bg-[var(--bg-stone)]"
                  }`}
                >
                  <span>{mod.label}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Main Active Module Workspace */}
        <section className="space-y-6 lg:col-span-9">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-stone)] pb-4">
            <div>
              <h2 className="font-editorial text-2xl font-bold text-[var(--text-ink)]">
                {visibleModules.find((m) => m.slug === activeModule)?.label}
              </h2>
              <p className="text-xs text-[var(--text-muted)]">
                {visibleModules.find((m) => m.slug === activeModule)?.description}
              </p>
            </div>
            <div className="flex items-center gap-2">
              {activeModule !== "overview" && activeModule !== "settings" ? (
                <input
                  type="search"
                  aria-label="Filter current module rows"
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  placeholder="Filter list..."
                  className="rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs"
                />
              ) : null}
              <button
                type="button"
                onClick={() => void loadModule(activeModule)}
                className="inline-flex items-center gap-1 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-semibold"
              >
                <RefreshCw size={13} className={loading ? "animate-spin" : ""} aria-hidden="true" />
                <span>Refresh</span>
              </button>
            </div>
          </div>

          {feedback ? (
            <div
              role="status"
              className="flex items-center gap-2 rounded-lg border border-[var(--accent-amber-border)] bg-[var(--accent-amber-bg)] px-4 py-3 text-xs font-medium text-[var(--text-ink)]"
            >
              <CheckCircle2 size={15} className="shrink-0 text-[var(--accent-forest)]" aria-hidden="true" />
              <span>{feedback}</span>
            </div>
          ) : null}

          {/* 1. OVERVIEW + SIMPLE QUICK JOB PUBLISHER */}
          {activeModule === "overview" ? (
            <div className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-4">
                  <p className="text-xs font-semibold text-emerald-900">Published vacancies</p>
                  <p className="font-editorial mt-1 text-3xl font-bold text-black">
                    {overview.counts.publishedVacancies}
                  </p>
                </div>
                <div className="rounded-lg border border-amber-200 bg-amber-50/70 p-4">
                  <p className="text-xs font-semibold text-amber-900">Pending submissions</p>
                  <p className="font-editorial mt-1 text-3xl font-bold text-[var(--accent-bronze)]">
                    {overview.counts.pendingSubmissions}
                  </p>
                </div>
                <div className="rounded-lg border border-sky-200 bg-sky-50/70 p-4">
                  <p className="text-xs font-semibold text-sky-900">Institutions</p>
                  <p className="font-editorial mt-1 text-3xl font-bold text-black">
                    {overview.counts.institutions}
                  </p>
                </div>
                <div className="rounded-lg border border-violet-200 bg-violet-50/70 p-4">
                  <p className="text-xs font-semibold text-violet-900">Registered users</p>
                  <p className="font-editorial mt-1 text-3xl font-bold text-black">
                    {overview.counts.users}
                  </p>
                </div>
              </div>

              {/* Quick Job Notification Publisher */}
              <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="font-editorial text-lg font-bold text-[var(--text-ink)]">
                      Quick post a job
                    </h3>
                    <p className="text-xs text-[var(--text-muted)]">
                      Select dropdowns and add essential details to publish straight to{" "}
                      <code>/careers/jobs</code>.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveModule("pages")}
                      className="inline-flex items-center gap-1 rounded-md bg-[var(--accent-forest)] px-3 py-1.5 text-xs font-semibold text-white hover:opacity-90"
                    >
                      <Palette size={13} aria-hidden="true" />
                      <span>Design, Video &amp; Audio Studio</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveModule("ads")}
                      className="inline-flex items-center gap-1 rounded-md border border-[var(--border-strong)] bg-white px-3 py-1.5 text-xs font-semibold text-[var(--text-ink)] hover:border-black"
                    >
                      <Video size={13} aria-hidden="true" />
                      <span>Videos, Audio &amp; Ads</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setQuickPostOpen((v) => !v)}
                      className="inline-flex items-center gap-1 rounded-md border border-[var(--border-strong)] bg-[var(--bg-stone)] px-3 py-1.5 text-xs font-semibold text-[var(--text-ink)]"
                    >
                      <Plus size={13} aria-hidden="true" />
                      <span>{quickPostOpen ? "Hide" : "Post job"}</span>
                    </button>
                  </div>
                </div>

                {quickPostOpen ? (
                  <form
                    key={quickPostKey}
                    className="mt-4 grid gap-4 border-t border-[var(--border-stone)] pt-4 sm:grid-cols-2"
                    onSubmit={async (e) => {
                      e.preventDefault();
                      const fd = new FormData(e.currentTarget);
                      const title = String(fd.get("title") || "").trim();
                      const details = String(fd.get("details") || "").trim();
                      const status = String(fd.get("status") || "published");
                      const summary = details.length > 260 ? `${details.slice(0, 257)}...` : details;

                      const ok = await mutateResource(
                        "vacancies",
                        "POST",
                        {
                          slug: toCleanSlug(title, true),
                          title,
                          institution_name_override:
                            String(fd.get("institution_name_override") || "").trim() || null,
                          category_id: String(fd.get("category_id")),
                          opportunity_type: String(fd.get("opportunity_type")),
                          workplace_type: String(fd.get("workplace_type")),
                          country: String(fd.get("country") || "").trim(),
                          city: String(fd.get("city") || "").trim() || null,
                          salary_text: String(fd.get("salary_text") || "").trim() || null,
                          deadline_at: String(fd.get("deadline_at") || "").trim() || null,
                          is_rolling_deadline: fd.get("is_rolling_deadline") === "on",
                          official_apply_url: String(fd.get("official_apply_url") || "").trim(),
                          summary,
                          description: details,
                          is_sponsored: false,
                          status,
                        },
                        status === "draft"
                          ? "Job saved as draft."
                          : "Job published live to /careers/jobs."
                      );
                      if (ok) {
                        setQuickPostKey((k) => k + 1);
                      }
                    }}
                  >
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold text-slate-700">
                        Job / opportunity title
                      </label>
                      <input
                        name="title"
                        required
                        minLength={4}
                        placeholder="Example: Assistant Curator or Conservation Fellow"
                        className="field-control mt-1"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700">
                        Institution / museum name
                      </label>
                      <input
                        name="institution_name_override"
                        placeholder="Example: National Museum, New Delhi"
                        className="field-control mt-1"
                      />
                    </div>

                    <CountryDropdownField label="Country" defaultValue="India" />

                    <div>
                      <label className="block text-xs font-semibold text-slate-700">
                        Sector / category
                      </label>
                      <select
                        name="category_id"
                        defaultValue={categories[0]?.id ?? ""}
                        required
                        className="field-control mt-1"
                      >
                        {categories.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700">
                          Type
                        </label>
                        <select name="opportunity_type" defaultValue="job" className="field-control mt-1">
                          {OPPORTUNITY_TYPES.map((o) => (
                            <option key={o.value} value={o.value}>
                              {o.shortLabel}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700">
                          Work mode
                        </label>
                        <select name="workplace_type" defaultValue="onsite" className="field-control mt-1">
                          {WORKPLACE_OPTIONS.map((w) => (
                            <option key={w.value} value={w.value}>
                              {w.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700">
                        Official apply URL
                      </label>
                      <input
                        name="official_apply_url"
                        type="url"
                        required
                        placeholder="https://official-institution-page.org/jobs"
                        className="field-control mt-1"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700">
                          Deadline date
                        </label>
                        <input name="deadline_at" type="date" className="field-control mt-1" />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700">
                          Action
                        </label>
                        <select name="status" defaultValue="published" className="field-control mt-1">
                          <option value="published">Publish live now</option>
                          <option value="draft">Save as draft</option>
                        </select>
                      </div>
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold text-slate-700">
                        Role details and eligibility (30+ characters)
                      </label>
                      <textarea
                        name="details"
                        rows={3}
                        required
                        minLength={30}
                        placeholder="Key responsibilities, qualifications, and application steps..."
                        className="field-control mt-1"
                      />
                    </div>

                    <details className="rounded-lg border border-black/[0.08] bg-slate-50 px-3.5 py-2.5 sm:col-span-2">
                      <summary className="flex cursor-pointer items-center justify-between text-xs font-semibold text-slate-700">
                        <span>Optional details (city, salary, rolling deadline)</span>
                        <ChevronDown size={14} aria-hidden="true" />
                      </summary>
                      <div className="mt-3 grid gap-3 sm:grid-cols-3">
                        <div>
                          <label className="block text-xs font-semibold text-slate-700">City</label>
                          <input name="city" placeholder="Optional" className="field-control mt-1" />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-700">
                            Salary / stipend
                          </label>
                          <input name="salary_text" placeholder="Optional" className="field-control mt-1" />
                        </div>
                        <div className="flex items-end pb-2">
                          <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-800">
                            <input type="checkbox" name="is_rolling_deadline" className="h-4 w-4" />
                            <span>Rolling deadline (no closing date)</span>
                          </label>
                        </div>
                      </div>
                    </details>

                    <div className="flex justify-end sm:col-span-2">
                      <button
                        type="submit"
                        className="inline-flex items-center gap-1.5 rounded-md bg-[var(--accent-forest)] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[var(--accent-forest-hover)]"
                      >
                        <Plus size={14} aria-hidden="true" />
                        <span>Apply now</span>
                      </button>
                    </div>
                  </form>
                ) : null}
              </div>

              <AdminTable
                id="overview-logs-cap"
                caption="Recent administrator activity logs"
                headers={["Action", "Entity", "Actor", "Timestamp"]}
              >
                {overview.recentLogs.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="text-center text-xs text-[var(--text-muted)]">
                      No administrative activity recorded yet.
                    </td>
                  </tr>
                ) : (
                  overview.recentLogs.map((log) => (
                    <tr key={log.id}>
                      <th scope="row">{log.action}</th>
                      <td data-label="Entity">{log.entity_type}</td>
                      <td data-label="Actor">{log.actor_email || "system"}</td>
                      <td data-label="Timestamp" className="font-mono-meta text-xs">
                        {log.created_at.slice(0, 16)}
                      </td>
                    </tr>
                  ))
                )}
              </AdminTable>
            </div>
          ) : null}

          {/* 2. VACANCIES (SIMPLIFIED WITH DROPDOWNS + COLLAPSIBLE EXTRAS) */}
          {activeModule === "vacancies" ? (
            <div className="space-y-4">
              <button
                type="button"
                onClick={() => {
                  setEditingVacancy(null);
                  setShowVacancyForm((v) => !v);
                }}
                className="inline-flex items-center gap-1.5 rounded-md bg-[var(--accent-forest)] px-4 py-2 text-xs font-semibold text-white"
              >
                <Plus size={14} aria-hidden="true" />
                <span>{showVacancyForm ? "Close form" : "Add new job listing"}</span>
              </button>

              {showVacancyForm ? (
                <form
                  key={editingVacancy?.id ?? "new"}
                  className="grid gap-4 rounded-xl border border-[var(--border-stone)] bg-[var(--bg-surface)] p-5 sm:grid-cols-2"
                  onSubmit={async (e) => {
                    e.preventDefault();
                    const fd = new FormData(e.currentTarget);
                    const title = String(fd.get("title") || "").trim();
                    const description = String(fd.get("description") || "").trim();
                    const rawSummary = String(fd.get("summary") || "").trim();
                    const summary =
                      rawSummary.length >= 15
                        ? rawSummary
                        : description.length > 260
                          ? `${description.slice(0, 257)}...`
                          : description;
                    const rawSlug = String(fd.get("slug") || "").trim();
                    const slug = rawSlug || editingVacancy?.slug || toCleanSlug(title, true);

                    const ok = await mutateResource(
                      "vacancies",
                      "POST",
                      {
                        id: editingVacancy?.id,
                        slug,
                        title,
                        institution_name_override:
                          String(fd.get("institution_name_override") || "").trim() || null,
                        category_id: String(fd.get("category_id")),
                        opportunity_type: String(fd.get("opportunity_type")),
                        workplace_type: String(fd.get("workplace_type")),
                        country: String(fd.get("country") || "").trim(),
                        city: String(fd.get("city") || "").trim() || null,
                        salary_text: String(fd.get("salary_text") || "").trim() || null,
                        deadline_at: String(fd.get("deadline_at") || "").trim() || null,
                        is_rolling_deadline: fd.get("is_rolling_deadline") === "on",
                        official_apply_url: String(fd.get("official_apply_url") || "").trim(),
                        summary,
                        description,
                        is_sponsored: fd.get("is_sponsored") === "on",
                        sponsor_label: fd.get("is_sponsored") === "on" ? "Sponsored Opportunity" : null,
                        status: String(fd.get("status")),
                      },
                      editingVacancy ? "Job listing updated." : "Job listing saved."
                    );
                    if (ok) {
                      setShowVacancyForm(false);
                      setEditingVacancy(null);
                    }
                  }}
                >
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">Title</label>
                    <input
                      name="title"
                      defaultValue={editingVacancy?.title ?? ""}
                      placeholder="Role or fellowship title"
                      required
                      minLength={4}
                      className="field-control mt-1"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      Institution / museum
                    </label>
                    <input
                      name="institution_name_override"
                      defaultValue={editingVacancy?.institution_name_override ?? ""}
                      placeholder="Organization name"
                      className="field-control mt-1"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700">Category</label>
                    <select
                      name="category_id"
                      defaultValue={editingVacancy?.category_id ?? categories[0]?.id ?? ""}
                      required
                      className="field-control mt-1"
                    >
                      {categories.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <CountryDropdownField
                    label="Country"
                    defaultValue={editingVacancy?.country ?? "India"}
                  />

                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      Opportunity type
                    </label>
                    <select
                      name="opportunity_type"
                      defaultValue={editingVacancy?.opportunity_type ?? "job"}
                      className="field-control mt-1"
                    >
                      {OPPORTUNITY_TYPES.map((o) => (
                        <option key={o.value} value={o.value}>
                          {o.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700">Work mode</label>
                    <select
                      name="workplace_type"
                      defaultValue={editingVacancy?.workplace_type ?? "onsite"}
                      className="field-control mt-1"
                    >
                      {WORKPLACE_OPTIONS.map((w) => (
                        <option key={w.value} value={w.value}>
                          {w.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      Official apply link
                    </label>
                    <input
                      name="official_apply_url"
                      type="url"
                      defaultValue={editingVacancy?.official_apply_url ?? ""}
                      placeholder="https://official-institution-url"
                      required
                      className="field-control mt-1"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700">
                        Deadline date
                      </label>
                      <input
                        name="deadline_at"
                        type="date"
                        defaultValue={editingVacancy?.deadline_at ?? ""}
                        className="field-control mt-1"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700">Status</label>
                      <select
                        name="status"
                        defaultValue={editingVacancy?.status ?? "published"}
                        className="field-control mt-1"
                      >
                        <option value="published">Published (live)</option>
                        <option value="draft">Draft (hidden)</option>
                        <option value="archived">Archived</option>
                      </select>
                    </div>
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-slate-700">
                      Full details (30+ characters — summary is generated automatically)
                    </label>
                    <textarea
                      name="description"
                      rows={4}
                      defaultValue={editingVacancy?.description ?? ""}
                      placeholder="Responsibilities, qualifications, and application details..."
                      required
                      minLength={30}
                      className="field-control mt-1"
                    />
                  </div>

                  <details className="rounded-lg border border-black/[0.08] bg-slate-50 px-4 py-3 sm:col-span-2">
                    <summary className="flex cursor-pointer items-center justify-between text-xs font-semibold text-slate-700">
                      <span>More optional fields (city, salary, custom URL slug, summary override)</span>
                      <ChevronDown size={14} aria-hidden="true" />
                    </summary>
                    <div className="mt-3 grid gap-3 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700">City</label>
                        <input
                          name="city"
                          defaultValue={editingVacancy?.city ?? ""}
                          placeholder="Optional"
                          className="field-control mt-1"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700">
                          Salary / stipend
                        </label>
                        <input
                          name="salary_text"
                          defaultValue={editingVacancy?.salary_text ?? ""}
                          placeholder="Optional"
                          className="field-control mt-1"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700">
                          URL slug (auto-created if left blank)
                        </label>
                        <input
                          name="slug"
                          defaultValue={editingVacancy?.slug ?? ""}
                          placeholder="auto-generated-from-title"
                          className="field-control mt-1"
                        />
                      </div>
                      <div className="flex flex-wrap items-center gap-4 pt-5 text-xs">
                        <label className="inline-flex items-center gap-1.5">
                          <input
                            type="checkbox"
                            name="is_rolling_deadline"
                            defaultChecked={editingVacancy?.is_rolling_deadline}
                          />
                          <span>Rolling deadline</span>
                        </label>
                        <label className="inline-flex items-center gap-1.5">
                          <input
                            type="checkbox"
                            name="is_sponsored"
                            defaultChecked={editingVacancy?.is_sponsored}
                          />
                          <span>Sponsored label</span>
                        </label>
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block text-xs font-semibold text-slate-700">
                          Custom short summary (optional)
                        </label>
                        <textarea
                          name="summary"
                          rows={2}
                          defaultValue={editingVacancy?.summary ?? ""}
                          placeholder="Leave blank to auto-fill from full details"
                          className="field-control mt-1"
                        />
                      </div>
                    </div>
                  </details>

                  <button
                    type="submit"
                    className="rounded-md bg-[var(--accent-forest)] px-5 py-2.5 text-xs font-semibold text-white sm:col-span-2"
                  >
                    Apply now
                  </button>
                </form>
              ) : null}

              <AdminTable
                id="vacancies-table"
                caption="Vacancies management table"
                headers={["Title", "Type", "Country", "Status", "Deadline", "Actions"]}
              >
                {vacancies
                  .filter((v) => !q || v.title.toLowerCase().includes(q) || v.country.toLowerCase().includes(q))
                  .map((v) => (
                    <tr key={v.id}>
                      <th scope="row">{v.title}</th>
                      <td data-label="Type">{v.opportunity_type}</td>
                      <td data-label="Country">{v.country}</td>
                      <td data-label="Status">{v.status}</td>
                      <td data-label="Deadline">{v.is_rolling_deadline ? "Rolling" : v.deadline_at || "—"}</td>
                      <td data-label="Actions" className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingVacancy(v);
                            setShowVacancyForm(true);
                          }}
                          className="text-xs font-semibold text-[var(--accent-forest)] hover:underline"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => void mutateResource("vacancies", "DELETE", { id: v.id }, "Vacancy deleted.")}
                          className="text-xs text-[#912018] hover:underline"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
              </AdminTable>
            </div>
          ) : null}

          {/* 3. EMPLOYER SUBMISSIONS */}
          {activeModule === "submissions" ? (
            <AdminTable
              id="submissions-table"
              caption="Employer submission moderation queue"
              headers={["Role Title", "Organisation", "Country", "Status", "Moderation"]}
            >
              {submissions
                .filter((s) => !q || s.title.toLowerCase().includes(q) || s.organisation_name.toLowerCase().includes(q))
                .map((sub) => (
                  <tr key={sub.id}>
                    <th scope="row">
                      <div>{sub.title}</div>
                      <a href={sub.official_apply_url} target="_blank" rel="noopener noreferrer" className="text-[11px] font-normal text-[var(--accent-forest)] underline">
                        Inspect official URL
                      </a>
                    </th>
                    <td data-label="Organisation">{sub.organisation_name}</td>
                    <td data-label="Country">{sub.country}</td>
                    <td data-label="Status">{sub.status}</td>
                    <td data-label="Moderation" className="flex flex-wrap gap-2">
                      {sub.status !== "approved" ? (
                        <button
                          type="button"
                          onClick={() =>
                            void mutateResource(
                              "submissions",
                              "POST",
                              { id: sub.id, decision: "approve", publish_immediately: true },
                              "Submission approved and published."
                            )
                          }
                          className="rounded bg-[var(--accent-forest)] px-2.5 py-1 text-xs font-semibold text-white"
                        >
                          Approve &amp; Publish
                        </button>
                      ) : null}
                      {sub.status !== "rejected" ? (
                        <button
                          type="button"
                          onClick={() =>
                            void mutateResource(
                              "submissions",
                              "POST",
                              { id: sub.id, decision: "reject", reviewer_notes: "Did not meet verification criteria." },
                              "Submission rejected."
                            )
                          }
                          className="rounded border border-[#e4b4b0] px-2.5 py-1 text-xs font-semibold text-[#912018]"
                        >
                          Reject
                        </button>
                      ) : null}
                    </td>
                  </tr>
                ))}
            </AdminTable>
          ) : null}

          {/* 4. INSTITUTIONS (3 SIMPLE FIELDS + COUNTRY DROPDOWN) */}
          {activeModule === "institutions" ? (
            <div className="space-y-4">
              <form
                className="grid gap-3 rounded-xl border border-[var(--border-stone)] bg-[var(--bg-surface)] p-4 sm:grid-cols-3"
                onSubmit={async (e) => {
                  e.preventDefault();
                  const fd = new FormData(e.currentTarget);
                  const name = String(fd.get("name") || "").trim();
                  const ok = await mutateResource(
                    "institutions",
                    "POST",
                    {
                      name,
                      slug: toCleanSlug(name, true),
                      institution_type: String(fd.get("institution_type")),
                      country: String(fd.get("country") || "India"),
                      is_verified: true,
                    },
                    "Institution saved."
                  );
                  if (ok) e.currentTarget.reset();
                }}
              >
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Institution name
                  </label>
                  <input
                    name="name"
                    placeholder="Example: Kerala Folklore Museum"
                    required
                    className="field-control mt-1"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Type</label>
                  <select name="institution_type" className="field-control mt-1">
                    <option value="museum">Museum</option>
                    <option value="university">University</option>
                    <option value="conservation_lab">Conservation lab</option>
                    <option value="archive">Archive</option>
                    <option value="library">Library</option>
                    <option value="heritage_foundation">Heritage foundation</option>
                    <option value="research_institute">Research institute</option>
                  </select>
                </div>
                <div className="flex items-end gap-2">
                  <div className="flex-1">
                    <CountryDropdownField label="Country" defaultValue="India" />
                  </div>
                  <button
                    type="submit"
                    className="h-[42px] shrink-0 rounded-md bg-[var(--accent-forest)] px-4 text-xs font-semibold text-white"
                  >
                    Apply now
                  </button>
                </div>
              </form>

              <AdminTable id="institutions-table" caption="Managed institutions" headers={["Name", "Type", "Country", "Status", "Actions"]}>
                {institutions
                  .filter((i) => !q || i.name.toLowerCase().includes(q))
                  .map((inst) => (
                    <tr key={inst.id}>
                      <th scope="row">{inst.name}</th>
                      <td data-label="Type">{inst.institution_type}</td>
                      <td data-label="Country">{inst.country}</td>
                      <td data-label="Status">{inst.is_verified ? "Approved" : "Pending"}</td>
                      <td data-label="Actions">
                        <button
                          type="button"
                          onClick={() => void mutateResource("institutions", "DELETE", { id: inst.id }, "Institution removed.")}
                          className="text-xs text-[#912018] hover:underline"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
              </AdminTable>
            </div>
          ) : null}

          {/* 5. USERS (No self-role changes; Super Admin only) */}
          {activeModule === "users" ? (
            <AdminTable
              id="users-table"
              caption="Registered users and role governance"
              headers={["Email", "Name", "Role", "Status", "Role Control"]}
            >
              {users
                .filter((u) => !q || u.email.toLowerCase().includes(q))
                .map((u) => {
                  const canEditRole = canChangeUserRole(currentUser.id, u.id, currentUser.role);
                  return (
                    <tr key={u.id}>
                      <th scope="row">{u.email}</th>
                      <td data-label="Name">{u.full_name || "—"}</td>
                      <td data-label="Role">{u.role}</td>
                      <td data-label="Status">{u.is_active ? "Active" : "Suspended"}</td>
                      <td data-label="Role Control">
                        {canEditRole ? (
                          <select
                            aria-label={`Change role for ${u.email}`}
                            value={u.role}
                            onChange={(e) =>
                              void mutateResource(
                                "users",
                                "POST",
                                { id: u.id, role: e.target.value, is_active: u.is_active },
                                `Updated role for ${u.email}.`
                              )
                            }
                            className="rounded border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2 py-1 text-xs"
                          >
                            <option value="candidate">Candidate</option>
                            <option value="employer">Employer</option>
                            <option value="moderator">Moderator</option>
                            <option value="admin">Admin</option>
                            <option value="super_admin">Super Admin</option>
                          </select>
                        ) : (
                          <span className="text-xs text-[var(--text-muted)]">
                            {u.id === currentUser.id ? "Self-change locked" : "Super Admin only"}
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
            </AdminTable>
          ) : null}

          {/* 6. CATEGORIES */}
          {activeModule === "categories" ? (
            <AdminTable id="categories-table" caption="Career categories" headers={["Name", "Slug", "Order", "Active"]}>
              {categories.map((c) => (
                <tr key={c.id}>
                  <th scope="row">{c.name}</th>
                  <td data-label="Slug" className="font-mono-meta text-xs">{c.slug}</td>
                  <td data-label="Order">{c.sort_order}</td>
                  <td data-label="Active">
                    <button
                      type="button"
                      onClick={() =>
                        void mutateResource(
                          "categories",
                          "POST",
                          {
                            id: c.id,
                            slug: c.slug,
                            name: c.name,
                            description: c.description,
                            sort_order: c.sort_order,
                            is_active: !c.is_active,
                          },
                          "Category visibility updated."
                        )
                      }
                      className="text-xs font-semibold text-[var(--accent-forest)] underline"
                    >
                      {c.is_active ? "Active" : "Disabled"}
                    </button>
                  </td>
                </tr>
              ))}
            </AdminTable>
          ) : null}

          {/* 7. CV & LETTER TEMPLATES */}
          {activeModule === "templates" ? (
            <AdminTable id="templates-table" caption="CV and Letter templates" headers={["Template", "Kind", "Variant", "Tier", "Toggle"]}>
              {templates.map((t) => (
                <tr key={String(t.id)}>
                  <th scope="row">{String(t.name)}</th>
                  <td data-label="Kind">{String(t.builder_kind)}</td>
                  <td data-label="Variant" className="font-mono-meta text-xs">{String(t.variant)}</td>
                  <td data-label="Tier">{t.is_premium ? `Premium ($${String(t.price_usd)})` : "Free"}</td>
                  <td data-label="Toggle">
                    <button
                      type="button"
                      onClick={() =>
                        void mutateResource(
                          "templates",
                          "POST",
                          {
                            id: t.id,
                            slug: t.slug,
                            name: t.name,
                            builder_kind: t.builder_kind,
                            variant: t.variant,
                            description: t.description,
                            is_premium: !Boolean(t.is_premium),
                            price_usd: Boolean(t.is_premium) ? 0 : 9,
                            price_inr: Boolean(t.is_premium) ? 0 : 499,
                            is_active: Boolean(t.is_active),
                          },
                          "Template tier updated."
                        )
                      }
                      className="text-xs font-semibold text-[var(--accent-forest)] underline"
                    >
                      Switch tier
                    </button>
                  </td>
                </tr>
              ))}
            </AdminTable>
          ) : null}

          {/* 8. ADVERTISEMENTS */}
          {activeModule === "ads" ? (
            <div className="space-y-4">
              <form
                className="grid gap-3 rounded-xl border border-[var(--border-stone)] bg-[var(--bg-surface)] p-4 sm:grid-cols-2"
                onSubmit={async (e) => {
                  e.preventDefault();
                  const fd = new FormData(e.currentTarget);
                  const ok = await mutateResource(
                    "ads",
                    "POST",
                    {
                      title: String(fd.get("title")),
                      placement: String(fd.get("placement")),
                      network: String(fd.get("network")),
                      sponsor_name: String(fd.get("sponsor_name") || "") || null,
                      image_url: adImageUrlInput.trim() || String(fd.get("image_url") || "") || null,
                      video_url: adVideoUrlInput.trim() || String(fd.get("video_url") || "") || null,
                      target_url: String(fd.get("target_url") || "") || null,
                      adsense_slot_id: String(fd.get("adsense_slot_id") || "") || null,
                      disclosure_label: "Sponsored Advertisement",
                      is_active: true,
                    },
                    "Advertisement saved."
                  );
                  if (ok) {
                    setAdImageUrlInput("");
                    setAdVideoUrlInput("");
                    e.currentTarget.reset();
                  }
                }}
              >
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Campaign title</label>
                  <input name="title" placeholder="Title" required className="field-control mt-1" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Placement</label>
                  <select name="placement" className="field-control mt-1">
                    <option value="home_inline">Homepage inline banner</option>
                    <option value="trending_video">Trending video slot</option>
                    <option value="careers_top_banner">Careers top banner</option>
                    <option value="jobs_sidebar">Jobs sidebar</option>
                    <option value="jobs_in_feed">Jobs in-feed</option>
                    <option value="resources_inline">Resources inline</option>
                    <option value="builder_footer">Builder footer</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Ad type</label>
                  <select name="network" className="field-control mt-1">
                    <option value="direct">Direct photo / video sponsor</option>
                    <option value="institutional_partner">Institutional partner media</option>
                    <option value="adsense">Google AdSense</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Destination link</label>
                  <input name="target_url" type="url" placeholder="https://partner.org" className="field-control mt-1" />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Upload banner image or thumbnail (JPG/PNG/WebP)
                  </label>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/avif"
                    disabled={uploadingAdImage}
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      setUploadingAdImage(true);
                      startTopLoading();
                      try {
                        const uploadBody = new FormData();
                        uploadBody.append("file", file);
                        const res = await fetch("/api/admin/upload", {
                          method: "POST",
                          body: uploadBody,
                        });
                        const json = await res.json();
                        if (!res.ok) {
                          const msg = json.error || "Ad image upload failed.";
                          setFeedback(msg);
                          notifyFeedback(msg, "error");
                          return;
                        }
                        setAdImageUrlInput(json.publicUrl);
                        notifyFeedback("Banner thumbnail uploaded.", "success");
                      } catch {
                        notifyFeedback("Network error uploading banner image.", "error");
                      } finally {
                        doneTopLoading();
                        setUploadingAdImage(false);
                      }
                    }}
                    className="field-control mt-1 text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Banner / Thumbnail image URL
                  </label>
                  <input
                    name="image_url"
                    type="url"
                    value={adImageUrlInput}
                    onChange={(e) => setAdImageUrlInput(e.target.value)}
                    placeholder="https://... (auto-filled after upload)"
                    className="field-control mt-1"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Upload video file (MP4/WebM)
                  </label>
                  <input
                    type="file"
                    accept="video/mp4,video/webm,video/quicktime"
                    disabled={uploadingAdVideo}
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      setUploadingAdVideo(true);
                      startTopLoading();
                      try {
                        const uploadBody = new FormData();
                        uploadBody.append("file", file);
                        const res = await fetch("/api/admin/upload", {
                          method: "POST",
                          body: uploadBody,
                        });
                        const json = await res.json();
                        if (!res.ok) {
                          const msg = json.error || "Video upload failed.";
                          setFeedback(msg);
                          notifyFeedback(msg, "error");
                          return;
                        }
                        setAdVideoUrlInput(json.publicUrl);
                        notifyFeedback("Video uploaded cleanly.", "success");
                      } catch {
                        notifyFeedback("Network error uploading video.", "error");
                      } finally {
                        doneTopLoading();
                        setUploadingAdVideo(false);
                      }
                    }}
                    className="field-control mt-1 text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Video URL (YouTube, YouTube Shorts, Vimeo, or MP4)
                  </label>
                  <input
                    name="video_url"
                    type="url"
                    value={adVideoUrlInput}
                    onChange={(e) => setAdVideoUrlInput(e.target.value)}
                    placeholder="https://www.youtube.com/watch?v=... or uploaded MP4"
                    className="field-control mt-1"
                  />
                </div>

                <details className="rounded-lg border border-black/[0.08] bg-slate-50 px-3.5 py-2.5 sm:col-span-2">
                  <summary className="flex cursor-pointer items-center justify-between text-xs font-semibold text-slate-700">
                    <span>Optional sponsor name &amp; Google AdSense slot ID</span>
                    <ChevronDown size={14} aria-hidden="true" />
                  </summary>
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    <input name="sponsor_name" placeholder="Sponsor name" className="field-control" />
                    <input name="adsense_slot_id" placeholder="AdSense slot ID" className="field-control" />
                  </div>
                </details>

                <div className="flex justify-end sm:col-span-2">
                  <button type="submit" className="rounded-md bg-[var(--accent-forest)] px-4 py-2 text-xs font-semibold text-white">
                    Apply now
                  </button>
                </div>
              </form>

              <AdminTable id="ads-table" caption="Advertisements" headers={["Title", "Placement", "Network", "Status", "Action"]}>
                {ads.map((a) => (
                  <tr key={String(a.id)}>
                    <th scope="row">{String(a.title)}</th>
                    <td data-label="Placement">{String(a.placement)}</td>
                    <td data-label="Network">{String(a.network)}</td>
                    <td data-label="Status">{a.is_active ? "Active" : "Paused"}</td>
                    <td data-label="Action">
                      <button type="button" onClick={() => void mutateResource("ads", "DELETE", { id: a.id }, "Ad deleted.")} className="text-xs text-[#912018]">
                        <Trash2 size={14} aria-hidden="true" />
                      </button>
                    </td>
                  </tr>
                ))}
              </AdminTable>
            </div>
          ) : null}

          {/* 9. AFFILIATE LINKS (AUTO-SLUG + DROPDOWN CATEGORY) */}
          {activeModule === "affiliates" ? (
            <div className="space-y-4">
              <form
                className="grid gap-3 rounded-xl border border-[var(--border-stone)] bg-[var(--bg-surface)] p-4 sm:grid-cols-2"
                onSubmit={async (e) => {
                  e.preventDefault();
                  const fd = new FormData(e.currentTarget);
                  const title = String(fd.get("title") || "").trim();
                  const ok = await mutateResource(
                    "affiliates",
                    "POST",
                    {
                      slug: toCleanSlug(title, true),
                      title,
                      partner_name: String(fd.get("partner_name")),
                      category: String(fd.get("category")),
                      destination_url: String(fd.get("destination_url")),
                      disclosure_text: "Affiliate Link — supports akhiltj.in at no extra cost.",
                      is_active: true,
                    },
                    "Affiliate link saved."
                  );
                  if (ok) e.currentTarget.reset();
                }}
              >
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Title</label>
                  <input name="title" placeholder="Resource title" required className="field-control mt-1" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Partner name</label>
                  <input name="partner_name" placeholder="Example: Bookshop" required className="field-control mt-1" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Category</label>
                  <select name="category" className="field-control mt-1">
                    {AFFILIATE_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Affiliate link URL</label>
                  <input name="destination_url" type="url" placeholder="https://partner.example/ref" required className="field-control mt-1" />
                </div>
                <div className="flex justify-end sm:col-span-2">
                  <button type="submit" className="rounded-md bg-[var(--accent-forest)] px-4 py-2 text-xs font-semibold text-white">
                    Apply now
                  </button>
                </div>
              </form>

              <AdminTable id="affiliates-table" caption="Affiliate links" headers={["Title", "Partner", "Clicks", "Active", "Delete"]}>
                {affiliates.map((af) => (
                  <tr key={String(af.id)}>
                    <th scope="row">{String(af.title)}</th>
                    <td data-label="Partner">{String(af.partner_name)}</td>
                    <td data-label="Clicks">{String(af.clicks ?? 0)}</td>
                    <td data-label="Active">{af.is_active ? "Active" : "Paused"}</td>
                    <td data-label="Delete">
                      <button type="button" onClick={() => void mutateResource("affiliates", "DELETE", { id: af.id }, "Affiliate link deleted.")} className="text-xs text-[#912018]">
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </AdminTable>
            </div>
          ) : null}

          {/* 10. SPONSORED VACANCIES */}
          {activeModule === "sponsored" ? (
            <AdminTable id="sponsored-table" caption="Sponsored vacancies" headers={["Package", "Badge", "Amount", "Payment", "Active"]}>
              {sponsored.map((s) => (
                <tr key={String(s.id)}>
                  <th scope="row">{String(s.package_name)}</th>
                  <td data-label="Badge">{String(s.disclosure_badge)}</td>
                  <td data-label="Amount">{`${String(s.currency)} ${(Number(s.amount_cents || 0) / 100).toFixed(2)}`}</td>
                  <td data-label="Payment">{String(s.payment_status)}</td>
                  <td data-label="Active">{s.is_active ? "Active" : "Inactive"}</td>
                </tr>
              ))}
            </AdminTable>
          ) : null}

          {/* 11. DESIGN, VIDEO, AUDIO & PORTFOLIO STUDIO */}
          {activeModule === "pages" ? (
            <div className="space-y-6">
              {/* Live Website Design, Video & Audio Studio */}
              <form
                className="space-y-5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-5"
                onSubmit={async (e) => {
                  e.preventDefault();
                  const ok = await mutateResource(
                    "pages",
                    "POST",
                    { action: "save_studio", ...studioConfig },
                    "Website design, video & audio updated live."
                  );
                  if (ok) {
                    router.refresh();
                  }
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-stone)] pb-3">
                  <div>
                    <h3 className="font-editorial text-lg font-bold">
                      Website Design, Video &amp; Audio Studio
                    </h3>
                    <p className="text-xs text-[var(--text-muted)]">
                      Redesign theme colors, hero text, visible sections, featured video, and homepage audio directly.
                    </p>
                  </div>
                  <button
                    type="submit"
                    className="rounded-md bg-[var(--accent-forest)] px-4 py-2 text-xs font-semibold text-white hover:opacity-90"
                  >
                    Save design &amp; media
                  </button>
                </div>

                {/* Theme & Hero Identity */}
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      Website design theme
                    </label>
                    <select
                      value={studioConfig.theme}
                      onChange={(e) =>
                        setStudioConfig((prev) => ({
                          ...prev,
                          theme: e.target.value as StudioThemeId,
                        }))
                      }
                      className="field-control mt-1"
                    >
                      <option value="higgsfield_dark">Higgsfield Studio Dark (Black + Lime)</option>
                      <option value="editorial_light">Museum Editorial Light (Ivory + Teal)</option>
                      <option value="charcoal_gold">Warm Charcoal + Museum Gold</option>
                      <option value="midnight_indigo">Midnight Indigo + Cyan</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      Primary accent color
                    </label>
                    <div className="mt-1 flex items-center gap-2">
                      <input
                        type="color"
                        value={studioConfig.accentColor}
                        onChange={(e) =>
                          setStudioConfig((prev) => ({ ...prev, accentColor: e.target.value }))
                        }
                        className="h-11 w-14 shrink-0 cursor-pointer rounded-md border border-slate-300 bg-white p-1"
                      />
                      <input
                        type="text"
                        value={studioConfig.accentColor}
                        onChange={(e) =>
                          setStudioConfig((prev) => ({ ...prev, accentColor: e.target.value }))
                        }
                        className="field-control font-mono-meta text-xs"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700">Hero title</label>
                    <input
                      value={studioConfig.heroTitle}
                      onChange={(e) =>
                        setStudioConfig((prev) => ({ ...prev, heroTitle: e.target.value }))
                      }
                      className="field-control mt-1"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      Hero subtitle
                    </label>
                    <input
                      value={studioConfig.heroSubtitle}
                      onChange={(e) =>
                        setStudioConfig((prev) => ({ ...prev, heroSubtitle: e.target.value }))
                      }
                      className="field-control mt-1"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-slate-700">
                      Hero description
                    </label>
                    <textarea
                      rows={2}
                      value={studioConfig.heroDescription}
                      onChange={(e) =>
                        setStudioConfig((prev) => ({ ...prev, heroDescription: e.target.value }))
                      }
                      className="field-control mt-1"
                    />
                  </div>
                </div>

                {/* Homepage Section Toggles */}
                <div className="rounded-lg border border-black/[0.08] bg-slate-50 p-3.5">
                  <p className="mb-2 text-xs font-semibold text-slate-700">
                    Visible homepage sections
                  </p>
                  <div className="flex flex-wrap gap-4 text-xs font-medium text-slate-800">
                    <label className="inline-flex items-center gap-1.5">
                      <input
                        type="checkbox"
                        checked={studioConfig.showPortfolioSection}
                        onChange={(e) =>
                          setStudioConfig((prev) => ({
                            ...prev,
                            showPortfolioSection: e.target.checked,
                          }))
                        }
                      />
                      <span>Selected portfolio</span>
                    </label>
                    <label className="inline-flex items-center gap-1.5">
                      <input
                        type="checkbox"
                        checked={studioConfig.showJobsPreviewSection}
                        onChange={(e) =>
                          setStudioConfig((prev) => ({
                            ...prev,
                            showJobsPreviewSection: e.target.checked,
                          }))
                        }
                      />
                      <span>Heritage job listings</span>
                    </label>
                    <label className="inline-flex items-center gap-1.5">
                      <input
                        type="checkbox"
                        checked={studioConfig.showVideoSection}
                        onChange={(e) =>
                          setStudioConfig((prev) => ({
                            ...prev,
                            showVideoSection: e.target.checked,
                          }))
                        }
                      />
                      <span>Featured video</span>
                    </label>
                    <label className="inline-flex items-center gap-1.5">
                      <input
                        type="checkbox"
                        checked={studioConfig.showAudioSection}
                        onChange={(e) =>
                          setStudioConfig((prev) => ({
                            ...prev,
                            showAudioSection: e.target.checked,
                          }))
                        }
                      />
                      <span>Featured audio</span>
                    </label>
                    <label className="inline-flex items-center gap-1.5">
                      <input
                        type="checkbox"
                        checked={studioConfig.showContactSection}
                        onChange={(e) =>
                          setStudioConfig((prev) => ({
                            ...prev,
                            showContactSection: e.target.checked,
                          }))
                        }
                      />
                      <span>Contact section</span>
                    </label>
                  </div>
                </div>

                {/* Featured Video Studio */}
                <div className="grid gap-3 rounded-lg border border-black/[0.08] p-4 sm:grid-cols-2">
                  <div className="flex items-center gap-2 sm:col-span-2">
                    <Video size={15} className="text-[var(--accent-forest)]" aria-hidden="true" />
                    <p className="text-xs font-bold uppercase tracking-wide text-slate-800">
                      Featured homepage video (YouTube, Vimeo, or upload MP4/WebM)
                    </p>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700">Video title</label>
                    <input
                      value={studioConfig.featuredVideoTitle}
                      onChange={(e) =>
                        setStudioConfig((prev) => ({ ...prev, featuredVideoTitle: e.target.value }))
                      }
                      placeholder="Example: Vazhachal exhibition walkthrough"
                      className="field-control mt-1"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      Upload video file (MP4/WebM)
                    </label>
                    <input
                      type="file"
                      accept="video/mp4,video/webm,video/quicktime"
                      disabled={uploadingStudioMedia === "video"}
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        setUploadingStudioMedia("video");
                        startTopLoading();
                        try {
                          const fd = new FormData();
                          fd.append("file", file);
                          const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
                          const json = (await res.json()) as { url?: string; error?: string };
                          if (!res.ok || !json.url) {
                            notifyFeedback(json.error || "Video upload failed.", "error");
                            return;
                          }
                          setStudioConfig((prev) => ({ ...prev, featuredVideoUrl: json.url! }));
                          notifyFeedback("Video uploaded. Click Save design & media.", "success");
                        } catch {
                          notifyFeedback("Network error uploading video.", "error");
                        } finally {
                          doneTopLoading();
                          setUploadingStudioMedia(null);
                        }
                      }}
                      className="field-control mt-1 text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      Video URL (YouTube / Vimeo / uploaded MP4)
                    </label>
                    <input
                      type="url"
                      value={studioConfig.featuredVideoUrl}
                      onChange={(e) =>
                        setStudioConfig((prev) => ({ ...prev, featuredVideoUrl: e.target.value }))
                      }
                      placeholder="https://youtube.com/watch?v=... or uploaded MP4"
                      className="field-control mt-1"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      Upload thumbnail image (optional)
                    </label>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp,image/avif"
                      disabled={uploadingStudioMedia === "thumb"}
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        setUploadingStudioMedia("thumb");
                        startTopLoading();
                        try {
                          const fd = new FormData();
                          fd.append("file", file);
                          const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
                          const json = (await res.json()) as { url?: string; error?: string };
                          if (!res.ok || !json.url) {
                            notifyFeedback(json.error || "Thumbnail upload failed.", "error");
                            return;
                          }
                          setStudioConfig((prev) => ({
                            ...prev,
                            featuredVideoThumbnail: json.url!,
                          }));
                          notifyFeedback("Thumbnail uploaded.", "success");
                        } catch {
                          notifyFeedback("Network error uploading thumbnail.", "error");
                        } finally {
                          doneTopLoading();
                          setUploadingStudioMedia(null);
                        }
                      }}
                      className="field-control mt-1 text-xs"
                    />
                  </div>
                </div>

                {/* Featured Audio / Music Studio */}
                <div className="grid gap-3 rounded-lg border border-black/[0.08] p-4 sm:grid-cols-2">
                  <div className="flex items-center gap-2 sm:col-span-2">
                    <Music2 size={15} className="text-[var(--accent-forest)]" aria-hidden="true" />
                    <p className="text-xs font-bold uppercase tracking-wide text-slate-800">
                      Featured homepage audio / music (Upload MP3/WAV/OGG or choose free web music)
                    </p>
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-slate-700">
                      Quick-pick copyright-free music from Wikimedia Commons (50 tracks)
                    </label>
                    <select
                      value=""
                      onChange={(e) => {
                        const id = Number.parseInt(e.target.value, 10);
                        const track = WEB_HERITAGE_MUSIC_50.find((t) => t.id === id);
                        if (!track) return;
                        setStudioConfig((prev) => ({
                          ...prev,
                          featuredAudioTitle: track.title,
                          featuredAudioUrl: track.audioUrl,
                          featuredAudioLicense: `${track.license} — ${track.attribution}`,
                        }));
                      }}
                      className="field-control mt-1"
                    >
                      <option value="">-- Choose a royalty-free track to auto-fill --</option>
                      {WEB_HERITAGE_MUSIC_50.map((t) => (
                        <option key={t.id} value={String(t.id)}>
                          {t.id}. {t.title} ({t.license})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700">Audio title</label>
                    <input
                      value={studioConfig.featuredAudioTitle}
                      onChange={(e) =>
                        setStudioConfig((prev) => ({ ...prev, featuredAudioTitle: e.target.value }))
                      }
                      placeholder="Track or recording title"
                      className="field-control mt-1"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      Upload audio file (MP3/WAV/OGG/M4A)
                    </label>
                    <input
                      type="file"
                      accept="audio/mpeg,audio/mp3,audio/wav,audio/ogg,audio/mp4,audio/aac,audio/x-m4a"
                      disabled={uploadingStudioMedia === "audio"}
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        setUploadingStudioMedia("audio");
                        startTopLoading();
                        try {
                          const fd = new FormData();
                          fd.append("file", file);
                          const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
                          const json = (await res.json()) as { url?: string; error?: string };
                          if (!res.ok || !json.url) {
                            notifyFeedback(json.error || "Audio upload failed.", "error");
                            return;
                          }
                          setStudioConfig((prev) => ({
                            ...prev,
                            featuredAudioUrl: json.url!,
                            featuredAudioLicense: "Owner upload",
                          }));
                          notifyFeedback("Audio uploaded. Click Save design & media.", "success");
                        } catch {
                          notifyFeedback("Network error uploading audio.", "error");
                        } finally {
                          doneTopLoading();
                          setUploadingStudioMedia(null);
                        }
                      }}
                      className="field-control mt-1 text-xs"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-slate-700">
                      Audio file URL
                    </label>
                    <div className="mt-1 flex gap-2">
                      <input
                        type="url"
                        value={studioConfig.featuredAudioUrl}
                        onChange={(e) =>
                          setStudioConfig((prev) => ({ ...prev, featuredAudioUrl: e.target.value }))
                        }
                        placeholder="https://... (leave empty to hide audio player)"
                        className="field-control"
                      />
                      {studioConfig.featuredAudioUrl ? (
                        <button
                          type="button"
                          onClick={() =>
                            setStudioConfig((prev) => ({
                              ...prev,
                              featuredAudioTitle: "",
                              featuredAudioUrl: "",
                              featuredAudioLicense: "",
                            }))
                          }
                          className="shrink-0 rounded-md border border-slate-300 px-3 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                        >
                          Clear
                        </button>
                      ) : null}
                    </div>
                  </div>
                </div>
              </form>

              {/* Portfolio Photos Upload & Manager (Museums, Exhibitions, Conservation, Photography) */}
              <div className="space-y-4 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-5">
                <div>
                  <h3 className="font-editorial text-lg font-bold">
                    Portfolio photos (Museum works and photography)
                  </h3>
                  <p className="text-xs text-[var(--text-muted)]">
                    Select a portfolio section, upload a photo file or paste URL, and click Apply now.
                  </p>
                </div>

                <form
                  className="grid gap-3 sm:grid-cols-2"
                  onSubmit={async (e) => {
                    e.preventDefault();
                    const fd = new FormData(e.currentTarget);
                    const ok = await mutateResource(
                      "pages",
                      "POST",
                      {
                        action: "add_photo",
                        section: String(fd.get("section") || "photography"),
                        title: String(fd.get("title") || "").trim(),
                        location: String(fd.get("location") || "").trim(),
                        caption: String(fd.get("caption") || "").trim(),
                        imageUrl: photoUrlInput.trim(),
                      },
                      "Photo added to portfolio."
                    );
                    if (ok) {
                      setPhotoUrlInput("");
                      e.currentTarget.reset();
                    }
                  }}
                >
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      Portfolio section
                    </label>
                    <select name="section" defaultValue="photography" className="field-control mt-1">
                      <option value="photography">Photography series</option>
                      <option value="exhibitions">Exhibitions &amp; museum works</option>
                      <option value="vazhachal">Vazhachal Forest Museum</option>
                      <option value="assf">ASSF art conservation</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      Photo title
                    </label>
                    <input
                      name="title"
                      required
                      minLength={2}
                      placeholder="Example: Palm-leaf foliation study"
                      className="field-control mt-1"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      Upload photo file (JPG/PNG/WebP)
                    </label>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp,image/avif"
                      disabled={uploadingPhoto}
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        setUploadingPhoto(true);
                        startTopLoading();
                        try {
                          const uploadBody = new FormData();
                          uploadBody.append("file", file);
                          const res = await fetch("/api/admin/upload", {
                            method: "POST",
                            body: uploadBody,
                          });
                          const json = (await res.json()) as { url?: string; error?: string };
                          if (!res.ok || !json.url) {
                            notifyFeedback(json.error || "Upload failed.", "error");
                            return;
                          }
                          setPhotoUrlInput(json.url);
                          notifyFeedback("Photo uploaded cleanly. Click Apply now to save.", "success");
                        } catch {
                          notifyFeedback("Network error uploading photo.", "error");
                        } finally {
                          doneTopLoading();
                          setUploadingPhoto(false);
                        }
                      }}
                      className="field-control mt-1 text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      Image URL {uploadingPhoto ? "(Uploading...)" : ""}
                    </label>
                    <input
                      name="imageUrl"
                      type="url"
                      required
                      value={photoUrlInput}
                      onChange={(e) => setPhotoUrlInput(e.target.value)}
                      placeholder="Auto-filled on upload or paste https://..."
                      className="field-control mt-1"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      Location (optional)
                    </label>
                    <input
                      name="location"
                      placeholder="Example: Thrissur, Kerala"
                      className="field-control mt-1"
                    />
                  </div>

                  <div className="flex items-end gap-2">
                    <div className="flex-1">
                      <label className="block text-xs font-semibold text-slate-700">
                        Short caption (optional)
                      </label>
                      <input
                        name="caption"
                        placeholder="One sentence description"
                        className="field-control mt-1"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={uploadingPhoto}
                      className="h-[42px] shrink-0 rounded-md bg-[var(--accent-forest)] px-5 text-xs font-semibold text-white disabled:opacity-50"
                    >
                      Apply now
                    </button>
                  </div>
                </form>

                {portfolioMedia.length > 0 ? (
                  <div className="grid gap-3 border-t border-[var(--border-stone)] pt-4 sm:grid-cols-3">
                    {portfolioMedia.map((photo) => (
                      <div
                        key={photo.id}
                        className="overflow-hidden rounded-lg border border-[var(--border-stone)] bg-white"
                      >
                        <img
                          src={photo.imageUrl}
                          alt={photo.title}
                          className="aspect-[4/3] w-full object-cover"
                        />
                        <div className="p-2.5 text-xs">
                          <p className="font-bold text-black">{photo.title}</p>
                          <p className="text-[11px] text-[var(--accent-forest)]">{photo.section}</p>
                          <button
                            type="button"
                            onClick={() =>
                              void mutateResource(
                                "pages",
                                "POST",
                                { action: "delete_photo", id: photo.id },
                                "Photo removed from portfolio."
                              )
                            }
                            className="mt-1.5 text-[11px] font-semibold text-[#912018] underline"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : null}
              </div>

              {(() => {
                const selectedRow = pages.find((p) => String(p.slug) === selectedPageSlug);
                return (
                  <form
                    key={`${selectedPageSlug}-${String(selectedRow?.updated_at ?? "")}`}
                    className="space-y-4 rounded-xl border border-[var(--border-stone)] bg-[var(--bg-surface)] p-5"
                    onSubmit={async (e) => {
                      e.preventDefault();
                      const fd = new FormData(e.currentTarget);
                      await mutateResource(
                        "pages",
                        "POST",
                        {
                          slug: selectedPageSlug,
                          title: String(fd.get("title")),
                          subtitle: String(fd.get("subtitle") || "") || null,
                          seo_title: String(fd.get("seo_title") || "") || null,
                          seo_description: String(fd.get("seo_description") || "") || null,
                          is_published: fd.get("is_published") === "on",
                        },
                        "Page text updated."
                      );
                    }}
                  >
                    <div>
                      <h3 className="font-editorial text-lg font-bold">Edit website page text</h3>
                      <p className="text-xs text-[var(--text-muted)]">
                        Choose a page from the dropdown and click Apply now.
                      </p>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700">Page</label>
                        <select
                          name="slug"
                          value={selectedPageSlug}
                          onChange={(e) => setSelectedPageSlug(e.target.value)}
                          className="field-control mt-1"
                        >
                          <option value="home">Homepage (/)</option>
                          <option value="portfolio">Portfolio (/portfolio)</option>
                          <option value="careers">Careers (/careers)</option>
                          <option value="disclosures">Disclosures (/disclosures)</option>
                        </select>
                      </div>
                      <div className="flex items-end pb-2">
                        <label className="flex items-center gap-2 text-sm font-medium">
                          <input
                            type="checkbox"
                            name="is_published"
                            defaultChecked={selectedRow ? Boolean(selectedRow.is_published) : true}
                            className="h-4 w-4"
                          />
                          <span>Published on live site</span>
                        </label>
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block text-xs font-semibold text-slate-700">Headline / title</label>
                        <input
                          name="title"
                          required
                          defaultValue={
                            typeof selectedRow?.title === "string"
                              ? selectedRow.title
                              : "Akhil T J"
                          }
                          className="field-control mt-1"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block text-xs font-semibold text-slate-700">Intro subtitle</label>
                        <textarea
                          name="subtitle"
                          rows={2}
                          defaultValue={
                            typeof selectedRow?.subtitle === "string"
                              ? selectedRow.subtitle
                              : "Portfolio, heritage job listings, and free CV and cover-letter tools."
                          }
                          className="field-control mt-1"
                        />
                      </div>

                      <details className="rounded-lg border border-black/[0.08] bg-slate-50 px-3.5 py-2.5 sm:col-span-2">
                        <summary className="flex cursor-pointer items-center justify-between text-xs font-semibold text-slate-700">
                          <span>Optional SEO title and meta description</span>
                          <ChevronDown size={14} aria-hidden="true" />
                        </summary>
                        <div className="mt-3 grid gap-3 sm:grid-cols-2">
                          <div>
                            <label className="block text-xs font-semibold text-slate-700">SEO title</label>
                            <input
                              name="seo_title"
                              defaultValue={String(selectedRow?.seo_title ?? "")}
                              className="field-control mt-1"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-semibold text-slate-700">SEO description</label>
                            <input
                              name="seo_description"
                              defaultValue={String(selectedRow?.seo_description ?? "")}
                              className="field-control mt-1"
                            />
                          </div>
                        </div>
                      </details>
                    </div>

                    <button
                      type="submit"
                      className="rounded-md bg-[var(--accent-forest)] px-5 py-2 text-xs font-semibold text-white"
                    >
                      Apply now
                    </button>
                  </form>
                );
              })()}

              <AdminTable id="pages-table" caption="CMS site pages" headers={["Slug", "Title", "Published", "Quick Action"]}>
                {pages.map((p) => (
                  <tr key={String(p.id)}>
                    <th scope="row" className="font-mono-meta text-xs">{String(p.slug)}</th>
                    <td data-label="Title">{String(p.title)}</td>
                    <td data-label="Published">{p.is_published ? "Published" : "Hidden"}</td>
                    <td data-label="Quick Action">
                      <button
                        type="button"
                        onClick={() =>
                          void mutateResource(
                            "pages",
                            "POST",
                            {
                              id: p.id,
                              slug: p.slug,
                              title: p.title,
                              subtitle: p.subtitle,
                              seo_title: p.seo_title,
                              seo_description: p.seo_description,
                              is_published: !Boolean(p.is_published),
                            },
                            "Page status updated."
                          )
                        }
                        className="text-xs font-semibold text-[var(--accent-forest)] underline"
                      >
                        Toggle publish
                      </button>
                    </td>
                  </tr>
                ))}
              </AdminTable>
            </div>
          ) : null}

          {/* 12. ANALYTICS & REVENUE (CURRENCY DROPDOWN) */}
          {activeModule === "analytics" ? (
            <div className="space-y-6">
              <form
                className="grid gap-3 rounded-xl border border-[var(--border-stone)] bg-[var(--bg-surface)] p-4 sm:grid-cols-4"
                onSubmit={async (e) => {
                  e.preventDefault();
                  const fd = new FormData(e.currentTarget);
                  const ok = await mutateResource(
                    "analytics",
                    "POST",
                    {
                      stream: String(fd.get("stream")),
                      description: String(fd.get("description")),
                      amount_cents: Math.round(Number(fd.get("amount") || 0) * 100),
                      currency: String(fd.get("currency") || "INR"),
                      status: String(fd.get("status") || "recorded"),
                    },
                    "Revenue entry recorded."
                  );
                  if (ok) e.currentTarget.reset();
                }}
              >
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Revenue stream</label>
                  <select name="stream" className="field-control mt-1">
                    <option value="sponsored_vacancy">Sponsored vacancy</option>
                    <option value="employer_promotion">Employer promotion</option>
                    <option value="premium_cv_template">Premium CV template</option>
                    <option value="paid_cv_review">Paid CV review</option>
                    <option value="institutional_partnership">Institutional partnership</option>
                    <option value="affiliate">Affiliate</option>
                    <option value="adsense">AdSense</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Note</label>
                  <input name="description" placeholder="Short description" required className="field-control mt-1" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Amount</label>
                  <input name="amount" type="number" step="0.01" min="0" placeholder="0.00" required className="field-control mt-1" />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">Currency</label>
                    <select name="currency" defaultValue="INR" className="field-control mt-1">
                      {CURRENCY_OPTIONS.map((cur) => (
                        <option key={cur} value={cur}>
                          {cur}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="flex items-end">
                    <button type="submit" className="h-[42px] w-full rounded-md bg-[var(--accent-forest)] px-3 text-xs font-semibold text-white">
                      Apply now
                    </button>
                  </div>
                </div>
              </form>

              <p className="text-xs text-[var(--text-muted)]">
                Tracked analytics events loaded: <strong>{analytics.events.length}</strong>
              </p>

              <AdminTable id="revenue-table" caption="Revenue ledger" headers={["Stream", "Description", "Amount", "Status", "Date"]}>
                {analytics.revenue.map((rev) => (
                  <tr key={String(rev.id)}>
                    <th scope="row">{String(rev.stream)}</th>
                    <td data-label="Description">{String(rev.description)}</td>
                    <td data-label="Amount">{`${String(rev.currency)} ${(Number(rev.amount_cents || 0) / 100).toFixed(2)}`}</td>
                    <td data-label="Status">{String(rev.status)}</td>
                    <td data-label="Date" className="font-mono-meta text-xs">{String(rev.recorded_at ?? "").slice(0, 10)}</td>
                  </tr>
                ))}
              </AdminTable>
            </div>
          ) : null}

          {/* 13. ACTIVITY LOGS */}
          {activeModule === "logs" ? (
            <AdminTable id="logs-table" caption="Immutable admin audit logs" headers={["Action", "Entity", "Actor", "Entity ID", "Timestamp"]}>
              {logs
                .filter((l) => !q || String(l.action).toLowerCase().includes(q) || String(l.actor_email || "").toLowerCase().includes(q))
                .map((l) => (
                  <tr key={String(l.id)}>
                    <th scope="row">{String(l.action)}</th>
                    <td data-label="Entity">{String(l.entity_type)}</td>
                    <td data-label="Actor">{String(l.actor_email || "system")}</td>
                    <td data-label="Entity ID" className="font-mono-meta text-xs">{String(l.entity_id || "—")}</td>
                    <td data-label="Timestamp" className="font-mono-meta text-xs">{String(l.created_at || "").slice(0, 19)}</td>
                  </tr>
                ))}
            </AdminTable>
          ) : null}

          {/* 14. WEBSITE SETTINGS & OPTIONAL 2FA */}
          {activeModule === "settings" ? (() => {
            const monRow = settingsRows.find((r) => r.key === "monetisation_controls")?.value_json as
              | Record<string, unknown>
              | undefined;
            const secRow = settingsRows.find((r) => r.key === "admin_security_policy")?.value_json as
              | Record<string, unknown>
              | undefined;
            const atmoRow = settingsRows.find((r) => r.key === "atmosphere_defaults")?.value_json as
              | Record<string, unknown>
              | undefined;
            return (
              <div className="space-y-6">
                <AdminMfaPanel />

                <form
                  key={JSON.stringify(settingsRows)}
                  className="space-y-5 rounded-xl border border-[var(--border-stone)] bg-[var(--bg-surface)] p-6"
                  onSubmit={async (e) => {
                    e.preventDefault();
                    const fd = new FormData(e.currentTarget);
                    await mutateResource(
                      "settings",
                      "POST",
                      {
                        adsenseEnabled: fd.get("adsenseEnabled") === "on",
                        affiliatesEnabled: fd.get("affiliatesEnabled") === "on",
                        sponsoredListingsEnabled: fd.get("sponsoredListingsEnabled") === "on",
                        paidCvReviewEnabled: fd.get("paidCvReviewEnabled") === "on",
                        requireMfaForSuperAdmin: fd.get("requireMfaForSuperAdmin") === "on",
                        defaultPalette: String(fd.get("defaultPalette") || "monsoon"),
                        defaultEffect: String(fd.get("defaultEffect") || "rain"),
                      },
                      "Website design, effects & settings updated."
                    );
                  }}
                >
                  <div>
                    <h3 className="font-editorial text-lg font-bold">
                      Design theme, weather defaults and site controls
                    </h3>
                    <p className="mt-1 text-xs text-[var(--text-muted)]">
                      Use the dropdowns to choose defaults for visitors.
                    </p>
                  </div>

                  <div className="grid gap-4 rounded-lg border border-[var(--border-stone)] bg-[var(--bg-stone)] p-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700">
                        Default colourful background
                      </label>
                      <select
                        name="defaultPalette"
                        defaultValue={String(atmoRow?.defaultPalette ?? "monsoon")}
                        className="field-control mt-1.5"
                      >
                        <option value="monsoon">Monsoon Emerald &amp; Gold</option>
                        <option value="terracotta">Terracotta Gallery</option>
                        <option value="winter">Winter Archive Blue</option>
                        <option value="festival">Kerala Twilight Indigo</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700">
                        Default weather animation
                      </label>
                      <select
                        name="defaultEffect"
                        defaultValue={String(atmoRow?.defaultEffect ?? "rain")}
                        className="field-control mt-1.5"
                      >
                        <option value="rain">Monsoon Rain</option>
                        <option value="snow">Winter Snow</option>
                        <option value="petals">Blossoms &amp; Leaves</option>
                        <option value="fireflies">Festival Fireflies</option>
                        <option value="mist">Valley Mist</option>
                        <option value="stars">Starlight</option>
                        <option value="breeze">Warm Breeze</option>
                        <option value="off">Off (Calm Static)</option>
                      </select>
                    </div>
                  </div>

                  <details className="rounded-lg border border-black/[0.08] bg-slate-50 px-4 py-3">
                    <summary className="flex cursor-pointer items-center justify-between text-xs font-semibold text-slate-700">
                      <span>Monetisation &amp; security switches</span>
                      <ChevronDown size={14} aria-hidden="true" />
                    </summary>
                    <div className="mt-3 grid gap-3 text-sm sm:grid-cols-2">
                      <label className="flex items-center gap-2">
                        <input type="checkbox" name="adsenseEnabled" defaultChecked={Boolean(monRow?.adsenseEnabled)} className="h-4 w-4" />
                        <span>Enable AdSense slots</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" name="affiliatesEnabled" defaultChecked={Boolean(monRow?.affiliatesEnabled)} className="h-4 w-4" />
                        <span>Enable affiliate disclosures</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" name="sponsoredListingsEnabled" defaultChecked={monRow?.sponsoredListingsEnabled === undefined ? true : Boolean(monRow?.sponsoredListingsEnabled)} className="h-4 w-4" />
                        <span>Enable sponsored vacancies</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" name="paidCvReviewEnabled" defaultChecked={Boolean(monRow?.paidCvReviewEnabled)} className="h-4 w-4" />
                        <span>Enable paid CV review service</span>
                      </label>
                      <label className="flex items-center gap-2 sm:col-span-2">
                        <input type="checkbox" name="requireMfaForSuperAdmin" defaultChecked={Boolean(secRow?.requireMfaForSuperAdmin)} className="h-4 w-4" />
                        <span>Enforce TOTP 2FA policy note for Super Admins</span>
                      </label>
                    </div>
                  </details>

                  <button type="submit" className="rounded-md bg-[var(--accent-forest)] px-5 py-2 text-xs font-semibold text-white">
                    Apply now
                  </button>
                </form>
              </div>
            );
          })() : null}
        </section>
      </div>
    </div>
  );
}
