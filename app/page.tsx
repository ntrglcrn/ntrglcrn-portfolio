import { ContactCTA } from "@/components/sections/ContactCTA";
import { Hero } from "@/components/sections/Hero";
import { Intro } from "@/components/sections/Intro";
import { SelectedWork } from "@/components/sections/SelectedWork";

export default function Home() {
  return (
    <main id="main-content">
      <Hero />
      <Intro />
      <SelectedWork />
      <ContactCTA />
    </main>
  );
}
