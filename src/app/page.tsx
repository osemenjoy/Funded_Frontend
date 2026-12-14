import Link from "next/link";
import { InternationalBadge, NeutralChip } from "@/components/Badges";
import {
  ArrowForwardIcon,
  SearchIcon,
  VerifiedIcon,
} from "@/components/Icons";
import { PublicFooter } from "@/components/PublicFooter";
import { PublicHeader } from "@/components/PublicHeader";
import { FUNDING_RECORDS } from "@/data/funding";

export default function HomePage() {
  const featured = FUNDING_RECORDS.slice(0, 2);

  return (
    <div className="min-h-screen flex flex-col bg-page text-text">
      <PublicHeader active="landing" />

      <main id="main-content" className="flex-1">
        {/* Centered Hero */}
        <section className="py-16 md:py-[104px]">
          <div className="max-w-[1100px] mx-auto px-4 sm:px-6 flex flex-col items-center text-center gap-6">
            <div className="flex flex-wrap items-center justify-center gap-2">
              <span className="inline-flex items-center gap-1.5 bg-tint text-tint-text rounded-[6px] px-3 py-1 text-[13px] leading-[18px] font-medium">
                <VerifiedIcon className="w-4 h-4" />
                <span>Verified Canadian graduate funding</span>
              </span>
            </div>

            <h1 className="text-[32px] leading-[38px] md:text-[56px] md:leading-[62px] tracking-[-0.64px] md:tracking-[-1.12px] font-medium text-text max-w-[780px] text-balance">
              Find funded Master&apos;s and PhD opportunities across Canada.
            </h1>

            <p className="text-[16px] leading-[26px] md:text-[18px] md:leading-[29px] text-muted max-w-[640px] text-pretty">
              Scholarships, fellowships, tuition waivers, and supervisor-funded
              positions—checked directly against university and lab sources with
              clear international eligibility.
            </p>

            <form
              action="/browse"
              method="get"
              className="w-full max-w-[680px] flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2"
            >
              <label className="w-full sm:flex-1 min-w-0">
                <span className="sr-only">Search funding opportunities</span>
                <div className="relative flex items-center">
                  <SearchIcon className="w-5 h-5 absolute left-4 text-muted pointer-events-none" />
                  <input
                    name="q"
                    type="search"
                    placeholder="Search keyword, scholarship, or university..."
                    className="w-full min-h-[48px] pl-11 pr-4 bg-surface border border-border rounded-[8px] text-[16px] leading-[26px] text-text placeholder:text-muted focus:outline-none focus:border-accent transition-colors duration-150 ease-out"
                  />
                </div>
              </label>
              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center bg-accent text-accent-text-on hover:bg-accent-hover transition-colors duration-150 ease-out rounded-[8px] px-6 min-h-[48px] font-medium text-[15px] leading-[20px] cursor-pointer active:scale-[0.99] motion-reduce:transform-none shrink-0"
              >
                Search funding
              </button>
            </form>

            <div className="flex flex-wrap items-center justify-center gap-2 pt-1 text-[13px] leading-[18px]">
              <span className="text-muted">Popular searches:</span>
              {[
                { label: "Machine learning", q: "machine learning" },
                { label: "Waterloo", q: "waterloo" },
                { label: "Fellowship", q: "fellowship" },
              ].map((chip) => (
                <Link
                  key={chip.q}
                  href={`/browse?q=${encodeURIComponent(chip.q)}`}
                  className="inline-flex items-center min-h-[32px] px-3 rounded-full border border-border bg-surface text-muted hover:text-text hover:border-accent no-underline font-medium transition-colors duration-150 ease-out"
                >
                  {chip.label}
                </Link>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6 pt-2 text-[14px] leading-[20px]">
              <Link
                href="/browse"
                className="group inline-flex items-center gap-1.5 font-medium text-link hover:underline no-underline min-h-[44px]"
              >
                <span>Browse all opportunities</span>
                <ArrowForwardIcon className="w-4 h-4 transition-transform duration-150 ease-out group-hover:translate-x-0.5 motion-reduce:transform-none" />
              </Link>
              <Link
                href="/professors"
                className="group inline-flex items-center gap-1.5 font-medium text-link hover:underline no-underline min-h-[44px]"
              >
                <span>Explore recruiting professors</span>
                <ArrowForwardIcon className="w-4 h-4 transition-transform duration-150 ease-out group-hover:translate-x-0.5 motion-reduce:transform-none" />
              </Link>
              <Link
                href="/login"
                className="inline-flex items-center font-medium text-muted hover:text-text no-underline min-h-[44px]"
              >
                Already have an account? Log in
              </Link>
            </div>
          </div>
        </section>

        {/* How it works (white band in light mode -> --surface in dark mode) */}
        <section
          id="how"
          aria-labelledby="how-heading"
          className="bg-surface border-y border-border py-16 md:py-[104px]"
        >
          <div className="max-w-[1100px] mx-auto px-4 sm:px-6 flex flex-col gap-10">
            <div className="flex flex-col items-center text-center gap-3 max-w-[640px] mx-auto">
              <h2
                id="how-heading"
                className="text-[28px] leading-[34px] md:text-[40px] md:leading-[46px] tracking-[-0.4px] md:tracking-[-0.8px] font-medium text-text"
              >
                How it works
              </h2>
              <p className="text-[16px] leading-[26px] text-muted">
                Every listing links back to an official source and states
                international student eligibility upfront.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-page border border-border rounded-[12px] p-6 sm:p-7 flex flex-col gap-4">
                <span className="font-medium text-[15px] leading-[20px] text-link tabular-nums">
                  01
                </span>
                <h3 className="text-[20px] leading-[26px] font-medium text-text">
                  Filter by eligibility
                </h3>
                <p className="text-[15px] leading-[24px] text-muted">
                  Narrow scholarships, tuition waivers, and supervisor-funded
                  roles by international status, degree level, province, and
                  deadline.
                </p>
              </div>

              <div className="bg-page border border-border rounded-[12px] p-6 sm:p-7 flex flex-col gap-4">
                <span className="font-medium text-[15px] leading-[20px] text-link tabular-nums">
                  02
                </span>
                <h3 className="text-[20px] leading-[26px] font-medium text-text">
                  Verify recruitment
                </h3>
                <p className="text-[15px] leading-[24px] text-muted">
                  See which Canadian faculty members explicitly state they are
                  recruiting, alongside the direct lab page where it was
                  confirmed.
                </p>
              </div>

              <div className="bg-page border border-border rounded-[12px] p-6 sm:p-7 flex flex-col gap-4">
                <span className="font-medium text-[15px] leading-[20px] text-link tabular-nums">
                  03
                </span>
                <h3 className="text-[20px] leading-[26px] font-medium text-text">
                  Track your cycle
                </h3>
                <p className="text-[15px] leading-[24px] text-muted">
                  Save opportunities, log supervisor outreach, and follow open
                  and closed intake cycles in a calm personal workspace.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Sample Verified Opportunities */}
        <section
          aria-labelledby="featured-heading"
          className="py-16 md:py-[104px]"
        >
          <div className="max-w-[1100px] mx-auto px-4 sm:px-6 flex flex-col gap-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="flex flex-col gap-2">
                <h2
                  id="featured-heading"
                  className="text-[28px] leading-[34px] md:text-[32px] md:leading-[38px] tracking-[-0.32px] font-medium text-text"
                >
                  Recently verified funding
                </h2>
                <p className="text-[16px] leading-[26px] text-muted">
                  Updated directly from departmental and tri-agency guidelines.
                </p>
              </div>
              <Link
                href="/browse"
                className="group inline-flex items-center gap-1.5 font-medium text-[14px] leading-[20px] text-link hover:underline no-underline min-h-[44px]"
              >
                <span>See all 6 public listings</span>
                <ArrowForwardIcon className="w-4 h-4 transition-transform duration-150 ease-out group-hover:translate-x-0.5 motion-reduce:transform-none" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {featured.map((item) => (
                <article
                  key={item.slug}
                  className="bg-surface border border-border hover:border-accent rounded-[12px] p-6 sm:p-7 flex flex-col justify-between gap-6 transition-colors duration-150 ease-out"
                >
                  <div className="flex flex-col gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <NeutralChip>{item.typeLabel}</NeutralChip>
                      <InternationalBadge
                        status={item.international}
                        label={item.internationalLabel}
                      />
                    </div>
                    <h3 className="text-[20px] leading-[26px] font-medium text-text mt-1">
                      <Link
                        href={`/funding/${item.slug}`}
                        className="text-text hover:text-link no-underline transition-colors duration-150 ease-out"
                      >
                        {item.title}
                      </Link>
                    </h3>
                    <p className="text-[15px] leading-[24px] text-muted">
                      {item.providerLine}
                    </p>
                    <p className="text-[15px] leading-[24px] text-text">
                      {item.summary}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4 text-[13px] leading-[18px] text-muted tabular-nums">
                    <span className="font-medium text-text">
                      {item.amountShort}
                    </span>
                    <span>{item.deadlineLabel}</span>
                    <span>Verified {item.verifiedDate}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Trust (white band in light mode -> --surface in dark mode) */}
        <section
          id="trust"
          aria-labelledby="trust-heading"
          className="bg-surface border-y border-border py-16 md:py-[104px]"
        >
          <div className="max-w-[1100px] mx-auto px-4 sm:px-6 flex flex-col gap-10">
            <div className="flex flex-col items-center text-center gap-3 max-w-[640px] mx-auto">
              <h2
                id="trust-heading"
                className="text-[28px] leading-[34px] md:text-[40px] md:leading-[46px] tracking-[-0.4px] md:tracking-[-0.8px] font-medium text-text"
              >
                Built on verifiable sources
              </h2>
              <p className="text-[16px] leading-[26px] text-muted">
                Uncertainty is stated clearly—when an international quota or
                intake date is not yet announced, we mark it Unknown rather than
                guessing.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-page border border-border rounded-[12px] p-6 sm:p-7 flex flex-col gap-3">
                <h3 className="text-[20px] leading-[26px] font-medium text-text">
                  Primary sources only
                </h3>
                <p className="text-[15px] leading-[24px] text-muted">
                  Every record links directly to the university graduate
                  studies page, funding agency guide, or lab recruitment notice.
                </p>
              </div>
              <div className="bg-page border border-border rounded-[12px] p-6 sm:p-7 flex flex-col gap-3">
                <h3 className="text-[20px] leading-[26px] font-medium text-text">
                  Dated re-checks
                </h3>
                <p className="text-[15px] leading-[24px] text-muted">
                  Records show their last verification date and flag older
                  entries with a &ldquo;Needs re-check&rdquo; chip until
                  confirmed again.
                </p>
              </div>
              <div className="bg-page border border-border rounded-[12px] p-6 sm:p-7 flex flex-col gap-3">
                <h3 className="text-[20px] leading-[26px] font-medium text-text">
                  Private by default
                </h3>
                <p className="text-[15px] leading-[24px] text-muted">
                  Browse the full public directory without an account. Sign in
                  only when you want to save awards or track applications.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section id="cta" className="py-16 md:py-[104px]">
          <div className="max-w-[1100px] mx-auto px-4 sm:px-6">
            <div className="bg-surface border border-border rounded-[12px] p-6 sm:p-7 md:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex flex-col gap-2 max-w-[580px]">
                <h2 className="text-[24px] leading-[30px] md:text-[32px] md:leading-[38px] tracking-[-0.32px] font-medium text-text">
                  Start organizing your graduate applications.
                </h2>
                <p className="text-[16px] leading-[26px] text-muted">
                  Create a free account to save funding records, track cycle
                  deadlines, and open the workspace directory.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <Link
                  href="/register"
                  className="inline-flex items-center justify-center bg-accent text-accent-text-on hover:bg-accent-hover transition-colors duration-150 ease-out rounded-[8px] px-6 min-h-[44px] no-underline font-medium text-[15px] leading-[20px]"
                >
                  Create account
                </Link>
                <Link
                  href="/directory"
                  className="inline-flex items-center justify-center bg-page border border-border hover:border-accent text-text transition-colors duration-150 ease-out rounded-[8px] px-6 min-h-[44px] no-underline font-medium text-[15px] leading-[20px]"
                >
                  Open workspace
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
}
