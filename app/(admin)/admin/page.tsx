import PageHeader from "@/components/admin/common/PageHeader";

import DashboardStats from "@/components/admin/dashboard/DashboardStats";
import RecentPrograms from "@/components/admin/dashboard/RecentPrograms";

import { getPrograms } from "@/lib/services/program.service";
import { getCommittees } from "@/lib/services/committee.service";

export default async function AdminDashboard() {

  // =========================
  // LOAD DATA
  // =========================

  const [programs, committees] = await Promise.all([
    getPrograms(),
    getCommittees(),
  ]);

  // =========================
  // STATISTICS
  // =========================

  const amtCount = committees.filter(
    (committee) =>
      committee.group_name === "AMT"
  ).length;

  const excoCount = committees.filter(
    (committee) =>
      committee.group_name === "EXCO"
  ).length;

  return (
    <div className="space-y-8">

      {/* =========================
          HEADER
      ========================= */}

      <PageHeader
        title="Dashboard"
        description="Selamat datang ke panel pengurusan PERMATA IPG."
      />

      {/* =========================
          STATISTICS
      ========================= */}

      <DashboardStats
        programs={programs.length}
        amt={amtCount}
        exco={excoCount}
      />

      {/* =========================
          RECENT PROGRAMS
      ========================= */}

      <RecentPrograms
        programs={programs}
      />

    </div>
  );
}