'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { SectionEyebrow } from '@/components/ui/SectionEyebrow';
import { skillDomains } from '@/content/skills';

export function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  return (
    <section
      id="skills"
      ref={sectionRef}
      style={{
        backgroundColor: 'var(--bg-primary)',
        padding: 'clamp(3rem, 6vw, 5rem) 0',
      }}
    >
      <div className="mx-auto max-w-[1280px] px-[clamp(1.25rem,4vw,2.5rem)]">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10"
        >
          <SectionEyebrow>Technical Skills</SectionEyebrow>
          <h2
            className="mt-3 font-display font-bold text-[var(--ink-primary)] leading-[1.05] tracking-[-0.03em]"
            style={{ fontSize: 'clamp(1.75rem, 3.5vw, 3rem)' }}
          >
            Built with the right tools.
          </h2>
        </motion.div>

        {/* Two-column bento */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {skillDomains.map(({ id, eyebrow, title, skills }, domainIdx) => (
            <motion.div
              key={id}
              initial={{ opacity: 0, y: 32 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: domainIdx * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-[28px] p-10"
              style={{ backgroundColor: 'var(--bg-deep)' }}
            >
              {/* Card header */}
              <p className="mb-1 text-xs font-medium uppercase tracking-[0.14em] text-[var(--ink-on-dark-muted)]">
                {eyebrow}
              </p>
              <h3
                className="mb-8 font-display font-bold text-white leading-tight"
                style={{ fontSize: 'clamp(1.25rem, 2.5vw, 1.75rem)' }}
              >
                {title}
              </h3>

              {/* Skill chips */}
              <div className="flex flex-wrap gap-2.5">
                {skills.map((skill, chipIdx) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, y: 12 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{
                      duration: 0.4,
                      delay: 0.25 + domainIdx * 0.12 + chipIdx * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="cursor-default rounded-full border px-4 py-2 text-sm font-medium text-white transition-all duration-200 hover:bg-white/15 hover:rotate-[2deg]"
                    style={{
                      background: 'rgba(255,255,255,0.06)',
                      borderColor: 'rgba(255,255,255,0.12)',
                      backdropFilter: 'blur(12px)',
                    }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
