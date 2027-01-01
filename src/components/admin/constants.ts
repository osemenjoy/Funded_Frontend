export const PROVINCE_OPTIONS = [
  ["ON", "Ontario"],
  ["BC", "British Columbia"],
  ["QC", "Quebec"],
  ["AB", "Alberta"],
  ["MB", "Manitoba"],
  ["SK", "Saskatchewan"],
  ["NS", "Nova Scotia"],
  ["NB", "New Brunswick"],
  ["NL", "Newfoundland and Labrador"],
  ["PE", "Prince Edward Island"],
  ["YT", "Yukon"],
  ["NT", "Northwest Territories"],
  ["NU", "Nunavut"],
] as const;

const PROVINCE_NAMES: Record<string, string> = Object.fromEntries(
  PROVINCE_OPTIONS
);

export function provinceLabel(code?: string | null): string {
  if (!code) return "—";
  return PROVINCE_NAMES[code.toUpperCase()] ?? code;
}

export const FUNDING_TYPE_OPTIONS = [
  ["scholarship", "Scholarship"],
  ["bursary", "Bursary"],
  ["grant", "Grant"],
  ["studentship", "Studentship"],
  ["tuition_waiver", "Tuition waiver"],
  ["ra_ship", "RA ship"],
  ["ta_ship", "TA ship"],
  ["supervisor_funded_position", "Supervisor-funded position"],
  ["departmental_package", "Departmental package"],
  ["other", "Other"],
] as const;

export const INTERNATIONAL_ELIGIBILITY_OPTIONS = [
  ["unknown", "Unknown"],
  ["yes", "Yes"],
  ["no", "No"],
] as const;

export const OPPORTUNITY_STATUS_OPTIONS = [
  ["draft", "Draft"],
  ["published", "Published"],
  ["archived", "Archived"],
] as const;

export const VERIFICATION_STATUS_OPTIONS = [
  ["unverified", "Unverified"],
  ["verified", "Verified"],
  ["needs_recheck", "Needs re-check"],
  ["rejected", "Rejected"],
  ["stale", "Stale"],
] as const;

export const VERIFICATION_TARGET_TYPE_OPTIONS = [
  ["funding_opportunity", "Funding opportunity"],
  ["funding_cycle", "Funding cycle"],
  ["professor", "Professor"],
] as const;

export const RECRUITMENT_STATUS_OPTIONS = [
  ["unknown", "Unknown"],
  ["explicitly_recruiting", "Explicitly recruiting"],
  ["not_recruiting", "Not recruiting"],
] as const;

export const CYCLE_STATUS_OPTIONS = [
  ["unknown", "Unknown"],
  ["upcoming", "Upcoming"],
  ["open", "Open"],
  ["closed", "Closed"],
] as const;

export const CYCLE_RECRUITMENT_STATUS_OPTIONS = [
  ["unknown", "Unknown"],
  ["open", "Open"],
  ["closed", "Closed"],
] as const;
