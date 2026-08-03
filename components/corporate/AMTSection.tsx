import FlipCard from "./cards/FlipCard";
import { amt } from "@/data/corporate";

export default function AMTSection() {
  return (
    <section className="bg-slate-950 py-24">

      <div className="mx-auto max-w-7xl px-6">

        <h2 className="mb-16 text-center text-4xl font-bold text-white">
          Ahli Majlis Tertinggi
        </h2>

        <div className="flex flex-wrap justify-center gap-10">

          {amt.map((person) => (

            <FlipCard
              key={person.name}
              {...person}
            />

          ))}

        </div>

      </div>

    </section>
  );
}