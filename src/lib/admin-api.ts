"use client";

import {
  ApiError,
  apiRequest,
  getAuthSession,
  refreshAuthSession,
  refreshAuthSessionIfNeeded,
} from "./api";

export interface Page<T> {
  items: T[];
  total: number;
  limit: number;
  offset: number;
}

export type VerificationStatus =
  | "unverified"
  | "verified"
  | "needs_recheck"
  | "rejected"
  | "stale";

export type VerificationTargetType =
  | "funding_opportunity"
  | "funding_cycle"
  | "professor";

export type FundingType =
  | "scholarship"
  | "bursary"
  | "grant"
  | "studentship"
  | "tuition_waiver"
  | "ra_ship"
  | "ta_ship"
  | "supervisor_funded_position"
  | "departmental_package"
  | "other";

export type InternationalEligibility = "yes" | "no" | "unknown";

export type OpportunityStatus = "draft" | "published" | "archived";

export type CycleStatus = "open" | "closed" | "upcoming" | "unknown";

export type CycleRecruitmentStatus = "open" | "closed" | "unknown";

export type RecruitmentStatus =
  | "explicitly_recruiting"
  | "not_recruiting"
  | "unknown";

export interface University {
  id: string;
  name: string;
  slug: string;
  country: string;
  province: string | null;
  city: string | null;
  website_url: string | null;
  logo_url: string | null;
  description: string | null;
  institution_type: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string | null;
}

export interface UniversityPayload {
  name: string;
  slug?: string | null;
  country: string;
  province?: string | null;
  city?: string | null;
  website_url?: string | null;
  logo_url?: string | null;
  description?: string | null;
  institution_type?: string | null;
}

export interface FundingOpportunity {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  funding_type: FundingType;
  funding_coverage: string | null;
  provider_name: string | null;
  provider_type: string | null;
  official_url: string | null;
  general_eligibility: string | null;
  eligible_degree_levels: string[] | null;
  eligible_nationalities: string[] | null;
  international_eligibility: InternationalEligibility;
  is_recurring: boolean;
  status: OpportunityStatus;
  source_url: string | null;
  verification_status: VerificationStatus;
  verified_at: string | null;
  created_at: string;
  updated_at: string | null;
}

export interface FundingCycle {
  id: string;
  funding_opportunity_id: string;
  cycle_name: string | null;
  academic_year: string | null;
  intake: string | null;
  application_open_date: string | null;
  application_deadline: string | null;
  start_date: string | null;
  end_date: string | null;
  amount_min: string | null;
  amount_max: string | null;
  currency: string | null;
  coverage_details: string | null;
  eligibility_details: string | null;
  international_eligibility: InternationalEligibility;
  recruitment_status: CycleRecruitmentStatus;
  application_url: string | null;
  source_url: string | null;
  status: CycleStatus;
  verification_status: VerificationStatus;
  verified_at: string | null;
  created_at: string;
  updated_at: string | null;
  university_ids: string[];
}

export interface LinkedUniversity {
  id: string;
  name: string;
  slug: string;
  country: string;
  province: string | null;
}

export interface LinkedProfessor {
  id: string;
  full_name: string;
  email: string | null;
}

export interface FundingOpportunityDetail extends FundingOpportunity {
  cycles: FundingCycle[];
  universities: LinkedUniversity[];
  professors: LinkedProfessor[];
}

export interface FundingOpportunityPayload {
  title?: string;
  slug?: string | null;
  description?: string | null;
  funding_type?: FundingType;
  funding_coverage?: string | null;
  provider_name?: string | null;
  provider_type?: string | null;
  official_url?: string | null;
  general_eligibility?: string | null;
  eligible_degree_levels?: string[] | null;
  eligible_nationalities?: string[] | null;
  international_eligibility?: InternationalEligibility;
  is_recurring?: boolean;
  source_url?: string | null;
  professor_ids?: string[];
}

export interface FundingCyclePayload {
  cycle_name?: string | null;
  academic_year?: string | null;
  intake?: string | null;
  application_open_date?: string | null;
  application_deadline?: string | null;
  start_date?: string | null;
  end_date?: string | null;
  amount_min?: string | number | null;
  amount_max?: string | number | null;
  currency?: string | null;
  coverage_details?: string | null;
  eligibility_details?: string | null;
  international_eligibility?: InternationalEligibility;
  recruitment_status?: CycleRecruitmentStatus;
  application_url?: string | null;
  source_url?: string | null;
  status?: CycleStatus;
  university_ids?: string[];
}

export interface Professor {
  id: string;
  full_name: string;
  email: string | null;
  profile_url: string | null;
  personal_website: string | null;
  biography: string | null;
  research_summary: string | null;
  recruitment_status: RecruitmentStatus;
  recruitment_verified_at: string | null;
  verification_status: VerificationStatus;
  openalex_id: string | null;
  verified_at: string | null;
  created_at: string;
  updated_at: string | null;
}

