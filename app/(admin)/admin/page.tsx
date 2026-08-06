import {
  CalendarDays,
  Images,
  Users,
  Shield,
  Plus,
  FolderPlus,
  UserPlus,
  Settings,
} from "lucide-react";

import StatCard from "@/components/admin/StatCard";
import QuickAction from "@/components/admin/QuickAction";
import RecentProgram from "@/components/admin/RecentProgram";

export default function AdminDashboard() {
  return (
    <div className="space-y-10">

      <div>

        <h1 className="text-4xl font-bold text-slate-800">
          Dashboard
        </h1>

        <p className="mt-2 text-slate-500">
          Selamat datang ke PERMATA CMS.
        </p>

      </div>

      {/* Statistik */}

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

        <StatCard
          title="Program"
          value={2}
          icon={CalendarDays}
          color="bg-teal-500"
        />

        <StatCard
          title="Album Galeri"
          value={2}
          icon={Images}
          color="bg-sky-500"
        />

        <StatCard
          title="AMT"
          value={7}
          icon={Users}
          color="bg-emerald-500"
        />

        <StatCard
          title="Exco"
          value={20}
          icon={Shield}
          color="bg-orange-500"
        />

      </div>

      {/* Quick Action */}

      <div>

        <h2 className="mb-5 text-2xl font-bold text-slate-800">
          Tindakan Pantas
        </h2>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

          <QuickAction
            title="Tambah Program"
            href="/admin/program"
            icon={Plus}
          />

          <QuickAction
            title="Tambah Galeri"
            href="/admin/gallery"
            icon={FolderPlus}
          />

          <QuickAction
            title="Kemaskini AMT"
            href="/admin/amt"
            icon={UserPlus}
          />

          <QuickAction
            title="Tetapan"
            href="/admin/setting"
            icon={Settings}
          />

        </div>

      </div>

      <RecentProgram />

    </div>
  );
}