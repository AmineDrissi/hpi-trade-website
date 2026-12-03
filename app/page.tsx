import { Nav } from "@/components/sections/Nav";
import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { Story } from "@/components/sections/Story";
import { Collection } from "@/components/sections/Collection";
import { Ingredients } from "@/components/sections/Ingredients";
import { Atelier } from "@/components/sections/Atelier";
import { Process } from "@/components/sections/Process";
import { Finale } from "@/components/sections/Finale";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="min-h-screen bg-paper">
        <Hero />
        <Marquee />
        <Story />
        <Collection />
        <Ingredients />
        <Atelier />
        <Process />
        <Finale />
      </main>
    </>
  );
}
