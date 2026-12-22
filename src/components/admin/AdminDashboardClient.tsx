"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Briefcase,
  CheckCircle2,
  ExternalLink,
  ImagePlus,
  LogOut,
  Pencil,
  Sliders,
  Trash2,
  Upload,
} from "lucide-react";
import type { PortfolioMediaItem, PortfolioMediaSection } from "@/lib/portfolio/media-repository";
import { ROUTES } from "@/lib/routes";
import type { SiteStudioConfig } from "@/lib/studio/site-studio";
import type { AdminActivityLogRow, CareerCategoryRow, VacancyRow } from "@/types/database";

type AdminTab = "jobs" | "photos" | "studio" | "logs";

interface AdminDashboardClientProps {
  currentUser: {
    email: string;
    fullName: string | null;
    role: string;
  };
  initialCategories: CareerCategoryRow[];
  initialVacancies: VacancyRow[];
  initialMedia: PortfolioMediaItem[];
  initialStudio: SiteStudioConfig;
  initialLogs: AdminActivityLogRow[];
}

export function AdminDashboardClient({
  currentUser,
  initialCategories,
  initialVacancies,
  initialMedia,
  initialStudio,
  initialLogs,
}: AdminDashboardClientProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<AdminTab>("jobs");
  const [statusBanner, setStatusBanner] = useState<{ kind: "ok" | "error"; text: string } | null>(
    null
  );

  // Jobs state
  const [vacancies, setVacancies] = useState<VacancyRow[]>(initialVacancies);
  const [editingJobId, setEditingJobId] = useState<string | null>(null);
  const [jobTitle, setJobTitle] = useState("");
  const [jobOrganisation, setJobOrganisation] = useState("");
  const [jobCategoryId, setJobCategoryId] = useState(initialCategories[0]?.id ?? "");
  const [jobType, setJobType] = useState<VacancyRow["opportunity_type"]>("job");
  const [jobWorkplace, setJobWorkplace] = useState<VacancyRow["workplace_type"]>("onsite");
  const [jobCountry, setJobCountry] = useState("India");
  const [jobCity, setJobCity] = useState("");
  const [jobSalary, setJobSalary] = useState("");
  const [jobDeadline, setJobDeadline] = useState("");
  const [jobRolling, setJobRolling] = useState(false);
  const [jobUrl, setJobUrl] = useState("");
  const [jobSummary, setJobSummary] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [jobStatus, setJobStatus] = useState<VacancyRow["status"]>("published");
  const [savingJob, setSavingJob] = useState(false);

  // Portfolio photos state
  const [mediaItems, setMediaItems] = useState<PortfolioMediaItem[]>(initialMedia);
  const [photoSection, setPhotoSection] = useState<PortfolioMediaSection>("photography");
  const [photoTitle, setPhotoTitle] = useState("");
  const [photoLocation, setPhotoLocation] = useState("");
  const [photoCaption, setPhotoCaption] = useState("");
  const [photoUrl, setPhotoUrl] = useState("");
  const [uploadingField, setUploadingField] = useState<string | null>(null);
  const [savingPhoto, setSavingPhoto] = useState(false);

  // Site studio state
  const [studio, setStudio] = useState<SiteStudioConfig>(initialStudio);
  const [savingStudio, setSavingStudio] = useState(false);

  // Logs state
  const [logs, setLogs] = useState<AdminActivityLogRow[]>(initialLogs);

  function notify(kind: "ok" | "error", text: string) {
    setStatusBanner({ kind, text });
  }

  async function refreshLogs() {
    try {
      const res = await fetch("/api/admin/studio");
      if (res.ok) {
        const json = (await res.json()) as { logs?: AdminActivityLogRow[] };
        if (json.logs) setLogs(json.logs);
      }
    } catch {
      // ignore non-fatal log refresh failure
    }
  }

  async function handleSignOut() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.replace(ROUTES.adminLogin);
    router.refresh();
  }

  async function uploadAssetFile(file: File, target: "photo" | "video" | "thumb" | "audio") {
    setUploadingField(target);
    setStatusBanner(null);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !data.url) {
        notify("error", data.error || "Upload failed.");
        return;
      }
      if (target === "photo") setPhotoUrl(data.url);
      if (target === "video") setStudio((prev) => ({ ...prev, featuredVideoUrl: data.url ?? "" }));
      if (target === "thumb")
        setStudio((prev) => ({ ...prev, featuredVideoThumbnail: data.url ?? "" }));
      if (target === "audio") setStudio((prev) => ({ ...prev, featuredAudioUrl: data.url ?? "" }));
      notify("ok", "File uploaded to Supabase Storage.");
    } catch {
      notify("error", "Upload request failed.");
    } finally {
      setUploadingField(null);
    }
  }

  function resetJobForm() {
    setEditingJobId(null);
    setJobTitle("");
    setJobOrganisation("");
    setJobCategoryId(initialCategories[0]?.id ?? "");
    setJobType("job");
    setJobWorkplace("onsite");
    setJobCountry("India");
    setJobCity("");
    setJobSalary("");
    setJobDeadline("");
    setJobRolling(false);
    setJobUrl("");
    setJobSummary("");
    setJobDescription("");
    setJobStatus("published");
  }

  function startEditJob(item: VacancyRow) {
    setEditingJobId(item.id);
    setJobTitle(item.title);
    setJobOrganisation(item.institution_name_override ?? "");
    setJobCategoryId(item.category_id);
    setJobType(item.opportunity_type);
    setJobWorkplace(item.workplace_type);
    setJobCountry(item.country);
    setJobCity(item.city ?? "");
    setJobSalary(item.salary_text ?? "");
    setJobDeadline(item.deadline_at ? item.deadline_at.slice(0, 10) : "");
    setJobRolling(item.is_rolling_deadline);
    setJobUrl(item.official_apply_url);
    setJobSummary(item.summary);
    setJobDescription(item.description);
    setJobStatus(item.status);
    setActiveTab("jobs");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleSaveJob(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (savingJob) return;
    setSavingJob(true);
    setStatusBanner(null);

    try {
      const res = await fetch("/api/admin/vacancies", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: editingJobId ?? undefined,
          title: jobTitle,
          institution_name_override: jobOrganisation,
          category_id: jobCategoryId,
          opportunity_type: jobType,
          workplace_type: jobWorkplace,
          country: jobCountry,
          city: jobCity || null,
          salary_text: jobSalary || null,
          deadline_at: jobRolling ? null : jobDeadline || null,
          is_rolling_deadline: jobRolling,
          official_apply_url: jobUrl,
          summary: jobSummary,
          description: jobDescription || jobSummary,
          status: jobStatus,
        }),
      });
      const json = (await res.json()) as { vacancy?: VacancyRow; error?: string };
      if (!res.ok || !json.vacancy) {
        notify("error", json.error || "Unable to save job.");
        return;
      }
      const saved = json.vacancy;
      setVacancies((prev) => [saved, ...prev.filter((v) => v.id !== saved.id)]);
      notify("ok", editingJobId ? "Job listing updated." : "Job listing added.");
      resetJobForm();
      void refreshLogs();
    } catch {
      notify("error", "Network error saving job listing.");
    } finally {
      setSavingJob(false);
    }
  }

  async function handleDeleteJob(id: string) {
    setStatusBanner(null);
    const res = await fetch("/api/admin/vacancies", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    if (!res.ok) {
      notify("error", "Could not delete job listing.");
      return;
    }
    setVacancies((prev) => prev.filter((v) => v.id !== id));
    if (editingJobId === id) resetJobForm();
    notify("ok", "Job listing deleted.");
    void refreshLogs();
  }

  async function handleSavePhoto(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (savingPhoto) return;
    setSavingPhoto(true);
    setStatusBanner(null);

    try {
      const res = await fetch("/api/admin/media", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          section: photoSection,
          title: photoTitle,
          location: photoLocation,
          caption: photoCaption,
          imageUrl: photoUrl,
        }),
      });
      const json = (await res.json()) as { items?: PortfolioMediaItem[]; error?: string };
      if (!res.ok || !json.items) {
        notify("error", json.error || "Unable to save portfolio photo.");
        return;
      }
      setMediaItems(json.items);
      setPhotoTitle("");
      setPhotoLocation("");
      setPhotoCaption("");
      setPhotoUrl("");
      notify("ok", "Photo added to your portfolio.");
      void refreshLogs();
    } catch {
      notify("error", "Network error saving photo.");
    } finally {
      setSavingPhoto(false);
    }
  }

  async function handleDeletePhoto(id: string) {
    setStatusBanner(null);
    const res = await fetch("/api/admin/media", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    const json = (await res.json()) as { items?: PortfolioMediaItem[]; error?: string };
    if (!res.ok || !json.items) {
      notify("error", "Unable to delete photo.");
      return;
    }
    setMediaItems(json.items);
    notify("ok", "Photo removed from portfolio.");
    void refreshLogs();
  }

  async function handleSaveStudio(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (savingStudio) return;
    setSavingStudio(true);
    setStatusBanner(null);

    try {
      const res = await fetch("/api/admin/studio", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(studio),
      });
      const json = (await res.json()) as { studio?: SiteStudioConfig; error?: string };
      if (!res.ok || !json.studio) {
        notify("error", json.error || "Unable to save studio settings.");
        return;
      }
      setStudio(json.studio);
      notify("ok", "Site studio settings saved and published.");
      void refreshLogs();
    } catch {
      notify("error", "Network error saving studio settings.");
    } finally {
      setSavingStudio(false);
    }
  }

  const publishedCount = vacancies.filter((v) => v.status === "published").length;

  return (
    <main className="mx-auto max-w-6xl px-4 pb-16 pt-8 sm:px-6 sm:pt-12">
      {/* Studio Top Bar */}
      <header className="studio-card rounded-2xl p-5 sm:p-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#8a5e1a]">
              Admin Studio · {currentUser.role.replace("_", " ")}
            </p>
            <h1 className="mt-1 text-2xl font-semibold text-[#111c16] sm:text-3xl">
              {currentUser.fullName || currentUser.email}
            </h1>
            <p className="mt-1 text-sm text-[#4b5e53]">{currentUser.email}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#111c16]/15 bg-[#faf7f2] px-4 text-sm font-medium text-[#111c16] hover:border-[#14532d]/45"
            >
              <span>View site</span>
              <ExternalLink size={14} aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#111c16]/15 bg-white px-4 text-sm font-medium text-[#25362c] hover:border-red-600/40 hover:text-red-700"
            >
              <LogOut size={15} aria-hidden="true" />
              <span>Sign out</span>
            </button>
          </div>
        </div>

        <dl className="mt-6 grid grid-cols-2 gap-3 border-t border-[#111c16]/10 pt-5 sm:grid-cols-4">
          <div className="rounded-xl border border-[#111c16]/10 bg-[#faf7f2] p-3.5">
            <dt className="text-xs text-[#4b5e53]">Published jobs</dt>
            <dd className="mt-1 text-xl font-semibold text-[#14532d]">{publishedCount}</dd>
          </div>
          <div className="rounded-xl border border-[#111c16]/10 bg-[#faf7f2] p-3.5">
            <dt className="text-xs text-[#4b5e53]">Total job records</dt>
            <dd className="mt-1 text-xl font-semibold text-[#111c16]">{vacancies.length}</dd>
          </div>
          <div className="rounded-xl border border-[#111c16]/10 bg-[#faf7f2] p-3.5">
            <dt className="text-xs text-[#4b5e53]">Portfolio photos</dt>
            <dd className="mt-1 text-xl font-semibold text-[#111c16]">{mediaItems.length}</dd>
          </div>
          <div className="rounded-xl border border-[#111c16]/10 bg-[#faf7f2] p-3.5">
            <dt className="text-xs text-[#4b5e53]">Recent audit events</dt>
            <dd className="mt-1 text-xl font-semibold text-[#111c16]">{logs.length}</dd>
          </div>
        </dl>
      </header>

      {/* Navigation Tabs */}
      <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Admin sections">
        {(
          [
            { id: "jobs", label: "Jobs & Vacancies", Icon: Briefcase },
            { id: "photos", label: "Portfolio Photos", Icon: ImagePlus },
            { id: "studio", label: "Site Studio & Media", Icon: Sliders },
            { id: "logs", label: "Activity Log", Icon: CheckCircle2 },
          ] as const
        ).map(({ id, label, Icon }) => {
          const active = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(id)}
              className={`inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-medium transition-colors ${
                active
                  ? "bg-[#14532d] font-semibold text-[#faf7f2]"
                  : "border border-[#111c16]/15 bg-white text-[#25362c] hover:border-[#14532d]/45 hover:text-[#14532d]"
              }`}
            >
              <Icon size={16} aria-hidden="true" />
              <span>{label}</span>
            </button>
          );
        })}
      </div>

      {statusBanner && (
        <div
          role="status"
          className={`mt-5 rounded-xl border p-4 text-sm ${
            statusBanner.kind === "ok"
              ? "border-[#14532d]/30 bg-[#14532d]/10 text-[#14532d]"
              : "border-red-600/30 bg-red-50 text-red-900"
          }`}
        >
          {statusBanner.text}
        </div>
      )}

      {/* TAB 1: JOBS */}
      {activeTab === "jobs" && (
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <form onSubmit={handleSaveJob} className="studio-card space-y-4 rounded-2xl p-6 lg:col-span-5">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-[#111c16]">
                {editingJobId ? "Edit job listing" : "Post a job listing"}
              </h2>
              {editingJobId && (
                <button
                  type="button"
                  onClick={resetJobForm}
                  className="text-xs font-semibold text-[#14532d] hover:underline"
                >
                  Cancel edit
                </button>
              )}
            </div>

            <div>
              <label htmlFor="job-title" className="block text-xs font-medium text-[#4b5e53]">
                Role title *
              </label>
              <input
                id="job-title"
                required
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
                placeholder="e.g. Assistant Conservator (Paintings)"
                className="mt-1.5 h-11 w-full rounded-xl border border-[#111c16]/15 bg-[#faf7f2] px-3.5 text-sm text-[#111c16]"
              />
            </div>

            <div>
              <label htmlFor="job-org" className="block text-xs font-medium text-[#4b5e53]">
                Museum / Institution *
              </label>
              <input
                id="job-org"
                required
                value={jobOrganisation}
                onChange={(e) => setJobOrganisation(e.target.value)}
                placeholder="e.g. National Museum, New Delhi"
                className="mt-1.5 h-11 w-full rounded-xl border border-[#111c16]/15 bg-[#faf7f2] px-3.5 text-sm text-[#111c16]"
              />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="job-cat" className="block text-xs font-medium text-[#4b5e53]">
                  Category *
                </label>
                <select
                  id="job-cat"
                  required
                  value={jobCategoryId}
                  onChange={(e) => setJobCategoryId(e.target.value)}
                  className="mt-1.5 h-11 w-full rounded-xl border border-[#111c16]/15 bg-[#faf7f2] px-3 text-sm text-[#111c16]"
                >
                  {initialCategories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="job-type" className="block text-xs font-medium text-[#4b5e53]">
                  Opportunity type
                </label>
                <select
                  id="job-type"
                  value={jobType}
                  onChange={(e) => setJobType(e.target.value as VacancyRow["opportunity_type"])}
                  className="mt-1.5 h-11 w-full rounded-xl border border-[#111c16]/15 bg-[#faf7f2] px-3 text-sm text-[#111c16]"
                >
                  <option value="job">Job</option>
                  <option value="internship">Internship</option>
                  <option value="fellowship">Fellowship</option>
                  <option value="scholarship">Scholarship</option>
                  <option value="volunteering">Volunteering</option>
                  <option value="residency">Residency</option>
                  <option value="grant">Grant</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="job-country" className="block text-xs font-medium text-[#4b5e53]">
                  Country *
                </label>
                <input
                  id="job-country"
                  required
                  value={jobCountry}
                  onChange={(e) => setJobCountry(e.target.value)}
                  className="mt-1.5 h-11 w-full rounded-xl border border-[#111c16]/15 bg-[#faf7f2] px-3.5 text-sm text-[#111c16]"
                />
              </div>

              <div>
                <label htmlFor="job-city" className="block text-xs font-medium text-[#4b5e53]">
                  City
                </label>
                <input
                  id="job-city"
                  value={jobCity}
                  onChange={(e) => setJobCity(e.target.value)}
                  placeholder="Optional"
                  className="mt-1.5 h-11 w-full rounded-xl border border-[#111c16]/15 bg-[#faf7f2] px-3.5 text-sm text-[#111c16]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="job-mode" className="block text-xs font-medium text-[#4b5e53]">
                  Workplace
                </label>
                <select
                  id="job-mode"
                  value={jobWorkplace}
                  onChange={(e) => setJobWorkplace(e.target.value as VacancyRow["workplace_type"])}
                  className="mt-1.5 h-11 w-full rounded-xl border border-[#111c16]/15 bg-[#faf7f2] px-3 text-sm text-[#111c16]"
                >
                  <option value="onsite">On-site</option>
                  <option value="hybrid">Hybrid</option>
                  <option value="remote">Remote</option>
                </select>
              </div>

              <div>
                <label htmlFor="job-salary" className="block text-xs font-medium text-[#4b5e53]">
                  Salary / Stipend
                </label>
                <input
                  id="job-salary"
                  value={jobSalary}
                  onChange={(e) => setJobSalary(e.target.value)}
                  placeholder="Optional"
                  className="mt-1.5 h-11 w-full rounded-xl border border-[#111c16]/15 bg-[#faf7f2] px-3.5 text-sm text-[#111c16]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:items-end">
              <div>
                <label htmlFor="job-deadline" className="block text-xs font-medium text-[#4b5e53]">
                  Deadline
                </label>
                <input
                  id="job-deadline"
                  type="date"
                  disabled={jobRolling}
                  value={jobDeadline}
                  onChange={(e) => setJobDeadline(e.target.value)}
                  className="mt-1.5 h-11 w-full rounded-xl border border-[#111c16]/15 bg-[#faf7f2] px-3 text-sm text-[#111c16] disabled:opacity-40"
                />
              </div>
              <label className="flex h-11 items-center gap-2.5 text-sm text-[#25362c]">
                <input
                  type="checkbox"
                  checked={jobRolling}
                  onChange={(e) => setJobRolling(e.target.checked)}
                  className="h-4 w-4 accent-[#14532d]"
                />
                <span>Rolling deadline</span>
              </label>
            </div>

            <div>
              <label htmlFor="job-url" className="block text-xs font-medium text-[#4b5e53]">
                Official application URL *
              </label>
              <input
                id="job-url"
                type="url"
                required
                value={jobUrl}
                onChange={(e) => setJobUrl(e.target.value)}
                placeholder="https://..."
                className="mt-1.5 h-11 w-full rounded-xl border border-[#111c16]/15 bg-[#faf7f2] px-3.5 text-sm text-[#111c16]"
              />
            </div>

            <div>
              <label htmlFor="job-summary" className="block text-xs font-medium text-[#4b5e53]">
                Short summary *
              </label>
              <textarea
                id="job-summary"
                rows={3}
                required
                value={jobSummary}
                onChange={(e) => setJobSummary(e.target.value)}
                placeholder="Brief factual summary of the opportunity and eligibility."
                className="mt-1.5 w-full rounded-xl border border-[#111c16]/15 bg-[#faf7f2] p-3 text-sm text-[#111c16]"
              />
            </div>

            <div>
              <label htmlFor="job-status" className="block text-xs font-medium text-[#4b5e53]">
                Visibility status
              </label>
              <select
                id="job-status"
                value={jobStatus}
                onChange={(e) => setJobStatus(e.target.value as VacancyRow["status"])}
                className="mt-1.5 h-11 w-full rounded-xl border border-[#111c16]/15 bg-[#faf7f2] px-3 text-sm text-[#111c16]"
              >
                <option value="published">Published (live on /jobs)</option>
                <option value="draft">Draft (hidden)</option>
                <option value="archived">Archived</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={savingJob}
              className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[#14532d] px-5 text-sm font-semibold text-[#faf7f2] hover:bg-[#0f3f22] disabled:opacity-50"
            >
              {savingJob ? "Saving..." : editingJobId ? "Update job listing" : "Publish job listing"}
            </button>
          </form>

          <div className="space-y-3 lg:col-span-7">
            <h2 className="text-lg font-semibold text-[#111c16]">
              Posted vacancies ({vacancies.length})
            </h2>
            {vacancies.length === 0 ? (
              <div className="studio-card rounded-2xl p-6 text-sm text-[#4b5e53]">
                No custom vacancies posted yet. Use the form on the left to add one — your 12 official career portals remain live on /jobs automatically.
              </div>
            ) : (
              vacancies.map((item) => (
                <article
                  key={item.id}
                  className="studio-card flex flex-col gap-3 rounded-2xl p-5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span
                        className={`rounded-full px-2.5 py-0.5 font-semibold ${
                          item.status === "published"
                            ? "bg-[#14532d]/12 text-[#14532d]"
                            : "bg-[#f3efe6] text-[#4b5e53]"
                        }`}
                      >
                        {item.status}
                      </span>
                      <span className="text-[#4b5e53]">
                        {item.city ? `${item.city}, ` : ""}
                        {item.country}
                      </span>
                    </div>
                    <h3 className="mt-1.5 text-base font-semibold text-[#111c16]">{item.title}</h3>
                    <p className="text-xs text-[#4b5e53]">{item.institution_name_override}</p>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      onClick={() => startEditJob(item)}
                      className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[#111c16]/15 bg-[#faf7f2] px-3.5 text-xs font-medium text-[#111c16] hover:border-[#14532d]/45"
                    >
                      <Pencil size={13} aria-hidden="true" />
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteJob(item.id)}
                      aria-label={`Delete ${item.title}`}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#111c16]/15 bg-white text-red-700 hover:border-red-600/40"
                    >
                      <Trash2 size={14} aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))
            )}
          </div>
        </div>
      )}

      {/* TAB 2: PORTFOLIO PHOTOS */}
      {activeTab === "photos" && (
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <form onSubmit={handleSavePhoto} className="studio-card space-y-4 rounded-2xl p-6 lg:col-span-5">
            <h2 className="text-lg font-semibold text-[#111c16]">Add portfolio photograph</h2>

            <div>
              <label htmlFor="photo-section" className="block text-xs font-medium text-[#4b5e53]">
                Portfolio section
              </label>
              <select
                id="photo-section"
                value={photoSection}
                onChange={(e) => setPhotoSection(e.target.value as PortfolioMediaSection)}
                className="mt-1.5 h-11 w-full rounded-xl border border-[#111c16]/15 bg-[#faf7f2] px-3 text-sm text-[#111c16]"
              >
                <option value="photography">Field Photography</option>
                <option value="exhibitions">Exhibitions</option>
                <option value="assf">Conservation &amp; Manuscripts</option>
                <option value="vazhachal">Vazhachal Forest Museum</option>
              </select>
            </div>

            <div>
              <label htmlFor="photo-title" className="block text-xs font-medium text-[#4b5e53]">
                Title *
              </label>
              <input
                id="photo-title"
                required
                value={photoTitle}
                onChange={(e) => setPhotoTitle(e.target.value)}
                placeholder="e.g. Gallery installation at SSUS"
                className="mt-1.5 h-11 w-full rounded-xl border border-[#111c16]/15 bg-[#faf7f2] px-3.5 text-sm text-[#111c16]"
              />
            </div>

            <div>
              <label htmlFor="photo-location" className="block text-xs font-medium text-[#4b5e53]">
                Place / Year
              </label>
              <input
                id="photo-location"
                value={photoLocation}
                onChange={(e) => setPhotoLocation(e.target.value)}
                placeholder="e.g. Kalady, Kerala · 2025"
                className="mt-1.5 h-11 w-full rounded-xl border border-[#111c16]/15 bg-[#faf7f2] px-3.5 text-sm text-[#111c16]"
              />
            </div>

            <div>
              <label htmlFor="photo-caption" className="block text-xs font-medium text-[#4b5e53]">
                Caption
              </label>
              <textarea
                id="photo-caption"
                rows={2}
                value={photoCaption}
                onChange={(e) => setPhotoCaption(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#111c16]/15 bg-[#faf7f2] p-3 text-sm text-[#111c16]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#4b5e53]">
                Upload image or paste URL *
              </label>
              <div className="mt-1.5 flex items-center gap-2">
                <label className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-xl border border-[#14532d]/30 bg-[#f3efe6] px-4 text-xs font-semibold text-[#14532d] hover:border-[#14532d]">
                  <Upload size={14} aria-hidden="true" />
                  <span>{uploadingField === "photo" ? "Uploading..." : "Choose image"}</span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/avif"
                    className="sr-only"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) void uploadAssetFile(file, "photo");
                    }}
                  />
                </label>
              </div>
              <input
                type="url"
                required
                value={photoUrl}
                onChange={(e) => setPhotoUrl(e.target.value)}
                placeholder="https://... (auto-filled after upload)"
                className="mt-2 h-11 w-full rounded-xl border border-[#111c16]/15 bg-[#faf7f2] px-3.5 text-sm text-[#111c16]"
              />
            </div>

            <button
              type="submit"
              disabled={savingPhoto || !photoUrl}
              className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[#14532d] px-5 text-sm font-semibold text-[#faf7f2] hover:bg-[#0f3f22] disabled:opacity-50"
            >
              {savingPhoto ? "Saving..." : "Add photo to /portfolio"}
            </button>
          </form>

          <div className="space-y-4 lg:col-span-7">
            <h2 className="text-lg font-semibold text-[#111c16]">
              Uploaded photos ({mediaItems.length})
            </h2>
            {mediaItems.length === 0 ? (
              <div className="studio-card rounded-2xl p-6 text-sm text-[#4b5e53]">
                No photos uploaded yet. Upload your exhibition, conservation, or fieldwork photos on the left to show a gallery section on /portfolio.
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {mediaItems.map((item) => (
                  <article key={item.id} className="studio-card overflow-hidden rounded-2xl">
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="h-44 w-full object-cover"
                    />
                    <div className="p-4">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-xs font-semibold text-[#8a5e1a]">{item.section}</p>
                          <h3 className="mt-0.5 text-sm font-semibold text-[#111c16]">{item.title}</h3>
                          {item.location && (
                            <p className="text-xs text-[#4b5e53]">{item.location}</p>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDeletePhoto(item.id)}
                          aria-label={`Remove ${item.title}`}
                          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#111c16]/15 bg-white text-red-700 hover:border-red-600/40"
                        >
                          <Trash2 size={14} aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: SITE STUDIO & MEDIA */}
      {activeTab === "studio" && (
        <form onSubmit={handleSaveStudio} className="studio-card mt-6 space-y-6 rounded-2xl p-6 sm:p-8">
          <div>
            <h2 className="text-lg font-semibold text-[#111c16]">Homepage copy &amp; section visibility</h2>
            <p className="mt-1 text-sm text-[#4b5e53]">
              Update your homepage introduction or toggle video/audio showcase blocks.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="studio-title" className="block text-xs font-medium text-[#4b5e53]">
                Hero heading
              </label>
              <input
                id="studio-title"
                required
                value={studio.heroTitle}
                onChange={(e) => setStudio((p) => ({ ...p, heroTitle: e.target.value }))}
                className="mt-1.5 h-11 w-full rounded-xl border border-[#111c16]/15 bg-[#faf7f2] px-3.5 text-sm text-[#111c16]"
              />
            </div>

            <div>
              <label htmlFor="studio-subtitle" className="block text-xs font-medium text-[#4b5e53]">
                Hero role line
              </label>
              <input
                id="studio-subtitle"
                required
                value={studio.heroSubtitle}
                onChange={(e) => setStudio((p) => ({ ...p, heroSubtitle: e.target.value }))}
                className="mt-1.5 h-11 w-full rounded-xl border border-[#111c16]/15 bg-[#faf7f2] px-3.5 text-sm text-[#111c16]"
              />
            </div>
          </div>

          <div>
            <label htmlFor="studio-desc" className="block text-xs font-medium text-[#4b5e53]">
              Homepage summary paragraph
            </label>
            <textarea
              id="studio-desc"
              rows={3}
              required
              value={studio.heroDescription}
              onChange={(e) => setStudio((p) => ({ ...p, heroDescription: e.target.value }))}
              className="mt-1.5 w-full rounded-xl border border-[#111c16]/15 bg-[#faf7f2] p-3 text-sm text-[#111c16]"
            />
          </div>

          <div className="grid grid-cols-1 gap-3 border-t border-[#111c16]/10 pt-5 sm:grid-cols-3">
            {(
              [
                { key: "showPortfolioSection", label: "Show Selected Work" },
                { key: "showJobsPreviewSection", label: "Show Job Portals Preview" },
                { key: "showContactSection", label: "Show Contact Section" },
                { key: "showVideoSection", label: "Show Featured Video" },
                { key: "showAudioSection", label: "Show Audio Track" },
              ] as const
            ).map(({ key, label }) => (
              <label
                key={key}
                className="flex items-center gap-2.5 rounded-xl border border-[#111c16]/10 bg-[#faf7f2] p-3.5 text-sm text-[#25362c]"
              >
                <input
                  type="checkbox"
                  checked={studio[key]}
                  onChange={(e) => setStudio((p) => ({ ...p, [key]: e.target.checked }))}
                  className="h-4 w-4 accent-[#14532d]"
                />
                <span>{label}</span>
              </label>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-6 border-t border-[#111c16]/10 pt-5 lg:grid-cols-2">
            {/* Featured Video */}
            <div className="space-y-3 rounded-xl border border-[#111c16]/10 bg-[#faf7f2] p-4">
              <h3 className="text-sm font-semibold text-[#111c16]">Featured video (YouTube or MP4)</h3>
              <input
                placeholder="Video title"
                value={studio.featuredVideoTitle}
                onChange={(e) => setStudio((p) => ({ ...p, featuredVideoTitle: e.target.value }))}
                className="h-11 w-full rounded-xl border border-[#111c16]/15 bg-white px-3.5 text-sm text-[#111c16]"
              />
              <div className="flex flex-wrap items-center gap-2">
                <label className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl border border-[#14532d]/30 bg-white px-3.5 text-xs font-semibold text-[#14532d]">
                  <Upload size={14} aria-hidden="true" />
                  <span>{uploadingField === "video" ? "Uploading..." : "Upload MP4/WebM"}</span>
                  <input
                    type="file"
                    accept="video/mp4,video/webm,video/quicktime"
                    className="sr-only"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) void uploadAssetFile(file, "video");
                    }}
                  />
                </label>
              </div>
              <input
                placeholder="YouTube URL or uploaded MP4 URL"
                value={studio.featuredVideoUrl}
                onChange={(e) => setStudio((p) => ({ ...p, featuredVideoUrl: e.target.value }))}
                className="h-11 w-full rounded-xl border border-[#111c16]/15 bg-white px-3.5 text-sm text-[#111c16]"
              />
              <input
                placeholder="Poster / thumbnail URL (optional)"
                value={studio.featuredVideoThumbnail}
                onChange={(e) =>
                  setStudio((p) => ({ ...p, featuredVideoThumbnail: e.target.value }))
                }
                className="h-11 w-full rounded-xl border border-[#111c16]/15 bg-white px-3.5 text-sm text-[#111c16]"
              />
            </div>

            {/* Featured Audio */}
            <div className="space-y-3 rounded-xl border border-[#111c16]/10 bg-[#faf7f2] p-4">
              <h3 className="text-sm font-semibold text-[#111c16]">Featured audio track (MP3 / OGG)</h3>
              <input
                placeholder="Audio track title"
                value={studio.featuredAudioTitle}
                onChange={(e) => setStudio((p) => ({ ...p, featuredAudioTitle: e.target.value }))}
                className="h-11 w-full rounded-xl border border-[#111c16]/15 bg-white px-3.5 text-sm text-[#111c16]"
              />
              <div className="flex flex-wrap items-center gap-2">
                <label className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl border border-[#14532d]/30 bg-white px-3.5 text-xs font-semibold text-[#14532d]">
                  <Upload size={14} aria-hidden="true" />
                  <span>{uploadingField === "audio" ? "Uploading..." : "Upload MP3/WAV/OGG"}</span>
                  <input
                    type="file"
                    accept="audio/mpeg,audio/mp3,audio/wav,audio/ogg,audio/mp4,audio/aac,audio/x-m4a"
                    className="sr-only"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) void uploadAssetFile(file, "audio");
                    }}
                  />
                </label>
              </div>
              <input
                placeholder="Audio URL (uploaded or licensed audio URL)"
                value={studio.featuredAudioUrl}
                onChange={(e) => setStudio((p) => ({ ...p, featuredAudioUrl: e.target.value }))}
                className="h-11 w-full rounded-xl border border-[#111c16]/15 bg-white px-3.5 text-sm text-[#111c16]"
              />
              <input
                placeholder="Credit / license attribution"
                value={studio.featuredAudioLicense}
                onChange={(e) => setStudio((p) => ({ ...p, featuredAudioLicense: e.target.value }))}
                className="h-11 w-full rounded-xl border border-[#111c16]/15 bg-white px-3.5 text-sm text-[#111c16]"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={savingStudio}
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#14532d] px-7 text-sm font-semibold text-[#faf7f2] hover:bg-[#0f3f22] disabled:opacity-50"
          >
            {savingStudio ? "Saving studio settings..." : "Save studio settings"}
          </button>
        </form>
      )}

      {/* TAB 4: AUDIT LOG */}
      {activeTab === "logs" && (
        <div className="studio-card mt-6 overflow-x-auto rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-[#111c16]">Recent admin activity</h2>
          <table className="mt-4 w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[#111c16]/10 text-xs uppercase text-[#4b5e53]">
                <th className="py-2 pr-4">Action</th>
                <th className="py-2 pr-4">Entity</th>
                <th className="py-2 pr-4">Actor</th>
                <th className="py-2">Time (UTC)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#111c16]/[0.08] text-[#25362c]">
              {logs.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-4 text-[#4b5e53]">
                    No admin actions recorded yet.
                  </td>
                </tr>
              ) : (
                logs.map((entry) => (
                  <tr key={entry.id}>
                    <td className="py-2.5 pr-4 font-semibold text-[#14532d]">{entry.action}</td>
                    <td className="py-2.5 pr-4">{entry.entity_type}</td>
                    <td className="py-2.5 pr-4">{entry.actor_email ?? "—"}</td>
                    <td className="py-2.5 text-xs text-[#4b5e53]">
                      {entry.created_at.slice(0, 19).replace("T", " ")}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}
