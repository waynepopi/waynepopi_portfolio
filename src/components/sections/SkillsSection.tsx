import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '@/components/SectionHeading';
import { SKILL_CATEGORIES } from '@/data/portfolioData';

export const SkillsSection = React.forwardRef<HTMLElement>((_, ref) => {
  return (
    <section ref={ref} id="skills" className="py-24 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          label="02 // Technical Stack"
          title="Skills &"
          accent="Capabilities"
          description="A comprehensive toolkit of languages, frameworks, databases, and engineering tools I use to build scalable products."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05, duration: 0.4 }}
                className="card-surface rounded-2xl p-5 flex flex-col justify-between"
              >
                {/* Category Header */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-terracotta-50 border border-terracotta/20 flex items-center justify-center text-terracotta-600">
                    <Icon size={16} />
                  </div>
                  <h3 className="font-semibold text-zinc-900 text-sm">
                    {category.title}
                  </h3>
                </div>

                {/* Skills Tag Cloud */}
                <div className="flex flex-wrap gap-1.5">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-xs font-mono px-2.5 py-1 rounded-md bg-[#f8f5f0] border border-terracotta/15 text-zinc-700 hover:text-terracotta-700 hover:border-terracotta/35 hover:bg-terracotta-50 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
});

SkillsSection.displayName = 'SkillsSection';

export default SkillsSection;
