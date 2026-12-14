import type { Metadata } from "next";
import { WorkspaceDirectoryClient } from "@/components/WorkspaceDirectoryClient";

export const metadata: Metadata = {
  title: "Funding Directory",
  description:
    "Verified Canadian Master's and PhD scholarships, tuition waivers, and supervisor-funded positions.",
};

export default function DirectoryPage() {
  return <WorkspaceDirectoryClient />;
}
