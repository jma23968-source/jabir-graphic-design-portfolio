import React from 'react';
import { ArrowUp, ExternalLink } from 'lucide-react';
import { DESIGNER, NAV_ITEMS } from '../../data/siteData';
import { BrandMonogram } from '../common/BrandMonogram';
import { getPreferredScrollBehavior } from '../../utils/motion';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: getPreferredScrollBehavior() });
  };

  const handleNavClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: getPreferredScrollBehavior(), block: 'start' });
  };

  return (
    <footer className="relative bg-evergreen-deep text-ivory border-t border-gold/45 pt-16 pb-12 px-6 md:px-12 text-left">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-ivory/12">
          {/* Brand Column */}
          <div className="md:col-span-6 space-y-4">
            <div className="flex items-center gap-3">
              <BrandMonogram size="lg" />
              <div>
                <p className="font-heading font-bold text-sm text-ivory tracking-tight">
                  {DESIGNER.fullName}
                </p>
                <p className="text-xs font-mono uppercase tracking-[0.16em] text-gold mt-0.5">
                  {DESIGNER.role}
                </p>
              </div>
            </div>

            <p className="font-heading text-lg sm:text-xl font-medium text-ivory tracking-tight">
              &ldquo;{DESIGNER.tagline}&rdquo;
            </p>

            <p className="text-xs font-mono text-ivory/68">
              {DESIGNER.location} · {DESIGNER.email} · {DESIGNER.phone}
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-mono font-semibold uppercase tracking-[0.16em] text-gold">
              Quick Links
            </p>
            <ul className="space-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <button
                    type="button"
                    onClick={() => handleNavClick(item.href)}
                    className="inline-flex min-h-[40px] items-center text-ivory/75 hover:text-gold transition-colors duration-150 cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-mono font-semibold uppercase tracking-[0.16em] text-gold">
              Social Links
            </p>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Behance', href: DESIGNER.behance },
                { label: 'LinkedIn', href: DESIGNER.linkedin },
                { label: 'Facebook', href: DESIGNER.facebook },
              ].map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-ivory/75 hover:text-gold transition-colors duration-150"
                  >
                    <span>{social.label}</span>
                    <ExternalLink size={13} strokeWidth={1.75} className="text-gold" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Subtle Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ivory/65">
          <p>&copy; 2026 {DESIGNER.fullName}. All rights reserved.</p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex min-h-[44px] items-center gap-2 px-3.5 py-2 rounded-full btn-glass-dark text-ivory transition-all duration-200 cursor-pointer"
            aria-label="Back to top"
          >
            <span>Back to Top</span>
            <ArrowUp size={13} strokeWidth={1.75} className="text-gold" />
          </button>
        </div>
      </div>
    </footer>
  );
};
