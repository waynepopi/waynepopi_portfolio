import React from 'react';
import { SOCIAL_LINKS } from '@/data/portfolioData';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-terracotta/15 py-10 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-zinc-600 text-xs">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-terracotta" />
          <span className="font-semibold text-foreground">wayne popi</span>
          <span>© {currentYear} • Built with React & TypeScript</span>
        </div>

        <div className="flex items-center gap-4">
          {SOCIAL_LINKS.map((s) => {
            const Icon = s.icon;
            return (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-500 hover:text-terracotta-700 transition-colors"
                aria-label={s.label}
              >
                <Icon size={15} />
              </a>
            );
          })}
        </div>
      </div>
    </footer>
  );
};

export default Footer;