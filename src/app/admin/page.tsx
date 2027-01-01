import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";

// Admin routes are auth-gated on the client after session verification.
export const instant = false;

export default function AdminOverviewPage() {
  return <AdminDashboardClient />;
}
