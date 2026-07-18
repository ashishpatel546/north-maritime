import { Suspense } from "react";
import { redirect } from "next/navigation";
import { checkAdminAuth } from "@/lib/auth";
import AdminSidebar from "@/components/admin/AdminSidebar";

// Reads request cookies, so it must render inside <Suspense> (Cache Components
// requires request data to stream rather than block the whole page).
async function AuthedShell({ children }: { children: React.ReactNode }) {
  if (!(await checkAdminAuth())) {
    redirect("/admin/login");
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <AdminSidebar />
      {/* Offset for fixed navbar (64px) + sidebar (240px) */}
      <main className="ml-0 md:ml-60 pt-16 min-h-screen">
        <div className="p-8">{children}</div>
      </main>
    </div>
  );
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gray-50" />}>
      <AuthedShell>{children}</AuthedShell>
    </Suspense>
  );
}
