'use client';

import { useState, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import emailjs from '@emailjs/browser';
import { motion, useInView } from 'framer-motion';
import { Phone, Mail, MessageCircle, CheckCircle, AlertCircle, ArrowRight } from 'lucide-react';
import { SectionEyebrow } from '@/components/ui/SectionEyebrow';
import { SocialLinks } from '@/components/ui/SocialLinks';
import { cn } from '@/lib/utils';

const schema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  business: z.string().optional(),
  projectType: z.enum(['Website', 'Landing Page', 'Booking System', 'E-Commerce', 'Custom System', 'Other']).refine((v) => v.length > 0, { message: 'Please select a project type' }),
  message: z.string().min(20, 'Please write at least 20 characters'),
  honeypot: z.string().max(0, 'Bot detected').optional(),
});

type FormData = z.infer<typeof schema>;

const PROJECT_TYPES = ['Website', 'Landing Page', 'Booking System', 'E-Commerce', 'Custom System', 'Other'] as const;

const inputBase =
  'w-full rounded-[12px] border px-4 py-3.5 text-sm text-[var(--ink-primary)] bg-[var(--bg-primary)] transition-all duration-200 outline-none focus:border-[var(--brand-blue)] focus:ring-2 focus:ring-[var(--brand-blue)]/20 placeholder:text-[var(--ink-muted)]';

