import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WorkspaceProfessorDetailClient } from "@/components/WorkspaceProfessorDetailClient";
import { getProfessorBySlug, PROFESSORS } from "@/data/professors";

export function generateStaticParams() {
  return PROFESSORS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/directory/professors/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const prof = getProfessorBySlug(slug);
  return {
    title: prof ? prof.name : "Professor Profile",
  };
}

export default async function WorkspaceProfessorDetailPage({
  params,
}: PageProps<"/directory/professors/[slug]">) {
  const { slug } = await params;
  const prof = getProfessorBySlug(slug);
  if (!prof) {
    notFound();
  }

  return <WorkspaceProfessorDetailClient prof={prof} />;
}
