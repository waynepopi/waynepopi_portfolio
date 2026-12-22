import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import { PROJECTS } from '@/data/portfolioData';

export const ProjectsSection = React.forwardRef<HTMLElement>((_, ref) => {
  return (
    <section ref={ref} id="projects" className="py-24 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          label="03 // Featured Work"
          title="Selected"
          accent="Projects"
          description="A selection of recent web applications and platforms built with modern frontend and backend architectures."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {PROJECTS.map((project, idx) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.06, duration: 0.45 }}
              className="group card-surface rounded-2xl overflow-hidden flex flex-col justify-between"
            >
              <div>
                {/* Thumbnail Frame */}
                <div className="h-44 overflow-hidden relative bg-stone-100 border-b border-terracotta/15">
                  <img
                    src={project.image}
                    alt={project.title}
                    width={600}
                    height={350}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover grayscale-[15%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#fffaf2]/40 via-transparent to-transparent" />
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="font-semibold text-base text-zinc-900 mb-2 group-hover:text-terracotta-700 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-zinc-600 text-xs sm:text-sm leading-relaxed mb-4">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="font-mono text-[11px] px-2 py-0.5 rounded bg-[#f8f5f0] text-zinc-700 border border-terracotta/15"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Links */}
              <div className="p-5 pt-0 flex gap-2">
                <motion.a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-medium bg-terracotta-700 text-white hover:bg-terracotta-800 transition-colors shadow-sm"
                >
                  <span>Live Preview</span>
                  <ArrowUpRight size={13} />
                </motion.a>
                <motion.a
                  href={project.code}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-medium border border-terracotta/20 hover:border-terracotta/40 text-zinc-700 hover:text-zinc-900 bg-white/70 hover:bg-white transition-colors"
                >
                  <Github size={13} />
                  <span>Source</span>
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
});

ProjectsSection.displayName = 'ProjectsSection';

export default ProjectsSection;
