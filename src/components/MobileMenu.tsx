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
          className="fixed inset-0 z-[100] flex flex-col bg-[#08090d]/95 backdrop-blur-xl p-6"
        >
          <div className="flex items-center justify-between mb-10">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span className="text-sm font-semibold tracking-tight text-white">
                wayne popi
              </span>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full border border-white/10 text-zinc-400 hover:text-white hover:bg-white/5 transition-colors"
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
                className="group flex items-center justify-between p-4 rounded-xl border border-white/[0.06] bg-zinc-900/40 hover:bg-zinc-800/60 hover:border-white/15 transition-all text-left"
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs text-zinc-500 group-hover:text-zinc-300">
                    0{i + 1}
                  </span>
                  <span className="text-lg font-semibold text-zinc-200 group-hover:text-white">
                    {item.label}
                  </span>
                </div>
                <ArrowUpRight
                  size={16}
                  className="text-zinc-500 group-hover:text-white transition-colors"
                />
              </motion.button>
            ))}
          </nav>

          <div className="flex gap-3 justify-center pt-8 border-t border-white/[0.06]">
            {SOCIAL_LINKS.map((s) => {
              const Icon = s.icon;
              return (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-full border border-white/10 text-zinc-400 hover:text-white hover:border-white/25 transition-all"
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
