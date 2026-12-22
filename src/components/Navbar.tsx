import React from 'react';
import { motion } from 'framer-motion';
import { Menu } from 'lucide-react';
import { NAV_ITEMS } from '@/data/portfolioData';

interface NavbarProps {
  activeSection: string;
  onNavigate: (id: string) => void;
  onOpenMobileMenu: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onNavigate,
  onOpenMobileMenu,
}) => {
  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50 glass border-b border-terracotta/15"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Brand / Name */}
        <button
          onClick={() => onNavigate('hero')}
          className="group flex items-center gap-2 text-left"
          aria-label="Wayne/DEV - Home"
        >
          <span className="w-2 h-2 rounded-full bg-terracotta group-hover:scale-125 transition-transform" />
          <span className="text-sm font-semibold tracking-tight text-foreground group-hover:text-zinc-800 transition-colors">
            Wayne
          </span>
          <span className="hidden sm:inline-block font-mono text-xs text-zinc-500">
            /dev
          </span>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1 bg-white/70 p-1 rounded-full border border-terracotta/15" aria-label="Main Navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`relative px-3.5 py-1.5 text-xs font-medium rounded-full transition-colors duration-150 ${
                  isActive ? 'text-terracotta-700' : 'text-zinc-600 hover:text-zinc-900'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNav"
                    className="absolute inset-0 bg-terracotta/10 rounded-full border border-terracotta/20 shadow-sm"
                    transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Action / Mobile Toggle */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => onNavigate('contact')}
            className="hidden sm:inline-flex items-center justify-center px-3.5 py-1.5 text-xs font-medium rounded-full bg-terracotta-700 text-white hover:bg-terracotta-800 transition-colors shadow-sm"
          >
            Contact
          </button>

          <button
            className="md:hidden p-2 rounded-lg text-zinc-600 hover:text-zinc-900 hover:bg-terracotta/10 transition-colors"
            onClick={onOpenMobileMenu}
            aria-label="Open navigation menu"
          >
            <Menu size={20} />
          </button>
        </div>
      </div>
    </motion.header>
  );
};

export default Navbar;