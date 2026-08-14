"use client";

import {
  CalendarDays,
  Crown,
  Users,
} from "lucide-react";

interface Props {
  programs: number;
  amt: number;
  exco: number;
}

export default function DashboardStats({
  programs,
  amt,
  exco,
}: Props) {
  const stats = [
    {
      title: "Program",
      value: programs,
      icon: CalendarDays,
      description: "Jumlah program",
    },
    {
      title: "AMT",
      value: amt,
      icon: Crown,
      description: "Ahli Majlis Tertinggi",
    },
    {
      title: "EXCO",
      value: exco,
      icon: Users,
      description: "Ahli Eksekutif",
    },
  ];

  return (
    <div className="grid gap-6 md:grid-cols-3">

      {stats.map((stat) => {

        const Icon = stat.icon;

        return (
          <div
            key={stat.title}
            className="
              rounded-3xl
              border
              border-slate-200
              bg-white
              p-6
              shadow-sm
              transition
              hover:-translate-y-1
              hover:shadow-lg
            "
          >

            <div className="flex items-start justify-between">

              <div>

                <p className="text-sm font-medium text-slate-500">
                  {stat.title}
                </p>

                <p className="mt-3 text-4xl font-bold text-slate-800">
                  {stat.value}
                </p>

                <p className="mt-2 text-sm text-slate-400">
                  {stat.description}
                </p>

              </div>

              <div className="rounded-2xl bg-teal-100 p-3">

                <Icon
                  size={24}
                  className="text-teal-600"
                />

              </div>

            </div>

          </div>
        );

      })}

    </div>
  );
}