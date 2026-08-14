import Sidebar from "@/components/admin/Sidebar";
import Topbar from "@/components/admin/Topbar";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-slate-100">

      {/* Sidebar */}
      <Sidebar />

      {/* Bahagian kanan */}
      <div className="min-w-0 flex-1">

        {/* Topbar */}
        <Topbar />

        {/* Content */}
        <main className="min-h-[calc(100vh-5rem)] p-8">
          {children}
        </main>

      </div>

    </div>
  );
}