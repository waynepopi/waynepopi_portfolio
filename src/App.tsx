import React, { useState, useEffect, useRef, useCallback } from 'react';
import Navbar from '@/components/Navbar';
import MobileMenu from '@/components/MobileMenu';
import CircuitBackground from '@/components/CircuitBackground';
import Footer from '@/components/Footer';
import HeroSection from '@/components/sections/HeroSection';
import AboutSection from '@/components/sections/AboutSection';
import SkillsSection from '@/components/sections/SkillsSection';
import ProjectsSection from '@/components/sections/ProjectsSection';
import ContactSection from '@/components/sections/ContactSection';
import { Toaster } from '@/components/ui/toaster';
import { Toaster as Sonner } from '@/components/ui/sonner';

export const App: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  const heroRef = useRef<HTMLElement>(null);
  const aboutRef = useRef<HTMLElement>(null);
  const skillsRef = useRef<HTMLElement>(null);
  const projectsRef = useRef<HTMLElement>(null);
  const contactRef = useRef<HTMLElement>(null);

  // Scroll spy with IntersectionObserver
  useEffect(() => {
    const sectionElements = [
      heroRef.current,
      aboutRef.current,
      skillsRef.current,
      projectsRef.current,
      contactRef.current,
    ].filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.35, rootMargin: '-60px 0px 0px 0px' }
    );

    sectionElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const scrollTo = useCallback((id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
    setMenuOpen(false);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#08090d] text-zinc-100 selection:bg-white/15 selection:text-white">
      <Toaster />
      <Sonner />

      <CircuitBackground />

      <Navbar
        activeSection={activeSection}
        onNavigate={scrollTo}
        onOpenMobileMenu={() => setMenuOpen(true)}
      />

      <MobileMenu
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
        onNavigate={scrollTo}
      />

      <main className="relative z-10">
        <HeroSection ref={heroRef} onNavigate={scrollTo} />
        <AboutSection ref={aboutRef} />
        <SkillsSection ref={skillsRef} />
        <ProjectsSection ref={projectsRef} />
        <ContactSection ref={contactRef} />
      </main>

      <Footer />
    </div>
  );
};

export default App;
