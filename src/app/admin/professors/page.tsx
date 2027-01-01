import { AdminProfessorsClient } from "@/components/admin/AdminProfessorsClient";

// Admin routes are auth-gated on the client after session verification.
export const instant = false;

export default function AdminProfessorsPage() {
  return <AdminProfessorsClient />;
}
