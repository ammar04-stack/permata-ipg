import { Bell, CircleUserRound } from "lucide-react";

export default function Topbar() {
  return (
    <header className="flex h-20 items-center justify-between border-b border-slate-200 bg-white px-8">

      <div>

        <h2 className="text-2xl font-bold text-slate-800">
          Dashboard
        </h2>

        <p className="text-sm text-slate-500">
          Selamat datang ke PERMATA CMS
        </p>

      </div>

      <div className="flex items-center gap-5">

        <Bell
          size={22}
          className="cursor-pointer text-slate-500"
        />

        <div className="flex items-center gap-3">

          <CircleUserRound size={38} />

          <div>

            <p className="font-semibold">
              Administrator
            </p>

            <p className="text-sm text-slate-500">
              admin@permata.my
            </p>

          </div>

        </div>

      </div>

    </header>
  );
}