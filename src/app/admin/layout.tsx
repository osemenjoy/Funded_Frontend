import type { Metadata } from "next";
import { AdminShell } from "@/components/AdminShell";

export const metadata: Metadata = {
  title: {
    default: "Admin",
    template: "%s — Funded Admin",
  },
  description: "Manage Funded universities, funding opportunities, professors, and verification.",
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AdminShell>{children}</AdminShell>;
}
