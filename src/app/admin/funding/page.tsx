import { AdminFundingListClient } from "@/components/admin/AdminFundingListClient";

// Admin routes are auth-gated on the client after session verification.
export const instant = false;

export default function AdminFundingPage() {
  return <AdminFundingListClient />;
}
