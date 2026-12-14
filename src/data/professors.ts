export type RecruitmentStatus = "recruiting" | "not-recruiting" | "unknown";
export type ResearchAreaCode = "ml" | "nlp" | "climate" | "robotics" | "health";
export type ProfessorUniversityCode =
  | "waterloo"
  | "uoft"
  | "mcgill"
  | "ubc"
  | "ualberta"
  | "sfu";

export interface AdvertisedPosition {
  fundingSlug: string;
  degreeTag: string;
  internationalLabel: string;
  title: string;
  amount: string;
  deadline: string;
}

export interface ProfessorRecord {
  slug: string;
  name: string;
  roleTitle: string;
  institutionLine: string;
  departmentLine: string;
  university: ProfessorUniversityCode;
  universityLabel: string;
  areas: ResearchAreaCode[];
  status: RecruitmentStatus;
  statusLabel: string;
  verifiedDate: string;
  topics: string[];
  researchAreasDetail: string[];
  bio: string;
  recruitmentNote: string;
  officialProfileUrl: string;
  recruitmentSourceUrl: string;
  positions: AdvertisedPosition[];
}

export const PROFESSORS: ProfessorRecord[] = [
  {
    slug: "dr-priya-nair",
    name: "Dr. Priya Nair",
    roleTitle: "Associate Professor, David R. Cheriton School of Computer Science",
    institutionLine: "University of Waterloo · Cheriton School of Computer Science",
    departmentLine: "University of Waterloo · Vector Institute Faculty Affiliate",
    university: "waterloo",
    universityLabel: "University of Waterloo",
    areas: ["ml", "health"],
    status: "recruiting",
    statusLabel: "Explicitly recruiting",
    verifiedDate: "3 Dec 2026",
    topics: ["Machine learning", "Uncertainty quantification", "Clinical AI"],
    researchAreasDetail: [
      "Machine learning",
      "Uncertainty quantification",
      "Clinical AI",
      "Distribution shift",
    ],
    bio: "Dr. Priya Nair leads the Reliable Machine Learning Lab at the University of Waterloo. Her group develops probabilistic and causal methods that remain calibrated when deployed in hospitals and scientific workflows. She supervises thesis-based MMath, MSc, and PhD students with full funding packages.",
    recruitmentNote:
      "Confirmed from the Reliable Machine Learning Lab prospective students page. Verified 3 Dec 2026.",
    officialProfileUrl: "https://cs.uwaterloo.ca/",
    recruitmentSourceUrl: "https://cs.uwaterloo.ca/research",
    positions: [
      {
        fundingSlug: "funded-msc-applied-ml",
        degreeTag: "MSc / MMath",
        internationalLabel: "International: Yes",
        title: "Funded MSc in Applied Machine Learning",
        amount: "$26,500 CAD / yr",
        deadline: "Open until filled",
      },
      {
        fundingSlug: "phd-reliable-clinical-ml",
        degreeTag: "PhD",
        internationalLabel: "International: Yes",
        title: "PhD Position in Reliable Clinical ML",
        amount: "$32,000 CAD / yr",
        deadline: "Deadline 15 Jan 2027",
      },
    ],
  },
  {
    slug: "dr-marcus-chen",
    name: "Dr. Marcus Chen",
    roleTitle: "Associate Professor, Department of Computer Science",
    institutionLine: "University of Toronto · Department of Computer Science",
    departmentLine: "University of Toronto · Vector Institute Faculty Member",
    university: "uoft",
    universityLabel: "University of Toronto",
    areas: ["ml", "nlp"],
    status: "recruiting",
    statusLabel: "Explicitly recruiting",
    verifiedDate: "1 Dec 2026",
    topics: ["Natural language processing", "Reasoning models", "Evaluation"],
    researchAreasDetail: [
      "Natural language processing",
      "Reasoning models",
      "Evaluation",
      "Machine learning",
    ],
    bio: "Dr. Marcus Chen directs the Language & Reasoning Group at the University of Toronto. His lab studies verifiable reasoning, benchmark reliability, and structured scientific text understanding for MSc and PhD students.",
    recruitmentNote:
      "Confirmed on lab prospective students notice for Fall 2027 admissions. Verified 1 Dec 2026.",
    officialProfileUrl: "https://web.cs.toronto.edu/",
    recruitmentSourceUrl: "https://vectorinstitute.ai/",
    positions: [
      {
        fundingSlug: "vector-institute-ai-studentship",
        degreeTag: "MSc / PhD",
        internationalLabel: "International: Yes",
        title: "Vector Institute AI Research Studentship",
        amount: "$30,000 CAD / yr",
        deadline: "Deadline 15 Jan 2027",
      },
    ],
  },
  {
    slug: "dr-sophie-tremblay",
    name: "Dr. Sophie Tremblay",
    roleTitle: "Associate Professor, Electrical & Computer Engineering",
    institutionLine: "McGill University · Electrical & Computer Engineering",
    departmentLine: "McGill University · Centre for Intelligent Machines",
    university: "mcgill",
    universityLabel: "McGill University",
    areas: ["robotics", "ml"],
    status: "unknown",
    statusLabel: "Unknown",
    verifiedDate: "29 Nov 2026",
    topics: ["Robotics", "Control theory", "Autonomous systems"],
    researchAreasDetail: [
      "Robotics",
      "Control theory",
      "Autonomous systems",
      "Machine learning",
    ],
    bio: "Dr. Sophie Tremblay researches safe control, legged locomotion, and tactile perception for autonomous robots operating in unstructured environments.",
    recruitmentNote:
      "No explicit Fall 2027 hiring statement posted on the lab page as of 29 Nov 2026; applicants should verify availability before applying.",
    officialProfileUrl: "https://www.mcgill.ca/ece/",
    recruitmentSourceUrl: "https://www.mcgill.ca/cim/",
    positions: [
      {
        fundingSlug: "mcgill-international-tuition-waiver",
        degreeTag: "MSc / PhD",
        internationalLabel: "International: Yes",
        title: "Graduate International Tuition Differential Waiver",
        amount: "$18,400 CAD / yr",
        deadline: "Deadline 1 Mar 2027",
      },
    ],
  },
  {
    slug: "dr-david-okafor",
    name: "Dr. David Okafor",
    roleTitle: "Assistant Professor, Earth, Ocean & Atmospheric Sciences",
    institutionLine: "University of British Columbia · Earth, Ocean & Atmospheric Sciences",
    departmentLine: "University of British Columbia · Institute for Oceans and Fisheries",
    university: "ubc",
    universityLabel: "University of British Columbia",
    areas: ["climate"],
    status: "recruiting",
    statusLabel: "Explicitly recruiting",
    verifiedDate: "28 Nov 2026",
    topics: ["Climate systems", "Ocean modeling", "Remote sensing"],
    researchAreasDetail: [
      "Climate systems",
      "Ocean modeling",
      "Remote sensing",
      "Data assimilation",
    ],
    bio: "Dr. David Okafor leads the Coastal & Climate Modeling Lab at UBC. His team combines satellite remote sensing with coupled ocean-climate models to quantify extreme coastal events.",
    recruitmentNote:
      "Explicitly recruiting 1–2 PhD students for Fall 2027. Verified 28 Nov 2026.",
    officialProfileUrl: "https://www.eoas.ubc.ca/",
    recruitmentSourceUrl: "https://www.grad.ubc.ca/",
    positions: [
      {
        fundingSlug: "pacific-climate-systems-fellowship",
        degreeTag: "PhD",
        internationalLabel: "International: Unknown",
        title: "Pacific Climate Systems Doctoral Fellowship",
        amount: "$28,000 CAD / yr",
        deadline: "Deadline 1 Feb 2027",
      },
      {
        fundingSlug: "four-year-doctoral-fellowship-4yf",
        degreeTag: "PhD",
        internationalLabel: "International: Yes",
        title: "Four Year Doctoral Fellowship (4YF)",
        amount: "$24,000 CAD / yr",
        deadline: "Deadline 1 Feb 2027",
      },
    ],
  },
  {
    slug: "dr-elena-rostova",
    name: "Dr. Elena Rostova",
    roleTitle: "Professor, Department of Computing Science",
    institutionLine: "University of Alberta · Computing Science",
    departmentLine: "University of Alberta · Amii Fellow",
    university: "ualberta",
    universityLabel: "University of Alberta",
    areas: ["ml", "robotics"],
    status: "not-recruiting",
    statusLabel: "Not recruiting",
    verifiedDate: "24 Nov 2026",
    topics: ["Reinforcement learning", "Robotics", "Decision theory"],
    researchAreasDetail: [
      "Reinforcement learning",
      "Robotics",
      "Decision theory",
    ],
    bio: "Dr. Elena Rostova studies sample-efficient reinforcement learning and sequential decision-making under partial observability.",
    recruitmentNote:
      "Lab website notes group is at full capacity for the 2027 cycle and is not accepting new graduate supervisees. Verified 24 Nov 2026.",
    officialProfileUrl: "https://www.ualberta.ca/computing-science/",
    recruitmentSourceUrl: "https://www.amii.ca/",
    positions: [
      {
        fundingSlug: "alberta-innovates-graduate-scholarship",
        degreeTag: "MSc / PhD",
        internationalLabel: "International: Yes",
        title: "Alberta Innovates Graduate Student Scholarship",
        amount: "$31,000 CAD / yr",
        deadline: "Deadline 14 Feb 2027",
      },
    ],
  },
  {
    slug: "dr-amir-haddad",
    name: "Dr. Amir Haddad",
    roleTitle: "Associate Professor, School of Computing Science",
    institutionLine: "Simon Fraser University · School of Computing Science",
    departmentLine: "Simon Fraser University · Burnaby, British Columbia",
    university: "sfu",
    universityLabel: "Simon Fraser University",
    areas: ["health", "ml"],
    status: "recruiting",
    statusLabel: "Explicitly recruiting",
    verifiedDate: "21 Nov 2026",
    topics: ["Computational biology", "Genomics", "Graph learning"],
    researchAreasDetail: [
      "Computational biology",
      "Genomics",
      "Graph learning",
      "Machine learning",
    ],
    bio: "Dr. Amir Haddad leads the Computational Genomics & Graph Learning Group at SFU, developing geometric deep learning methods for single-cell and protein interaction datasets.",
    recruitmentNote:
      "Recruiting MSc and PhD students for Fall 2027 with full research assistantship support. Verified 21 Nov 2026.",
    officialProfileUrl: "https://www.sfu.ca/computing.html",
    recruitmentSourceUrl: "https://www.sfu.ca/computing/research.html",
    positions: [
      {
        fundingSlug: "nserc-pgs-d",
        degreeTag: "PhD",
        internationalLabel: "International: No",
        title: "NSERC Postgraduate Scholarship (PGS D)",
        amount: "$40,000 CAD / yr",
        deadline: "Deadline 17 Oct 2027",
      },
    ],
  },
];

export function getProfessorBySlug(slug: string): ProfessorRecord | undefined {
  return PROFESSORS.find((p) => p.slug === slug);
}
