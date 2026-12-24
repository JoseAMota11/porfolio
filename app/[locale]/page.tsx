import { About } from "../../components/About";
import { Certifications } from "../../components/Certifications";
import { Contact } from "../../components/Contact";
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
        <div className="mx-auto max-w-5xl space-y-16 px-5 py-16">
          <Experience />
          <Skills />
          <Certifications />
          <About />
          <Contact />
        </div>
      </div>
    </>
  );
}
