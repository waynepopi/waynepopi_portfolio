import { useEffect } from "react";
import Navigation from "@/components/Navigation";
import Home from "@/components/sections/Home";
import Projects from "@/components/sections/Projects";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Contact from "@/components/sections/Contact";

export default function Portfolio() {
  useEffect(() => {
    // The browser can resolve a fragment before React has mounted the sections.
    const target = document.getElementById(window.location.hash.slice(1));
    if (target) target.scrollIntoView({ behavior: "instant" });
  }, []);

  useEffect(() => {
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Start once when each piece of content reaches the viewport. No hidden initial state.
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("arrived");
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.04 });
    const sections = document.querySelectorAll(
      ".section-heading, .project, #about > div:first-child, .journey > *, #skills h2, .skills > div, .contact .shell > *"
    );
    sections.forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <a className="skip-link" href="#content">Skip to content</a>
      <Navigation />
      <main id="content" tabIndex={-1}>
        <Home />
        <Projects />
        <About />
        <Skills />
        <Contact />
      </main>
    </>
  );
}
