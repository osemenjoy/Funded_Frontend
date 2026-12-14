"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { EyeIcon, EyeOffIcon } from "@/components/Icons";
import { PublicHeader } from "@/components/PublicHeader";
import { ApiError, registerUser } from "@/lib/api";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  let score = 0;
  if (password.length >= 8) score++;
  if (/[0-9]/.test(password) && /[a-zA-Z]/.test(password)) score++;
  if (/[^a-zA-Z0-9]/.test(password) && password.length >= 10) score++;

  const strengthHint = !password
    ? "Use at least 8 characters with a number or symbol."
    : score <= 1
      ? "Weak — add numbers or symbols to strengthen."
      : score === 2
        ? "Fair — 10+ characters with a symbol is stronger."
        : "Strong password.";

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const result = await registerUser({
        full_name: name.trim(),
        email: email.trim(),
        password,
      });
      try {
        window.localStorage.setItem(
          `funded-display-name:${result.email.toLowerCase()}`,
          result.full_name
        );
      } catch {
        // ignore storage errors
      }
      router.push(`/check-email?email=${encodeURIComponent(result.email)}`);
    } catch (err) {
      setError(
        err instanceof ApiError
          ? err.message
          : "Unable to create your account right now. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-page text-text">
      <PublicHeader active="register" />

      <main
        id="main-content"
        className="flex-1 flex flex-col items-center justify-center px-4 sm:px-6 py-10 pb-24"
      >
        <div className="w-full max-w-[440px] flex flex-col gap-6">
          <section
            aria-labelledby="register-heading"
            className="bg-surface border border-border rounded-[12px] p-6 sm:p-7 flex flex-col gap-6"
          >
            <header className="flex flex-col gap-1">
              <h1
                id="register-heading"
                className="text-[28px] leading-[34px] sm:text-[32px] sm:leading-[38px] tracking-[-0.32px] font-medium text-text"
              >
                Create an account
              </h1>
              <p className="text-[15px] leading-[24px] text-muted">
                Save funding opportunities, track applications, and log
                professor outreach.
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
                  Full name
                </span>
                <input
                  id="reg-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Amina Khan"
                  autoComplete="name"
                  className="w-full min-h-[44px] px-4 bg-page border border-border rounded-[8px] text-[16px] leading-[26px] text-text placeholder:text-muted focus:outline-none focus:border-accent transition-colors duration-150 ease-out"
                />
              </label>

              <label className="flex flex-col gap-1 w-full">
                <span className="font-medium text-[14px] leading-[20px] text-text">
                  Email
                </span>
                <input
                  id="reg-email"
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
                <label
                  htmlFor="reg-password"
                  className="font-medium text-[14px] leading-[20px] text-text"
                >
                  Password
                </label>
                <div className="relative flex items-center">
                  <input
                    id="reg-password"
                    type={showPassword ? "text" : "password"}
                    required
                    minLength={8}
                    autoComplete="new-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Create a password"
                    aria-describedby="password-strength-hint"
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

                <div className="flex items-center gap-1.5 pt-1" aria-hidden="true">
                  {[0, 1, 2].map((idx) => (
                    <span
                      key={idx}
                      className={`h-1 flex-1 rounded-full transition-colors duration-150 ease-out ${
                        idx < score ? "bg-accent" : "bg-border"
                      }`}
                    />
                  ))}
                </div>

                <p
                  id="password-strength-hint"
                  className="text-[13px] leading-[18px] text-muted"
                >
                  {strengthHint}
                </p>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className={`w-full inline-flex items-center justify-center bg-accent text-accent-text-on hover:bg-accent-hover transition-colors duration-150 ease-out rounded-[8px] px-6 min-h-[44px] font-medium text-[15px] leading-[20px] active:scale-[0.99] motion-reduce:transform-none ${
                  submitting ? "opacity-60 cursor-not-allowed" : "cursor-pointer"
                }`}
              >
                {submitting ? "Creating account..." : "Create account"}
              </button>
            </form>

            <p className="text-center text-[15px] leading-[24px] text-muted border-t border-border pt-5">
              Already have an account?{" "}
              <Link
                href="/login"
                className="font-medium text-[14px] leading-[20px] text-link hover:underline no-underline ml-1"
              >
                Log in
              </Link>
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}
