"use client";

import { CloseIcon } from "./Icons";

export function Toast({
  message,
  onDismiss,
}: {
  message: string | null;
  onDismiss: () => void;
}) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 lg:bottom-6 right-4 left-4 sm:left-auto z-50 sm:max-w-[360px] bg-text text-page rounded-[12px] px-4 py-3 shadow-lg flex items-center justify-between gap-3"
    >
      <p className="text-[14px] leading-[20px] font-medium">{message}</p>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss notification"
        className="inline-flex items-center justify-center min-h-[32px] min-w-[32px] rounded-[6px] opacity-80 hover:opacity-100 cursor-pointer shrink-0"
      >
        <CloseIcon className="w-4 h-4" />
      </button>
    </div>
  );
}
