import { AdminUniversitiesClient } from "@/components/admin/AdminUniversitiesClient";

// Admin routes are auth-gated on the client after session verification.
export const instant = false;

export default function AdminUniversitiesPage() {
  return <AdminUniversitiesClient />;
}
