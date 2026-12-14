import type { Metadata } from "next";
import { PublicBrowseClient } from "@/components/PublicBrowseClient";
import { PublicFooter } from "@/components/PublicFooter";
import { PublicHeader } from "@/components/PublicHeader";

export const metadata: Metadata = {
  title: "Browse Funding (Public)",
  description:
    "Scholarships, fellowships, tuition waivers, and supervisor-funded positions across Canada.",
};

export default function BrowsePage() {
  return (
    <div className="min-h-screen flex flex-col bg-page text-text">
      <PublicHeader active="browse" />

      <main
        id="main-content"
        className="flex-1 max-w-[1100px] w-full mx-auto px-6 py-8"
      >
        <PublicBrowseClient />
      </main>

      <PublicFooter />
    </div>
  );
}
