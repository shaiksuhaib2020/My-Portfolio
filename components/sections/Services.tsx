'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { SectionEyebrow } from '@/components/ui/SectionEyebrow';
import { services } from '@/content/services';
import { cn } from '@/lib/utils';

function ServiceCard({
  service,
  index,
  isInView,
}: {
  service: (typeof services)[number];
  index: number;
  isInView: boolean;
}) {
  const isBlue = service.variant === 'blue';

  // Diagonal stagger: col = index % 3, row = floor(index / 3)
  const col = index % 3;
  const row = Math.floor(index / 3);
  const staggerDelay = 0.08 + row * 0.06 + col * 0.04;

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: staggerDelay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6, boxShadow: '0 20px 60px rgba(79,91,254,0.25)' }}
      className={cn(
        'rounded-[28px] p-7 flex flex-col gap-4 transition-shadow duration-300 cursor-default service-card',
        isBlue ? 'text-white' : 'bg-white text-[var(--ink-primary)]'
      )}
      style={
        isBlue
          ? { background: 'linear-gradient(160deg, var(--brand-blue) 0%, #3D4AE8 60%, #2A35C8 100%)' }
          : { boxShadow: '0 4px 24px rgba(11,26,74,0.10)' }
      }
    >
      {/* Icon — FIX 5b: increased to 48px equivalent (text-5xl) */}
      <motion.span
        className="text-5xl select-none leading-none"
        animate={{ scale: [1, 1.08, 1] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: index * 0.5 }}
        aria-hidden="true"
      >
        {service.icon}
      </motion.span>

      {/* Title + subtitle */}
      <div>
        <h3
          className={cn(
            'font-display font-bold leading-tight mb-1.5',
            isBlue ? 'text-white' : 'text-[var(--ink-primary)]'
          )}
          style={{ fontSize: 'clamp(1rem, 1.5vw, 1.2rem)' }}
        >
          {service.title}
        </h3>
        <p
          className={cn(
            'text-sm leading-relaxed',
            isBlue ? 'text-white/80' : 'text-[var(--ink-secondary)]'
          )}
        >
          {service.subtitle}
        </p>
      </div>

      {/* Feature chips */}
      <div className="flex flex-wrap gap-1.5 mt-auto">
        {service.chips.slice(0, 5).map((chip) => (
          <span
            key={chip}
            className={cn(
              'rounded-full px-3 py-1 text-xs font-medium',
              isBlue
                ? 'bg-white/15 text-white border border-white/20'
                : 'bg-[var(--bg-primary)] text-[var(--ink-secondary)]'
            )}
          >
            {chip}
          </span>
        ))}
        {service.chips.length > 5 && (
          <span
            className={cn(
              'rounded-full px-3 py-1 text-xs font-medium',
              isBlue ? 'bg-white/15 text-white/70' : 'bg-[var(--bg-primary)] text-[var(--ink-muted)]'
            )}
          >
            +{service.chips.length - 5} more
          </span>
        )}
      </div>

      {/* Best for tags */}
      {service.bestFor && service.bestFor.length > 0 && (
        <div className="flex flex-wrap gap-1 mt-1 pt-3 border-t border-current/10">
          <span
            className={cn('text-xs mr-1', isBlue ? 'text-white/60' : 'text-[var(--ink-muted)]')}
          >
            Best for:
          </span>
          {service.bestFor.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className={cn(
                'text-xs',
                isBlue ? 'text-white/80' : 'text-[var(--ink-secondary)]'
              )}
            >
              {tag} ·
            </span>
          ))}
        </div>
      )}
    </motion.div>
  );
}

export function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 });

  return (
    <section
      id="services"
      ref={sectionRef}
      style={{
        backgroundColor: 'var(--bg-deep)',
        padding: 'clamp(5rem, 10vw, 8rem) 0',
      }}
    >
      <div className="mx-auto max-w-[1280px] px-[clamp(1.25rem,4vw,2.5rem)]">
        {/* Header */}
        <div className="mb-14">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <SectionEyebrow dark>Core Services</SectionEyebrow>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 font-display font-bold text-white leading-[1.05] tracking-[-0.03em] heading-section-lg"
          >
            Solutions Built To Help<br className="hidden md:block" /> Your Business Grow
          </motion.h2>
        </div>

        {/* Service grid — 3-col bento */}
        <div className="services-grid">
          {services.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} isInView={isInView} />
          ))}

          {/* CTA card */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-[28px] p-7 flex flex-col gap-5 justify-between"
            style={{ background: 'var(--bg-deep-2)', border: '1px solid rgba(255,255,255,0.08)' }}
          >
            <div>
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-[var(--ink-on-dark-muted)]">
                Trusted By Businesses Across India
              </span>
              <h3
                className="mt-4 font-display font-bold text-white leading-tight"
                style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2rem)' }}
              >
                Let&apos;s Create Impact
              </h3>
              <p className="mt-2 text-sm text-[var(--ink-on-dark-muted)] leading-relaxed">
                Ready to grow your business online? Let&apos;s build something remarkable.
              </p>
            </div>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center justify-between rounded-full bg-white pl-6 pr-2 py-2 font-display font-medium text-[var(--ink-primary)] transition-all duration-300 hover:bg-[var(--brand-blue-soft)] group text-sm"
            >
              Start A Project
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--ink-primary)] text-white transition-transform duration-300 group-hover:translate-x-0.5">
                <ArrowRight size={15} strokeWidth={2.5} />
              </span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
