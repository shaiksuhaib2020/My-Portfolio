'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { SectionEyebrow } from '@/components/ui/SectionEyebrow';
import { testimonials } from '@/content/testimonials';

function Stars() {
  return (
    <div className="flex gap-0.5" aria-label="5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className="text-amber-400 text-sm" aria-hidden="true">★</span>
      ))}
    </div>
  );
}

export function Testimonials() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.15 });

  const prev = useCallback(() => {
    setActiveIdx((i) => (i - 1 + testimonials.length) % testimonials.length);
  }, []);

  const next = useCallback(() => {
    setActiveIdx((i) => (i + 1) % testimonials.length);
  }, []);

  // Auto-advance every 6s, paused on hover
  useEffect(() => {
    if (paused) return;
    const t = setInterval(next, 6000);
    return () => clearInterval(t);
  }, [paused, next]);

  // Keyboard navigation
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (!sectionRef.current?.contains(document.activeElement)) return;
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [prev, next]);

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      style={{
        backgroundColor: 'var(--bg-primary)',
        padding: 'clamp(5rem, 10vw, 8rem) 0',
      }}
    >
      <div className="mx-auto max-w-[1280px] px-[clamp(1.25rem,4vw,2.5rem)]">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 text-center"
        >
          <SectionEyebrow className="mx-auto">Client Voices</SectionEyebrow>
          <h2
            className="mt-4 font-display font-bold text-[var(--ink-primary)] leading-[1.05] tracking-[-0.03em]"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}
          >
            Trusted by businesses across India
          </h2>
        </motion.div>

        {/* Desktop 3-col grid */}
        <div
          className="hidden lg:grid grid-cols-3 gap-5"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {testimonials.map(({ quote, name, role, company, initials, accent }, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-[28px] bg-white p-8 flex flex-col gap-5 transition-shadow duration-300 hover:shadow-[var(--shadow-card-hover)]"
              style={{ boxShadow: 'var(--shadow-card)' }}
            >
              <Stars />
              <p className="text-[var(--ink-secondary)] italic leading-[1.7] text-sm flex-1">
                &ldquo;{quote}&rdquo;
              </p>
              <div className="flex items-center gap-3 pt-4 border-t border-[var(--border-subtle)]">
                <div
                  className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full font-display font-bold text-sm text-white"
                  style={{ backgroundColor: accent }}
                  aria-label={`${name} avatar`}
                >
                  {initials}
                </div>
                <div>
                  <p className="text-sm font-medium text-[var(--ink-primary)]">{name}</p>
                  <p className="text-xs text-[var(--ink-muted)]">{role} · {company}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mobile carousel */}
        <div
          className="lg:hidden relative overflow-hidden"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={() => setPaused(true)}
          onTouchEnd={() => setPaused(false)}
        >
          <div className="relative h-[360px]">
            <AnimatePresence mode="wait">
              {testimonials.map(
                ({ quote, name, role, company, initials, accent }, i) =>
                  i === activeIdx && (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: 40 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -40 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0 rounded-[28px] bg-white p-8 flex flex-col gap-5"
                      style={{ boxShadow: 'var(--shadow-card)' }}
                    >
                      <Stars />
                      <p className="text-[var(--ink-secondary)] italic leading-[1.7] text-sm flex-1">
                        &ldquo;{quote}&rdquo;
                      </p>
                      <div className="flex items-center gap-3 pt-4 border-t border-[var(--border-subtle)]">
                        <div
                          className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full font-display font-bold text-sm text-white"
                          style={{ backgroundColor: accent }}
                        >
                          {initials}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-[var(--ink-primary)]">{name}</p>
                          <p className="text-xs text-[var(--ink-muted)]">{role} · {company}</p>
                        </div>
                      </div>
                    </motion.div>
                  )
              )}
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="mt-6 flex items-center justify-center gap-4">
            <button
              onClick={prev}
              aria-label="Previous testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[var(--ink-secondary)] shadow-sm transition-all duration-200 hover:scale-110 hover:text-[var(--brand-blue)]"
            >
              <ChevronLeft size={18} />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveIdx(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className="transition-all duration-300"
                  style={{
                    width: i === activeIdx ? '24px' : '8px',
                    height: '8px',
                    borderRadius: '4px',
                    backgroundColor: i === activeIdx ? 'var(--brand-blue)' : 'var(--ink-muted)',
                    opacity: i === activeIdx ? 1 : 0.4,
                  }}
                />
              ))}
            </div>

            <button
              onClick={next}
              aria-label="Next testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[var(--ink-secondary)] shadow-sm transition-all duration-200 hover:scale-110 hover:text-[var(--brand-blue)]"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
