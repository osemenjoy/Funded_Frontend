"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import { CheckCircleIcon, CloseIcon } from "@/components/Icons";
import { PublicHeader } from "@/components/PublicHeader";
import { ApiError, verifyEmail } from "@/lib/api";

type VerifyState = "verifying" | "success" | "error";

function VerifyEmailContent() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token") ?? "";
  const [state, setState] = useState<VerifyState>(
    token ? "verifying" : "error"
  );
  const [message, setMessage] = useState(() =>
    token
      ? "We are checking your verification link."
      : "This verification link is missing its token. Request a new email to continue."
  );
  const [verifiedEmail, setVerifiedEmail] = useState<string | null>(null);
  const startedRef = useRef(false);

  useEffect(() => {
    if (!token || startedRef.current) return;
    startedRef.current = true;

    verifyEmail(token)
      .then((result) => {
        setState("success");
        setMessage(result.message);
        setVerifiedEmail(result.email);
      })
      .catch((error) => {
        setState("error");
        setMessage(
          error instanceof ApiError
            ? error.message
            : "Unable to verify your email right now. Please try again."
        );
      });
  }, [token]);

  return (
    <div className="min-h-screen flex flex-col bg-page text-text">
      <PublicHeader />

      <main
        id="main-content"
        className="flex-1 flex flex-col items-center justify-center px-4 sm:px-6 py-10 pb-24"
      >
        <div className="w-full max-w-[440px]">
          <section className="bg-surface border border-border rounded-[12px] p-6 sm:p-7 flex flex-col items-start gap-6">
            <div
              className={`w-11 h-11 rounded-[8px] flex items-center justify-center ${
                state === "error"
                  ? "bg-page border border-error text-error"
                  : "bg-tint text-tint-text"
              }`}
            >
              {state === "error" ? (
                <CloseIcon className="w-5 h-5" />
              ) : (
                <CheckCircleIcon className="w-5 h-5" />
              )}
            </div>

            <div className="flex flex-col gap-2">
              <h1 className="text-[28px] leading-[34px] sm:text-[32px] sm:leading-[38px] tracking-[-0.32px] font-medium text-text">
                {state === "verifying"
                  ? "Verifying your email"
                  : state === "success"
                    ? "Email verified"
                    : "Verification failed"}
              </h1>
              <p
                role={state === "error" ? "alert" : "status"}
                aria-live="polite"
                className="text-[16px] leading-[26px] text-muted text-pretty"
              >
                {message}
              </p>
              {verifiedEmail && state === "success" && (
                <p className="text-[15px] leading-[24px] text-text">
                  <span className="font-medium">{verifiedEmail}</span> is ready
                  to use.
                </p>
              )}
            </div>

            <div className="w-full flex flex-col gap-3 border-t border-border pt-5">
              {state === "success" ? (
                <Link
                  href="/login"
                  className="w-full inline-flex items-center justify-center bg-accent text-accent-text-on hover:bg-accent-hover transition-colors duration-150 ease-out rounded-[8px] px-6 min-h-[44px] no-underline font-medium text-[15px] leading-[20px]"
                >
                  Continue to log in
                </Link>
              ) : state === "error" ? (
                <>
                  <Link
                    href="/register"
                    className="w-full inline-flex items-center justify-center bg-accent text-accent-text-on hover:bg-accent-hover transition-colors duration-150 ease-out rounded-[8px] px-6 min-h-[44px] no-underline font-medium text-[15px] leading-[20px]"
                  >
                    Back to registration
                  </Link>
                  <Link
                    href="/login"
                    className="w-full inline-flex items-center justify-center bg-surface border border-border hover:border-accent text-text transition-colors duration-150 ease-out rounded-[8px] px-6 min-h-[44px] no-underline font-medium text-[15px] leading-[20px]"
                  >
                    Back to log in
                  </Link>
                </>
              ) : (
                <p className="text-[14px] leading-[20px] text-muted text-center">
                  This should only take a moment.
                </p>
              )}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

export default function VerifyEmailPage() {
  return (
    <Suspense fallback={null}>
      <VerifyEmailContent />
    </Suspense>
  );
}
