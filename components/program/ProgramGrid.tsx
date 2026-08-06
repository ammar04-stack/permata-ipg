import { getPrograms } from "@/lib/services/program.service";
import Container from "@/components/common/Container";
import SectionTitle from "@/components/common/SectionTitle";
import ProgramCard from "./ProgramCard";

export default async function ProgramGrid() {
  const programs = await getPrograms();
  return (
    <section className="bg-slate-950 py-24">

      <Container>

        <SectionTitle
          subtitle="Program"
          title="Semua Program"
          description="Ikuti pelbagai program dan aktiviti yang telah dianjurkan oleh PERMATA IPG."
        />

        <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {programs.map((program) => (
            <ProgramCard
              key={program.slug}
              program={program}
            />
          ))}

        </div>

      </Container>

    </section>
  );
}