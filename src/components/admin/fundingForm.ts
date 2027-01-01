import type {
  FundingOpportunity,
  FundingOpportunityPayload,
  FundingType,
  InternationalEligibility,
} from "@/lib/admin-api";

export interface OpportunityFormState {
  title: string;
  slug: string;
  funding_type: FundingType;
  description: string;
  funding_coverage: string;
  provider_name: string;
  provider_type: string;
  official_url: string;
  general_eligibility: string;
  eligible_degree_levels: string[];
  eligible_nationalities: string;
  international_eligibility: InternationalEligibility;
  is_recurring: boolean;
  source_url: string;
  professor_ids: string[];
}

export const EMPTY_OPPORTUNITY_FORM: OpportunityFormState = {
  title: "",
  slug: "",
  funding_type: "scholarship",
  description: "",
  funding_coverage: "",
  provider_name: "",
  provider_type: "",
  official_url: "",
  general_eligibility: "",
  eligible_degree_levels: [],
  eligible_nationalities: "",
  international_eligibility: "unknown",
  is_recurring: false,
  source_url: "",
  professor_ids: [],
};

export function opportunityToForm(
  item: FundingOpportunity,
  professorIds: string[] = []
): OpportunityFormState {
  return {
    title: item.title,
    slug: item.slug,
    funding_type: item.funding_type,
    description: item.description ?? "",
    funding_coverage: item.funding_coverage ?? "",
    provider_name: item.provider_name ?? "",
    provider_type: item.provider_type ?? "",
    official_url: item.official_url ?? "",
    general_eligibility: item.general_eligibility ?? "",
    eligible_degree_levels: item.eligible_degree_levels ?? [],
    eligible_nationalities: (item.eligible_nationalities ?? []).join(", "),
    international_eligibility: item.international_eligibility,
    is_recurring: item.is_recurring,
    source_url: item.source_url ?? "",
    professor_ids: professorIds,
  };
}

function parseNationalities(value: string): string[] | null {
  const values = value
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean);
  return values.length > 0 ? values : null;
}

export function buildOpportunityPayload(
  form: OpportunityFormState
): FundingOpportunityPayload {
  const isSupervisor = form.funding_type === "supervisor_funded_position";
  const payload: FundingOpportunityPayload = {
    title: form.title.trim(),
    slug: form.slug.trim() || null,
    description: form.description.trim() || null,
    funding_type: form.funding_type,
    funding_coverage: form.funding_coverage.trim() || null,
    provider_name: form.provider_name.trim() || null,
    provider_type: form.provider_type.trim() || null,
    official_url: form.official_url.trim() || null,
    general_eligibility: form.general_eligibility.trim() || null,
    eligible_degree_levels:
      form.eligible_degree_levels.length > 0
        ? form.eligible_degree_levels
        : null,
    eligible_nationalities: parseNationalities(form.eligible_nationalities),
    international_eligibility: form.international_eligibility,
    is_recurring: form.is_recurring,
    source_url: form.source_url.trim() || null,
  };
  if (isSupervisor) {
    payload.professor_ids = form.professor_ids;
  } else {
    payload.professor_ids = [];
  }
  return payload;
}
