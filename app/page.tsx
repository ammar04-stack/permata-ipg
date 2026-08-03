import Hero from "@/components/home/Hero";
import Stats from "@/components/home/Stats";
import About from "@/components/home/About";
import President from "@/components/home/President";
import ProgramSection from "@/components/home/ProgramSection";

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <About />
      <President />
      <ProgramSection />
    </>
  );
}