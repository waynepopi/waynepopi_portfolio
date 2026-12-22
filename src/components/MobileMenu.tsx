import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight } from 'lucide-react';
import { NAV_ITEMS, SOCIAL_LINKS } from '@/data/portfolioData';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (id: string) => void;
}

export const MobileMenu: React.FC<MobileMenuProps> = ({
  isOpen,
  onClose,
  onNavigate,
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] flex flex-col bg-[#f8f5f0]/95 backdrop-blur-xl p-6"
        >
          <div className="flex items-center justify-between mb-10">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-terracotta" />
              <span className="text-sm font-semibold tracking-tight text-zinc-900">
                wayne popi
              </span>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full border border-terracotta/20 text-zinc-600 hover:text-zinc-900 hover:bg-terracotta/10 transition-colors"
              aria-label="Close menu"
            >
              <X size={20} />
            </button>
          </div>

          <nav className="flex flex-col gap-3 flex-1 justify-center max-w-sm mx-auto w-full" aria-label="Mobile Navigation">
            {NAV_ITEMS.map((item, i) => (
              <motion.button
                key={item.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 15 }}
                transition={{ duration: 0.25, delay: i * 0.05 }}
                onClick={() => onNavigate(item.id)}
                className="group flex items-center justify-between p-4 rounded-xl border border-terracotta/15 bg-white/70 hover:bg-white hover:border-terracotta/30 transition-all text-left"
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs text-terracotta-600 group-hover:text-terracotta-700">
                    0{i + 1}
                  </span>
                  <span className="text-lg font-semibold text-zinc-800 group-hover:text-zinc-950">
                    {item.label}
                  </span>
                </div>
                <ArrowUpRight
                  size={16}
                  className="text-zinc-500 group-hover:text-terracotta-700 transition-colors"
                />
              </motion.button>
            ))}
          </nav>

          <div className="flex gap-3 justify-center pt-8 border-t border-terracotta/15">
            {SOCIAL_LINKS.map((s) => {
              const Icon = s.icon;
              return (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-full border border-terracotta/20 text-zinc-600 hover:text-terracotta-700 hover:border-terracotta/40 transition-all"
                  aria-label={s.label}
                >
                  <Icon size={16} />
                </a>
              );
            })}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MobileMenu;
