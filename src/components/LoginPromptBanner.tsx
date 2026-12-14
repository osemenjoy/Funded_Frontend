"use client";

import Link from "next/link";

interface LoginPromptBannerProps {
  actionText: string | null;
  onDismiss: () => void;
}

export function LoginPromptBanner({
  actionText,
  onDismiss,
}: LoginPromptBannerProps) {
  if (!actionText) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="bg-tint border border-border rounded-[12px] p-4 mb-6 flex flex-wrap items-center justify-between gap-4 transition-opacity duration-150 ease-out"
    >
      <p className="text-[15px] leading-[24px] text-tint-text">
        Log in or create a free account to {actionText}.
      </p>
      <div className="flex flex-wrap items-center gap-3">
        <Link
          href="/login"
          className="inline-flex items-center justify-center bg-accent text-accent-text-on hover:bg-accent-hover rounded-[8px] px-4 min-h-[44px] no-underline font-medium text-[14px] leading-[20px] transition-colors duration-150 ease-out"
        >
          Log in
        </Link>
        <button
          type="button"
          onClick={onDismiss}
          className="inline-flex items-center justify-center bg-surface border border-border hover:border-accent text-text rounded-[8px] px-4 min-h-[44px] cursor-pointer font-medium text-[14px] leading-[20px] transition-colors duration-150 ease-out"
        >
          Dismiss
        </button>
      </div>
    </div>
  );
}
