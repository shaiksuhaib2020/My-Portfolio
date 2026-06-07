'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Menu } from 'lucide-react';
import { cn } from '@/lib/utils';

// TASK 2 — ArrowRight removed (no longer needed after removing "Get In Touch" CTA)

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => { if (window.innerWidth >= 768) setMenuOpen(false); };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
          scrolled
            ? 'bg-white/80 backdrop-blur-[20px] border-b border-[var(--border-subtle)] shadow-[0_1px_20px_rgba(11,26,74,0.06)]'
            : 'bg-transparent'
        )}
      >
        {/* Logo left → nav links immediately after → hamburger at far right (mobile only) */}
        <div className="mx-auto flex max-w-[1280px] items-center gap-8 px-[clamp(1.25rem,4vw,2.5rem)] h-[72px]">

          {/* Logo */}
          <a
            href="#home"
            onClick={() => handleNavClick('#home')}
            className="flex-shrink-0 flex h-10 w-10 items-center justify-center rounded-[10px] bg-[var(--brand-blue)] font-display text-xl font-extrabold text-white transition-transform duration-200 hover:scale-105 select-none"
            aria-label="Shaik Suhaib Ahmed — Home"
          >
            S.
          </a>

          {/* Nav links */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
            {NAV_LINKS.map(({ label, href }) => (
              <a
                key={href}
                href={href}
                onClick={(e) => { e.preventDefault(); handleNavClick(href); }}
                className={cn(
                  'px-4 py-2 rounded-full text-sm font-medium transition-all duration-200',
                  scrolled
                    ? 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--bg-primary)]'
                    : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-black/5'
                )}
              >
                {label}
              </a>
            ))}
          </nav>

          {/* TASK 2 — "Get In Touch" pill CTA removed. Only hamburger remains (mobile). */}
          <div className="ml-auto flex items-center">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:bg-black/5"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile fullscreen overlay — TASK 2: "Get In Touch" CTA removed from mobile menu too */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-white flex flex-col items-center justify-center"
          >
            <nav className="flex flex-col items-center gap-6" aria-label="Mobile navigation">
              {NAV_LINKS.map(({ label, href }, i) => (
                <motion.a
                  key={href}
                  href={href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  onClick={(e) => { e.preventDefault(); handleNavClick(href); }}
                  className="font-display text-4xl font-bold text-[var(--ink-primary)] transition-colors hover:text-[var(--brand-blue)]"
                >
                  {label}
                </motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
