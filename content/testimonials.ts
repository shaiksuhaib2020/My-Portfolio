export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
  initials: string;
  accent: string;
};

export const testimonials: Testimonial[] = [
  {
    quote: "Suhaib built our appointment booking system in three weeks. We used to lose patients to missed calls — now bookings come in even at night. Our front-desk workload is down by half.",
    name: "Dr. Priya Menon",
    role: "Founder",
    company: "Anvaya Therapy Centre, Bengaluru",
    initials: "PM",
    accent: "#4F5BFE",
  },
  {
    quote: "Our old school website looked like it was from 2010. Suhaib rebuilt it with proper admission forms and a parent portal. Enquiries from the website have doubled this semester.",
    name: "Vikram Joshi",
    role: "Director",
    company: "Sunrise International School, Hyderabad",
    initials: "VJ",
    accent: "#0B1A4A",
  },
  {
    quote: "He understood our restaurant business, not just code. The menu loads fast, WhatsApp orders go straight to our phone, and Google reviews started coming in once people could actually find us online.",
    name: "Anjali Krishnan",
    role: "Owner",
    company: "Spice Route Family Restaurant, Kochi",
    initials: "AK",
    accent: "#4F5BFE",
  },
  {
    quote: "I needed an inventory dashboard for my boutique. Suhaib delivered something simpler and faster than the SaaS tools I was paying for monthly. Clean work, fair pricing, no nonsense.",
    name: "Rohit Sharma",
    role: "Owner",
    company: "Aaina Boutique, Pune",
    initials: "RS",
    accent: "#0B1A4A",
  },
  {
    quote: "Our landing page went live in five days for the product launch. Conversion rate on the campaign was 7.2% — higher than anything we'd run before. Worth every rupee.",
    name: "Arvind Reddy",
    role: "Co-Founder",
    company: "FreshFarm Direct, Chennai",
    initials: "AR",
    accent: "#4F5BFE",
  },
];
