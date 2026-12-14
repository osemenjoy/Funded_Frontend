import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PublicFooter } from "@/components/PublicFooter";
import { PublicFundingDetailClient } from "@/components/PublicFundingDetailClient";
import { PublicHeader } from "@/components/PublicHeader";
import { FUNDING_RECORDS, getFundingBySlug } from "@/data/funding";

export function generateStaticParams() {
  return FUNDING_RECORDS.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/funding/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const item = getFundingBySlug(slug);
  return {
    title: item ? item.title : "Funding Opportunity",
  };
}

export default async function PublicFundingDetailPage({
  params,
}: PageProps<"/funding/[slug]">) {
  const { slug } = await params;
  const item = getFundingBySlug(slug);
  if (!item) {
    notFound();
  }

  return (
    <div className="min-h-screen flex flex-col bg-page text-text">
      <PublicHeader active="browse" />

      <main
        id="main-content"
        className="flex-1 max-w-[1100px] w-full mx-auto px-6 py-8"
      >
        <PublicFundingDetailClient item={item} />
      </main>

      <PublicFooter />
    </div>
  );
}
