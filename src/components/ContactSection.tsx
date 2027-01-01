"use client";

import { useState, type FormEvent } from "react";
import { ArrowForwardIcon, CheckCircleIcon, MailIcon } from "@/components/Icons";
import { CONTACT_EMAIL } from "@/lib/site";

const TOPICS = [
  "General question",
  "Report a correction",
  "Suggest a funding opportunity",
  "Suggest a recruiting professor",
  "Partnership",
];

export function ContactSection() {
  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">(
    "idle"
  );
  const [formMessage, setFormMessage] = useState<string | null>(null);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopyState("copied");
      window.setTimeout(() => setCopyState("idle"), 2200);
    } catch {
      setCopyState("error");
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const topic = String(data.get("topic") ?? TOPICS[0]);
    const message = String(data.get("message") ?? "").trim();

    const subject = `[Funded] ${topic}`;
    const body = [
      `From: ${name} <${email}>`,
      `Topic: ${topic}`,
      "",
      message,
    ].join("\n");

    const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
    setFormMessage(
      "Opening your email app with your message ready to send. If nothing happened, email us directly at " +
        CONTACT_EMAIL +
        "."
    );
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-24 py-20 md:py-28"
    >
      <div className="max-w-[1100px] mx-auto px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-[28px] border border-border bg-surface p-6 sm:p-10 md:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-32 -left-24 h-72 w-72 rounded-full opacity-70 blur-3xl"
            style={{ background: "var(--glow-1)" }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-36 -right-20 h-72 w-72 rounded-full opacity-60 blur-3xl"
            style={{ background: "var(--glow-2)" }}
          />

          <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-14">
            <div className="flex flex-col gap-6 min-w-0">
              <div className="flex flex-col gap-3">
                <span className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.18em] text-link">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-accent"
                    aria-hidden="true"
                  />
                  Contact
                </span>
                <h2
                  id="contact-heading"
                  className="text-[28px] leading-[34px] md:text-[38px] md:leading-[44px] tracking-[-0.5px] font-semibold text-text text-balance"
                >
                  Something missing, outdated, or worth sharing?
                </h2>
                <p className="text-[16px] leading-[26px] text-muted max-w-[440px] text-pretty">
                  Found a deadline that changed, know a professor who is
                  recruiting, or just want to say hi? Send a note and a real
                  person will read it.
                </p>
              </div>

              <div className="flex flex-col gap-3">
                <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-border bg-surface-2 p-4">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-tint text-tint-text shrink-0">
                    <MailIcon className="w-5 h-5" />
                  </span>
                  <div className="flex flex-col min-w-0">
                    <span className="text-[12px] font-medium uppercase tracking-[0.12em] text-muted">
                      Email us
                    </span>
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="text-[15px] font-medium text-text hover:text-link no-underline transition-colors duration-150 ease-out break-all"
                    >
                      {CONTACT_EMAIL}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="ml-auto inline-flex items-center justify-center min-h-[38px] px-3 rounded-lg border border-border bg-surface text-[13px] font-medium text-muted hover:text-text hover:border-border-strong transition-colors duration-150 ease-out cursor-pointer"
                  >
                    {copyState === "copied"
                      ? "Copied"
                      : copyState === "error"
                        ? "Copy failed"
                        : "Copy"}
                  </button>
                </div>

                <ul className="grid gap-2 text-[14px] leading-[22px] text-muted">
                  <li className="flex items-start gap-2.5">
                    <CheckCircleIcon className="w-4 h-4 mt-1 text-link" />
                    <span>Corrections are verified against the official source.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircleIcon className="w-4 h-4 mt-1 text-link" />
                    <span>Usually answered within 2 business days.</span>
                  </li>
                </ul>
                <span aria-live="polite" className="sr-only">
                  {copyState === "copied"
                    ? "Email address copied to clipboard"
                    : copyState === "error"
                      ? "Could not copy the email address"
                      : ""}
                </span>
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-4 rounded-2xl border border-border bg-surface-2 p-5 sm:p-7 min-w-0"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="flex flex-col gap-1.5">
                  <span className="text-[13px] font-medium text-text">
                    Name
                  </span>
                  <input
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Your name"
                    className="field"
                  />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="text-[13px] font-medium text-text">
                    Email
                  </span>
                  <input
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@university.edu"
                    className="field"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="text-[13px] font-medium text-text">
                  What is this about?
                </span>
                <select name="topic" defaultValue={TOPICS[0]} className="field">
                  {TOPICS.map((topic) => (
                    <option key={topic} value={topic}>
                      {topic}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-[13px] font-medium text-text">
                  Message
                </span>
                <textarea
                  name="message"
                  required
                  rows={5}
                  placeholder="Tell us what you found, or what you'd like to see..."
                  className="field resize-y"
                />
              </label>

              <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[12px] leading-[18px] text-muted max-w-[260px]">
                  This opens your email app — nothing is sent from this page.
                </p>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 bg-accent text-accent-text-on hover:bg-accent-hover rounded-xl px-5 min-h-[46px] font-semibold text-[14px] leading-[20px] transition-colors duration-150 ease-out cursor-pointer shrink-0"
                >
                  <span>Send message</span>
                  <ArrowForwardIcon className="w-4 h-4" />
                </button>
              </div>

              <p
                aria-live="polite"
                className={`text-[13px] leading-[20px] text-tint-text rounded-xl border border-border bg-tint px-3.5 py-2.5 ${
                  formMessage ? "block" : "hidden"
                }`}
              >
                {formMessage}
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
