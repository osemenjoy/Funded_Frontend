import type { InternationalEligibility } from "@/data/funding";
import type { RecruitmentStatus } from "@/data/professors";

export function NeutralChip({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block bg-page border border-border text-muted rounded-[6px] px-2.5 py-1 text-[13px] leading-[18px] font-medium">
      {children}
    </span>
  );
}

export function StatusChip({
  children,
  highlight = false,
}: {
  children: React.ReactNode;
  highlight?: boolean;
}) {
  if (highlight) {
    return (
      <span className="inline-block bg-tint text-tint-text rounded-[6px] px-2.5 py-1 text-[13px] leading-[18px] font-medium">
        {children}
      </span>
    );
  }
  return <NeutralChip>{children}</NeutralChip>;
}

export function InternationalBadge({
  status,
  label,
}: {
  status: InternationalEligibility;
  label: string;
}) {
  return <StatusChip highlight={status === "yes"}>{label}</StatusChip>;
}

export function RecruitmentBadge({
  status,
  label,
}: {
  status: RecruitmentStatus;
  label: string;
}) {
  return <StatusChip highlight={status === "recruiting"}>{label}</StatusChip>;
}
