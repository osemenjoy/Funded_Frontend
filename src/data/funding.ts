export type FundingType = "studentship" | "supervisor" | "waiver" | "fellowship";
export type InternationalEligibility = "yes" | "no" | "unknown";
export type DegreeLevel = "masters" | "phd";
export type ProvinceCode = "ontario" | "bc" | "quebec" | "alberta";
export type UniversityCode = "uoft" | "waterloo" | "ubc" | "mcgill" | "ualberta";
export type DeadlineWindow = "30days" | "90days" | "rolling";

export interface ApplicationCycle {
  cycle: string;
  openDate: string;
  deadline: string;
  status: "Open" | "Closed" | "Unknown";
}

export interface FundingRecord {
  slug: string;
  title: string;
  type: FundingType;
  typeLabel: string;
  international: InternationalEligibility;
  internationalLabel: string;
  needsRecheck?: boolean;
  degrees: DegreeLevel[];
  degreeLabel: string;
  provinces: ProvinceCode[];
  universities: UniversityCode[];
  providerLine: string;
  providerDetailLine: string;
  summary: string;
  amountShort: string;
  amountCard: string;
  amountDetail: string;
  coverageDescription: string;
  deadlineWindow: DeadlineWindow;
  deadlineLabel: string;
  deadlineShort: string;
  deadlineSortOrder: number;
  duration: string;
  verifiedDate: string;
  verifiedSortOrder: number;
  nextRecheck: string;
  overview: string;
  internationalEligibilityNote: string;
  eligibilityBullets: string[];
  howToApply: string;
  cycles: ApplicationCycle[];
  hostInstitution: {
    name: string;
    departmentLine: string;
    badge: string;
  };
  linkedProfessorSlug?: string;
  linkedProfessorName?: string;
  linkedProfessorTitle?: string;
  linkedProfessorRecruiting?: string;
  officialSourceUrl: string;
  verificationNote: string;
  inPublicBrowse?: boolean;
  publicBrowseExtra?: boolean;
  inWorkspaceDirectory?: boolean;
}

