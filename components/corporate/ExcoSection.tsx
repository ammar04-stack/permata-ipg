import ExcoCard from "./exco/ExcoCard";

import {
  getCommitteeByGroup,
} from "@/lib/services/committee.service";

export default async function ExcoSection() {
  const committees =
    await getCommitteeByGroup("EXCO");

    console.log(
  "JUMLAH EXCO:",
  committees.length
);

console.log(
  "DATA EXCO:",
  committees.map((item) => ({
    id: item.id,
    name: item.name,
    group_name: item.group_name,
    active: item.active,
    display_order: item.display_order,
  }))
);

  return (
    <section className="bg-slate-950 py-24">

      <div className="mx-auto max-w-7xl px-6">

        <h2 className="h-13 mb-16 text-center text-4xl font-bold text-white">
          Exco PERMATA IPG
        </h2>

        <div className="space-y-14">

          {committees.map((item) => (

            <div
              key={item.id}
              className="
                rounded-[2rem]
                border
                border-white/10
                bg-slate-900/60
                p-4
                shadow-xl
                shadow-black/20
                backdrop-blur-sm
                lg:p-6
              "
            >
              <ExcoCard
                name={item.name}
                position={item.position}
                portfolio={item.portfolio}
                tasks={item.tasks ?? []}
                images={item.images ?? []}
              />
            </div>

          ))}

        </div>

      </div>

    </section>
  );
}