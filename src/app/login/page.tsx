"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { EyeIcon, EyeOffIcon } from "@/components/Icons";
import { PublicHeader } from "@/components/PublicHeader";
import {
  ApiError,
  getCurrentUser,
  loginUser,
  saveAuthSession,
} from "@/lib/api";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const normalizedEmail = email.trim();
      const tokens = await loginUser({
        email: normalizedEmail,
        password,
      });
      let fullName: string | undefined;
      let isAdmin: boolean | undefined;
      let resolvedEmail = normalizedEmail;
      try {
        const me = await getCurrentUser(tokens.access_token);
        fullName = me.full_name;
        isAdmin = me.is_admin;
        resolvedEmail = me.email;
      } catch {
        // Fall back to locally stored display name if /auth/me is unavailable.
      }
      if (!fullName) {
        try {
          fullName =
            window.localStorage.getItem(
              `funded-display-name:${normalizedEmail.toLowerCase()}`
            ) ?? undefined;
        } catch {
          // ignore storage errors
        }
      }
      saveAuthSession(tokens, {
        email: resolvedEmail,
        full_name: fullName,
        is_admin: isAdmin,
      });
      const nextParam = new URLSearchParams(window.location.search).get("next");
      const destination =
        nextParam && nextParam.startsWith("/") && !nextParam.startsWith("//")
          ? nextParam
          : isAdmin
            ? "/admin"
            : "/directory";
      router.push(destination);
    } catch (err) {
      setError(
        err instanceof ApiError
          ? err.message
          : "Unable to log in right now. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-page text-text">
      <PublicHeader active="login" />

      <main
        id="main-content"
        className="flex-1 flex flex-col items-center justify-center px-4 sm:px-6 py-10 pb-24"
      >
        <div className="w-full max-w-[440px] flex flex-col gap-6">
          <section
            aria-labelledby="login-heading"
            className="bg-surface border border-border rounded-[12px] p-6 sm:p-7 flex flex-col gap-6"
          >
            <header className="flex flex-col gap-1">
              <h1
                id="login-heading"
                className="text-[28px] leading-[34px] sm:text-[32px] sm:leading-[38px] tracking-[-0.32px] font-medium text-text"
              >
                Log in
              </h1>
              <p className="text-[15px] leading-[24px] text-muted">
                Sign in to access your saved opportunities and application
                tracker.
              </p>
            </header>

            {error && (
              <div
                role="alert"
                aria-live="polite"
                className="bg-page border border-error text-error rounded-[8px] p-3 text-[14px] leading-[20px]"
              >
                {error}
              </div>
            )}

            <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
              <label className="flex flex-col gap-1 w-full">
                <span className="font-medium text-[14px] leading-[20px] text-text">
                  Email
                </span>
                <input
                  id="login-email"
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

              <div className="flex flex-col gap-1 w-full">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="login-password"
                    className="font-medium text-[14px] leading-[20px] text-text"
                  >
                    Password
                  </label>
                  <Link
                    href="/forgot-password"
                    className="font-medium text-[13px] leading-[18px] text-link hover:underline no-underline inline-flex items-center min-h-[44px]"
                  >
                    Forgot password?
                  </Link>
                </div>

                <div className="relative flex items-center">
                  <input
                    id="login-password"
                    type={showPassword ? "text" : "password"}
                    required
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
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
              </div>

              <button
                type="submit"
                disabled={submitting}
                className={`w-full inline-flex items-center justify-center bg-accent text-accent-text-on hover:bg-accent-hover transition-colors duration-150 ease-out rounded-[8px] px-6 min-h-[44px] font-medium text-[15px] leading-[20px] active:scale-[0.99] motion-reduce:transform-none ${
                  submitting ? "opacity-60 cursor-not-allowed" : "cursor-pointer"
                }`}
              >
                {submitting ? "Logging in..." : "Log in"}
              </button>
            </form>

            <p className="text-center text-[15px] leading-[24px] text-muted border-t border-border pt-5">
              New to Funded?{" "}
              <Link
                href="/register"
                className="font-medium text-[14px] leading-[20px] text-link hover:underline no-underline ml-1"
              >
                Create an account
              </Link>
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}
