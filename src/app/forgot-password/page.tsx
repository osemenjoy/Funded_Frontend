"use client";

import Link from "next/link";
import { useState } from "react";
import { CheckCircleIcon } from "@/components/Icons";
import { PublicHeader } from "@/components/PublicHeader";
import { ApiError, requestPasswordReset } from "@/lib/api";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await requestPasswordReset(email.trim());
      setSubmitted(true);
    } catch (err) {
      setError(
        err instanceof ApiError
          ? err.message
          : "Unable to send the reset link right now. Please try again."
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
        <div className="w-full max-w-[440px] flex flex-col gap-6">
          <section
            aria-labelledby="reset-heading"
            className="bg-surface border border-border rounded-[12px] p-6 sm:p-7 flex flex-col gap-6"
          >
            <header className="flex flex-col gap-1">
              <h1
                id="reset-heading"
                className="text-[28px] leading-[34px] sm:text-[32px] sm:leading-[38px] tracking-[-0.32px] font-medium text-text"
              >
                Reset password
              </h1>
              <p className="text-[15px] leading-[24px] text-muted">
                Enter your email address and we will send a password reset
                link.
              </p>
            </header>

            {submitted ? (
              <div
                role="status"
                className="bg-tint text-tint-text rounded-[8px] p-4 flex items-start gap-3"
              >
                <CheckCircleIcon className="w-5 h-5 mt-0.5" />
                <p className="text-[15px] leading-[24px]">
                  If an account exists for{" "}
                  <span className="font-medium">
                    {email || "your email address"}
                  </span>
                  , a reset link has been sent.
                </p>
              </div>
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
                <label className="flex flex-col gap-1 w-full">
                  <span className="font-medium text-[14px] leading-[20px] text-text">
                    Email
                  </span>
                  <input
                    id="reset-email"
                    type="email"
                    required
                    inputMode="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="amina.khan@university.edu"
                    className="w-full min-h-[44px] px-4 bg-page border border-border rounded-[8px] text-[16px] leading-[26px] text-text placeholder:text-muted focus:outline-none focus:border-accent transition-colors duration-150 ease-out"
                  />
                </label>

                <button
                  type="submit"
                  disabled={submitting}
                  className={`w-full inline-flex items-center justify-center bg-accent text-accent-text-on hover:bg-accent-hover transition-colors duration-150 ease-out rounded-[8px] px-6 min-h-[44px] font-medium text-[15px] leading-[20px] ${
                    submitting
                      ? "opacity-60 cursor-not-allowed"
                      : "cursor-pointer"
                  }`}
                >
                  {submitting ? "Sending..." : "Send reset link"}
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
