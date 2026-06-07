import type { Metadata } from 'next';
import './globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

export const metadata: Metadata = {
  metadataBase: new URL('https://shaiksuhaib.dev'),
  title: {
    default: 'Shaik Suhaib Ahmed — Web Developer | Modern Websites & Custom Systems',
    template: '%s | Shaik Suhaib Ahmed',
  },
  description:
    'Web developer in India building fast, modern websites, landing pages, booking systems, and custom web apps for businesses ready to grow.',
  keywords: [
    'web developer India',
    'full stack developer',
    'React developer',
    'Next.js developer',
    'business website developer',
    'landing page developer',
    'appointment booking system',
    'custom web applications',
    'Shaik Suhaib',
  ],
  authors: [{ name: 'Shaik Suhaib Ahmed' }],
  creator: 'Shaik Suhaib Ahmed',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://shaiksuhaib.dev',
    title: 'Shaik Suhaib Ahmed — Web Developer',
    description:
      'I help businesses build fast, gain trust, and generate leads through modern, premium websites and custom systems.',
    siteName: 'Shaik Suhaib Ahmed',
    images: [
      {
        url: '/images/og-image.webp',
        width: 1200,
        height: 630,
        alt: 'Shaik Suhaib Ahmed — Web Developer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Shaik Suhaib Ahmed — Web Developer',
    description:
      'Modern websites, landing pages, and custom systems for growing businesses.',
    images: ['/images/og-image.webp'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
    },
  },
  alternates: {
    canonical: 'https://shaiksuhaib.dev',
  },
};

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Shaik Suhaib Ahmed',
  jobTitle: 'Web Developer',
  url: 'https://shaiksuhaib.dev',
  email: 'webdevopsuhaib@gmail.com',
  telephone: '+917330680040',
  sameAs: [
    'https://github.com/shaiksuhaib2020',
    'https://www.linkedin.com/in/shaik-suhaib-3a95a0376',
    'https://www.instagram.com/suhaib_webdev',
  ],
  knowsAbout: [
    'React.js',
    'Node.js',
    'Next.js',
    'TypeScript',
    'Web Development',
    'Full Stack Development',
  ],
};

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'Shaik Suhaib Ahmed — Web Development Services',
  areaServed: 'India',
  serviceType: [
    'Website Development',
    'Landing Page Development',
    'E-Commerce Development',
    'Custom Web Applications',
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="h-full">
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
        />
      </head>
      <body className="flex min-h-full flex-col antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
