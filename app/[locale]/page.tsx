import { About } from "../../components/About";
import { Certifications } from "../../components/Certifications";
import { Contact } from "../../components/Contact";
import { DominoGame } from "../../components/DominoGame";
import { Experience } from "../../components/Experience";
import { Hero } from "../../components/Hero";
import { Projects } from "../../components/Projects";
import { Skills } from "../../components/Skills";

export default function HomePage() {
  return (
    <>
      <Hero />
      <div>
        <Projects />
        <Experience />
        <DominoGame />
        <Skills />
        <Certifications />
        <About />
        <Contact />
      </div>
    </>
  );
}