export interface ResearchArea {
  id: string;
  name: string;
  description: string | null;
  created_at: string;
}

export interface Affiliation {
  id: string;
  professor_id: string;
  university_id: string;
  department: string | null;
  position: string | null;
  is_primary: boolean;
  start_date: string | null;
  end_date: string | null;
  profile_url: string | null;
  created_at: string;
  updated_at: string | null;
}

export interface AdvertisedPosition {
  id: string;
  title: string;
  slug: string;
  status: OpportunityStatus;
  source_url: string | null;
  verified_at: string | null;
}

export interface ProfessorDetail extends Professor {
  affiliations: Affiliation[];
  research_areas: ResearchArea[];
  advertised_positions: AdvertisedPosition[];
}

export interface ProfessorPayload {
  full_name?: string;
  email?: string | null;
  profile_url?: string | null;
  personal_website?: string | null;
  biography?: string | null;
  research_summary?: string | null;
  recruitment_status?: RecruitmentStatus;
  openalex_id?: string | null;
  research_areas?: string[];
}

export interface AffiliationPayload {
  university_id?: string;
  department?: string | null;
  position?: string | null;
  is_primary?: boolean;
  start_date?: string | null;
  end_date?: string | null;
  profile_url?: string | null;
}

export interface VerificationPayload {
  target_type: VerificationTargetType;
  target_id: string;
  status: VerificationStatus;
  evidence_url?: string | null;
  notes?: string | null;
}

export interface VerificationHistory {
  id: string;
  target_type: VerificationTargetType;
  target_id: string;
  funding_opportunity_id: string | null;
  funding_cycle_id: string | null;
  professor_id: string | null;
  verification_status: VerificationStatus;
  verification_method: "manual" | "automated";
  evidence_url: string | null;
  notes: string | null;
  verified_by: string | null;
  verified_at: string;
  created_at: string;
}

export interface VerificationQueueItem {
  target_type: VerificationTargetType;
  id: string;
  display_name: string;
  verification_status: VerificationStatus;
  verified_at: string | null;
  age_days: number;
}

export interface VerificationResponse {
  history: VerificationHistory;
  verification_status: VerificationStatus;
  verified_at: string | null;
}

type QueryValue = string | number | boolean | undefined | null;

function toQuery(params: Record<string, QueryValue>): string {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null || value === "") continue;
    search.set(key, String(value));
  }
  const qs = search.toString();
  return qs ? `?${qs}` : "";
}

async function adminRequest<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  await refreshAuthSessionIfNeeded();
  const session = getAuthSession();
  if (!session) {
    throw new ApiError(401, "Please sign in to continue.");
  }

  try {
    return await apiRequest<T>(path, options, session.access_token);
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) {
      const refreshed = await refreshAuthSession();
      if (refreshed) {
        return apiRequest<T>(path, options, refreshed.access_token);
      }
    }
    throw error;
  }
}

function jsonBody(payload: unknown): RequestInit {
  return {
    method: "POST",
    body: JSON.stringify(payload),
  };
}

function patchBody(payload: unknown): RequestInit {
  return {
    method: "PATCH",
    body: JSON.stringify(payload),
  };
}

const ADMIN = "/admin";

export function listUniversities(params: {
  q?: string;
  province?: string;
  is_active?: boolean;
  limit?: number;
  offset?: number;
} = {}) {
  return adminRequest<Page<University>>(
    `${ADMIN}/universities${toQuery(params)}`
  );
}

export function getUniversity(id: string) {
  return adminRequest<University>(`${ADMIN}/universities/${id}`);
}

export function createUniversity(payload: UniversityPayload) {
  return adminRequest<University>(
    `${ADMIN}/universities`,
    jsonBody(payload)
  );
}

export function updateUniversity(
  id: string,
  payload: Partial<UniversityPayload>
) {
  return adminRequest<University>(
    `${ADMIN}/universities/${id}`,
    patchBody(payload)
  );
}

export function deactivateUniversity(id: string) {
  return adminRequest<University>(`${ADMIN}/universities/${id}/deactivate`, {
    method: "POST",
  });
}

export function activateUniversity(id: string) {
  return adminRequest<University>(`${ADMIN}/universities/${id}/activate`, {
    method: "POST",
  });
}

export function listOpportunities(params: {
  q?: string;
  funding_type?: FundingType;
  status?: OpportunityStatus;
  verification_status?: VerificationStatus;
  international_eligibility?: InternationalEligibility;
  limit?: number;
  offset?: number;
} = {}) {
  return adminRequest<Page<FundingOpportunity>>(
    `${ADMIN}/funding-opportunities${toQuery(params)}`
  );
}

