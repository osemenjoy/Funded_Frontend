import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PublicFooter } from "@/components/PublicFooter";
import { PublicHeader } from "@/components/PublicHeader";
import { PublicProfessorDetailClient } from "@/components/PublicProfessorDetailClient";
import { getProfessorBySlug, PROFESSORS } from "@/data/professors";

export function generateStaticParams() {
  return PROFESSORS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/professors/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const prof = getProfessorBySlug(slug);
  return {
    title: prof ? prof.name : "Professor Profile",
  };
}

export default async function PublicProfessorDetailPage({
  params,
}: PageProps<"/professors/[slug]">) {
  const { slug } = await params;
  const prof = getProfessorBySlug(slug);
  if (!prof) {
    notFound();
  }

  return (
    <div className="min-h-screen flex flex-col bg-page text-text">
      <PublicHeader active="professors" />

      <main
        id="main-content"
        className="flex-1 max-w-[1100px] w-full mx-auto px-6 py-8"
      >
        <PublicProfessorDetailClient prof={prof} />
      </main>

      <PublicFooter />
    </div>
  );
}
