import { AdminSidebar } from "@/src/admin/presentation/components/AdminSidebar";

export default function AdminLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="w-full min-h-screen bg-light-surface flex flex-col lg:flex-row">
      <AdminSidebar />
      <main className="flex-1 p-6 lg:p-8 flex flex-col gap-6">{children}</main>
    </div>
  );
}
