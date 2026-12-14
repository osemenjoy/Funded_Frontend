import type { Metadata } from "next";
import { ProfessorsListClient } from "@/components/ProfessorsListClient";
import { PublicFooter } from "@/components/PublicFooter";
import { PublicHeader } from "@/components/PublicHeader";

export const metadata: Metadata = {
  title: "Professors Directory (Public)",
  description:
    "Canadian faculty members and labs with verified recruitment status and funded positions.",
};

export default function ProfessorsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-page text-text">
      <PublicHeader active="professors" />

      <main
        id="main-content"
        className="flex-1 max-w-[1100px] w-full mx-auto px-6 py-8"
      >
        <ProfessorsListClient />
      </main>

      <PublicFooter />
    </div>
  );
}
