"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  LogOut,
  Plus,
  RefreshCw,
  Shield,
  Trash2,
} from "lucide-react";
import { OPPORTUNITY_TYPES, WORKPLACE_OPTIONS } from "@/lib/careers/validation";
import { doneTopLoading, notifyFeedback, startTopLoading } from "@/lib/feedback";

function toVacancySlug(title: string): string {
  const base = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 52);
  const stamp = Math.random().toString(36).slice(2, 6);
  return `${base || "heritage-notice"}-${stamp}`;
}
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

  const loadModule = useCallback(async (slug: AdminModuleSlug) => {
    setLoading(true);
    setFeedback(null);
    try {
      const res = await fetch(`/api/admin/resources/${slug}`);
      const json = await res.json();
      if (!res.ok) {
        setFeedback(json.error || "Unable to load module data.");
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
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[var(--border-stone)] bg-[var(--bg-surface)] px-6 py-4">
        <div>
          <p className="font-mono-meta text-xs font-semibold tracking-widest text-[var(--accent-bronze)] uppercase">
            Private Administration Console · akhiltj.in
          </p>
          <h1 className="editorial-h2 mt-1 font-bold text-[var(--text-ink)]">
            Admin Dashboard
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#b6cabd] bg-[#edf4ef] px-3 py-1 font-semibold text-[var(--accent-forest)]">
            <Shield size={13} aria-hidden="true" />
            <span>
              {currentUser.email} · {currentUser.role}
            </span>
          </span>
          <span className="rounded-full border border-[var(--border-stone)] px-2.5 py-1 text-[var(--text-muted)]">
            2FA: {currentUser.hasTotpMfa ? "Active" : "Optional"}
          </span>
          <button
            type="button"
            onClick={() => void handleLogout()}
            className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-strong)] px-3 py-1.5 font-semibold text-[var(--text-ink)] hover:border-[#b42318] hover:text-[#912018]"
          >
            <LogOut size={14} aria-hidden="true" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Module Sidebar */}
        <aside className="lg:col-span-3">
          <nav aria-label="Admin Modules" className="space-y-1 rounded-xl border border-[var(--border-stone)] bg-[var(--bg-surface)] p-3">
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
                  placeholder="Filter table..."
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

          {/* 1. OVERVIEW */}
          {activeModule === "overview" ? (
            <div className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-lg border border-[var(--border-stone)] bg-[var(--bg-surface)] p-4">
                  <p className="font-mono-meta text-xs text-[var(--text-muted)]">Published Vacancies</p>
                  <p className="font-editorial mt-1 text-3xl font-bold">{overview.counts.publishedVacancies}</p>
                </div>
                <div className="rounded-lg border border-[var(--border-stone)] bg-[var(--bg-surface)] p-4">
                  <p className="font-mono-meta text-xs text-[var(--text-muted)]">Pending Submissions</p>
                  <p className="font-editorial mt-1 text-3xl font-bold text-[var(--accent-bronze)]">
                    {overview.counts.pendingSubmissions}
                  </p>
                </div>
                <div className="rounded-lg border border-[var(--border-stone)] bg-[var(--bg-surface)] p-4">
                  <p className="font-mono-meta text-xs text-[var(--text-muted)]">Institutions</p>
                  <p className="font-editorial mt-1 text-3xl font-bold">{overview.counts.institutions}</p>
                </div>
                <div className="rounded-lg border border-[var(--border-stone)] bg-[var(--bg-surface)] p-4">
                  <p className="font-mono-meta text-xs text-[var(--text-muted)]">Registered Users</p>
                  <p className="font-editorial mt-1 text-3xl font-bold">{overview.counts.users}</p>
                </div>
              </div>

              {/* Quick Job Notification Publisher */}
              <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="font-editorial text-lg font-bold text-[var(--text-ink)]">
                      Quick Post Job Notification
                    </h3>
                    <p className="text-xs text-[var(--text-muted)]">
                      Publish a job, fellowship, internship, or museum circular directly to{" "}
                      <code>/careers/jobs</code> in seconds.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setQuickPostOpen((v) => !v)}
                    className="inline-flex items-center gap-1 rounded-md border border-[var(--border-strong)] bg-[var(--bg-stone)] px-3 py-1.5 text-xs font-semibold text-[var(--text-ink)]"
                  >
                    <Plus size={13} aria-hidden="true" />
                    <span>{quickPostOpen ? "Hide Quick Form" : "Post New Notification"}</span>
                  </button>
                </div>

                {quickPostOpen ? (
                  <form
                    key={quickPostKey}
                    className="mt-4 grid gap-3 border-t border-[var(--border-stone)] pt-4 sm:grid-cols-2"
                    onSubmit={async (e) => {
                      e.preventDefault();
                      const fd = new FormData(e.currentTarget);
                      const title = String(fd.get("title") || "").trim();
                      const details = String(fd.get("details") || "").trim();
                      const saveAsDraft = fd.get("save_draft") === "on";
                      const summary = details.length > 260 ? `${details.slice(0, 257)}...` : details;

                      const ok = await mutateResource(
                        "vacancies",
                        "POST",
                        {
                          slug: toVacancySlug(title),
                          title,
                          institution_name_override:
                            String(fd.get("institution_name_override") || "").trim() || null,
                          category_id: String(fd.get("category_id")),
                          opportunity_type: String(fd.get("opportunity_type")),
                          workplace_type: String(fd.get("workplace_type")),
                          country: String(fd.get("country") || "").trim(),
                          deadline_at: String(fd.get("deadline_at") || "").trim() || null,
                          is_rolling_deadline: fd.get("is_rolling_deadline") === "on",
                          official_apply_url: String(fd.get("official_apply_url") || "").trim(),
                          summary,
                          description: details,
                          is_sponsored: false,
                          status: saveAsDraft ? "draft" : "published",
                        },
                        saveAsDraft
                          ? "Notification saved as draft."
                          : "Job notification published live to /careers/jobs!"
                      );
                      if (ok) {
                        setQuickPostKey((k) => k + 1);
                      }
                    }}
                  >
                    <input
                      name="title"
                      required
                      minLength={4}
                      placeholder="Notification Title (e.g. Manuscript Conservation Fellow)"
                      className="field-control sm:col-span-2"
                    />
                    <input
                      name="institution_name_override"
                      placeholder="Organization / Museum / University Name"
                      className="field-control"
                    />
                    <input
                      name="country"
                      required
                      minLength={2}
                      placeholder="Country (e.g. India, Germany, UK)"
                      className="field-control"
                    />
                    <select
                      name="category_id"
                      defaultValue={categories[0]?.id ?? ""}
                      required
                      className="field-control"
                    >
                      {categories.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                    <div className="grid grid-cols-2 gap-2">
                      <select name="opportunity_type" defaultValue="job" className="field-control">
                        {OPPORTUNITY_TYPES.map((o) => (
                          <option key={o.value} value={o.value}>
                            {o.shortLabel}
                          </option>
                        ))}
                      </select>
                      <select name="workplace_type" defaultValue="onsite" className="field-control">
                        {WORKPLACE_OPTIONS.map((w) => (
                          <option key={w.value} value={w.value}>
                            {w.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <input
                      name="official_apply_url"
                      type="url"
                      required
                      placeholder="https://official-circular-or-apply-link.org"
                      className="field-control"
                    />
                    <input name="deadline_at" type="date" aria-label="Deadline date" className="field-control" />
                    <textarea
                      name="details"
                      rows={3}
                      required
                      minLength={30}
                      placeholder="Brief notification summary & eligibility details (30+ chars)..."
                      className="field-control sm:col-span-2"
                    />
                    <div className="flex flex-wrap items-center justify-between gap-3 sm:col-span-2">
                      <div className="flex flex-wrap gap-4 text-xs text-[var(--text-ink)]">
                        <label className="inline-flex items-center gap-1.5">
                          <input type="checkbox" name="is_rolling_deadline" />
                          <span>Rolling / no fixed deadline</span>
                        </label>
                        <label className="inline-flex items-center gap-1.5">
                          <input type="checkbox" name="save_draft" />
                          <span>Save as draft only</span>
                        </label>
                      </div>
                      <button
                        type="submit"
                        className="inline-flex items-center gap-1.5 rounded-md bg-[var(--accent-forest)] px-4 py-2 text-xs font-semibold text-white hover:bg-[var(--accent-forest-hover)]"
                      >
                        <Plus size={14} aria-hidden="true" />
                        <span>Publish Job Notification</span>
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

          {/* 2. VACANCIES */}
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
                <span>{showVacancyForm ? "Close Vacancy Form" : "Add Verified Vacancy"}</span>
              </button>

              {showVacancyForm ? (
                <form
                  key={editingVacancy?.id ?? "new"}
                  className="grid gap-3 rounded-xl border border-[var(--border-stone)] bg-[var(--bg-surface)] p-5 sm:grid-cols-2"
                  onSubmit={async (e) => {
                    e.preventDefault();
                    const fd = new FormData(e.currentTarget);
                    const ok = await mutateResource(
                      "vacancies",
                      "POST",
                      {
                        id: editingVacancy?.id,
                        slug: String(fd.get("slug")),
                        title: String(fd.get("title")),
                        institution_name_override: String(fd.get("institution_name_override")) || null,
                        category_id: String(fd.get("category_id")),
                        opportunity_type: String(fd.get("opportunity_type")),
                        workplace_type: String(fd.get("workplace_type")),
                        country: String(fd.get("country")),
                        city: String(fd.get("city")) || null,
                        salary_text: String(fd.get("salary_text")) || null,
                        deadline_at: String(fd.get("deadline_at")) || null,
                        is_rolling_deadline: fd.get("is_rolling_deadline") === "on",
                        official_apply_url: String(fd.get("official_apply_url")),
                        summary: String(fd.get("summary")),
                        description: String(fd.get("description")),
                        is_sponsored: fd.get("is_sponsored") === "on",
                        sponsor_label: fd.get("is_sponsored") === "on" ? "Sponsored Opportunity" : null,
                        status: String(fd.get("status")),
                      },
                      editingVacancy ? "Vacancy updated." : "Vacancy created."
                    );
                    if (ok) {
                      setShowVacancyForm(false);
                      setEditingVacancy(null);
                    }
                  }}
                >
                  <input name="title" defaultValue={editingVacancy?.title ?? ""} placeholder="Title" required className="field-control" />
                  <input name="slug" defaultValue={editingVacancy?.slug ?? ""} placeholder="url-slug" required className="field-control" />
                  <input name="institution_name_override" defaultValue={editingVacancy?.institution_name_override ?? ""} placeholder="Institution name" className="field-control" />
                  <select name="category_id" defaultValue={editingVacancy?.category_id ?? categories[0]?.id ?? ""} required className="field-control">
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                  <select name="opportunity_type" defaultValue={editingVacancy?.opportunity_type ?? "job"} className="field-control">
                    {OPPORTUNITY_TYPES.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                  <select name="workplace_type" defaultValue={editingVacancy?.workplace_type ?? "onsite"} className="field-control">
                    {WORKPLACE_OPTIONS.map((w) => (
                      <option key={w.value} value={w.value}>
                        {w.label}
                      </option>
                    ))}
                  </select>
                  <input name="country" defaultValue={editingVacancy?.country ?? ""} placeholder="Country" required className="field-control" />
                  <input name="city" defaultValue={editingVacancy?.city ?? ""} placeholder="City" className="field-control" />
                  <input name="salary_text" defaultValue={editingVacancy?.salary_text ?? ""} placeholder="Salary / stipend (optional)" className="field-control" />
                  <input name="deadline_at" type="date" defaultValue={editingVacancy?.deadline_at ?? ""} className="field-control" />
                  <input name="official_apply_url" type="url" defaultValue={editingVacancy?.official_apply_url ?? ""} placeholder="https://official-apply-url" required className="field-control sm:col-span-2" />
                  <textarea name="summary" rows={2} defaultValue={editingVacancy?.summary ?? ""} placeholder="Short summary (15+ chars)" required className="field-control sm:col-span-2" />
                  <textarea name="description" rows={4} defaultValue={editingVacancy?.description ?? ""} placeholder="Full description (30+ chars)" required className="field-control sm:col-span-2" />
                  <select name="status" defaultValue={editingVacancy?.status ?? "draft"} className="field-control">
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                    <option value="archived">Archived</option>
                  </select>
                  <div className="flex flex-wrap items-center gap-4 text-xs">
                    <label className="inline-flex items-center gap-1.5">
                      <input type="checkbox" name="is_rolling_deadline" defaultChecked={editingVacancy?.is_rolling_deadline} />
                      <span>Rolling deadline</span>
                    </label>
                    <label className="inline-flex items-center gap-1.5">
                      <input type="checkbox" name="is_sponsored" defaultChecked={editingVacancy?.is_sponsored} />
                      <span>Sponsored label</span>
                    </label>
                  </div>
                  <button type="submit" className="rounded-md bg-[var(--accent-forest)] px-4 py-2 text-xs font-semibold text-white sm:col-span-2">
                    Save Vacancy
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

          {/* 4. INSTITUTIONS */}
          {activeModule === "institutions" ? (
            <div className="space-y-4">
              <form
                className="grid gap-3 rounded-xl border border-[var(--border-stone)] bg-[var(--bg-surface)] p-4 sm:grid-cols-4"
                onSubmit={async (e) => {
                  e.preventDefault();
                  const fd = new FormData(e.currentTarget);
                  const ok = await mutateResource(
                    "institutions",
                    "POST",
                    {
                      name: String(fd.get("name")),
                      slug: String(fd.get("slug")),
                      institution_type: String(fd.get("institution_type")),
                      country: String(fd.get("country")),
                      is_verified: true,
                    },
                    "Institution saved."
                  );
                  if (ok) e.currentTarget.reset();
                }}
              >
                <input name="name" placeholder="Institution Name" required className="field-control" />
                <input name="slug" placeholder="institution-slug" required className="field-control" />
                <select name="institution_type" className="field-control">
                  <option value="museum">Museum</option>
                  <option value="university">University</option>
                  <option value="conservation_lab">Conservation Lab</option>
                  <option value="archive">Archive</option>
                  <option value="library">Library</option>
                  <option value="heritage_foundation">Heritage Foundation</option>
                </select>
                <div className="flex gap-2">
                  <input name="country" placeholder="Country" required className="field-control" />
                  <button type="submit" className="shrink-0 rounded-md bg-[var(--accent-forest)] px-4 text-xs font-semibold text-white">
                    Add
                  </button>
                </div>
              </form>

              <AdminTable id="institutions-table" caption="Managed institutions" headers={["Name", "Type", "Country", "Verified", "Actions"]}>
                {institutions
                  .filter((i) => !q || i.name.toLowerCase().includes(q))
                  .map((inst) => (
                    <tr key={inst.id}>
                      <th scope="row">{inst.name}</th>
                      <td data-label="Type">{inst.institution_type}</td>
                      <td data-label="Country">{inst.country}</td>
                      <td data-label="Verified">{inst.is_verified ? "Verified" : "Unverified"}</td>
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
                            <option value="candidate">candidate</option>
                            <option value="employer">employer</option>
                            <option value="moderator">moderator</option>
                            <option value="admin">admin</option>
                            <option value="super_admin">super_admin</option>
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
                      Switch Tier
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
                      image_url: String(fd.get("image_url") || "") || null,
                      video_url: String(fd.get("video_url") || "") || null,
                      target_url: String(fd.get("target_url") || "") || null,
                      adsense_slot_id: String(fd.get("adsense_slot_id")) || null,
                      disclosure_label: "Sponsored Advertisement",
                      is_active: true,
                    },
                    "Advertisement slot saved."
                  );
                  if (ok) e.currentTarget.reset();
                }}
              >
                <input name="title" placeholder="Ad / Video / Trending Clip Title" required className="field-control" />
                <input name="sponsor_name" placeholder="Sponsor or Partner Name (optional)" className="field-control" />
                <select name="placement" className="field-control">
                  <option value="home_inline">Homepage Inline Photo/Banner Space</option>
                  <option value="trending_video">Trending Video &amp; Partner Clip Space</option>
                  <option value="careers_top_banner">Careers Top Banner</option>
                  <option value="jobs_sidebar">Jobs Sidebar</option>
                  <option value="jobs_in_feed">Jobs In-Feed</option>
                  <option value="resources_inline">Resources Inline</option>
                  <option value="builder_footer">Builder Footer</option>
                </select>
                <select name="network" className="field-control">
                  <option value="direct">Direct Photo / Video Sponsor</option>
                  <option value="institutional_partner">Institutional Partner Media</option>
                  <option value="adsense">Google AdSense</option>
                </select>
                <input name="image_url" type="url" placeholder="Photo / Poster Image URL (https://...)" className="field-control" />
                <input name="video_url" type="url" placeholder="Video MP4 / WebM URL (https://...)" className="field-control" />
                <input name="target_url" type="url" placeholder="Click Destination URL (https://...)" className="field-control" />
                <div className="flex gap-2">
                  <input name="adsense_slot_id" placeholder="AdSense Slot ID (if AdSense)" className="field-control" />
                  <button type="submit" className="shrink-0 rounded-md bg-[var(--accent-forest)] px-4 text-xs font-semibold text-white">
                    Add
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

          {/* 9. AFFILIATE LINKS */}
          {activeModule === "affiliates" ? (
            <div className="space-y-4">
              <form
                className="grid gap-3 rounded-xl border border-[var(--border-stone)] bg-[var(--bg-surface)] p-4 sm:grid-cols-4"
                onSubmit={async (e) => {
                  e.preventDefault();
                  const fd = new FormData(e.currentTarget);
                  const ok = await mutateResource(
                    "affiliates",
                    "POST",
                    {
                      slug: String(fd.get("slug")),
                      title: String(fd.get("title")),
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
                <input name="title" placeholder="Resource Title" required className="field-control" />
                <input name="slug" placeholder="affiliate-slug" required className="field-control" />
                <input name="partner_name" placeholder="Partner (e.g. Bookshop)" required className="field-control" />
                <input name="category" placeholder="Category (e.g. Books)" required className="field-control" />
                <input name="destination_url" type="url" placeholder="https://partner.example/ref" required className="field-control sm:col-span-3" />
                <button type="submit" className="rounded-md bg-[var(--accent-forest)] px-4 text-xs font-semibold text-white">
                  Save Link
                </button>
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

          {/* 11. WEBSITE PAGES & HOMEPAGE COPY EDITOR */}
          {activeModule === "pages" ? (
            <div className="space-y-6">
              <form
                key={JSON.stringify(pages.find((p) => p.slug === "home") ?? {})}
                className="space-y-4 rounded-xl border border-[var(--border-stone)] bg-[var(--bg-surface)] p-5"
                onSubmit={async (e) => {
                  e.preventDefault();
                  const fd = new FormData(e.currentTarget);
                  await mutateResource(
                    "pages",
                    "POST",
                    {
                      slug: String(fd.get("slug") || "home"),
                      title: String(fd.get("title")),
                      subtitle: String(fd.get("subtitle") || "") || null,
                      seo_title: String(fd.get("seo_title") || "") || null,
                      seo_description: String(fd.get("seo_description") || "") || null,
                      is_published: fd.get("is_published") === "on",
                    },
                    "Page text & SEO updated live."
                  );
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="font-editorial text-lg font-bold">Edit Homepage &amp; Page Copy</h3>
                    <p className="text-xs text-[var(--text-muted)]">
                      Update your Homepage headline, intro subtitle, and SEO metadata live without editing code.
                    </p>
                  </div>
                </div>

                {(() => {
                  const homeRow = pages.find((p) => p.slug === "home");
                  return (
                    <div className="grid gap-3 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-semibold">Page Slug</label>
                        <select name="slug" defaultValue="home" className="field-control mt-1">
                          <option value="home">home (Homepage /)</option>
                          <option value="portfolio">portfolio</option>
                          <option value="careers">careers</option>
                          <option value="disclosures">disclosures</option>
                        </select>
                      </div>
                      <div className="flex items-end pb-2">
                        <label className="flex items-center gap-2 text-sm font-medium">
                          <input
                            type="checkbox"
                            name="is_published"
                            defaultChecked={homeRow ? Boolean(homeRow.is_published) : true}
                            className="h-4 w-4"
                          />
                          <span>Published on Live Website</span>
                        </label>
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block text-xs font-semibold">Headline / Title</label>
                        <input
                          name="title"
                          required
                          defaultValue={
                            typeof homeRow?.title === "string" && !homeRow.title.includes("—")
                              ? homeRow.title
                              : "I am Akhil T J, a museologist and heritage professional."
                          }
                          className="field-control mt-1"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block text-xs font-semibold">Intro Subtitle / Description</label>
                        <textarea
                          name="subtitle"
                          rows={2}
                          defaultValue={
                            typeof homeRow?.subtitle === "string"
                              ? homeRow.subtitle
                              : "Inside this website: my verified portfolio, international heritage job notifications, and free CV and application letter builders."
                          }
                          className="field-control mt-1"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold">SEO Title (optional)</label>
                        <input
                          name="seo_title"
                          defaultValue={String(homeRow?.seo_title ?? "")}
                          className="field-control mt-1"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold">SEO Description (optional)</label>
                        <input
                          name="seo_description"
                          defaultValue={String(homeRow?.seo_description ?? "")}
                          className="field-control mt-1"
                        />
                      </div>
                    </div>
                  );
                })()}

                <button
                  type="submit"
                  className="rounded-md bg-[var(--accent-forest)] px-5 py-2 text-xs font-semibold text-white"
                >
                  Save Page Text Live
                </button>
              </form>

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
                        Toggle Publish
                      </button>
                    </td>
                  </tr>
                ))}
              </AdminTable>
            </div>
          ) : null}

          {/* 12. ANALYTICS & REVENUE */}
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
                      currency: String(fd.get("currency") || "USD"),
                      status: "recorded",
                    },
                    "Revenue entry recorded."
                  );
                  if (ok) e.currentTarget.reset();
                }}
              >
                <select name="stream" className="field-control">
                  <option value="sponsored_vacancy">Sponsored Vacancy</option>
                  <option value="employer_promotion">Employer Promotion</option>
                  <option value="premium_cv_template">Premium CV Template</option>
                  <option value="paid_cv_review">Paid CV Review</option>
                  <option value="institutional_partnership">Institutional Partnership</option>
                  <option value="affiliate">Affiliate</option>
                  <option value="adsense">AdSense</option>
                </select>
                <input name="description" placeholder="Ledger description" required className="field-control" />
                <input name="amount" type="number" step="0.01" min="0" placeholder="Amount" required className="field-control" />
                <div className="flex gap-2">
                  <input name="currency" defaultValue="USD" maxLength={3} className="field-control w-24 uppercase" />
                  <button type="submit" className="shrink-0 rounded-md bg-[var(--accent-forest)] px-4 text-xs font-semibold text-white">
                    Record
                  </button>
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
                      Design Theme, Effects, Monetisation &amp; Security Policy
                    </h3>
                    <p className="mt-1 text-xs text-[var(--text-muted)]">
                      Loaded setting keys: {settingsRows.length}. Set the default colourful backdrop and weather animation visitors see first.
                    </p>
                  </div>

                  <div className="grid gap-4 rounded-lg border border-[var(--border-stone)] bg-[var(--bg-stone)] p-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold">Default Colourful Background</label>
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
                      <label className="block text-xs font-semibold">Default Weather Animation</label>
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

                  <div className="grid gap-3 text-sm sm:grid-cols-2">
                    <label className="flex items-center gap-2">
                      <input type="checkbox" name="adsenseEnabled" defaultChecked={Boolean(monRow?.adsenseEnabled)} className="h-4 w-4" />
                      <span>Enable AdSense Slots</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" name="affiliatesEnabled" defaultChecked={Boolean(monRow?.affiliatesEnabled)} className="h-4 w-4" />
                      <span>Enable Affiliate Disclosures</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" name="sponsoredListingsEnabled" defaultChecked={monRow?.sponsoredListingsEnabled === undefined ? true : Boolean(monRow?.sponsoredListingsEnabled)} className="h-4 w-4" />
                      <span>Enable Sponsored Vacancies</span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" name="paidCvReviewEnabled" defaultChecked={Boolean(monRow?.paidCvReviewEnabled)} className="h-4 w-4" />
                      <span>Enable Paid CV Review Service</span>
                    </label>
                    <label className="flex items-center gap-2 sm:col-span-2">
                      <input type="checkbox" name="requireMfaForSuperAdmin" defaultChecked={Boolean(secRow?.requireMfaForSuperAdmin)} className="h-4 w-4" />
                      <span>Enforce TOTP 2FA policy note for Super Admins</span>
                    </label>
                  </div>
                  <button type="submit" className="rounded-md bg-[var(--accent-forest)] px-5 py-2 text-xs font-semibold text-white">
                    Save Website Settings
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
