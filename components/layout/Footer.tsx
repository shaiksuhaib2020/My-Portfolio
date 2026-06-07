import { SocialLinks } from '@/components/ui/SocialLinks';
import { Phone, Mail } from 'lucide-react';

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  return (
    <footer style={{ backgroundColor: 'var(--bg-deep)' }} className="text-[var(--ink-on-dark)]">
      <div className="mx-auto max-w-[1280px] px-[clamp(1.25rem,4vw,2.5rem)] pt-16 pb-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-[var(--brand-blue)] font-display text-xl font-extrabold text-white select-none">
              S.
            </div>
            <p className="text-sm leading-relaxed text-[var(--ink-on-dark-muted)] max-w-[240px]">
              Built to perform.<br />Designed to convert.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <p className="mb-5 text-xs font-medium uppercase tracking-[0.12em] text-[var(--ink-on-dark-muted)]">
              Quick Links
            </p>
            <ul className="flex flex-col gap-3">
              {QUICK_LINKS.map(({ label, href }) => (
                <li key={href}>
                  <a
                    href={href}
                    className="text-sm text-[var(--ink-on-dark-muted)] transition-colors hover:text-white"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="mb-5 text-xs font-medium uppercase tracking-[0.12em] text-[var(--ink-on-dark-muted)]">
              Contact
            </p>
            <div className="flex flex-col gap-3 mb-6">
              <a
                href="tel:+917330680040"
                className="inline-flex items-center gap-2.5 text-sm text-[var(--ink-on-dark-muted)] transition-colors hover:text-white group"
              >
                <Phone size={14} className="text-[var(--brand-blue-soft)] group-hover:text-[var(--brand-blue)]" />
                +91 73306 80040
              </a>
              <a
                href="mailto:webdevopsuhaib@gmail.com"
                className="inline-flex items-center gap-2.5 text-sm text-[var(--ink-on-dark-muted)] transition-colors hover:text-white group"
              >
                <Mail size={14} className="text-[var(--brand-blue-soft)] group-hover:text-[var(--brand-blue)]" />
                webdevopsuhaib@gmail.com
              </a>
            </div>
            <SocialLinks variant="footer" />
          </div>
        </div>

        {/* Bottom strip */}
        <div className="mt-12 border-t border-white/10 pt-6 text-center">
          <p className="text-xs text-[var(--ink-on-dark-muted)]">
            © 2025 Shaik Suhaib Ahmed. Crafted in India.
          </p>
        </div>
      </div>
    </footer>
  );
}
