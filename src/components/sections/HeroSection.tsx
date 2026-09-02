import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, MapPin, ArrowUpRight, Download } from 'lucide-react';
import TechOrbit from '@/components/TechOrbit';

interface HeroSectionProps {
  onNavigate: (id: string) => void;
}

export const HeroSection = React.forwardRef<HTMLElement, HeroSectionProps>(
  ({ onNavigate }, ref) => {
    return (
      <section
        ref={ref}
        id="hero"
        className="min-h-screen flex items-center px-4 sm:px-6 pt-16 relative"
      >
        <div className="max-w-6xl mx-auto w-full grid lg:grid-cols-12 gap-12 lg:gap-10 items-center py-20">
          {/* Left Column (7 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="lg:col-span-7 space-y-7"
          >
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/[0.08] bg-zinc-900/60 text-xs text-zinc-300">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="text-zinc-400">Available for engineering roles</span>
              <span className="text-zinc-600">•</span>
              <span className="flex items-center gap-1 text-zinc-400">
                <MapPin size={12} className="text-zinc-300" /> Zimbabwe
              </span>
            </div>

            {/* Title & Tagline */}
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.08]">
                Wayne Popi
              </h1>
              <p className="text-xl sm:text-2xl font-normal text-zinc-400 tracking-tight">
                Software Engineer <span className="text-zinc-600">&</span> Full-Stack Developer
              </p>
            </div>

            {/* Bio */}
            <p className="text-zinc-400 text-sm sm:text-base leading-relaxed max-w-lg">
              Designing and building clean, performant web applications and software systems. 
              Focused on TypeScript, React ecosystems, reliable backends, and maintainable architectures.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <motion.button
                onClick={() => onNavigate('projects')}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className="px-5 py-2.5 rounded-lg font-medium text-xs sm:text-sm bg-white text-zinc-950 hover:bg-zinc-200 transition-colors flex items-center gap-2 shadow-sm"
              >
                View Projects <ArrowUpRight size={15} />
              </motion.button>
              <motion.button
                onClick={() => onNavigate('contact')}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className="px-5 py-2.5 rounded-lg font-medium text-xs sm:text-sm border border-white/10 text-zinc-200 hover:text-white hover:border-white/25 hover:bg-white/[0.03] transition-all"
              >
                Get in Touch
              </motion.button>
              <motion.a
                href="/resume/waynepopi_resume.pdf"
                download
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className="px-4 py-2.5 rounded-lg font-medium text-xs sm:text-sm text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.03] transition-all flex items-center gap-1.5"
              >
                <Download size={14} /> Resume
              </motion.a>
            </div>
          </motion.div>

          {/* Right Column (5 cols) - Avatar Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1, ease: 'easeOut' }}
            className="lg:col-span-5 flex justify-center lg:justify-end items-center"
          >
            <div className="w-[260px] sm:w-[300px] md:w-[320px] aspect-square">
              <TechOrbit>
                <div className="relative w-full h-full rounded-2xl overflow-hidden border border-white/10 bg-zinc-950">
                  <img
                    src="/screenshots/profile.jpg"
                    alt="Wayne Popi"
                    width={320}
                    height={320}
                    loading="eager"
                    decoding="async"
                    className="w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-500"
                    style={{ objectPosition: 'center 15%' }}
                  />
                </div>
              </TechOrbit>
            </div>
          </motion.div>
        </div>

        {/* Scroll Cue */}
        <motion.button
          onClick={() => onNavigate('about')}
          animate={{ y: [0, 4, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 text-zinc-500 hover:text-zinc-300 transition-colors p-2"
          aria-label="Scroll down to About section"
        >
          <ChevronDown size={20} />
        </motion.button>
      </section>
    );
  }
);

HeroSection.displayName = 'HeroSection';

export default HeroSection;
