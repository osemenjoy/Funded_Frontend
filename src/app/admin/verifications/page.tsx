import { AdminVerificationsClient } from "@/components/admin/AdminVerificationsClient";

// Admin routes are auth-gated on the client after session verification.
export const instant = false;

export default function AdminVerificationsPage() {
  return <AdminVerificationsClient />;
}
