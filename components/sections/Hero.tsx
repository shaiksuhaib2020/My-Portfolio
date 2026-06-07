'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { SocialLinks } from '@/components/ui/SocialLinks';

// TASK 1 — CHIPS array and ChipData type fully removed (React.js, Node.js, Full-Stack badges deleted)

const HERO_NAME = 'SHAIK SUHAIB AHMED';
const HERO_WORDS = HERO_NAME.split(' ');

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start start', 'end start'] });
  const bgTextY = useTransform(scrollYProgress, [0, 1], [0, -40]);

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative overflow-hidden"
      style={{ backgroundColor: 'var(--bg-primary)', overflowX: 'hidden' }}
      aria-label="Hero"
    >
      {/* Social rail — left edge (desktop) */}
      <div className="absolute left-6 top-1/2 z-20 hidden -translate-y-1/2 xl:flex">
        <SocialLinks variant="hero" />
      </div>

      {/* Background watermark — periwinkle stroke, sits behind everything */}
      <motion.div
        style={{ y: bgTextY }}
        className="pointer-events-none absolute inset-x-0 top-[8%] z-0 flex items-center justify-center select-none"
        aria-hidden="true"
      >
        <span
          className="font-display font-black leading-none tracking-[-0.05em]"
          style={{
            /* Mobile: 18vw scales proportionally; floor reduced from 5rem→2.5rem
               so it doesn't override 18vw on narrow screens and cause clipping */
            fontSize: 'clamp(2.5rem, 18vw, 18rem)',
            color: 'transparent',
            WebkitTextStroke: '2px #C9CFFF',
            opacity: 0.55,
          }}
        >
          DEVELOPER
        </span>
      </motion.div>

      {/* TASK 3 — Two-column hero: LEFT = text + stat cards | RIGHT = portrait (above fold, large) */}
      {/* Changed from items-end (anchored to bottom) to items-center so portrait shows above fold */}
      {/* Mobile: flex-col single column, pt-20 clears 72px navbar with some breathing room.
           Desktop: 12-col grid, vertically centered, no top padding (portrait fills full height). */}
      <div className="relative z-10 mx-auto flex max-w-[1280px] flex-col px-5 pb-12 pt-20 md:grid md:grid-cols-12 md:items-center md:gap-6 md:px-[clamp(1.25rem,4vw,2.5rem)] md:pb-0 md:pt-0">

        {/* LEFT column — text content + stat cards (spans 7 cols) */}
        <div className="col-span-7 flex flex-col gap-5 order-2 md:order-1 md:py-32 lg:py-12">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="text-sm font-medium text-[var(--ink-muted)]"
          >
            Hey, I&apos;m Suhaib.
          </motion.p>

          {/* Hero name — word-by-word, each word non-breaking */}
          <h1
            className="font-display font-black leading-[0.92] tracking-[-0.04em] text-[var(--ink-primary)] heading-hero"
            aria-label={HERO_NAME}
          >
            {HERO_WORDS.map((word, wordIdx) => {
              const charsBefore = HERO_WORDS.slice(0, wordIdx).reduce((acc, w) => acc + w.length + 1, 0);
              return (
                <React.Fragment key={wordIdx}>
                  <span className="inline-block whitespace-nowrap" aria-hidden="true">
                    {word.split('').map((char, charIdx) => (
                      <motion.span
                        key={charIdx}
                        className="inline-block"
                        initial={{ opacity: 0, y: 40, clipPath: 'inset(0 0 100% 0)' }}
                        animate={{ opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0)' }}
                        transition={{
                          duration: 0.45,
                          delay: 0.1 + (charsBefore + charIdx) * 0.035,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      >
                        {char}
                      </motion.span>
                    ))}
                  </span>
                  {wordIdx < HERO_WORDS.length - 1 && (
                    <span className="inline-block" aria-hidden="true">&nbsp;</span>
                  )}
                </React.Fragment>
              );
            })}
          </h1>

          {/* Role pill */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex self-start"
          >
            <span
              className="rounded-full border border-[var(--brand-blue)] px-4 py-1.5 text-sm font-medium text-[var(--brand-blue)]"
              style={{ backgroundColor: 'rgba(79,91,254,0.08)' }}
            >
              Web Developer
            </span>
          </motion.div>

          {/* Lead paragraph */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.3, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-[480px] text-base leading-relaxed text-[var(--ink-secondary)]"
          >
            I help businesses build fast, gain trust, and generate leads through modern,
            premium websites and custom systems. From landing pages to full management
            platforms &mdash; built to perform, designed to convert.
          </motion.p>

          {/* Mobile socials */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 0.4 }}
            className="xl:hidden mt-2"
          >
            <SocialLinks variant="contact" />
          </motion.div>
        </div>

        {/* RIGHT column — portrait (desktop: right side col 8–12 | mobile: stacks above text) */}
        <div className="relative col-span-5 col-start-8 flex items-center justify-center order-1 md:order-2 mb-6 md:mb-0">
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full mx-auto"
            style={{
              /* Mobile (375px): 55vw=206→uses 240px floor. Tablet(768px): 55vw=422px.
                 Desktop(1440px): 55vw=792→capped 780px. */
              height: 'clamp(240px, 55vw, 780px)',
              /* Mobile(375px): 38vw=142→uses 260px floor. Desktop(1440px): 38vw=547→capped 520px. */
              maxWidth: 'clamp(260px, 38vw, 520px)',
            }}
          >
            <Image
              src="/images/suhaib-portrait-main.webp"
              alt="Shaik Suhaib Ahmed — Web Developer"
              fill
              priority
              sizes="(max-width: 480px) 260px, (max-width: 768px) 80vw, (max-width: 1280px) 38vw, 520px"
              className="object-contain object-bottom"
              style={{ zIndex: 2 }}
            />
          </motion.div>
        </div>

      </div>
    </section>
  );
}