export function getOpportunity(id: string) {
  return adminRequest<FundingOpportunityDetail>(
    `${ADMIN}/funding-opportunities/${id}`
  );
}

export function createOpportunity(payload: FundingOpportunityPayload) {
  return adminRequest<FundingOpportunity>(
    `${ADMIN}/funding-opportunities`,
    jsonBody(payload)
  );
}

export function updateOpportunity(
  id: string,
  payload: Partial<FundingOpportunityPayload>
) {
  return adminRequest<FundingOpportunity>(
    `${ADMIN}/funding-opportunities/${id}`,
    patchBody(payload)
  );
}

export function publishOpportunity(id: string) {
  return adminRequest<FundingOpportunity>(
    `${ADMIN}/funding-opportunities/${id}/publish`,
    { method: "POST" }
  );
}

export function archiveOpportunity(id: string) {
  return adminRequest<FundingOpportunity>(
    `${ADMIN}/funding-opportunities/${id}/archive`,
    { method: "POST" }
  );
}

export function listCycles(
  opportunityId: string,
  params: { limit?: number; offset?: number } = {}
) {
  return adminRequest<Page<FundingCycle>>(
    `${ADMIN}/funding-opportunities/${opportunityId}/cycles${toQuery(params)}`
  );
}

export function createCycle(
  opportunityId: string,
  payload: FundingCyclePayload
) {
  return adminRequest<FundingCycle>(
    `${ADMIN}/funding-opportunities/${opportunityId}/cycles`,
    jsonBody(payload)
  );
}

export function updateCycle(
  cycleId: string,
  payload: Partial<FundingCyclePayload>
) {
  return adminRequest<FundingCycle>(
    `${ADMIN}/funding-cycles/${cycleId}`,
    patchBody(payload)
  );
}

export function closeCycle(cycleId: string) {
  return adminRequest<FundingCycle>(`${ADMIN}/funding-cycles/${cycleId}/close`, {
    method: "POST",
  });
}

export function listProfessors(params: {
  q?: string;
  university_id?: string;
  research_area?: string;
  recruitment_status?: RecruitmentStatus;
  verification_status?: VerificationStatus;
  limit?: number;
  offset?: number;
} = {}) {
  return adminRequest<Page<Professor>>(
    `${ADMIN}/professors${toQuery(params)}`
  );
}

export function getProfessor(id: string) {
  return adminRequest<ProfessorDetail>(`${ADMIN}/professors/${id}`);
}

export function createProfessor(payload: ProfessorPayload) {
  return adminRequest<Professor>(`${ADMIN}/professors`, jsonBody(payload));
}

export function updateProfessor(
  id: string,
  payload: Partial<ProfessorPayload>
) {
  return adminRequest<Professor>(
    `${ADMIN}/professors/${id}`,
    patchBody(payload)
  );
}

export function addAffiliation(
  professorId: string,
  payload: AffiliationPayload & { university_id: string }
) {
  return adminRequest<Affiliation>(
    `${ADMIN}/professors/${professorId}/affiliations`,
    jsonBody(payload)
  );
}

export function updateAffiliation(
  professorId: string,
  affiliationId: string,
  payload: Partial<AffiliationPayload>
) {
  return adminRequest<Affiliation>(
    `${ADMIN}/professors/${professorId}/affiliations/${affiliationId}`,
    patchBody(payload)
  );
}

export async function removeAffiliation(
  professorId: string,
  affiliationId: string
): Promise<void> {
  await adminRequest<null>(
    `${ADMIN}/professors/${professorId}/affiliations/${affiliationId}`,
    { method: "DELETE" }
  );
}

export function linkPosition(professorId: string, opportunityId: string) {
  return adminRequest<ProfessorDetail>(
    `${ADMIN}/professors/${professorId}/positions/${opportunityId}`,
    { method: "POST" }
  );
}

export function unlinkPosition(professorId: string, opportunityId: string) {
  return adminRequest<ProfessorDetail>(
    `${ADMIN}/professors/${professorId}/positions/${opportunityId}`,
    { method: "DELETE" }
  );
}

export function createVerification(payload: VerificationPayload) {
  return adminRequest<VerificationResponse>(
    `${ADMIN}/verifications`,
    jsonBody(payload)
  );
}

export function listVerifications(params: {
  target_type?: VerificationTargetType;
  target_id?: string;
  status?: VerificationStatus;
  verified_by?: string;
  limit?: number;
  offset?: number;
} = {}) {
  return adminRequest<Page<VerificationHistory>>(
    `${ADMIN}/verifications${toQuery(params)}`
  );
}

export function listVerificationQueue(params: {
  target_type?: VerificationTargetType;
  status?: VerificationStatus;
  limit?: number;
  offset?: number;
} = {}) {
  return adminRequest<Page<VerificationQueueItem>>(
    `${ADMIN}/verification-queue${toQuery(params)}`
  );
}

export { ApiError };
