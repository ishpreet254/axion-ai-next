import Nav from "@/components/global/Nav";
import Footer from "@/components/global/Footer";
import Hero from "@/components/sections/Hero";
import Features from "@/components/sections/Features";
import Assessment from "@/components/sections/Assessment";
import CareerUniverse from "@/components/sections/CareerUniverse";
import Mentor from "@/components/sections/Mentor";
import Roadmap from "@/components/sections/Roadmap";
import CTA from "@/components/sections/CTA";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Features />
        <Assessment />
        <CareerUniverse />
        <Mentor />
        <Roadmap />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