export function Contact() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.15 });

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    if (data.honeypot) return;
    setStatus('loading');

    try {
      await emailjs.send(
        'service_n7r9ide',
        'template_w010c76',
        {
          name: data.name,
          email: data.email,
          business_name: data.business || 'Not provided',
          project_type: data.projectType,
          message: data.message,
        },
        'V5lUFKxkZW7Qkq5ku'
      );

      setStatus('success');
      reset();
    } catch {
      setStatus('error');
      setErrorMessage('Something went wrong. Please email me directly.');
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      style={{
        backgroundColor: 'var(--bg-primary)',
        padding: 'clamp(5rem, 10vw, 8rem) 0',
      }}
    >
      <div className="mx-auto max-w-[1280px] px-[clamp(1.25rem,4vw,2.5rem)]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">

          {/* Left — contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-8"
          >
            <div>
              <SectionEyebrow>Let&apos;s Talk</SectionEyebrow>
              <h2
                className="mt-4 font-display font-bold text-[var(--ink-primary)] leading-[1.05] tracking-[-0.03em] heading-section"
              >
                Let&apos;s build something your business deserves.
              </h2>
              <p className="mt-4 text-[var(--ink-secondary)] leading-relaxed">
                Have a project in mind? Fill out the form or reach out directly — I reply within 24 hours.
              </p>
            </div>

            {/* Contact details */}
            <div className="flex flex-col gap-4">
              <a
                href="tel:+917330680040"
                className="inline-flex items-center gap-3 text-base text-[var(--ink-secondary)] transition-colors hover:text-[var(--brand-blue)] group"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--brand-blue)]/10 text-[var(--brand-blue)] transition-colors group-hover:bg-[var(--brand-blue)] group-hover:text-white">
                  <Phone size={16} />
                </span>
                +91 73306 80040
              </a>
              <a
                href="mailto:webdevopsuhaib@gmail.com"
                className="inline-flex items-center gap-3 text-base text-[var(--ink-secondary)] transition-colors hover:text-[var(--brand-blue)] group"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--brand-blue)]/10 text-[var(--brand-blue)] transition-colors group-hover:bg-[var(--brand-blue)] group-hover:text-white">
                  <Mail size={16} />
                </span>
                webdevopsuhaib@gmail.com
              </a>
            </div>

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/917330680040"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-full px-6 py-3.5 font-display font-medium text-white transition-all duration-300 hover:shadow-[0_8px_32px_rgba(37,211,102,0.4)] hover:scale-[1.02] self-start"
              style={{ backgroundColor: '#25D366' }}
            >
              <MessageCircle size={18} />
              Chat on WhatsApp
            </a>

            {/* Social links */}
            <SocialLinks variant="contact" />
          </motion.div>

          {/* Right — form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            {status === 'success' ? (
              <div className="flex flex-col items-center justify-center text-center rounded-[28px] bg-white p-12 gap-5" style={{ boxShadow: 'var(--shadow-card)', minHeight: '400px' }}>
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                  <CheckCircle size={32} className="text-green-600" />
                </div>
                <h3 className="font-display font-bold text-[var(--ink-primary)] text-xl">Message Sent!</h3>
                <p className="text-[var(--ink-secondary)] max-w-[280px]">
                  ✓ I&apos;ll reply within 24 hours.
                </p>
                <button
                  onClick={() => setStatus('idle')}
                  className="mt-2 text-sm text-[var(--brand-blue)] underline underline-offset-2"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="rounded-[28px] bg-white p-8 flex flex-col gap-5"
                style={{ boxShadow: 'var(--shadow-card)' }}
                noValidate
              >
                {/* Honeypot (hidden) */}
                <input
                  {...register('honeypot')}
                  type="text"
                  aria-hidden="true"
                  tabIndex={-1}
                  className="absolute opacity-0 h-0 w-0 pointer-events-none"
                  autoComplete="off"
                />

                {/* Name */}
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-[var(--ink-secondary)] mb-1.5">
                    Your Name <span className="text-[var(--brand-blue)]">*</span>
                  </label>
                  <input
                    {...register('name')}
                    id="name"
                    type="text"
                    placeholder="Priya Sharma"
                    className={cn(inputBase, errors.name && 'border-red-400')}
                    style={{ borderColor: errors.name ? undefined : 'var(--border-subtle)' }}
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-[var(--ink-secondary)] mb-1.5">
                    Email Address <span className="text-[var(--brand-blue)]">*</span>
                  </label>
                  <input
                    {...register('email')}
                    id="email"
                    type="email"
                    placeholder="priya@yourbusiness.in"
                    className={cn(inputBase, errors.email && 'border-red-400')}
                    style={{ borderColor: errors.email ? undefined : 'var(--border-subtle)' }}
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>
                  )}
                </div>

                {/* Business name (optional) */}
                <div>
                  <label htmlFor="business" className="block text-sm font-medium text-[var(--ink-secondary)] mb-1.5">
                    Business Name <span className="text-[var(--ink-muted)] text-xs font-normal">(optional)</span>
                  </label>
                  <input
                    {...register('business')}
                    id="business"
                    type="text"
                    placeholder="Your Clinic / School / Shop"
                    className={inputBase}
                    style={{ borderColor: 'var(--border-subtle)' }}
                  />
                </div>

                {/* Project type */}
                <div>
                  <label htmlFor="projectType" className="block text-sm font-medium text-[var(--ink-secondary)] mb-1.5">
                    Project Type <span className="text-[var(--brand-blue)]">*</span>
                  </label>
                  <select
                    {...register('projectType')}
                    id="projectType"
                    className={cn(inputBase, 'cursor-pointer', errors.projectType && 'border-red-400')}
                    style={{ borderColor: errors.projectType ? undefined : 'var(--border-subtle)' }}
                    defaultValue=""
                  >
                    <option value="" disabled>Select a project type</option>
                    {PROJECT_TYPES.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                  {errors.projectType && (
                    <p className="mt-1 text-xs text-red-500">{errors.projectType.message}</p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-[var(--ink-secondary)] mb-1.5">
                    Tell me about your project <span className="text-[var(--brand-blue)]">*</span>
                  </label>
                  <textarea
                    {...register('message')}
                    id="message"
                    rows={4}
                    placeholder="Describe what you're looking to build, your timeline, and any specific requirements..."
                    className={cn(inputBase, 'resize-none', errors.message && 'border-red-400')}
                    style={{ borderColor: errors.message ? undefined : 'var(--border-subtle)' }}
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-red-500">{errors.message.message}</p>
                  )}
                </div>

                {/* Error state */}
                {status === 'error' && (
                  <div className="flex items-center gap-2 rounded-[12px] bg-red-50 px-4 py-3 text-sm text-red-600">
                    <AlertCircle size={16} />
                    <span>
                      {errorMessage}{' '}
                      <a href="mailto:webdevopsuhaib@gmail.com" className="underline">
                        Email me directly
                      </a>
                    </span>
                  </div>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="inline-flex items-center justify-between rounded-full bg-[var(--ink-primary)] pl-6 pr-2 py-2 font-display font-medium text-white transition-all duration-300 hover:bg-[#1a1a1a] disabled:opacity-50 disabled:cursor-not-allowed group mt-2"
                >
                  <span>{status === 'loading' ? 'Sending…' : 'Send Message'}</span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[var(--ink-primary)] transition-transform duration-300 group-hover:translate-x-0.5">
                    <ArrowRight size={15} strokeWidth={2.5} />
                  </span>
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
