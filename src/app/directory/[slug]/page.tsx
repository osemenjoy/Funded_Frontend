import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WorkspaceFundingDetailClient } from "@/components/WorkspaceFundingDetailClient";
import { FUNDING_RECORDS, getFundingBySlug } from "@/data/funding";

export function generateStaticParams() {
  return FUNDING_RECORDS.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/directory/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const item = getFundingBySlug(slug);
  return {
    title: item ? item.title : "Funding Record",
  };
}

export default async function DirectoryDetailPage({
  params,
}: PageProps<"/directory/[slug]">) {
  const { slug } = await params;
  const item = getFundingBySlug(slug);
  if (!item) {
    notFound();
  }

  return <WorkspaceFundingDetailClient item={item} />;
}
