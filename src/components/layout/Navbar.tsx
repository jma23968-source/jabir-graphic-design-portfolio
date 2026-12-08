import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { NAV_ITEMS, DESIGNER } from '../../data/siteData';
import { BrandMonogram } from '../common/BrandMonogram';

interface NavbarProps {
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        toggleBtnRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileMenuOpen]);

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 transition-all duration-300 ease-out">
        <div
          className={`w-full transition-all duration-300 ease-out ${
            scrolled
              ? 'glass-nav-evergreen py-3'
              : 'bg-evergreen/95 border-b border-ivory/8 py-4'
          }`}
        >
          <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between gap-4">
            {/* Brand Identity: JM Logo (Left) + Name & Title (Right) */}
            <button
              type="button"
              onClick={() => handleNavClick('#home')}
              className="flex items-center gap-2.5 sm:gap-3.5 group cursor-pointer text-left shrink-0"
              aria-label="Go to Home section"
            >
              <BrandMonogram
                size="md"
                className="transition-transform duration-200 group-hover:scale-[1.03]"
              />
              <div className="min-w-0">
                <span className="font-heading font-bold text-xs sm:text-sm tracking-tight text-ivory block leading-none whitespace-nowrap">
                  {DESIGNER.fullName}
                </span>
                <span className="text-[9px] sm:text-[10px] font-mono uppercase tracking-[0.16em] text-gold block mt-1 whitespace-nowrap">
                  {DESIGNER.role}
                </span>
              </div>
            </button>

            {/* Desktop Navigation */}
            <nav
              className="hidden md:flex items-center gap-1"
              aria-label="Main Navigation"
            >
              {NAV_ITEMS.map((item) => {
                const sectionId = item.href.replace('#', '');
                const isActive = activeSection === sectionId;

                return (
                  <button
                    type="button"
                    key={item.href}
                    onClick={() => handleNavClick(item.href)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative px-3.5 py-2 text-xs font-medium rounded-full transition-colors duration-200 cursor-pointer ${
                      isActive
                        ? 'text-ivory'
                        : 'text-ivory/75 hover:text-ivory'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span
                      className={`absolute left-3.5 right-3.5 bottom-1 h-[2px] rounded-full transition-all duration-200 ${
                        isActive
                          ? 'bg-gold opacity-100 scale-x-100'
                          : 'bg-gold opacity-0 scale-x-0'
                      }`}
                    />
                  </button>
                );
              })}
            </nav>

            {/* Primary Action + Mobile Trigger */}
            <div className="flex items-center gap-3">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('#contact');
                }}
                className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full btn-glass-dark text-xs font-heading font-medium tracking-wide cursor-pointer"
              >
                <span>Let&apos;s Work Together</span>
                <ArrowUpRight size={14} strokeWidth={1.75} className="text-gold" />
              </a>

              <button
                ref={toggleBtnRef}
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="md:hidden min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl bg-evergreen-deep border border-gold/35 text-ivory hover:border-gold transition-colors cursor-pointer"
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-nav-drawer"
              >
                {mobileMenuOpen ? (
                  <X size={20} strokeWidth={1.75} />
                ) : (
                  <Menu size={20} strokeWidth={1.75} />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Evergreen Glass Drawer */}
      <div
        id="mobile-nav-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Navigation"
        className={`fixed inset-0 z-50 md:hidden transition-opacity duration-250 ${
          mobileMenuOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          className="absolute inset-0 bg-evergreen-deep/75 backdrop-blur-sm"
          onClick={() => setMobileMenuOpen(false)}
        />

        <div
          className={`fixed top-0 right-0 bottom-0 w-80 max-w-[85vw] p-6 flex flex-col justify-between glass-evergreen border-l border-gold/25 transition-transform duration-300 ease-out ${
            mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div>
            <div className="flex items-center justify-between pb-5 border-b border-ivory/12">
              <div className="flex items-center gap-2.5">
                <BrandMonogram size="sm" />
                <div>
                  <span className="font-heading font-semibold text-xs text-ivory block">
                    {DESIGNER.displayName}
                  </span>
                  <span className="text-[10px] font-mono text-gold block">
                    {DESIGNER.role}
                  </span>
                </div>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg bg-evergreen-deep border border-ivory/16 text-ivory hover:border-gold cursor-pointer"
                aria-label="Close navigation menu"
              >
                <X size={18} strokeWidth={1.75} />
              </button>
            </div>

            <nav className="flex flex-col gap-1.5 py-5" aria-label="Mobile links">
              {NAV_ITEMS.map((item) => {
                const sectionId = item.href.replace('#', '');
                const isActive = activeSection === sectionId;

                return (
                  <button
                    type="button"
                    key={item.href}
                    onClick={() => handleNavClick(item.href)}
                    className={`w-full min-h-[44px] text-left px-4 py-3 rounded-xl font-heading text-sm transition-all duration-150 cursor-pointer flex items-center justify-between ${
                      isActive
                        ? 'bg-ivory/10 text-ivory border border-gold/50'
                        : 'text-ivory/75 hover:text-ivory hover:bg-ivory/5 border border-transparent'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="pt-5 border-t border-ivory/12 space-y-3">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('#contact');
              }}
              className="w-full min-h-[44px] flex items-center justify-center gap-2 py-3 px-4 rounded-xl btn-ivory-primary font-heading font-semibold text-xs tracking-wider uppercase"
            >
              <span>Let&apos;s Work Together</span>
              <ArrowUpRight size={15} strokeWidth={1.75} />
            </a>
            <p className="text-[11px] font-mono text-ivory/65 text-center">
              {DESIGNER.location}
            </p>
          </div>
        </div>
      </div>
    </>
  );
};
