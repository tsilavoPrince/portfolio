// src/App.tsx
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import Navbar from "./Components/NavBar";
import Hero from "./Components/Hero";
import About from "./Components/About";
import Skills from "./Components/Skills";
import Experience from "./Components/Experience";
import Project from "./Components/Project";
import Contact from "./Components/Contact";

gsap.registerPlugin(useGSAP);

const App = () => {
  const container = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      gsap.from(".section", {
        opacity: 0,
        y: 80,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
      });

      gsap.from(".hero-title", {
        y: 60,
        opacity: 0,
        duration: 1.2,
        ease: "power4.out",
      });

      gsap.from(".hero-subtitle", {
        y: 40,
        opacity: 0,
        delay: 0.3,
        duration: 1,
        ease: "power3.out",
      });

      gsap.from(".nav-item", {
        y: -20,
        opacity: 0,
        stagger: 0.1,
        duration: 0.7,
      });
    },
    { scope: container }
  );

  const scrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div
      ref={container}
      className="min-h-screen bg-slate-950 text-slate-50 font-sans"
    >
      <Navbar onScrollTo={scrollToId} />
      <main>
        <Hero onScrollTo={scrollToId} />
        <About />
        <Skills />
        <Experience />
        <Project />
        <Contact />
      </main>
    </div>
  );
};

export default App;
