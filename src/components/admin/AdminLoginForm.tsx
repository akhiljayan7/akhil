"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AlertCircle, Eye, EyeOff, KeyRound, Lock, ShieldCheck } from "lucide-react";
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
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSendPasswordSetup = async () => {
    if (sendingReset || !supabaseConfigured) return;
    setErrorMsg(null);
    setResetMsg(null);
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !trimmedEmail.includes("@")) {
      setErrorMsg("Enter your Administrator Email above first, then click the password link button.");
      return;
    }

    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      setErrorMsg("Supabase client is unavailable.");
      return;
    }

    setSendingReset(true);
    try {
      await supabase.auth.resetPasswordForEmail(trimmedEmail, {
        redirectTo: `${window.location.origin}/auth/callback?next=/auth/set-password`,
      });
      setResetMsg(
        "Password setup/reset link requested. Check your email inbox (or spam) and open the link to set your password."
      );
    } catch {
      setErrorMsg("Unable to request password setup email right now. Please try again.");
    } finally {
      setSendingReset(false);
    }
  };

  const handlePasswordSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const json = (await res.json()) as {
        ok: boolean;
        mfaRequired?: boolean;
        message?: string;
      };

      if (!res.ok || !json.ok) {
        setErrorMsg(json.message || "Sign-in failed.");
        return;
      }

      if (json.mfaRequired) {
        setMfaStep(true);
        return;
      }

      router.replace(ROUTES.adminDashboard);
      router.refresh();
    } catch {
      setErrorMsg("Network error signing in. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleMfaSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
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
        setErrorMsg("No verified TOTP authenticator found for this account.");
        return;
      }

      const { error: verifyErr } = await supabase.auth.mfa.challengeAndVerify({
        factorId: totpFactor.id,
        code: totpCode.trim(),
      });

      if (verifyErr) {
        setErrorMsg("Invalid or expired 6-digit verification code.");
        return;
      }

      router.replace(ROUTES.adminDashboard);
      router.refresh();
    } catch {
      setErrorMsg("Unable to verify authenticator code.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-md rounded-xl border border-[var(--border-stone)] bg-[var(--bg-surface)] p-6 shadow-xs sm:p-8">
      <div className="flex items-center gap-2 text-xs font-semibold tracking-widest text-[var(--accent-bronze)] uppercase">
        <Lock size={14} aria-hidden="true" />
        <span>Private Administration · akhiltj.in</span>
      </div>

      <h1 className="editorial-h2 mt-2 font-bold text-[var(--text-ink)]">
        {mfaStep ? "Two-Factor Verification" : "Administrator Sign In"}
      </h1>
      <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
        {mfaStep
          ? "Enter the 6-digit code from your authenticator app to complete your session."
          : "Authorised personnel only. Public administrator registration is disabled."}
      </p>

      {!supabaseConfigured || reason === "unconfigured" ? (
        <div
          role="status"
          className="mt-5 rounded-lg border border-[var(--accent-amber-border)] bg-[var(--accent-amber-bg)] p-4 text-xs leading-relaxed text-[var(--text-ink)]"
        >
          <strong>Authentication Locked (Fail-Closed):</strong> Supabase environment keys are not
          configured yet. Connect your Supabase project in Stage 6 and promote your Super Admin
          account via SQL Editor to sign in.
        </div>
      ) : null}

      {reason === "forbidden" ? (
        <div
          role="alert"
          className="mt-5 rounded-lg border border-[#e4b4b0] bg-[#fef3f2] p-4 text-xs text-[#912018]"
        >
          Access denied: your account does not hold active administrator permissions.
        </div>
      ) : null}

      {errorMsg ? (
        <div
          role="alert"
          className="mt-5 flex items-start gap-2 rounded-lg border border-[#e4b4b0] bg-[#fef3f2] p-3 text-xs text-[#912018]"
        >
          <AlertCircle size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
          <span>{errorMsg}</span>
        </div>
      ) : null}

      {resetMsg ? (
        <div
          role="status"
          className="mt-5 rounded-lg border border-emerald-300 bg-emerald-50 p-3 text-xs leading-relaxed text-emerald-900"
        >
          {resetMsg}
        </div>
      ) : null}

      {!mfaStep ? (
        <form onSubmit={handlePasswordSubmit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="admin-email" className="block text-sm font-semibold">
              Administrator Email
            </label>
            <input
              id="admin-email"
              name="email"
              type="email"
              required
              autoComplete="username"
              spellCheck={false}
              enterKeyHint="next"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="field-control mt-1.5"
            />
          </div>

          <div>
            <div className="flex items-center justify-between">
              <label htmlFor="admin-password" className="block text-sm font-semibold">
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
            <input
              id="admin-password"
              name="password"
              type={showPassword ? "text" : "password"}
              required
              autoComplete="current-password"
              enterKeyHint="done"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="field-control mt-1.5"
            />
          </div>

          <button
            type="submit"
            disabled={submitting || !supabaseConfigured}
            className="min-h-[48px] w-full rounded-md bg-[var(--accent-forest)] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--accent-forest-hover)] disabled:opacity-50"
          >
            {submitting ? "Verifying Session..." : "Sign In"}
          </button>

          <button
            type="button"
            disabled={sendingReset || !supabaseConfigured}
            onClick={() => void handleSendPasswordSetup()}
            className="w-full text-center text-xs font-medium text-[var(--accent-forest)] underline underline-offset-4 hover:opacity-80 disabled:opacity-50"
          >
            {sendingReset
              ? "Sending password setup email..."
              : "First-time setup or forgot password? Email me a password link"}
          </button>
        </form>
      ) : (
        <form onSubmit={handleMfaSubmit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="admin-totp" className="block text-sm font-semibold">
              6-Digit Authenticator Code
            </label>
            <input
              id="admin-totp"
              name="totp"
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              pattern="\d{6}"
              maxLength={6}
              required
              value={totpCode}
              onChange={(e) => setTotpCode(e.target.value.replace(/\D+/g, ""))}
              className="field-control font-mono-meta mt-1.5 text-center tracking-widest"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-md bg-[var(--accent-forest)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--accent-forest-hover)] disabled:opacity-50"
          >
            <KeyRound size={16} aria-hidden="true" />
            <span>{submitting ? "Checking Code..." : "Verify & Enter Dashboard"}</span>
          </button>
        </form>
      )}

      <div className="mt-6 flex items-center gap-2 border-t border-[var(--border-stone)] pt-4 text-[11px] text-[var(--text-muted)]">
        <ShieldCheck size={14} className="shrink-0 text-[var(--accent-forest)]" aria-hidden="true" />
        <span>
          Protected by server-side Supabase verification, Row Level Security, and optional TOTP
          two-factor authentication.
        </span>
      </div>
    </div>
  );
}
