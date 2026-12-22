import React from 'react';
import { motion } from 'framer-motion';

interface SectionHeadingProps {
  label: string;
  title: string;
  accent?: string;
  description?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = React.memo(
  ({ label, title, accent, description }) => {
    return (
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-14"
      >
        <div className="inline-flex items-center gap-2 font-mono text-xs text-terracotta-700 uppercase tracking-widest mb-3">
          <span className="w-1.5 h-1.5 rounded-full bg-terracotta" />
          <span>{label}</span>
        </div>

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-zinc-900">
          {title} {accent && <span className="gradient-text">{accent}</span>}
        </h2>

        {description && (
          <p className="mt-3 text-sm sm:text-base text-zinc-600 max-w-xl leading-relaxed">
            {description}
          </p>
        )}
      </motion.div>
    );
  }
);

SectionHeading.displayName = 'SectionHeading';

export default SectionHeading;
