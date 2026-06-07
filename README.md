# Shaik Suhaib Ahmed — Portfolio Website

A premium, conversion-focused personal portfolio for a full-stack web developer. Built with Next.js 16, TypeScript, Tailwind CSS 4, and Framer Motion.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Replace the Portrait Photo

1. Drop your photo into `public/images/`
2. Rename it to `suhaib-portrait.webp` (or update the `src` in `components/sections/Hero.tsx` and `components/sections/About.tsx`)
3. For best results: use a portrait-oriented image (taller than wide) with the face in the upper half

## Add a New Service

Edit `content/services.ts` — add an object to the `services` array:

```ts
{
  id: 'unique-id',
  icon: '🚀',
  title: 'Service Name',
  subtitle: 'Short description.',
  chips: ['Feature 1', 'Feature 2'],
  bestFor: ['Audience 1', 'Audience 2'],   // optional
  variant: 'light',  // 'light' | 'blue'
}
```

No JSX changes needed. The grid reflows automatically.

## Add a New Testimonial

Edit `content/testimonials.ts` — add an object:

```ts
{
  quote: "Client's exact words.",
  name: "Full Name",
  role: "Founder",
  company: "Company Name, City",
  initials: "FN",
  accent: "#4F5BFE",  // circle background color
}
```

## Environment Variables

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

| Variable | Required | Description |
|----------|----------|-------------|
| `RESEND_API_KEY` | Optional | Enables email delivery via [Resend](https://resend.com). Without it, form submissions are logged to the server console. |
| `CONTACT_EMAIL` | Optional | Override the recipient email (default: `webdevopsuhaib@gmail.com`) |

## Deploy to Vercel

1. Push this repo to GitHub
2. Import the repo on [vercel.com/new](https://vercel.com/new)
3. Set environment variables in the Vercel dashboard
4. Deploy — zero config required

After deploying, update `metadataBase` in `app/layout.tsx` with your real domain.

## Project Structure

```
app/              # Next.js App Router pages + API routes
components/
  layout/         # Navbar, Footer
  sections/       # Hero, About, Skills, Services, Testimonials, Contact
  ui/             # Reusable UI: PillButton, SocialLinks, SectionEyebrow
  motion/         # FadeIn (scroll reveal), Counter (animated numbers)
content/          # Pure TS data: services.ts, testimonials.ts, skills.ts
lib/              # utils.ts (cn helper)
public/images/    # suhaib-portrait.webp + og-image.png (add manually)
```

## Contact Details (hardcoded)

Update these in `components/layout/Footer.tsx` and `components/sections/Contact.tsx` if they change:

- Phone: +91 73306 80040
- Email: webdevopsuhaib@gmail.com
- GitHub: https://github.com/shaiksuhaib2020
- LinkedIn: https://www.linkedin.com/in/shaik-suhaib-3a95a0376
- Instagram: https://www.instagram.com/suhaib_webdev
