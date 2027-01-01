import { AdminUniversityDetailClient } from "@/components/admin/AdminUniversityDetailClient";

// Admin routes are auth-gated on the client after session verification.
export const instant = false;

export default async function AdminUniversityDetailPage({
  params,
}: PageProps<"/admin/universities/[id]">) {
  const { id } = await params;
  return <AdminUniversityDetailClient id={id} />;
}
