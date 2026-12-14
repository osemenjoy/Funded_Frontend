"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { MailIcon } from "@/components/Icons";
import { PublicHeader } from "@/components/PublicHeader";
import { ApiError, resendVerification } from "@/lib/api";

function EmailParamSync({ onEmail }: { onEmail: (email: string) => void }) {
  const searchParams = useSearchParams();
  const paramEmail = searchParams.get("email");

  useEffect(() => {
    if (paramEmail) onEmail(paramEmail);
  }, [paramEmail, onEmail]);

  return null;
}

export default function CheckEmailPage() {
  const [email, setEmail] = useState("amina.khan@university.edu");
  const [seconds, setSeconds] = useState<number>(0);
  const [hasResent, setHasResent] = useState(false);
  const [resending, setResending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (seconds <= 0) return;
    const id = window.setInterval(() => {
      setSeconds((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [seconds]);

  async function handleResend() {
    setError(null);
    setResending(true);
    try {
      await resendVerification(email.trim());
      setHasResent(true);
      setSeconds(45);
    } catch (err) {
      setError(
        err instanceof ApiError
          ? err.message
          : "Unable to resend the verification email. Please try again."
      );
    } finally {
      setResending(false);
    }
  }

  const note =
    seconds > 0
      ? `Verification email sent. Resend available in ${seconds} seconds.`
      : hasResent
        ? "Didn't receive it? You can resend now."
        : "Didn't receive it? You can resend after 45 seconds.";

  return (
    <div className="min-h-screen flex flex-col bg-page text-text">
      <Suspense fallback={null}>
        <EmailParamSync onEmail={setEmail} />
      </Suspense>

      <PublicHeader />

      <main
        id="main-content"
        className="flex-1 flex flex-col items-center justify-center px-4 sm:px-6 py-10 pb-24"
      >
        <div className="w-full max-w-[440px] flex flex-col gap-6">
          <section
            aria-labelledby="check-email-heading"
            className="bg-surface border border-border rounded-[12px] p-6 sm:p-7 flex flex-col items-start gap-6"
          >
            <div className="w-11 h-11 rounded-[8px] bg-tint text-tint-text flex items-center justify-center">
              <MailIcon className="w-5 h-5" />
            </div>

            <div className="flex flex-col gap-2">
              <h1
                id="check-email-heading"
                className="text-[28px] leading-[34px] sm:text-[32px] sm:leading-[38px] tracking-[-0.32px] font-medium text-text"
              >
                Check your email
              </h1>
              <p className="text-[16px] leading-[26px] text-muted text-pretty">
                We sent a verification link to{" "}
                <span className="font-medium text-text">{email}</span>. Open the
                link in your inbox to verify your account.
              </p>
            </div>

            <div className="w-full flex flex-col gap-2">
              {error && (
                <div
                  role="alert"
                  aria-live="polite"
                  className="bg-page border border-error text-error rounded-[8px] p-3 text-[14px] leading-[20px]"
                >
                  {error}
                </div>
              )}
              <button
                type="button"
                onClick={handleResend}
                disabled={seconds > 0 || resending}
                className={`w-full inline-flex items-center justify-center bg-accent text-accent-text-on hover:bg-accent-hover transition-colors duration-150 ease-out rounded-[8px] px-6 min-h-[44px] font-medium text-[15px] leading-[20px] ${
                  seconds > 0 || resending
                    ? "opacity-50 cursor-not-allowed"
                    : "cursor-pointer"
                }`}
              >
                {resending ? "Sending..." : "Resend email"}
              </button>

              <p
                role="status"
                aria-live="polite"
                className="text-[13px] leading-[18px] text-muted text-center tabular-nums"
              >
                {note}
              </p>
            </div>

            <div className="w-full flex items-center justify-between border-t border-border pt-5">
              <Link
                href="/register"
                className="font-medium text-[14px] leading-[20px] text-link hover:underline no-underline inline-flex items-center min-h-[44px]"
              >
                Change email
              </Link>
              <Link
                href="/login"
                className="font-medium text-[14px] leading-[20px] text-muted hover:text-text no-underline inline-flex items-center min-h-[44px]"
              >
                Back to log in
              </Link>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
