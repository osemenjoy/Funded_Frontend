import { AdminProfessorDetailClient } from "@/components/admin/AdminProfessorDetailClient";

// Admin routes are auth-gated on the client after session verification.
export const instant = false;

export default async function AdminProfessorDetailPage({
  params,
}: PageProps<"/admin/professors/[id]">) {
  const { id } = await params;
  return <AdminProfessorDetailClient id={id} />;
}
