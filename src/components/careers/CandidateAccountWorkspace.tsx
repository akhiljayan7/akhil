"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Bell, Bookmark, Eye, EyeOff, LogOut, Trash2, UserCheck } from "lucide-react";
import { HERITAGE_CAREER_CATEGORIES } from "@/data/career-categories";
import { type JobAlertCriterion } from "@/lib/careers/alert-matcher";
import {
  formatHumanDate,
  OPPORTUNITY_TYPES,
} from "@/lib/careers/validation";
import { type SavedJobSnapshot, useSavedJobs } from "@/lib/careers/use-saved-jobs";
import { doneTopLoading, notifyFeedback, startTopLoading } from "@/lib/feedback";
import { ROUTES } from "@/lib/routes";

interface CandidateAccountWorkspaceProps {
  supabaseConfigured: boolean;
  initialUser: {
    id: string;
    email: string;
    fullName: string | null;
  } | null;
  initialCloudSavedJobs: SavedJobSnapshot[];
  initialAlerts: JobAlertCriterion[];
}

export function CandidateAccountWorkspace({
  supabaseConfigured,
  initialUser,
  initialCloudSavedJobs,
  initialAlerts,
}: CandidateAccountWorkspaceProps) {
  const router = useRouter();
  const { savedJobs: localSavedJobs, removeSaved } = useSavedJobs();

  const [cloudSavedJobs, setCloudSavedJobs] = useState<SavedJobSnapshot[]>(initialCloudSavedJobs);
  const [alerts, setAlerts] = useState<JobAlertCriterion[]>(initialAlerts);

  const [authTab, setAuthTab] = useState<"register" | "signin">("register");
  const [showPassword, setShowPassword] = useState(false);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authSubmitting, setAuthSubmitting] = useState(false);
  const [authNotice, setAuthNotice] = useState<string | null>(null);

  const [alertName, setAlertName] = useState("");
  const [alertKeywords, setAlertKeywords] = useState("");
  const [alertCountries, setAlertCountries] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [alertFrequency, setAlertFrequency] = useState<"daily" | "weekly">("weekly");
  const [alertSubmitting, setAlertSubmitting] = useState(false);
  const [alertNotice, setAlertNotice] = useState<string | null>(null);

  const effectiveSavedJobs = initialUser ? cloudSavedJobs : localSavedJobs;

  const handleCandidateAuthSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (authSubmitting) return;
    setAuthNotice(null);

    if (!supabaseConfigured) {
      setAuthNotice(
        "Supabase project keys are not yet connected. Once connected, registration and sign-in sync saved jobs and alerts across devices."
      );
      return;
    }

    setAuthSubmitting(true);
    startTopLoading();
    try {
      const endpoint =
        authTab === "register" ? "/api/account/register" : "/api/account/login";
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          authTab === "register" ? { fullName, email, password } : { email, password }
        ),
      });
      const json = (await res.json()) as {
        ok: boolean;
        message?: string;
        needsEmailConfirmation?: boolean;
      };
      const msg = json.message || (json.ok ? "Success." : "Authentication failed.");
      setAuthNotice(msg);
      notifyFeedback(msg, json.ok ? "success" : "error");
      if (json.ok && !json.needsEmailConfirmation) {
        router.refresh();
      }
    } catch {
      setAuthNotice("Network error. Please retry.");
      notifyFeedback("Network error. Please retry.", "error");
    } finally {
      doneTopLoading();
      setAuthSubmitting(false);
    }
  };

  const handleSignOut = async () => {
    startTopLoading();
    try {
      await fetch("/api/account/logout", { method: "POST" });
      notifyFeedback("Signed out of your account.", "info");
      router.refresh();
    } finally {
      doneTopLoading();
    }
  };

  const handleRemoveSaved = async (vacancyId: string) => {
    if (initialUser) {
      await fetch("/api/account/saved-jobs", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ vacancyId }),
      });
      setCloudSavedJobs((prev) => prev.filter((j) => j.id !== vacancyId));
    } else {
      removeSaved(vacancyId);
    }
    notifyFeedback("Removed job from Saved jobs.", "info");
  };

  const handleAlertSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (alertSubmitting) return;
    setAlertNotice(null);

    if (!supabaseConfigured || !initialUser) {
      const msg = `Alert preference "${alertName || "Heritage Digest"}" (${alertFrequency}) validated. Sign in with a Supabase candidate account to activate cloud alert delivery.`;
      setAlertNotice(msg);
      notifyFeedback("Alert settings checked.", "info");
      return;
    }

    setAlertSubmitting(true);
    startTopLoading();
    try {
      const countries = alertCountries
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      const res = await fetch("/api/account/alerts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: alertName,
          keywords: alertKeywords,
          categorySlugs: selectedCategories,
          opportunityTypes: selectedTypes,
          countries,
          frequency: alertFrequency,
          isActive: true,
        }),
      });
      const json = (await res.json()) as { item?: JobAlertCriterion; error?: string };
      if (!res.ok || !json.item) {
        const err = json.error || "Unable to save alert.";
        setAlertNotice(err);
        notifyFeedback(err, "error");
        return;
      }
      setAlerts((prev) => [json.item!, ...prev]);
      setAlertName("");
      setAlertKeywords("");
      setAlertCountries("");
      setSelectedCategories([]);
      setSelectedTypes([]);
      setAlertNotice("Job alert saved to your account.");
      notifyFeedback("Job alert saved to your account.", "success");
    } catch {
      setAlertNotice("Network error saving job alert.");
      notifyFeedback("Network error saving job alert.", "error");
    } finally {
      doneTopLoading();
      setAlertSubmitting(false);
    }
  };

  const handleDeleteAlert = async (id: string) => {
    startTopLoading();
    try {
      const res = await fetch("/api/account/alerts", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      if (res.ok) {
        setAlerts((prev) => prev.filter((a) => a.id !== id));
        notifyFeedback("Job alert deleted.", "info");
      } else {
        notifyFeedback("Unable to delete job alert.", "error");
      }
    } finally {
      doneTopLoading();
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      {/* Left: Saved Jobs & Email Alerts */}
      <div className="space-y-8 lg:col-span-7">
        {/* Saved Jobs */}
        <section className="rounded-xl border border-[var(--border-stone)] bg-[var(--bg-surface)] p-6">
          <div className="flex items-center justify-between gap-2 border-b border-[var(--border-stone)] pb-4">
            <div className="flex items-center gap-2">
              <Bookmark size={18} className="text-[var(--accent-forest)]" aria-hidden="true" />
              <h2 className="font-editorial text-2xl font-bold">
                Saved jobs ({effectiveSavedJobs.length})
              </h2>
            </div>
            <Link
              href={ROUTES.jobs}
              className="text-xs font-semibold text-[var(--accent-forest)] hover:underline"
            >
              Browse heritage jobs
            </Link>
          </div>

          {effectiveSavedJobs.length === 0 ? (
            <p className="mt-4 text-sm text-[var(--text-muted)]">
              You have no saved jobs yet. Select <strong>Save</strong> on any listing in{" "}
              <Link href={ROUTES.jobs} className="underline">
                Heritage jobs
              </Link>{" "}
              to bookmark it here.
            </p>
          ) : (
            <ul className="mt-4 divide-y divide-[var(--border-stone)]">
              {effectiveSavedJobs.map((job) => (
                <li key={job.id} className="flex items-start justify-between gap-3 py-3">
                  <div>
                    <Link
                      href={`${ROUTES.jobs}/${job.slug}`}
                      className="font-semibold text-[var(--text-ink)] hover:underline"
                    >
                      {job.title}
                    </Link>
                    <p className="text-xs text-[var(--text-muted)]">
                      {job.institutionName}, {job.country},{" "}
                      {job.deadlineAt
                        ? `deadline ${formatHumanDate(job.deadlineAt)}`
                        : "deadline not listed"}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => void handleRemoveSaved(job.id)}
                    aria-label={`Remove ${job.title} from saved jobs`}
                    className="rounded border border-[var(--border-stone)] p-2 text-[var(--text-muted)] hover:border-[#b42318] hover:text-[#912018]"
                  >
                    <Trash2 size={14} aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Email Alerts Configurator */}
        <section className="rounded-xl border border-[var(--border-stone)] bg-[var(--bg-surface)] p-6">
          <div className="flex items-center gap-2 border-b border-[var(--border-stone)] pb-4">
            <Bell size={18} className="text-[var(--accent-bronze)]" aria-hidden="true" />
            <h2 className="font-editorial text-2xl font-bold">Job alerts</h2>
          </div>

          {alerts.length > 0 ? (
            <ul className="mt-4 space-y-2 border-b border-[var(--border-stone)] pb-4">
              {alerts.map((al) => (
                <li
                  key={al.id}
                  className="flex items-center justify-between gap-3 rounded-lg border border-[var(--border-stone)] bg-[var(--bg-ivory)] px-4 py-2.5 text-xs"
                >
                  <div>
                    <strong className="text-[var(--text-ink)]">{al.name}</strong>{" "}
                    <span className="text-[var(--text-muted)]">
                      ({al.frequency})
                      {al.keywords ? `, keywords "${al.keywords}"` : ""}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => void handleDeleteAlert(al.id)}
                    aria-label={`Delete alert ${al.name}`}
                    className="text-[#912018] hover:underline"
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          ) : null}

          <form onSubmit={handleAlertSubmit} className="mt-5 space-y-4">
            <div>
              <label htmlFor="alert-name" className="block text-sm font-semibold">
                Alert Name
              </label>
              <input
                id="alert-name"
                name="alertName"
                type="text"
                required
                value={alertName}
                onChange={(e) => setAlertName(e.target.value)}
                placeholder="e.g. European Conservation & FSJ Kultur"
                className="field-control mt-1.5"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="alert-keywords" className="block text-sm font-semibold">
                  Keywords
                </label>
                <input
                  id="alert-keywords"
                  name="alertKeywords"
                  type="text"
                  value={alertKeywords}
                  onChange={(e) => setAlertKeywords(e.target.value)}
                  placeholder="e.g. manuscript, curatorial"
                  className="field-control mt-1.5"
                />
              </div>
              <div>
                <label htmlFor="alert-countries" className="block text-sm font-semibold">
                  Countries (comma-separated)
                </label>
                <input
                  id="alert-countries"
                  name="alertCountries"
                  type="text"
                  value={alertCountries}
                  onChange={(e) => setAlertCountries(e.target.value)}
                  placeholder="e.g. India, Germany, UK"
                  className="field-control mt-1.5"
                />
              </div>
            </div>

            <fieldset>
              <legend className="text-sm font-semibold">Sectors</legend>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {HERITAGE_CAREER_CATEGORIES.map((cat) => (
                  <label key={cat.slug} className="inline-flex items-center gap-2 text-xs">
                    <input
                      type="checkbox"
                      checked={selectedCategories.includes(cat.slug)}
                      onChange={(e) =>
                        setSelectedCategories((prev) =>
                          e.target.checked
                            ? [...prev, cat.slug]
                            : prev.filter((s) => s !== cat.slug)
                        )
                      }
                      className="h-4 w-4 accent-[var(--accent-forest)]"
                    />
                    <span>{cat.name}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="text-sm font-semibold">Opportunity Formats</legend>
              <div className="mt-2 flex flex-wrap gap-3">
                {OPPORTUNITY_TYPES.slice(0, 7).map((opt) => (
                  <label key={opt.value} className="inline-flex items-center gap-1.5 text-xs">
                    <input
                      type="checkbox"
                      checked={selectedTypes.includes(opt.value)}
                      onChange={(e) =>
                        setSelectedTypes((prev) =>
                          e.target.checked
                            ? [...prev, opt.value]
                            : prev.filter((t) => t !== opt.value)
                        )
                      }
                      className="h-4 w-4 accent-[var(--accent-forest)]"
                    />
                    <span>{opt.shortLabel}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="text-sm font-semibold">Digest Cadence</legend>
              <div className="mt-2 flex gap-4 text-sm">
                <label className="inline-flex items-center gap-2">
                  <input
                    type="radio"
                    name="alertFrequency"
                    value="daily"
                    checked={alertFrequency === "daily"}
                    onChange={() => setAlertFrequency("daily")}
                    className="accent-[var(--accent-forest)]"
                  />
                  <span>Daily</span>
                </label>
                <label className="inline-flex items-center gap-2">
                  <input
                    type="radio"
                    name="alertFrequency"
                    value="weekly"
                    checked={alertFrequency === "weekly"}
                    onChange={() => setAlertFrequency("weekly")}
                    className="accent-[var(--accent-forest)]"
                  />
                  <span>Weekly</span>
                </label>
              </div>
            </fieldset>

            {alertNotice ? (
              <p role="status" className="rounded-md border border-[#b6cabd] bg-[#edf4ef] p-3 text-xs text-[var(--accent-forest)]">
                {alertNotice}
              </p>
            ) : null}

            <button
              type="submit"
              disabled={alertSubmitting}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[var(--accent-forest)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--accent-forest-hover)] disabled:opacity-60"
            >
              {alertSubmitting ? "Saving Alert..." : "Save Alert Preferences"}
            </button>
          </form>
        </section>
      </div>

      {/* Right: Candidate Registration / Signed-In Card */}
      <aside className="lg:col-span-5">
        <section className="rounded-xl border border-[var(--border-stone)] bg-[var(--bg-surface)] p-6">
          <div className="flex items-center gap-2">
            <UserCheck size={18} className="text-[var(--accent-forest)]" aria-hidden="true" />
            <h2 className="font-editorial text-2xl font-bold">Candidate Account</h2>
          </div>

          {initialUser ? (
            <div className="mt-4 space-y-4">
              <div className="rounded-lg border border-[#b6cabd] bg-[#edf4ef] p-4 text-xs">
                <p className="font-semibold text-[var(--accent-forest)]">Signed in</p>
                <p className="mt-1 text-sm font-semibold text-[var(--text-ink)]">
                  {initialUser.fullName || initialUser.email}
                </p>
                <p className="font-mono-meta text-[var(--text-muted)]">{initialUser.email}</p>
              </div>
              <button
                type="button"
                onClick={() => void handleSignOut()}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md border border-[var(--border-strong)] px-4 py-2 text-sm font-semibold text-[var(--text-ink)] hover:border-[#b42318]"
              >
                <LogOut size={15} aria-hidden="true" />
                <span>Sign Out</span>
              </button>
            </div>
          ) : (
            <>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                Register as a candidate to sync saved jobs, CV drafts, and email alerts across
                devices.
              </p>

              <div className="mt-4 flex gap-2 border-b border-[var(--border-stone)] pb-3">
                <button
                  type="button"
                  onClick={() => setAuthTab("register")}
                  aria-pressed={authTab === "register"}
                  className={`rounded-md px-3.5 py-1.5 text-xs font-semibold ${
                    authTab === "register"
                      ? "bg-[var(--accent-forest)] text-white"
                      : "bg-[var(--bg-stone)] text-[var(--text-ink)]"
                  }`}
                >
                  Create Account
                </button>
                <button
                  type="button"
                  onClick={() => setAuthTab("signin")}
                  aria-pressed={authTab === "signin"}
                  className={`rounded-md px-3.5 py-1.5 text-xs font-semibold ${
                    authTab === "signin"
                      ? "bg-[var(--accent-forest)] text-white"
                      : "bg-[var(--bg-stone)] text-[var(--text-ink)]"
                  }`}
                >
                  Sign In
                </button>
              </div>

              <form onSubmit={handleCandidateAuthSubmit} className="mt-5 space-y-4">
                {authTab === "register" ? (
                  <div>
                    <label htmlFor="candidate-name" className="block text-sm font-semibold">
                      Full Name
                    </label>
                    <input
                      id="candidate-name"
                      name="fullName"
                      type="text"
                      required
                      autoComplete="name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="field-control mt-1.5"
                    />
                  </div>
                ) : null}

                <div>
                  <label htmlFor="candidate-email" className="block text-sm font-semibold">
                    Email Address
                  </label>
                  <input
                    id="candidate-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="username"
                    spellCheck={false}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="field-control mt-1.5"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <label htmlFor="candidate-password" className="block text-sm font-semibold">
                      Password
                    </label>
                    <button
                      type="button"
                      aria-pressed={showPassword}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent-forest)] hover:underline"
                    >
                      {showPassword ? (
                        <EyeOff size={14} aria-hidden="true" />
                      ) : (
                        <Eye size={14} aria-hidden="true" />
                      )}
                      <span>{showPassword ? "Hide" : "Show"}</span>
                    </button>
                  </div>
                  <span id="candidate-pw-hint" className="block text-xs text-[var(--text-muted)]">
                    Minimum 8 characters. Password managers and pasting are supported.
                  </span>
                  <input
                    id="candidate-password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    required
                    minLength={8}
                    autoComplete={authTab === "register" ? "new-password" : "current-password"}
                    aria-describedby="candidate-pw-hint"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="field-control mt-1"
                  />
                </div>

                {authNotice ? (
                  <p role="status" className="rounded-md border border-[var(--accent-amber-border)] bg-[var(--accent-amber-bg)] p-3 text-xs text-[var(--text-ink)]">
                    {authNotice}
                  </p>
                ) : null}

                <button
                  type="submit"
                  disabled={authSubmitting}
                  className="min-h-[48px] w-full rounded-md bg-[var(--accent-forest)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--accent-forest-hover)] disabled:opacity-60"
                >
                  {authSubmitting
                    ? "Processing..."
                    : authTab === "register"
                      ? "Create Candidate Account"
                      : "Sign In"}
                </button>
              </form>
            </>
          )}
        </section>
      </aside>
    </div>
  );
}
