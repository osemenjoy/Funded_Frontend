import type { Professor, ProfessorPayload, RecruitmentStatus } from "@/lib/admin-api";

export interface ProfessorFormState {
  full_name: string;
  email: string;
  profile_url: string;
  personal_website: string;
  biography: string;
  research_summary: string;
  recruitment_status: RecruitmentStatus;
  openalex_id: string;
  research_areas: string;
}

export const EMPTY_PROFESSOR_FORM: ProfessorFormState = {
  full_name: "",
  email: "",
  profile_url: "",
  personal_website: "",
  biography: "",
  research_summary: "",
  recruitment_status: "unknown",
  openalex_id: "",
  research_areas: "",
};

export function professorToForm(
  professor: Professor,
  researchAreaNames: string[] = []
): ProfessorFormState {
  return {
    full_name: professor.full_name,
    email: professor.email ?? "",
    profile_url: professor.profile_url ?? "",
    personal_website: professor.personal_website ?? "",
    biography: professor.biography ?? "",
    research_summary: professor.research_summary ?? "",
    recruitment_status: professor.recruitment_status,
    openalex_id: professor.openalex_id ?? "",
    research_areas: researchAreaNames.join(", "),
  };
}

export function buildProfessorPayload(
  form: ProfessorFormState
): ProfessorPayload {
  return {
    full_name: form.full_name.trim(),
    email: form.email.trim() || null,
    profile_url: form.profile_url.trim() || null,
    personal_website: form.personal_website.trim() || null,
    biography: form.biography.trim() || null,
    research_summary: form.research_summary.trim() || null,
    recruitment_status: form.recruitment_status,
    openalex_id: form.openalex_id.trim() || null,
    research_areas: form.research_areas
      .split(",")
      .map((part) => part.trim())
      .filter(Boolean),
  };
}
