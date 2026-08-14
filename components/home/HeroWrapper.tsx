import Hero from "@/components/home/Hero";
import { getHeroSlides } from "@/lib/services/hero.service";

export default async function HeroWrapper() {
  const slides = await getHeroSlides();

  return <Hero slides={slides} />;
}