"use client";

import { useEffect, useState } from "react";
import { KeyRound, ShieldCheck, ShieldOff } from "lucide-react";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";

interface TotpFactor {
  id: string;
  friendly_name?: string;
  status: string;
}

export function AdminMfaPanel() {
  const [factors, setFactors] = useState<TotpFactor[]>([]);
  const [qrSvg, setQrSvg] = useState<string | null>(null);
  const [secretText, setSecretText] = useState<string | null>(null);
  const [enrollingFactorId, setEnrollingFactorId] = useState<string | null>(null);
  const [code, setCode] = useState("");
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const loadFactors = async () => {
    const supabase = createSupabaseBrowserClient();
    if (!supabase) return;
    const { data } = await supabase.auth.mfa.listFactors();
    if (data?.totp) {
      setFactors(data.totp as TotpFactor[]);
    }
  };

  useEffect(() => {
    void loadFactors();
  }, []);

  const handleEnroll = async () => {
    setStatusMsg(null);
    const supabase = createSupabaseBrowserClient();
    if (!supabase) return;

    const { data, error } = await supabase.auth.mfa.enroll({
      factorType: "totp",
      friendlyName: "Akhil T J Admin Authenticator",
    });

    if (error || !data) {
      setStatusMsg(error?.message || "Could not start MFA enrollment.");
      return;
    }

    setEnrollingFactorId(data.id);
    setQrSvg(data.totp.qr_code);
    setSecretText(data.totp.secret);
  };

  const handleVerifyEnroll = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!enrollingFactorId) return;
    const supabase = createSupabaseBrowserClient();
    if (!supabase) return;

    const { error } = await supabase.auth.mfa.challengeAndVerify({
      factorId: enrollingFactorId,
      code: code.trim(),
    });

    if (error) {
      setStatusMsg(error.message);
      return;
    }

    setEnrollingFactorId(null);
    setQrSvg(null);
    setSecretText(null);
    setCode("");
    setStatusMsg("Two-factor authentication enabled for your account.");
    await loadFactors();
  };

  const handleUnenroll = async (factorId: string) => {
    const supabase = createSupabaseBrowserClient();
    if (!supabase) return;
    const { error } = await supabase.auth.mfa.unenroll({ factorId });
    if (error) {
      setStatusMsg(error.message);
      return;
    }
    setStatusMsg("TOTP factor removed.");
    await loadFactors();
  };

  const verifiedFactors = factors.filter((f) => f.status === "verified");

  return (
    <div className="rounded-lg border border-[var(--border-stone)] bg-[var(--bg-ivory)]/70 p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <KeyRound size={18} className="text-[var(--accent-forest)]" aria-hidden="true" />
          <h3 className="font-editorial text-lg font-bold">
            Optional Two-Factor Authentication (TOTP)
          </h3>
        </div>
        {verifiedFactors.length > 0 ? (
          <span className="inline-flex items-center gap-1 rounded-full border border-[#b6cabd] bg-[#edf4ef] px-3 py-0.5 text-xs font-semibold text-[var(--accent-forest)]">
            <ShieldCheck size={13} aria-hidden="true" />
            <span>Enabled ({verifiedFactors.length})</span>
          </span>
        ) : (
          <span className="rounded-full border border-[var(--border-strong)] px-3 py-0.5 text-xs text-[var(--text-muted)]">
            Not Enrolled
          </span>
        )}
      </div>

      <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
        Protect your administrator account with an authenticator app (Google Authenticator, 1Password,
        or Bitwarden). When enrolled, logins verify a 6-digit TOTP code before entering the
        dashboard.
      </p>

      {statusMsg ? (
        <p role="status" className="mt-3 rounded bg-[var(--bg-surface)] px-3 py-2 text-xs font-medium text-[var(--accent-forest)]">
          {statusMsg}
        </p>
      ) : null}

      {verifiedFactors.length > 0 ? (
        <div className="mt-4 space-y-2">
          {verifiedFactors.map((factor) => (
            <div
              key={factor.id}
              className="flex items-center justify-between rounded border border-[var(--border-stone)] bg-[var(--bg-surface)] px-3 py-2 text-xs"
            >
              <span className="font-medium">{factor.friendly_name || "Authenticator App"}</span>
              <button
                type="button"
                onClick={() => void handleUnenroll(factor.id)}
                className="inline-flex items-center gap-1 text-[#912018] hover:underline"
              >
                <ShieldOff size={13} aria-hidden="true" />
                <span>Remove</span>
              </button>
            </div>
          ))}
        </div>
      ) : null}

      {!enrollingFactorId ? (
        <button
          type="button"
          onClick={() => void handleEnroll()}
          className="mt-4 rounded-md bg-[var(--accent-forest)] px-4 py-2 text-xs font-semibold text-white hover:bg-[var(--accent-forest-hover)]"
        >
          Enroll TOTP Authenticator
        </button>
      ) : (
        <form onSubmit={handleVerifyEnroll} className="mt-4 space-y-3 border-t border-[var(--border-stone)] pt-4">
          {qrSvg ? (
            <div className="inline-block rounded border border-[var(--border-stone)] bg-white p-3">
              <img src={qrSvg} alt="Scan QR code in your authenticator app" width={160} height={160} />
            </div>
          ) : null}
          {secretText ? (
            <p className="font-mono-meta text-xs break-all text-[var(--text-muted)]">
              Manual key: {secretText}
            </p>
          ) : null}
          <div className="flex flex-wrap items-end gap-2">
            <div>
              <label htmlFor="mfa-enroll-code" className="block text-xs font-semibold">
                Enter 6-Digit Code to Confirm
              </label>
              <input
                id="mfa-enroll-code"
                type="text"
                inputMode="numeric"
                maxLength={6}
                required
                value={code}
                onChange={(e) => setCode(e.target.value.replace(/\D+/g, ""))}
                className="field-control font-mono-meta mt-1 w-40"
              />
            </div>
            <button
              type="submit"
              className="min-h-[48px] rounded-md bg-[var(--accent-forest)] px-4 py-2 text-xs font-semibold text-white"
            >
              Verify &amp; Activate
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
