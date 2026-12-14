"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import {
  CheckCircleIcon,
  EyeIcon,
  EyeOffIcon,
} from "@/components/Icons";
import { PublicHeader } from "@/components/PublicHeader";
import { ApiError, resetPassword } from "@/lib/api";

function ResetPasswordContent() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token") ?? "";
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (password.length < 8) {
      setError("Password must be at least 8 characters long.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    if (!token) {
      setError(
        "This reset link is missing its token. Request a new password reset link."
      );
      return;
    }
    setSubmitting(true);
    try {
      const result = await resetPassword(token, password);
      setMessage(result.message);
      setSubmitted(true);
    } catch (err) {
      setError(
        err instanceof ApiError
          ? err.message
          : "Unable to reset your password right now. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-page text-text">
      <PublicHeader />

      <main
        id="main-content"
        className="flex-1 flex flex-col items-center justify-center px-4 sm:px-6 py-10 pb-24"
      >
        <div className="w-full max-w-[440px]">
          <section className="bg-surface border border-border rounded-[12px] p-6 sm:p-7 flex flex-col gap-6">
            <header className="flex flex-col gap-1">
              <h1 className="text-[28px] leading-[34px] sm:text-[32px] sm:leading-[38px] tracking-[-0.32px] font-medium text-text">
                Choose a new password
              </h1>
              <p className="text-[15px] leading-[24px] text-muted">
                Enter a new password for your Funded account.
              </p>
            </header>

            {submitted ? (
              <>
                <div
                  role="status"
                  aria-live="polite"
                  className="bg-tint text-tint-text rounded-[8px] p-4 flex items-start gap-3"
                >
                  <CheckCircleIcon className="w-5 h-5 mt-0.5" />
                  <p className="text-[15px] leading-[24px]">
                    {message || "Your password has been reset."}
                  </p>
                </div>
                <Link
                  href="/login"
                  className="w-full inline-flex items-center justify-center bg-accent text-accent-text-on hover:bg-accent-hover transition-colors duration-150 ease-out rounded-[8px] px-6 min-h-[44px] no-underline font-medium text-[15px] leading-[20px]"
                >
                  Back to log in
                </Link>
              </>
            ) : (
              <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
                {error && (
                  <div
                    role="alert"
                    aria-live="polite"
                    className="bg-page border border-error text-error rounded-[8px] p-3 text-[14px] leading-[20px]"
                  >
                    {error}
                  </div>
                )}
                {!token && (
                  <div
                    role="alert"
                    className="bg-page border border-border text-muted rounded-[8px] p-3 text-[14px] leading-[20px]"
                  >
                    No reset token was found in this link.{" "}
                    <Link
                      href="/forgot-password"
                      className="text-link font-medium hover:underline no-underline"
                    >
                      Request a new link
                    </Link>
                    .
                  </div>
                )}

                <label className="flex flex-col gap-1 w-full">
                  <span className="font-medium text-[14px] leading-[20px] text-text">
                    New password
                  </span>
                  <div className="relative flex items-center">
                    <input
                      id="reset-new-password"
                      type={showPassword ? "text" : "password"}
                      required
                      minLength={8}
                      autoComplete="new-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="At least 8 characters"
                      className="w-full min-h-[44px] pl-4 pr-12 bg-page border border-border rounded-[8px] text-[16px] leading-[26px] text-text placeholder:text-muted focus:outline-none focus:border-accent transition-colors duration-150 ease-out"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                      className="absolute right-1 inline-flex items-center justify-center min-h-[44px] min-w-[44px] text-muted hover:text-text rounded-[8px] cursor-pointer transition-colors duration-150 ease-out"
                    >
                      {showPassword ? (
                        <EyeOffIcon className="w-5 h-5" />
                      ) : (
                        <EyeIcon className="w-5 h-5" />
                      )}
                    </button>
                  </div>
                </label>

                <label className="flex flex-col gap-1 w-full">
                  <span className="font-medium text-[14px] leading-[20px] text-text">
                    Confirm new password
                  </span>
                  <input
                    id="reset-confirm-password"
                    type={showPassword ? "text" : "password"}
                    required
                    minLength={8}
                    autoComplete="new-password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter your new password"
                    className="w-full min-h-[44px] px-4 bg-page border border-border rounded-[8px] text-[16px] leading-[26px] text-text placeholder:text-muted focus:outline-none focus:border-accent transition-colors duration-150 ease-out"
                  />
                </label>

                <button
                  type="submit"
                  disabled={submitting || !token}
                  className={`w-full inline-flex items-center justify-center bg-accent text-accent-text-on hover:bg-accent-hover transition-colors duration-150 ease-out rounded-[8px] px-6 min-h-[44px] font-medium text-[15px] leading-[20px] ${
                    submitting || !token
                      ? "opacity-60 cursor-not-allowed"
                      : "cursor-pointer"
                  }`}
                >
                  {submitting ? "Resetting password..." : "Reset password"}
                </button>
              </form>
            )}

            <p className="text-center text-[15px] leading-[24px] text-muted border-t border-border pt-5">
              Remembered your password?{" "}
              <Link
                href="/login"
                className="font-medium text-[14px] leading-[20px] text-link hover:underline no-underline ml-1"
              >
                Back to log in
              </Link>
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={null}>
      <ResetPasswordContent />
    </Suspense>
  );
}
