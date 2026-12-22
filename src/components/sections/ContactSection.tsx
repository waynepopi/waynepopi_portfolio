import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import ContactForm from '@/components/ContactForm';
import { CONTACT_INFO_ITEMS } from '@/data/portfolioData';

export const ContactSection = React.forwardRef<HTMLElement>((_, ref) => {
  return (
    <section ref={ref} id="contact" className="py-24 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          label="04 // Get In Touch"
          title="Let's"
          accent="Connect"
          description="Have a role, project, or question? Feel free to reach out via direct message or any of my social profiles."
        />

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left Column (5 cols): Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-4"
          >
            <div className="space-y-2.5">
              {CONTACT_INFO_ITEMS.map((c) => {
                const Icon = c.icon;
                return (
                  <motion.a
                    key={c.label}
                    href={c.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ x: 2 }}
                    className="card-surface rounded-xl p-3.5 flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-terracotta-50 border border-terracotta/20 flex items-center justify-center text-terracotta-600 group-hover:text-terracotta-700 transition-colors">
                        <Icon size={15} />
                      </div>
                      <div>
                        <div className="text-[11px] font-mono text-zinc-500 uppercase tracking-wider">
                          {c.label}
                        </div>
                        <div className="text-xs sm:text-sm font-medium text-zinc-800 group-hover:text-zinc-950 transition-colors">
                          {c.value}
                        </div>
                      </div>
                    </div>

                    <ArrowUpRight
                      size={14}
                      className="text-zinc-500 group-hover:text-terracotta-700 transition-colors"
                    />
                  </motion.a>
                );
              })}
            </div>
          </motion.div>

          {/* Right Column (7 cols): Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </section>
  );
});

ContactSection.displayName = 'ContactSection';

export default ContactSection;