import Link from "next/link";
import {
  InternationalBadge,
  NeutralChip,
  RecruitmentBadge,
} from "@/components/Badges";
import { ContactSection } from "@/components/ContactSection";
import { PublicFooter } from "@/components/PublicFooter";
import { PublicHeader } from "@/components/PublicHeader";
import {
  ArrowForwardIcon,
  BookmarkIcon,
  CheckCircleIcon,
  ChevronDownIcon,
  ExternalLinkIcon,
  SearchIcon,
  VerifiedIcon,
} from "@/components/Icons";
import { FUNDING_RECORDS } from "@/data/funding";
import { PROFESSORS } from "@/data/professors";

const PUBLIC_RECORDS = FUNDING_RECORDS.filter((item) => item.inPublicBrowse);
const FEATURED_RECORDS = PUBLIC_RECORDS.slice(0, 3);
const TRUST_RECORD =
  FUNDING_RECORDS.find(
    (item) => item.slug === "vector-institute-ai-studentship"
  ) ?? FUNDING_RECORDS[0];
const RECRUITING_PROFESSORS = PROFESSORS.filter(
  (professor) => professor.status === "recruiting"
).slice(0, 3);

const UNIVERSITY_COUNT = new Set(
  FUNDING_RECORDS.flatMap((record) => record.universities)
).size;
const PROVINCE_COUNT = new Set(
  FUNDING_RECORDS.flatMap((record) => record.provinces)
).size;

const SOURCE_NAMES = [
  "University of Toronto",
  "University of Waterloo",
  "UBC",
  "McGill University",
  "University of Alberta",
  "NSERC",
  "Vector Institute",
];

const STEPS = [
  {
    icon: SearchIcon,
    number: "01",
    title: "Search by what fits you",
    body: "Filter by international eligibility, degree level, province, and deadline — no more spreadsheets of guesses.",
  },
  {
    icon: VerifiedIcon,
    number: "02",
    title: "Check the source",
    body: "Every record links to the official university, agency, or lab page and shows the date it was last verified.",
  },
  {
    icon: BookmarkIcon,
    number: "03",
    title: "Track your whole cycle",
    body: "Save awards, log supervisor outreach, and keep applications and deadlines in one calm workspace.",
  },
];

const FAQS = [
  {
    question: "Is Funded free to use?",
    answer:
      "Yes. Browsing the public funding and professor directories is free without an account. Creating an account is also free and lets you save awards, log outreach, and track applications.",
  },
  {
    question: "How are listings verified?",
    answer:
      "Every record is checked against the official university, funding agency, or lab recruitment page and carries the date it was last reviewed. Entries due for another check are flagged so you know what may have changed.",
  },
  {
    question: "Can international students use it?",
    answer:
      "Yes. International eligibility is shown on every listing and you can filter for it while browsing. Awards restricted to Canadian citizens or permanent residents are clearly marked.",
  },
  {
    question: "Do I need an account to get started?",
    answer:
      "Not to search or browse. Sign in when you want to save funding, log outreach to professors, and follow your application cycle in the workspace.",
  },
];

