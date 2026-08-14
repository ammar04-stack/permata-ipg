import HeroWrapper from "@/components/home/HeroWrapper";
import About from "@/components/home/About";
import President from "@/components/home/President";
import Programs from "@/components/home/Programs";

export default function Home() {
  return (
    <>
      <HeroWrapper />
      <About />
      <President />
      <Programs/>
    </>
  );
}