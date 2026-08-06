import ExcoCard from "./exco/ExcoCard";
import { exco } from "@/data/corporate";

export default function ExcoSection() {
  return (
    <section className="bg-slate-950 py-24">
      <div className="mx-auto max-w-7xl px-6">

        <h2 className="mb-16 text-center text-4xl font-bold text-white">
          Exco PERMATA IPG
        </h2>

        <div className="space-y-10">

          {exco.map((item) => (
            <ExcoCard key={item.name} {...item} />
          ))}

        </div>

      </div>
    </section>
  );
}