function getInitials(name: string): string {
  const clean = name.replace(/^Dr\.?\s+/i, "").trim();
  const parts = clean.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "F";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function getHostname(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "official source";
  }
}

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-page text-text">
      <PublicHeader active="landing" />

      <main id="main-content" className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="hero-backdrop" aria-hidden="true" />

          <div className="relative max-w-[1100px] mx-auto px-4 sm:px-6 pt-16 pb-16 md:pt-24 md:pb-20 flex flex-col items-center text-center gap-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/80 px-3.5 py-1.5 text-[13px] leading-[18px] font-medium text-text">
              <span
                className="h-1.5 w-1.5 rounded-full bg-accent"
                aria-hidden="true"
              />
              Verified Canadian graduate funding · 2027 cycle
            </span>

            <h1 className="text-[38px] leading-[43px] sm:text-[50px] sm:leading-[55px] lg:text-[60px] lg:leading-[65px] tracking-[-0.04em] font-semibold text-text max-w-[860px] text-balance">
              Find{" "}
              <span className="font-serif italic font-normal text-link">
                funded
              </span>{" "}
              Master&apos;s and PhD opportunities across Canada.
            </h1>

            <p className="text-[16px] leading-[27px] md:text-[18px] md:leading-[30px] text-muted max-w-[620px] text-pretty">
              Scholarships, fellowships, tuition waivers, and
              supervisor-funded positions — checked against official
              university sources, with international eligibility stated
              upfront.
            </p>

            <form
              action="/browse"
              method="get"
              role="search"
              className="search-shell w-full max-w-[640px] flex flex-col sm:flex-row items-stretch gap-2 rounded-[18px] border border-border bg-surface p-2 mt-1"
            >
              <label className="flex-1 min-w-0">
                <span className="sr-only">Search funding opportunities</span>
                <div className="relative flex items-center h-full">
                  <SearchIcon className="w-5 h-5 absolute left-3.5 text-muted pointer-events-none" />
                  <input
                    name="q"
                    type="search"
                    placeholder="Search keyword or university..."
                    className="w-full min-h-[50px] pl-11 pr-4 bg-transparent rounded-[12px] text-[16px] leading-[24px] text-text placeholder:text-muted focus:outline-none"
                  />
                </div>
              </label>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 bg-accent text-accent-text-on hover:bg-accent-hover transition-colors duration-150 ease-out rounded-[12px] px-6 min-h-[50px] font-semibold text-[15px] leading-[20px] cursor-pointer shrink-0"
              >
                <span>Search funding</span>
                <ArrowForwardIcon className="w-4 h-4" />
              </button>
            </form>

            <div className="flex flex-wrap items-center justify-center gap-2 text-[13px] leading-[18px]">
              <span className="text-muted">Popular:</span>
              {[
                { label: "Machine learning", q: "machine learning" },
                { label: "Waterloo", q: "waterloo" },
                { label: "Fellowship", q: "fellowship" },
              ].map((chip) => (
                <Link
                  key={chip.q}
                  href={`/browse?q=${encodeURIComponent(chip.q)}`}
                  className="inline-flex items-center min-h-[32px] px-3 rounded-full border border-border bg-surface/70 text-muted hover:text-text hover:border-border-strong no-underline font-medium transition-colors duration-150 ease-out"
                >
                  {chip.label}
                </Link>
              ))}
            </div>

            <dl className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3 pt-3 text-[13px] leading-[20px] text-muted">
              <div className="flex items-baseline gap-1.5">
                <dt className="sr-only">Live listings</dt>
                <dd className="text-[16px] font-semibold text-text tabular-nums">
                  {PUBLIC_RECORDS.length}
                </dd>
                <dd>live listings</dd>
              </div>
              <div className="flex items-baseline gap-1.5">
                <dt className="sr-only">Universities tracked</dt>
                <dd className="text-[16px] font-semibold text-text tabular-nums">
                  {UNIVERSITY_COUNT}
                </dd>
                <dd>universities</dd>
              </div>
              <div className="flex items-baseline gap-1.5">
                <dt className="sr-only">Provinces covered</dt>
                <dd className="text-[16px] font-semibold text-text tabular-nums">
                  {PROVINCE_COUNT}
                </dd>
                <dd>provinces</dd>
              </div>
              <div className="flex items-baseline gap-1.5">
                <dt className="sr-only">Source-linked records</dt>
                <dd className="text-[16px] font-semibold text-text tabular-nums">
                  100%
                </dd>
                <dd>source-linked</dd>
              </div>
            </dl>
          </div>
        </section>

        {/* Sources */}
        <section
          aria-label="Official sources we track"
          className="border-y border-border bg-surface py-5"
        >
          <div className="max-w-[1100px] mx-auto px-4 sm:px-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted whitespace-nowrap shrink-0">
              Official sources
            </span>
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] leading-[20px] font-medium text-muted">
              {SOURCE_NAMES.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* Featured funding */}
        <section
          aria-labelledby="featured-heading"
          className="py-20 md:py-28"
        >
          <div className="max-w-[1100px] mx-auto px-4 sm:px-6 flex flex-col gap-10">
            <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
              <div className="flex flex-col gap-3 max-w-[620px]">
                <span className="text-[12px] font-semibold uppercase tracking-[0.18em] text-link">
                  Live listings
                </span>
                <h2
                  id="featured-heading"
                  className="text-[30px] leading-[36px] md:text-[42px] md:leading-[48px] tracking-[-0.03em] font-semibold text-text text-balance"
                >
                  Recently verified funding.
                </h2>
                <p className="text-[16px] leading-[26px] text-muted">
                  Updated directly from departmental, lab, and tri-agency
                  guidelines.
                </p>
              </div>
              <Link
                href="/browse"
                className="inline-flex items-center gap-1.5 font-medium text-[14px] leading-[20px] text-link hover:underline no-underline min-h-[44px] shrink-0"
              >
                <span>See all {PUBLIC_RECORDS.length} public listings</span>
                <ArrowForwardIcon className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {FEATURED_RECORDS.map((item) => (
                <article
                  key={item.slug}
                  className="bg-surface border border-border hover:border-border-strong rounded-2xl p-6 flex flex-col gap-5 transition-colors duration-150 ease-out"
                >
                  <div className="flex flex-col gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <NeutralChip>{item.typeLabel}</NeutralChip>
                      <InternationalBadge
                        status={item.international}
                        label={item.internationalLabel}
                      />
                    </div>
                    <h3 className="text-[20px] leading-[26px] font-semibold tracking-[-0.015em] text-text">
                      <Link
                        href={`/funding/${item.slug}`}
                        className="text-text hover:text-link no-underline transition-colors duration-150 ease-out"
                      >
                        {item.title}
                      </Link>
                    </h3>
                    <p className="text-[13px] leading-[20px] text-muted">
                      {item.providerLine}
                    </p>
                    <p className="text-[14px] leading-[23px] text-muted">
                      {item.summary}
                    </p>
                  </div>

                  <div className="mt-auto flex flex-col gap-3 border-t border-border pt-4">
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="text-[18px] leading-[24px] font-semibold tracking-[-0.02em] text-text tabular-nums">
                        {item.amountShort}
                      </span>
                      <span className="text-[12px] leading-[18px] text-muted text-right">
                        {item.deadlineLabel}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-3 text-[12px] leading-[18px] text-muted">
                      <span className="inline-flex items-center gap-1.5">
                        <VerifiedIcon className="w-3.5 h-3.5 text-link" />
                        Verified {item.verifiedDate}
                      </span>
                      <Link
                        href={`/funding/${item.slug}`}
                        aria-label={`View details for ${item.title}`}
                        className="inline-flex items-center gap-1 font-medium text-link hover:underline no-underline"
                      >
                        Details
                        <ArrowForwardIcon className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* How it works + verification */}
        <section
          id="how"
          aria-labelledby="how-heading"
          className="border-y border-border bg-surface py-20 md:py-28 scroll-mt-16"
        >
          <div className="max-w-[1100px] mx-auto px-4 sm:px-6 grid grid-cols-1 gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16 lg:items-start">
            <div className="flex flex-col gap-8">
              <div className="flex flex-col gap-3 max-w-[520px]">
                <span className="text-[12px] font-semibold uppercase tracking-[0.18em] text-link">
                  How it works
                </span>
                <h2
                  id="how-heading"
                  className="text-[30px] leading-[36px] md:text-[42px] md:leading-[48px] tracking-[-0.03em] font-semibold text-text text-balance"
                >
                  From scattered tabs to a clear plan.
                </h2>
                <p className="text-[16px] leading-[26px] text-muted">
                  Three steps, no guesswork. Everything you need to go from
                  browsing to a submitted application.
                </p>
              </div>

              <ol className="flex flex-col gap-6">
                {STEPS.map((step) => {
                  const Icon = step.icon;
                  return (
                    <li key={step.number} className="flex gap-4">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-page text-link shrink-0">
                        <Icon className="w-5 h-5" />
                      </span>
                      <div className="flex flex-col gap-1.5 pt-0.5">
                        <div className="flex items-center gap-2.5">
                          <span className="text-[11px] font-semibold tracking-[0.14em] text-muted tabular-nums">
                            {step.number}
                          </span>
                          <h3 className="text-[17px] leading-[24px] font-semibold text-text">
                            {step.title}
                          </h3>
                        </div>
                        <p className="text-[14px] leading-[23px] text-muted max-w-[420px]">
                          {step.body}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>

            <div
              id="trust"
              className="scroll-mt-24 rounded-[28px] border border-border bg-page p-5 sm:p-8 flex flex-col gap-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-[12px] font-semibold uppercase tracking-[0.18em] text-link">
                  How we verify
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-tint text-tint-text px-3 py-1 text-[12px] font-medium">
                  <VerifiedIcon className="w-3.5 h-3.5" />
                  Source-linked
                </span>
              </div>

              <div className="flex flex-col gap-2 max-w-[480px]">
                <h3 className="text-[24px] leading-[30px] md:text-[28px] md:leading-[34px] tracking-[-0.025em] font-semibold text-text text-balance">
                  A record you can trace.
                </h3>
                <p className="text-[15px] leading-[24px] text-muted">
                  When an international quota or intake date is not published
                  yet, we mark it Unknown rather than guessing.
                </p>
              </div>

              <div className="rounded-2xl border border-border bg-surface p-5 sm:p-6">
                <div className="flex flex-wrap items-center gap-2">
                  <NeutralChip>{TRUST_RECORD.typeLabel}</NeutralChip>
                  <span className="inline-flex items-center gap-1.5 text-[12px] leading-[18px] text-muted">
                    <VerifiedIcon className="w-3.5 h-3.5 text-link" />
                    Verified {TRUST_RECORD.verifiedDate}
                  </span>
                </div>

                <h4 className="mt-3 text-[18px] leading-[24px] font-semibold tracking-[-0.015em] text-text">
                  {TRUST_RECORD.title}
                </h4>
                <p className="mt-1 text-[13px] leading-[20px] text-muted">
                  {TRUST_RECORD.providerLine}
                </p>

                <dl className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3 text-[13px] leading-[19px]">
                  <div className="rounded-xl border border-border bg-page px-3.5 py-3">
                    <dt className="text-muted">Official source</dt>
                    <dd className="mt-0.5 font-medium text-text">
                      <a
                        href={TRUST_RECORD.officialSourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-link hover:underline no-underline"
                      >
                        {getHostname(TRUST_RECORD.officialSourceUrl)}
                        <ExternalLinkIcon className="w-3.5 h-3.5" />
                      </a>
                    </dd>
                  </div>
                  <div className="rounded-xl border border-border bg-page px-3.5 py-3">
                    <dt className="text-muted">International</dt>
                    <dd className="mt-0.5 font-medium text-text">
                      {TRUST_RECORD.internationalLabel}
                    </dd>
                  </div>
                  <div className="rounded-xl border border-border bg-page px-3.5 py-3">
                    <dt className="text-muted">Deadline</dt>
                    <dd className="mt-0.5 font-medium text-text">
                      {TRUST_RECORD.deadlineLabel}
                    </dd>
                  </div>
                  <div className="rounded-xl border border-border bg-page px-3.5 py-3">
                    <dt className="text-muted">Next re-check</dt>
                    <dd className="mt-0.5 font-medium text-text">
                      {TRUST_RECORD.nextRecheck}
                    </dd>
                  </div>
                </dl>
              </div>

              <ul className="flex flex-wrap gap-x-5 gap-y-2 text-[13px] leading-[20px] text-muted">
                {[
                  "Primary sources only",
                  "Dated re-checks",
                  "Unknown stays unknown",
                ].map((point) => (
                  <li key={point} className="inline-flex items-center gap-1.5">
                    <CheckCircleIcon className="w-4 h-4 text-link" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Recruiting professors */}
        <section
          aria-labelledby="professors-heading"
          className="py-20 md:py-28"
        >
          <div className="max-w-[1100px] mx-auto px-4 sm:px-6 flex flex-col gap-10">
            <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
              <div className="flex flex-col gap-3 max-w-[620px]">
                <span className="text-[12px] font-semibold uppercase tracking-[0.18em] text-link">
                  Recruiting now
                </span>
                <h2
                  id="professors-heading"
                  className="text-[30px] leading-[36px] md:text-[42px] md:leading-[48px] tracking-[-0.03em] font-semibold text-text text-balance"
                >
                  Professors who are actively recruiting.
                </h2>
                <p className="text-[16px] leading-[26px] text-muted">
                  See who has confirmed they are taking students, what they
                  work on, and where the recruitment notice was verified.
                </p>
              </div>
              <Link
                href="/professors"
                className="inline-flex items-center gap-1.5 font-medium text-[14px] leading-[20px] text-link hover:underline no-underline min-h-[44px] shrink-0"
              >
                <span>Explore all professors</span>
                <ArrowForwardIcon className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {RECRUITING_PROFESSORS.map((professor) => (
                <article
                  key={professor.slug}
                  className="bg-surface border border-border hover:border-border-strong rounded-2xl p-6 flex flex-col gap-4 transition-colors duration-150 ease-out"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="avatar-ring inline-flex h-11 w-11 items-center justify-center rounded-full text-[14px] font-semibold shrink-0">
                      {getInitials(professor.name)}
                    </span>
                    <RecruitmentBadge
                      status={professor.status}
                      label={professor.statusLabel}
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <h3 className="text-[18px] leading-[24px] font-semibold tracking-[-0.015em] text-text">
                      {professor.name}
                    </h3>
                    <p className="text-[13px] leading-[20px] text-muted">
                      {professor.roleTitle}
                    </p>
                    <p className="text-[13px] leading-[20px] text-muted">
                      {professor.institutionLine}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {professor.topics.slice(0, 2).map((topic) => (
                      <span
                        key={topic}
                        className="inline-flex items-center rounded-full border border-border bg-page px-2.5 py-1 text-[12px] leading-[16px] font-medium text-muted"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>

                  <Link
                    href={`/professors/${professor.slug}`}
                    className="mt-auto inline-flex items-center gap-1.5 pt-2 text-[13px] leading-[20px] font-medium text-link hover:underline no-underline min-h-[32px]"
                  >
                    View profile
                    <ArrowForwardIcon className="w-3.5 h-3.5" />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section
          id="faq"
          aria-labelledby="faq-heading"
          className="border-y border-border bg-surface py-20 md:py-28 scroll-mt-16"
        >
          <div className="max-w-[1100px] mx-auto px-4 sm:px-6 grid grid-cols-1 gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div className="flex flex-col gap-3">
              <span className="text-[12px] font-semibold uppercase tracking-[0.18em] text-link">
                FAQ
              </span>
              <h2
                id="faq-heading"
                className="text-[30px] leading-[36px] md:text-[42px] md:leading-[48px] tracking-[-0.03em] font-semibold text-text text-balance"
              >
                Good to know.
              </h2>
              <p className="text-[16px] leading-[26px] text-muted max-w-[380px]">
                Still curious?{" "}
                <Link
                  href="/#contact"
                  className="text-link hover:underline no-underline font-medium"
                >
                  Send us a note
                </Link>{" "}
                and we&apos;ll get back to you.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              {FAQS.map((faq, index) => (
                <details
                  key={faq.question}
                  className="faq-item rounded-2xl border border-border bg-page px-5 sm:px-6 open:border-border-strong"
                  open={index === 0}
                >
                  <summary className="flex items-center justify-between gap-4 py-5 text-[16px] leading-[24px] font-medium text-text">
                    <span>{faq.question}</span>
                    <ChevronDownIcon className="faq-chevron w-5 h-5 text-muted transition-transform duration-200 ease-out shrink-0" />
                  </summary>
                  <div className="pb-5 pr-4 sm:pr-8 text-[15px] leading-[24px] text-muted">
                    {faq.answer}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <ContactSection />
      </main>

      <PublicFooter />
    </div>
  );
}
