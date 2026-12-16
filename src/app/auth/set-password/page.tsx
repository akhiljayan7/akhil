"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, CheckCircle2, KeyRound, Lock } from "lucide-react";
import { ROUTES } from "@/lib/routes";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";

export default function SetPasswordPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;
    setErrorMsg(null);

    if (password.length < 10) {
      setErrorMsg("Please choose a strong password of at least 10 characters.");
      return;
    }
    if (password !== confirmPassword) {
      setErrorMsg("Passwords do not match.");
      return;
    }

    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      setErrorMsg("Authentication service is not configured yet.");
      return;
    }

    setSubmitting(true);
    try {
      const { error } = await supabase.auth.updateUser({ password });
      if (error) {
        setErrorMsg(error.message);
        return;
      }
      setDone(true);
      setTimeout(() => {
        router.replace(ROUTES.adminDashboard);
        router.refresh();
      }, 1200);
    } catch {
      setErrorMsg("Unable to update password. Please open your invite link again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="mx-auto max-w-md px-5 py-16">
      <div className="colourful-card rounded-[16px] p-6 sm:p-8">
        <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[var(--accent-bronze)] uppercase">
          <KeyRound size={14} aria-hidden="true" />
          <span>Account Security · akhiltj.in</span>
        </div>

        <h1 className="font-editorial mt-2 text-3xl font-bold text-[var(--text-ink)]">
          Set Your Password
        </h1>
        <p className="mt-1.5 text-sm text-[var(--text-muted)]">
          Choose a strong private password for your account. Never share it with anyone.
        </p>

        {errorMsg ? (
          <div
            role="alert"
            className="mt-5 flex items-start gap-2 rounded-lg border border-[#e4b4b0] bg-[#fef3f2] p-3 text-sm text-[#912018]"
          >
            <AlertCircle size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
            <span>{errorMsg}</span>
          </div>
        ) : null}

        {done ? (
          <div className="mt-6 flex items-start gap-2 rounded-lg border border-emerald-300 bg-emerald-50 p-4 text-sm text-emerald-900">
            <CheckCircle2 size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
            <div>
              <p className="font-semibold">Password saved successfully.</p>
              <p className="mt-1 text-xs">
                Redirecting you now, or open{" "}
                <Link href={ROUTES.adminLogin} className="underline">
                  /admin/login
                </Link>
                .
              </p>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="new-password" className="block text-sm font-semibold">
                New Password (min 10 characters)
              </label>
              <input
                id="new-password"
                type="password"
                required
                minLength={10}
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="field-control mt-1.5"
              />
            </div>

            <div>
              <label htmlFor="confirm-password" className="block text-sm font-semibold">
                Confirm New Password
              </label>
              <input
                id="confirm-password"
                type="password"
                required
                minLength={10}
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="field-control mt-1.5"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[var(--accent-forest)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--accent-forest-hover)] disabled:opacity-60"
            >
              <Lock size={15} aria-hidden="true" />
              <span>{submitting ? "Saving..." : "Save Password & Continue"}</span>
            </button>
          </form>
        )}
      </div>
    </main>
  );
}
