import FlipCard from "./cards/FlipCard";

import {
  getCommitteeByGroup,
} from "@/lib/services/committee.service";

export default async function AMTSection() {
  const committees =
    await getCommitteeByGroup("AMT");

  return (
    <section className="bg-slate-950 py-24">

      <div className="mx-auto max-w-7xl px-6">

        <h2 className="h-13 mb-16 text-center text-4xl font-bold text-white">
          Ahli Majlis Tertinggi
        </h2>

        <div className="space-y-14">

          {committees.map((person) => (

            <div
              key={person.id}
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

              <FlipCard
                name={person.name}
                position={person.position}
                portfolio={person.portfolio}
                frontImage={person.front_image ?? ""}
                backImage={person.back_image ?? ""}
                quote={person.quote}
                tasks={person.tasks ?? []}
              />

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}