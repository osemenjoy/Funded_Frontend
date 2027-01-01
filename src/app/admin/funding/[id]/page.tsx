import { AdminFundingDetailClient } from "@/components/admin/AdminFundingDetailClient";

// Admin routes are auth-gated on the client after session verification.
export const instant = false;

export default async function AdminFundingDetailPage({
  params,
}: PageProps<"/admin/funding/[id]">) {
  const { id } = await params;
  return <AdminFundingDetailClient id={id} />;
}
