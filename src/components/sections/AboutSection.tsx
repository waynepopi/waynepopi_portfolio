import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import { TIMELINE_ITEMS, FOCUS_AREAS } from '@/data/portfolioData';

export const AboutSection = React.forwardRef<HTMLElement>((_, ref) => {
  return (
    <section
      ref={ref}
      id="about"
      className="min-h-screen flex items-center py-24 px-4 sm:px-6"
    >
      <div className="max-w-6xl mx-auto w-full">
        <SectionHeading
          label="01 // Background"
          title="Experience &"
          accent="Engineering"
        />

        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Left Column (6 cols): Bio + Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 space-y-8"
          >
            <div className="space-y-4 text-zinc-700 leading-relaxed text-sm sm:text-base">
              <p>
                I am a software engineering student at Bindura University (BUSE) with 
                hands-on industry experience building software systems for engineering management and gaming companies.
              </p>
              <p className="text-zinc-600 text-sm">
                I enjoy transforming complex requirements into reliable, intuitive digital products — from database schema design to accessible, responsive user interfaces.
              </p>
            </div>

            {/* Experience Timeline */}
            <div className="space-y-5 pt-2">
              <h3 className="font-mono text-xs text-zinc-600 uppercase tracking-widest">
                Work & Education
              </h3>

              <div className="relative border-l border-terracotta/20 ml-2 space-y-6">
                {TIMELINE_ITEMS.map((exp, i) => {
                  const Icon = exp.icon;
                  return (
                    <motion.div
                      key={exp.company}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.08 }}
                      className="relative pl-6"
                    >
                      <div className="absolute -left-[11px] top-1 w-5 h-5 rounded-full flex items-center justify-center border border-terracotta/30 bg-[#f8f5f0] text-terracotta-600">
                        <Icon size={10} />
                      </div>

                      <div className="card-surface rounded-xl p-4">
                        <div className="flex items-baseline justify-between gap-2 mb-1">
                          <h4 className="font-semibold text-zinc-900 text-sm">{exp.role}</h4>
                          <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-terracotta-50 border border-terracotta/20 text-terracotta-700 whitespace-nowrap">
                            {exp.period}
                          </span>
                        </div>
                        <p className="text-xs font-medium text-terracotta-700 mb-2">
                          {exp.company}
                        </p>
                        <p className="text-zinc-600 text-xs leading-relaxed mb-3">{exp.desc}</p>
                        {exp.technologies && (
                          <div className="flex flex-wrap gap-1.5">
                            {exp.technologies.map((tech) => (
                              <span
                                key={tech}
                                className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#f8f5f0] border border-terracotta/15 text-zinc-700"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </motion.div>
                  );
                })}

                {/* Education Item */}
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.16 }}
                  className="relative pl-6"
                >
                  <div className="absolute -left-[11px] top-1 w-5 h-5 rounded-full flex items-center justify-center border border-terracotta/30 bg-[#f8f5f0] text-terracotta-600">
                    <GraduationCap size={10} />
                  </div>
                  <div className="card-surface rounded-xl p-4">
                    <div className="flex items-baseline justify-between gap-2 mb-1">
                      <h4 className="font-semibold text-zinc-900 text-sm">
                        B.Sc. (Honours) Software Engineering
                      </h4>
                      <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-terracotta-50 border border-terracotta/20 text-terracotta-700 whitespace-nowrap">
                        2024–2027
                      </span>
                    </div>
                    <p className="text-xs font-medium text-terracotta-700 mb-2">
                      Bindura University of Science Education
                    </p>
                    <p className="text-zinc-600 text-xs leading-relaxed">
                      Core focus: data structures, relational and document databases, distributed systems, algorithms, and software design patterns.
                    </p>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Right Column (6 cols): Engineering Focus Areas */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-6 space-y-4"
          >
            <h3 className="font-mono text-xs text-zinc-600 uppercase tracking-widest mb-4">
              Focus Areas
            </h3>

            <div className="grid sm:grid-cols-2 gap-3.5">
              {FOCUS_AREAS.map((area, i) => {
                const Icon = area.icon;
                return (
                  <motion.div
                    key={area.title}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.06 }}
                    className="card-surface rounded-xl p-4 flex flex-col justify-between"
                  >
                    <div className="w-8 h-8 rounded-lg bg-terracotta-50 border border-terracotta/20 flex items-center justify-center text-terracotta-600 mb-3">
                      <Icon size={16} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-zinc-900 text-sm mb-1">{area.title}</h4>
                      <p className="text-zinc-600 text-xs leading-relaxed">{area.description}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
});

AboutSection.displayName = 'AboutSection';

export default AboutSection;
