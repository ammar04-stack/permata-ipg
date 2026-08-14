import ProgramHero from "@/components/program/ProgramHero";
import FeaturedProgram from "@/components/program/FeaturedProgram";
import ProgramGrid from "@/components/program/ProgramGrid";

export default function ProgramPage() {
  return (
    <main className="bg-slate-950">

      {/* Ruang sebenar untuk navbar fixed h-20 */}
      <div
        className="h-20"
        aria-hidden="true"
      />

      <ProgramHero />

      <FeaturedProgram />

      <ProgramGrid />

    </main>
  );
}