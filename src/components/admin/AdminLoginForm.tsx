"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, CheckCircle2, Eye, EyeOff, KeyRound, Lock, ShieldCheck } from "lucide-react";
import { ROUTES } from "@/lib/routes";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";

interface AdminLoginFormProps {
  supabaseConfigured: boolean;
  initialMfaChallenge: boolean;
  reason?: string;
}

export function AdminLoginForm({
  supabaseConfigured,
  initialMfaChallenge,
  reason,
}: AdminLoginFormProps) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [mfaStep, setMfaStep] = useState(initialMfaChallenge);
  const [totpCode, setTotpCode] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [sendingReset, setSendingReset] = useState(false);
  const [resetMsg, setResetMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(() => {
    if (reason === "forbidden") {
      return "This signed-in account does not hold administrator permissions.";
    }
    if (reason === "unconfigured") {
      return "Supabase credentials are not configured in this environment.";
    }
    return null;
  });

  const handlePasswordSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;
    setErrorMsg(null);
    setResetMsg(null);
    setSubmitting(true);

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = (await response.json()) as {
        ok: boolean;
        mfaRequired?: boolean;
        message?: string;
      };

      if (!response.ok || !data.ok) {
        setErrorMsg(data.message || "Sign-in failed.");
        return;
      }

      if (data.mfaRequired) {
        setMfaStep(true);
        return;
      }

      router.replace(ROUTES.adminDashboard);
      router.refresh();
    } catch {
      setErrorMsg("Network error while signing in. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleSendPasswordReset = async () => {
    if (sendingReset || !supabaseConfigured) return;
    setErrorMsg(null);
    setResetMsg(null);

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !trimmedEmail.includes("@")) {
      setErrorMsg("Enter your administrator email address above first.");
      return;
    }

    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      setErrorMsg("Supabase client is unavailable.");
      return;
    }

    setSendingReset(true);
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(trimmedEmail, {
        redirectTo: `${window.location.origin}/admin/login`,
      });
      if (error) {
        setErrorMsg(error.message);
      } else {
        setResetMsg("Password reset link requested. Check your email inbox.");
      }
    } catch {
      setErrorMsg("Unable to send password reset email right now.");
    } finally {
      setSendingReset(false);
    }
  };

  const handleMfaSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const supabase = createSupabaseBrowserClient();
      if (!supabase) {
        setErrorMsg("Supabase client is unavailable.");
        return;
      }

      const { data: factorsData, error: factorsErr } = await supabase.auth.mfa.listFactors();
      if (factorsErr) {
        setErrorMsg(factorsErr.message);
        return;
      }

      const totpFactor = factorsData.totp.find((f) => f.status === "verified");
      if (!totpFactor) {
        setErrorMsg("No verified authenticator factor found.");
        return;
      }

      const { data: challengeData, error: challengeErr } = await supabase.auth.mfa.challenge({
        factorId: totpFactor.id,
      });
      if (challengeErr || !challengeData) {
        setErrorMsg(challengeErr?.message ?? "Unable to create MFA challenge.");
        return;
      }

      const { error: verifyErr } = await supabase.auth.mfa.verify({
        factorId: totpFactor.id,
        challengeId: challengeData.id,
        code: totpCode.trim(),
      });
      if (verifyErr) {
        setErrorMsg(verifyErr.message);
        return;
      }

      router.replace(ROUTES.adminDashboard);
      router.refresh();
    } catch {
      setErrorMsg("Two-factor verification failed.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="studio-card mx-auto w-full max-w-md rounded-2xl p-6 sm:p-8">
      <div className="flex items-center gap-3">
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#14532d] text-[#faf7f2]">
          {mfaStep ? (
            <ShieldCheck size={20} aria-hidden="true" />
          ) : (
            <Lock size={20} aria-hidden="true" />
          )}
        </span>
        <div>
          <h1 className="text-xl font-semibold text-[#111c16]">
            {mfaStep ? "Two-factor verification" : "Administrator sign in"}
          </h1>
          <p className="text-sm text-[#4b5e53]">
            {mfaStep
              ? "Enter your 6-digit authenticator code."
              : "Manage jobs, portfolio photos, and site studio settings."}
          </p>
        </div>
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="mt-5 flex items-start gap-2.5 rounded-xl border border-red-600/30 bg-red-50 p-3.5 text-sm text-red-900"
        >
          <AlertCircle size={18} className="mt-0.5 shrink-0 text-red-700" aria-hidden="true" />
          <span>{errorMsg}</span>
        </div>
      )}

      {resetMsg && (
        <div
          role="status"
          className="mt-5 flex items-start gap-2.5 rounded-xl border border-[#14532d]/30 bg-[#14532d]/10 p-3.5 text-sm text-[#14532d]"
        >
          <CheckCircle2 size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
          <span>{resetMsg}</span>
        </div>
      )}

      {!mfaStep ? (
        <form onSubmit={handlePasswordSubmit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="admin-email" className="block text-sm font-medium text-[#25362c]">
              Administrator email
            </label>
            <input
              id="admin-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
              className="mt-2 h-12 w-full rounded-xl border border-[#111c16]/15 bg-[#faf7f2] px-4 text-base text-[#111c16] placeholder:text-[#718278]"
            />
          </div>

          <div>
            <label htmlFor="admin-password" className="block text-sm font-medium text-[#25362c]">
              Password
            </label>
            <div className="relative mt-2">
              <input
                id="admin-password"
                type={showPassword ? "text" : "password"}
                required
                autoComplete="current-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter your password"
                className="h-12 w-full rounded-xl border border-[#111c16]/15 bg-[#faf7f2] pl-4 pr-12 text-base text-[#111c16] placeholder:text-[#718278]"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-2 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-[#4b5e53] hover:text-[#111c16]"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting || !supabaseConfigured}
            className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[#14532d] px-6 text-base font-semibold text-[#faf7f2] transition-colors hover:bg-[#0f3f22] disabled:opacity-50"
          >
            {submitting ? "Signing in..." : "Sign in to Admin Studio"}
          </button>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#111c16]/10 pt-4 text-sm">
            <button
              type="button"
              onClick={handleSendPasswordReset}
              disabled={sendingReset || !supabaseConfigured}
              className="inline-flex items-center gap-1.5 text-[#4b5e53] transition-colors hover:text-[#14532d] disabled:opacity-50"
            >
              <KeyRound size={15} aria-hidden="true" />
              <span>{sendingReset ? "Sending..." : "Forgot / reset password"}</span>
            </button>
            <Link href="/" className="text-[#4b5e53] hover:text-[#111c16]">
              Back to site
            </Link>
          </div>
        </form>
      ) : (
        <form onSubmit={handleMfaSubmit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="admin-totp" className="block text-sm font-medium text-[#25362c]">
              6-digit verification code
            </label>
            <input
              id="admin-totp"
              type="text"
              inputMode="numeric"
              pattern="[0-9]{6}"
              required
              autoComplete="one-time-code"
              value={totpCode}
              onChange={(event) => setTotpCode(event.target.value)}
              placeholder="123456"
              className="mt-2 h-12 w-full rounded-xl border border-[#111c16]/15 bg-[#faf7f2] px-4 text-center text-lg tracking-[0.25em] text-[#111c16]"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[#14532d] px-6 text-base font-semibold text-[#faf7f2] transition-colors hover:bg-[#0f3f22] disabled:opacity-50"
          >
            {submitting ? "Verifying..." : "Verify & continue"}
          </button>
        </form>
      )}
    </div>
  );
}
