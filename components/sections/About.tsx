'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { SectionEyebrow } from '@/components/ui/SectionEyebrow';
import { PillButton } from '@/components/ui/PillButton';
import { Counter } from '@/components/motion/Counter';

type StatCard = {
  id: string;
  label: string;
  description: string;
  type: 'stat';
  value: number;
  suffix: string;
  badge?: string;
};

type ChipCard = {
  id: string;
  label: string;
  description: string;
  type: 'chips';
  chips: string[];
};

type BentoCard = StatCard | ChipCard;

const BENTO_CARDS: BentoCard[] = [
  {
    id: 'experience',
    label: 'Years Crafting Web Products',
    value: 2,
    suffix: '+',
    description: 'From first client to full-stack systems — every project has sharpened the craft. Rapid learner who ships production-ready code.',
    type: 'stat',
  },
  {
    id: 'clients',
    label: 'Successful Client Partnerships',
    value: 15,
    suffix: '+',
    description: 'Clinics, schools, restaurants, startups — each with different needs, all delivered on time and within budget.',
    type: 'stat',
  },
  {
    id: 'satisfaction',
    label: 'Client Satisfaction Score',
    value: 98,
    suffix: '%',
    badge: '★ 4.9',
    description: 'Rated consistently high for communication, delivery speed, and the quality of the final product. Repeat clients are the best proof.',
    type: 'stat',
  },
  {
    id: 'workflow',
    label: 'Strategic Thinking, Clean Execution',
    chips: ['React', 'Node.js', 'AI-Powered'],
    description: 'Modern dev practice meets AI tooling. Code reviews, testing, and documentation run faster — so you get a better product in less time.',
    type: 'chips',
  },
];

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.15 });

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative"
      style={{ backgroundColor: 'var(--bg-primary)', padding: 'clamp(5rem, 10vw, 8rem) 0' }}
    >
      <div className="mx-auto max-w-[1280px] px-[clamp(1.25rem,4vw,2.5rem)]">

        {/* Top row: eyebrow + statement */}
        <div className="flex flex-col items-start gap-8 mb-16">
          <div className="pt-2">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <SectionEyebrow>About Me</SectionEyebrow>
            </motion.div>
          </div>

          <div className="about-right-col">
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-display font-bold text-[var(--ink-primary)] leading-[1.05] tracking-[-0.03em] mb-8 heading-about"
            >
              I build websites that make business owners money. No fluff, no excuses — just results.
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
              <PillButton
                href="#contact"
                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Get In Touch
              </PillButton>
            </motion.div>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-[680px] text-base leading-[1.7] text-[var(--ink-secondary)]"
            >
              Every project starts with one question: what does your business actually need from this website?
              Whether you&apos;re a clinic, a startup, or a local service — I design and build fast,
              conversion-focused websites that attract the right people and turn them into paying customers.
              On time, within budget, and built to last.
            </motion.p>
          </div>
        </div>

        {/* Bottom row: bento grid (portrait removed per Task 1) */}
        <div className="flex flex-col md:flex-row gap-6">
          {/* 2×2 Bento grid — full width */}
          <div className="w-full grid grid-cols-2 gap-4">
            {BENTO_CARDS.map((card, i) => (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 24 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-[28px] bg-white p-6 flex flex-col gap-3"
                style={{ boxShadow: 'var(--shadow-card)', minHeight: '160px' }}
              >
                {card.type === 'stat' ? (
                  <>
                    {/* Label */}
                    <p className="text-[0.6875rem] font-medium uppercase tracking-[0.1em] text-[var(--ink-muted)]">
                      {card.label}
                    </p>
                    {/* Value + badge */}
                    <div className="flex items-end justify-between">
                      <p
                        className="font-display font-black text-[var(--brand-blue)]"
                        style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)', lineHeight: 1 }}
                      >
                        <Counter to={card.value} suffix={card.suffix} />
                      </p>
                      {card.badge && (
                        <span className="text-xs font-semibold text-amber-600 bg-amber-50 px-2 py-1 rounded-full">
                          {card.badge}
                        </span>
                      )}
                    </div>
                    {/* Description */}
                    <p className="text-[0.8125rem] leading-[1.55] text-[var(--ink-secondary)]">
                      {card.description}
                    </p>
                  </>
                ) : (
                  <>
                    {/* Title */}
                    <p className="text-sm font-display font-bold text-[var(--ink-primary)] leading-tight">
                      {card.label}
                    </p>
                    {/* Description */}
                    <p className="text-[0.8125rem] leading-[1.55] text-[var(--ink-secondary)] flex-1">
                      {card.description}
                    </p>
                    {/* Chips */}
                    <div className="flex flex-wrap gap-1.5">
                      {card.chips.map((chip) => (
                        <span
                          key={chip}
                          className="rounded-full bg-[var(--bg-primary)] px-3 py-1 text-xs font-medium text-[var(--ink-secondary)]"
                        >
                          {chip}
                        </span>
                      ))}
                    </div>
                  </>
                )}
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
