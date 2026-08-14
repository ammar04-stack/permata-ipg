import { Inbox } from "lucide-react";

interface Props {
  title?: string;
  description?: string;
}

export default function EmptyState({
  title = "Tiada Data",
  description = "Tiada rekod ditemui.",
}: Props) {
  return (
    <div className="flex flex-col items-center justify-center rounded-3xl border-2 border-dashed border-slate-300 bg-white py-20">

      <Inbox
        size={60}
        className="text-slate-400"
      />

      <h2 className="mt-5 text-2xl font-bold text-slate-700">
        {title}
      </h2>

      <p className="mt-2 text-center text-slate-500">
        {description}
      </p>

    </div>
  );
}