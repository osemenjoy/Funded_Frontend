import type {
  CycleRecruitmentStatus,
  CycleStatus,
  FundingCycle,
  FundingCyclePayload,
  InternationalEligibility,
} from "@/lib/admin-api";

export interface CycleFormState {
  cycle_name: string;
  academic_year: string;
  intake: string;
  application_open_date: string;
  application_deadline: string;
  start_date: string;
  end_date: string;
  amount_min: string;
  amount_max: string;
  currency: string;
  coverage_details: string;
  eligibility_details: string;
  international_eligibility: InternationalEligibility;
  recruitment_status: CycleRecruitmentStatus;
  application_url: string;
  source_url: string;
  status: CycleStatus;
  university_ids: string[];
}

export const EMPTY_CYCLE_FORM: CycleFormState = {
  cycle_name: "",
  academic_year: "",
  intake: "",
  application_open_date: "",
  application_deadline: "",
  start_date: "",
  end_date: "",
  amount_min: "",
  amount_max: "",
  currency: "CAD",
  coverage_details: "",
  eligibility_details: "",
  international_eligibility: "unknown",
  recruitment_status: "unknown",
  application_url: "",
  source_url: "",
  status: "unknown",
  university_ids: [],
};

export function cycleToForm(cycle: FundingCycle): CycleFormState {
  return {
    cycle_name: cycle.cycle_name ?? "",
    academic_year: cycle.academic_year ?? "",
    intake: cycle.intake ?? "",
    application_open_date: cycle.application_open_date ?? "",
    application_deadline: cycle.application_deadline ?? "",
    start_date: cycle.start_date ?? "",
    end_date: cycle.end_date ?? "",
    amount_min: cycle.amount_min ?? "",
    amount_max: cycle.amount_max ?? "",
    currency: cycle.currency ?? "",
    coverage_details: cycle.coverage_details ?? "",
    eligibility_details: cycle.eligibility_details ?? "",
    international_eligibility: cycle.international_eligibility,
    recruitment_status: cycle.recruitment_status,
    application_url: cycle.application_url ?? "",
    source_url: cycle.source_url ?? "",
    status: cycle.status,
    university_ids: cycle.university_ids,
  };
}

function clean(value: string): string | null {
  const trimmed = value.trim();
  return trimmed || null;
}

function cycleBody(form: CycleFormState): FundingCyclePayload {
  return {
    cycle_name: clean(form.cycle_name),
    academic_year: clean(form.academic_year),
    intake: clean(form.intake),
    application_open_date: clean(form.application_open_date),
    application_deadline: clean(form.application_deadline),
    start_date: clean(form.start_date),
    end_date: clean(form.end_date),
    amount_min: clean(form.amount_min),
    amount_max: clean(form.amount_max),
    currency: clean(form.currency.toUpperCase()),
    coverage_details: clean(form.coverage_details),
    eligibility_details: clean(form.eligibility_details),
    international_eligibility: form.international_eligibility,
    recruitment_status: form.recruitment_status,
    application_url: clean(form.application_url),
    source_url: clean(form.source_url),
    university_ids: form.university_ids,
  };
}

export function buildCycleCreatePayload(
  form: CycleFormState
): FundingCyclePayload {
  return cycleBody(form);
}

export function buildCycleUpdatePayload(
  form: CycleFormState
): Partial<FundingCyclePayload> {
  return { ...cycleBody(form), status: form.status };
}
