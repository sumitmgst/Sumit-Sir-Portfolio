import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Projects from "@/components/sections/Projects";
import Contact from "@/components/sections/Contact";
import Experience from "./experience/page";
import Research from "./research/page";
import Skills from "@/components/sections/Skill";


export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Skills/>
      <Experience />
      <Research />
      <Projects />
      {/* <Contact /> */}
    </>
  );
}