export const FUNDING_RECORDS: FundingRecord[] = [
  {
    slug: "funded-msc-applied-ml",
    title: "Funded MSc in Applied Machine Learning",
    type: "supervisor",
    typeLabel: "Supervisor-funded",
    international: "yes",
    internationalLabel: "International: Yes",
    degrees: ["masters"],
    degreeLabel: "Master's (MSc)",
    provinces: ["ontario"],
    universities: ["waterloo"],
    providerLine: "Dr. Priya Nair · University of Waterloo, ON",
    providerDetailLine: "Dr. Priya Nair · University of Waterloo, Ontario",
    summary:
      "Covers $26,500 CAD / yr research stipend plus graduate tuition scholarship.",
    amountShort: "$26,500 CAD / yr",
    amountCard: "$26,500 CAD",
    amountDetail: "$26,500 CAD / year minimum stipend",
    coverageDescription:
      "Funded through a combination of Graduate Research Studentship (GRS), Teaching Assistantship (10 hrs/week during academic terms), and the International Master's Award of Excellence tuition offset.",
    deadlineWindow: "rolling",
    deadlineLabel: "Open until filled",
    deadlineShort: "Open until filled",
    deadlineSortOrder: 1,
    duration: "Up to 2 years",
    verifiedDate: "3 Dec 2026",
    verifiedSortOrder: 1,
    nextRecheck: "15 Jan 2027",
    overview:
      "This supervisor-funded Master of Mathematics (MMath) / MSc thesis position in the Reliable Machine Learning Lab focuses on distribution shift and uncertainty quantification for clinical and scientific datasets. Students join a collaborative research group with direct weekly mentorship.",
    internationalEligibilityNote:
      "Both international and domestic applicants are eligible. International students admitted to thesis-based Computer Science programs receive the International Master's Award of Excellence to help offset tuition.",
    eligibilityBullets: [
      "Four-year honours bachelor's degree in Computer Science, Statistics, or Mathematics with at least 80% (A-) standing.",
      "Demonstrated experience with Python, PyTorch, and statistical modeling.",
      "English language proficiency (IELTS 7.0 or TOEFL 90) if prior degree was taught outside an exempt institution.",
    ],
    howToApply:
      "Apply directly to the MMath / MSc in Computer Science at the University of Waterloo and list Dr. Priya Nair as your preferred supervisor in your statement of purpose. You may also submit a brief research inquiry ahead of the formal application.",
    cycles: [
      {
        cycle: "Fall 2027",
        openDate: "1 Oct 2026",
        deadline: "Open until filled",
        status: "Open",
      },
      {
        cycle: "Winter 2027",
        openDate: "1 Apr 2026",
        deadline: "1 Jun 2026",
        status: "Closed",
      },
      {
        cycle: "Spring 2028",
        openDate: "Not announced",
        deadline: "Not announced",
        status: "Unknown",
      },
    ],
    hostInstitution: {
      name: "University of Waterloo",
      departmentLine:
        "David R. Cheriton School of Computer Science · Waterloo, Ontario",
      badge: "Host institution",
    },
    linkedProfessorSlug: "dr-priya-nair",
    linkedProfessorName: "Dr. Priya Nair",
    linkedProfessorTitle:
      "Associate Professor · Cheriton School of Computer Science, University of Waterloo",
    linkedProfessorRecruiting: "Explicitly recruiting",
    officialSourceUrl:
      "https://cs.uwaterloo.ca/future-graduate-students/funding-and-awards",
    verificationNote:
      "Checked against the Reliable Machine Learning Lab prospective students page and University of Waterloo graduate funding schedule. Next scheduled re-check: 15 Jan 2027.",
    inPublicBrowse: true,
    inWorkspaceDirectory: true,
  },
  {
    slug: "vector-institute-ai-studentship",
    title: "Vector Institute AI Research Studentship",
    type: "studentship",
    typeLabel: "Studentship",
    international: "yes",
    internationalLabel: "International: Yes",
    degrees: ["masters", "phd"],
    degreeLabel: "Master's & PhD",
    provinces: ["ontario"],
    universities: ["uoft"],
    providerLine: "Vector Institute · University of Toronto, ON",
    providerDetailLine: "Vector Institute · University of Toronto, Ontario",
    summary:
      "$30,000 CAD / yr research stipend alongside departmental tuition support.",
    amountShort: "$30,000 CAD / yr",
    amountCard: "$30,000 CAD",
    amountDetail: "$30,000 CAD / year research stipend",
    coverageDescription:
      "Provides a direct $30,000 CAD annual research stipend paired with departmental tuition and teaching assistantship packages at participating Ontario institutions.",
    deadlineWindow: "30days",
    deadlineLabel: "Deadline 15 Jan 2027",
    deadlineShort: "15 Jan 2027",
    deadlineSortOrder: 2,
    duration: "Up to 2 years",
    verifiedDate: "3 Dec 2026",
    verifiedSortOrder: 2,
    nextRecheck: "15 Jan 2027",
    overview:
      "The Vector Institute AI Research Studentship supports incoming thesis-based Master's and PhD candidates conducting foundational or applied machine learning research with Vector-affiliated faculty across Ontario universities. Recipients receive a direct research stipend alongside departmental tuition support.",
    internationalEligibilityNote:
      "Open to both domestic and international students (study permit required prior to enrollment).",
    eligibilityBullets: [
      "Open to both domestic and international students (study permit required prior to enrollment).",
      "Applicants must be admitted full-time into an eligible thesis-stream MSc or PhD program.",
      "Primary supervisor must hold an active Vector Institute Faculty Affiliate or Member appointment.",
      "Minimum A- (3.7/4.0) GPA across the last two years of university study.",
    ],
    howToApply:
      "Students cannot apply directly to the Vector Institute. Submit your graduate program application to the host university before the departmental deadline and indicate interest in AI funding; your department nominates top candidates for Vector review.",
    cycles: [
      {
        cycle: "Fall 2027",
        openDate: "15 Oct 2026",
        deadline: "15 Jan 2027",
        status: "Open",
      },
      {
        cycle: "Winter 2027",
        openDate: "1 May 2026",
        deadline: "15 Jul 2026",
        status: "Closed",
      },
      {
        cycle: "Fall 2028",
        openDate: "Not announced",
        deadline: "Not announced",
        status: "Unknown",
      },
    ],
    hostInstitution: {
      name: "University of Toronto",
      departmentLine:
        "Department of Computer Science · Vector Institute, Toronto, Ontario",
      badge: "Host institution",
    },
    linkedProfessorSlug: "dr-marcus-chen",
    linkedProfessorName: "Dr. Marcus Chen",
    linkedProfessorTitle:
      "Associate Professor · Department of Computer Science, University of Toronto",
    linkedProfessorRecruiting: "Explicitly recruiting",
    officialSourceUrl:
      "https://vectorinstitute.ai/programs/graduate-funding/",
    verificationNote:
      "Checked against the official Vector Institute graduate funding guidelines. Next scheduled re-check: 15 Jan 2027.",
    inPublicBrowse: true,
    inWorkspaceDirectory: true,
  },
  {
    slug: "pacific-climate-systems-fellowship",
    title: "Pacific Climate Systems Doctoral Fellowship",
    type: "fellowship",
    typeLabel: "Fellowship",
    international: "unknown",
    internationalLabel: "International: Unknown",
    needsRecheck: true,
    degrees: ["phd"],
    degreeLabel: "PhD",
    provinces: ["bc"],
    universities: ["ubc"],
    providerLine: "University of British Columbia · Vancouver, BC",
    providerDetailLine: "University of British Columbia · Vancouver, British Columbia",
    summary:
      "$28,000 CAD / yr stipend for four years; international quota unconfirmed in current guidelines.",
    amountShort: "$28,000 CAD / yr",
    amountCard: "$28,000 CAD",
    amountDetail: "$28,000 CAD / year doctoral stipend",
    coverageDescription:
      "Four-year doctoral research stipend plus annual conference travel allowance. Tuition waiver confirmation for international students is pending the updated 2027 faculty guidelines.",
    deadlineWindow: "90days",
    deadlineLabel: "Deadline 1 Feb 2027",
    deadlineShort: "1 Feb 2027",
    deadlineSortOrder: 3,
    duration: "4 years",
    verifiedDate: "2 Nov 2026",
    verifiedSortOrder: 6,
    nextRecheck: "10 Dec 2026",
    overview:
      "Supports incoming doctoral researchers working on coupled ocean-atmosphere modeling, climate attribution, and high-resolution earth observation in the Pacific Northwest.",
    internationalEligibilityNote:
      "International eligibility is currently marked Unknown because the 2027–2028 quota allocation has not yet been published by the faculty office.",
    eligibilityBullets: [
      "Master's degree in Atmospheric Science, Oceanography, Physics, or Applied Mathematics.",
      "Experience with numerical simulation or large-scale geophysical datasets (NetCDF, Python, Julia).",
      "Confirmation of prospective supervisor support within Earth, Ocean & Atmospheric Sciences.",
    ],
    howToApply:
      "Submit your PhD application to UBC Graduate and Postdoctoral Studies and upload the Pacific Climate Systems supplementary research statement before February 1.",
    cycles: [
      {
        cycle: "Fall 2027",
        openDate: "1 Oct 2026",
        deadline: "1 Feb 2027",
        status: "Open",
      },
      {
        cycle: "Winter 2027",
        openDate: "Not offered",
        deadline: "Not offered",
        status: "Closed",
      },
    ],
    hostInstitution: {
      name: "University of British Columbia",
      departmentLine:
        "Earth, Ocean & Atmospheric Sciences · Vancouver, British Columbia",
      badge: "Host institution",
    },
    linkedProfessorSlug: "dr-david-okafor",
    linkedProfessorName: "Dr. David Okafor",
    linkedProfessorTitle:
      "Assistant Professor · Earth, Ocean & Atmospheric Sciences, UBC",
    linkedProfessorRecruiting: "Explicitly recruiting",
    officialSourceUrl: "https://www.grad.ubc.ca/awards",
    verificationNote:
      "Last checked 2 Nov 2026; flagged for re-check to confirm international student quota for the 2027 intake.",
    inPublicBrowse: true,
    inWorkspaceDirectory: false,
  },
  {
    slug: "four-year-doctoral-fellowship-4yf",
    title: "Four Year Doctoral Fellowship (4YF)",
    type: "fellowship",
    typeLabel: "Fellowship",
    international: "yes",
    internationalLabel: "International: Yes",
    degrees: ["phd"],
    degreeLabel: "PhD",
    provinces: ["bc"],
    universities: ["ubc"],
    providerLine: "University of British Columbia · Vancouver, BC",
    providerDetailLine: "University of British Columbia · Vancouver, British Columbia",
    summary:
      "Guaranteed minimum $24,000 CAD / yr stipend plus full tuition coverage for up to four years.",
    amountShort: "$24,000 CAD / yr",
    amountCard: "$24,000 CAD",
    amountDetail: "$24,000 CAD / year minimum + tuition coverage",
    coverageDescription:
      "Covers annual living stipend and full graduate tuition (domestic and international) for up to four years of full-time PhD study at UBC.",
    deadlineWindow: "90days",
    deadlineLabel: "Deadline 1 Feb 2027",
    deadlineShort: "1 Feb 2027",
    deadlineSortOrder: 4,
    duration: "Up to 4 years",
    verifiedDate: "2 Dec 2026",
    verifiedSortOrder: 3,
    nextRecheck: "15 Jan 2027",
    overview:
      "The Four Year Doctoral Fellowship (4YF) program ensures UBC's top PhD students receive stable multi-year funding regardless of citizenship.",
    internationalEligibilityNote:
      "Both domestic and international PhD applicants are automatically considered upon admission.",
    eligibilityBullets: [
      "Admission to a full-time UBC PhD, DMA, or MDPhD program.",
      "Strong academic record across prior undergraduate and Master's degrees.",
      "Nomination by the admitting graduate program.",
    ],
    howToApply:
      "No separate application form is required. Apply to your UBC doctoral program before the departmental deadline to be considered automatically.",
    cycles: [
      {
        cycle: "Fall 2027",
        openDate: "15 Sep 2026",
        deadline: "1 Feb 2027",
        status: "Open",
      },
    ],
    hostInstitution: {
      name: "University of British Columbia",
      departmentLine: "Graduate and Postdoctoral Studies · Vancouver, BC",
      badge: "Host institution",
    },
    linkedProfessorSlug: "dr-david-okafor",
    linkedProfessorName: "Dr. David Okafor",
    linkedProfessorTitle:
      "Assistant Professor · Earth, Ocean & Atmospheric Sciences, UBC",
    linkedProfessorRecruiting: "Explicitly recruiting",
    officialSourceUrl: "https://www.grad.ubc.ca/awards/four-year-doctoral-fellowship-4yf",
    verificationNote:
      "Verified against UBC Graduate and Postdoctoral Studies 4YF policy page on 2 Dec 2026.",
    inPublicBrowse: false,
    inWorkspaceDirectory: true,
  },
  {
    slug: "nserc-pgs-d",
    title: "NSERC Postgraduate Scholarship (PGS D)",
    type: "fellowship",
    typeLabel: "Fellowship",
    international: "no",
    internationalLabel: "International: No",
    degrees: ["phd", "masters"],
    degreeLabel: "PhD",
    provinces: ["ontario", "bc", "quebec", "alberta"],
    universities: ["uoft", "waterloo", "ubc", "mcgill", "ualberta"],
    providerLine: "NSERC · Canadian Universities",
    providerDetailLine: "NSERC · Participating Canadian Universities",
    summary:
      "$40,000 CAD / yr for up to three years (Canadian citizens and permanent residents only).",
    amountShort: "$40,000 CAD / yr",
    amountCard: "$40,000 CAD",
    amountDetail: "$40,000 CAD / year for 3 years",
    coverageDescription:
      "Federal tri-agency doctoral scholarship providing $40,000 CAD annually for 36 months of full-time research in the natural sciences and engineering.",
    deadlineWindow: "90days",
    deadlineLabel: "Deadline 17 Oct 2027",
    deadlineShort: "17 Oct 2027",
    deadlineSortOrder: 7,
    duration: "Up to 3 years",
    verifiedDate: "25 Nov 2026",
    verifiedSortOrder: 4,
    nextRecheck: "1 Feb 2027",
    overview:
      "Provides financial support to high-calibre scholars engaged in a doctoral program in the natural sciences or engineering at an eligible Canadian university.",
    internationalEligibilityNote:
      "Restricted to Canadian citizens, permanent residents of Canada, or Protected Persons as of the application deadline.",
    eligibilityBullets: [
      "Canadian citizen, permanent resident, or Protected Person.",
      "First-class average in each of the last two completed years of study.",
      "Enrolled in or applying to an eligible doctoral program in natural sciences or engineering.",
    ],
    howToApply:
      "Apply through your current or proposed Canadian university's internal NSERC quota, or directly through the NSERC Research Portal if not currently affiliated.",
    cycles: [
      {
        cycle: "2027–2028",
        openDate: "1 Aug 2027",
        deadline: "17 Oct 2027",
        status: "Open",
      },
    ],
    hostInstitution: {
      name: "Canadian Tri-Agency (NSERC)",
      departmentLine: "Tenable at eligible Canadian universities nationwide",
      badge: "National award",
    },
    officialSourceUrl: "https://www.nserc-crsng.gc.ca/",
    verificationNote:
      "Verified against NSERC Postgraduate Scholarships — Doctoral guidelines on 25 Nov 2026.",
    inPublicBrowse: true,
    inWorkspaceDirectory: true,
  },
  {
    slug: "mcgill-international-tuition-waiver",
    title: "Graduate International Tuition Differential Waiver",
    type: "waiver",
    typeLabel: "Tuition waiver",
    international: "yes",
    internationalLabel: "International: Yes",
    degrees: ["masters", "phd"],
    degreeLabel: "Master's & PhD",
    provinces: ["quebec"],
    universities: ["mcgill"],
    providerLine: "McGill University · Montreal, QC",
    providerDetailLine: "McGill University · Montreal, Quebec",
    summary:
      "Reduces international graduate tuition by $18,400 CAD / yr to Quebec domestic rates.",
    amountShort: "$18,400 CAD / yr",
    amountCard: "$18,400 CAD",
    amountDetail: "$18,400 CAD / year tuition reduction",
    coverageDescription:
      "Exempts eligible thesis-track international graduate students from the international supplemental tuition differential, aligning fees with Quebec resident rates.",
    deadlineWindow: "90days",
    deadlineLabel: "Deadline 1 Mar 2027",
    deadlineShort: "1 Mar 2027",
    deadlineSortOrder: 6,
    duration: "Up to 4 years",
    verifiedDate: "28 Nov 2026",
    verifiedSortOrder: 5,
    nextRecheck: "15 Jan 2027",
    overview:
      "Administered through Graduate and Postdoctoral Studies at McGill University to make thesis-based research programs financially accessible to international scholars.",
    internationalEligibilityNote:
      "Specifically designed for international thesis-stream Master's and PhD students holding a valid Quebec Acceptance Certificate (CAQ) and study permit.",
    eligibilityBullets: [
      "Full-time enrollment in an eligible thesis Master's or PhD program at McGill.",
      "International student fee status.",
      "Departmental nomination based on academic merit at admission.",
    ],
    howToApply:
      "Applicants are nominated by their admitting department upon offer of admission; confirm differential waiver availability with your graduate program coordinator.",
    cycles: [
      {
        cycle: "Fall 2027",
        openDate: "15 Sep 2026",
        deadline: "1 Mar 2027",
        status: "Open",
      },
    ],
    hostInstitution: {
      name: "McGill University",
      departmentLine: "Graduate and Postdoctoral Studies · Montreal, Quebec",
      badge: "Host institution",
    },
    linkedProfessorSlug: "dr-sophie-tremblay",
    linkedProfessorName: "Dr. Sophie Tremblay",
    linkedProfessorTitle:
      "Associate Professor · Electrical & Computer Engineering, McGill University",
    linkedProfessorRecruiting: "Unknown",
    officialSourceUrl: "https://www.mcgill.ca/gps/funding",
    verificationNote:
      "Verified against McGill Graduate and Postdoctoral Studies fee schedule on 28 Nov 2026.",
    inPublicBrowse: true,
    publicBrowseExtra: true,
    inWorkspaceDirectory: true,
  },
  {
    slug: "alberta-innovates-graduate-scholarship",
    title: "Alberta Innovates Graduate Student Scholarship",
    type: "studentship",
    typeLabel: "Studentship",
    international: "yes",
    internationalLabel: "International: Yes",
    degrees: ["masters", "phd"],
    degreeLabel: "Master's & PhD",
    provinces: ["alberta"],
    universities: ["ualberta"],
    providerLine: "Alberta Innovates · University of Alberta, AB",
    providerDetailLine: "Alberta Innovates · University of Alberta, Alberta",
    summary:
      "$31,000 CAD / yr award for Master's and PhD research in emerging technologies.",
    amountShort: "$31,000 CAD / yr",
    amountCard: "$31,000 CAD",
    amountDetail: "$31,000 CAD / year graduate scholarship",
    coverageDescription:
      "Provides $26,000–$31,000 CAD per year in research funding for graduate students working in machine intelligence, clean energy, and health innovation.",
    deadlineWindow: "90days",
    deadlineLabel: "Deadline 14 Feb 2027",
    deadlineShort: "14 Feb 2027",
    deadlineSortOrder: 5,
    duration: "Up to 2 years (MSc) / 4 years (PhD)",
    verifiedDate: "22 Nov 2026",
    verifiedSortOrder: 5,
    nextRecheck: "10 Jan 2027",
    overview:
      "Supports academically exceptional Master's and doctoral candidates conducting research in strategic emerging technology areas at Alberta research universities.",
    internationalEligibilityNote:
      "Open to Canadian citizens, permanent residents, and international students holding a valid study permit.",
    eligibilityBullets: [
      "Full-time thesis Master's or PhD student at an eligible Alberta university.",
      "Research project aligned with emerging technologies (AI, quantum, clean tech, digital health).",
      "Minimum GPA of 3.5/4.0 across the most recent two years of study.",
    ],
    howToApply:
      "Submit your application package through the University of Alberta Faculty of Graduate & Postdoctoral Studies portal with supervisor endorsement.",
    cycles: [
      {
        cycle: "Fall 2027",
        openDate: "1 Nov 2026",
        deadline: "14 Feb 2027",
        status: "Open",
      },
    ],
    hostInstitution: {
      name: "University of Alberta",
      departmentLine: "Computing Science & Engineering · Edmonton, Alberta",
      badge: "Host institution",
    },
    linkedProfessorSlug: "dr-elena-rostova",
    linkedProfessorName: "Dr. Elena Rostova",
    linkedProfessorTitle:
      "Professor · Computing Science, University of Alberta",
    linkedProfessorRecruiting: "Not recruiting",
    officialSourceUrl: "https://albertainnovates.ca/",
    verificationNote:
      "Verified against Alberta Innovates Graduate Student Scholarship program guide on 22 Nov 2026.",
    inPublicBrowse: true,
    publicBrowseExtra: true,
    inWorkspaceDirectory: true,
  },
  {
    slug: "phd-reliable-clinical-ml",
    title: "PhD Position in Reliable Clinical ML",
    type: "supervisor",
    typeLabel: "Supervisor-funded",
    international: "yes",
    internationalLabel: "International: Yes",
    degrees: ["phd"],
    degreeLabel: "PhD",
    provinces: ["ontario"],
    universities: ["waterloo"],
    providerLine: "Dr. Priya Nair · University of Waterloo, ON",
    providerDetailLine: "Dr. Priya Nair · University of Waterloo, Ontario",
    summary:
      "$32,000 CAD / yr doctoral stipend with full international tuition differential support.",
    amountShort: "$32,000 CAD / yr",
    amountCard: "$32,000 CAD",
    amountDetail: "$32,000 CAD / year doctoral funding package",
    coverageDescription:
      "Four-year guaranteed PhD funding combining Graduate Research Assistantship, Teaching Assistantship, and Waterloo International Doctoral Tuition Award.",
    deadlineWindow: "30days",
    deadlineLabel: "Deadline 15 Jan 2027",
    deadlineShort: "15 Jan 2027",
    deadlineSortOrder: 2,
    duration: "4 years",
    verifiedDate: "3 Dec 2026",
    verifiedSortOrder: 1,
    nextRecheck: "15 Jan 2027",
    overview:
      "Full-time doctoral position investigating calibrated uncertainty, causal domain generalization, and safe clinical decision-support models in collaboration with Toronto hospital partners.",
    internationalEligibilityNote:
      "International and domestic applicants are both eligible and receive equivalent net stipends after tuition offsets.",
    eligibilityBullets: [
      "Thesis-based Master's degree in Computer Science, Statistics, or Biomedical Engineering.",
      "Prior peer-reviewed publications or strong research thesis in machine learning.",
      "Proficiency in Python, PyTorch, and reproducible experimental evaluation.",
    ],
    howToApply:
      "Apply to the PhD program in Computer Science at the University of Waterloo by January 15 and list Dr. Priya Nair as your prospective supervisor.",
    cycles: [
      {
        cycle: "Fall 2027",
        openDate: "1 Oct 2026",
        deadline: "15 Jan 2027",
        status: "Open",
      },
    ],
    hostInstitution: {
      name: "University of Waterloo",
      departmentLine:
        "David R. Cheriton School of Computer Science · Waterloo, Ontario",
      badge: "Host institution",
    },
    linkedProfessorSlug: "dr-priya-nair",
    linkedProfessorName: "Dr. Priya Nair",
    linkedProfessorTitle:
      "Associate Professor · Cheriton School of Computer Science, University of Waterloo",
    linkedProfessorRecruiting: "Explicitly recruiting",
    officialSourceUrl:
      "https://cs.uwaterloo.ca/future-graduate-students/funding-and-awards",
    verificationNote:
      "Verified from the Reliable Machine Learning Lab prospective students page on 3 Dec 2026.",
    inPublicBrowse: false,
    inWorkspaceDirectory: false,
  },
];

export function getFundingBySlug(slug: string): FundingRecord | undefined {
  return FUNDING_RECORDS.find((item) => item.slug === slug);
}
