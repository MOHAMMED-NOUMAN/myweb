import Hero from "@/components/Hero";
import Home from "@/components/Home";
import Navbar from "@/components/Navbar";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Achievements from "@/components/Achievements";
import Certifications from "@/components/Certifications";
import Footer from "@/components/Footer";
import CinematicPreloader from "@/components/CinematicPreloader";

export default function Page() {
  return (
    <CinematicPreloader>
      <main className="min-h-svh overflow-hidden bg-background  px-[clamp(22px,6.1vw,104px)] max-[1000px]:px-[5vw] max-[760px]:px-[22px] max-[420px]:px-[17px]">
        <Navbar />
        <Hero />
        <Home />
        <Projects />
        <Skills />
        <Experience />
        <Achievements />
        <Certifications />
        <Footer />
      </main>
    </CinematicPreloader>
  );
}
