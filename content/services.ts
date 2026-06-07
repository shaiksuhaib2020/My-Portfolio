export type ServiceCard = {
  id: string;
  icon: string;
  title: string;
  subtitle: string;
  chips: string[];
  bestFor?: string[];
  variant: 'light' | 'blue' | 'cta';
};

export const services: ServiceCard[] = [
  {
    id: 'business-website',
    icon: '🌐',
    title: 'Business Website Development',
    subtitle: 'Professional websites that convert visitors into customers.',
    chips: ['Responsive', 'Mobile-Optimized', 'Contact Forms', 'WhatsApp Integration', 'Google Maps', 'Fast Loading', 'SEO-Ready', 'Domain & Hosting Support'],
    bestFor: ['Schools', 'Clinics', 'Therapy Centers', 'Restaurants', 'Local Businesses', 'Startups'],
    variant: 'light',
  },
  {
    id: 'landing-page',
    icon: '🎯',
    title: 'Landing Page Development',
    subtitle: 'High-converting pages for campaigns, launches, and lead generation.',
    chips: ['Conversion-Focused Design', 'Lead Capture', 'CTA Optimization', 'Analytics', 'Mobile Optimization'],
    bestFor: ['Ad Campaigns', 'New Businesses', 'Product Launches'],
    variant: 'blue',
  },
  {
    id: 'booking-system',
    icon: '📅',
    title: 'Appointment & Booking Systems',
    subtitle: "Let customers book online — no more phone-call chaos.",
    chips: ['Scheduling', 'Calendar Integration', 'Automated Confirmations', 'Admin Dashboard', 'Customer Management'],
    bestFor: ['Clinics', 'Therapy Centers', 'Salons', 'Consultants'],
    variant: 'light',
  },
  {
    id: 'management-systems',
    icon: '🧾',
    title: 'Custom Management Systems',
    subtitle: 'Web applications that automate operations and reduce manual work.',
    chips: ['Queue Management', 'Student Management', 'Employee Management', 'Inventory', 'Attendance', 'Internal Dashboards'],
    variant: 'blue',
  },
  {
    id: 'ecommerce',
    icon: '🛒',
    title: 'E-Commerce Development',
    subtitle: 'Online stores that sell and accept payments end-to-end.',
    chips: ['Product Catalog', 'Shopping Cart', 'Payment Gateway', 'Order Management', 'Customer Accounts', 'Inventory Tracking'],
    bestFor: ['Retail Stores', 'Fashion Brands', 'Local Shops'],
    variant: 'light',
  },
  {
    id: 'dashboards',
    icon: '📊',
    title: 'Admin Dashboards',
    subtitle: 'Custom dashboards for monitoring performance and managing operations.',
    chips: ['Analytics', 'Reporting', 'User Management', 'Real-Time Visualization', 'Custom Metrics'],
    variant: 'blue',
  },
  {
    id: 'api-integration',
    icon: '🔗',
    title: 'API Integration',
    subtitle: 'Connect your site to the tools your business already uses.',
    chips: ['Payment Gateways', 'WhatsApp', 'Email Services', 'CRM', 'SMS', 'Google Services'],
    variant: 'light',
  },
  {
    id: 'performance',
    icon: '⚡',
    title: 'Performance Optimization',
    subtitle: 'Speed up existing sites — better UX, better Google rankings.',
    chips: ['Faster Loads', 'Image Optimization', 'Code Splitting', 'Core Web Vitals', 'Mobile Performance'],
    variant: 'blue',
  },
  {
    id: 'maintenance',
    icon: '🔒',
    title: 'Maintenance & Support',
    subtitle: 'Ongoing care after launch — so you can focus on running your business.',
    chips: ['Bug Fixes', 'Feature Updates', 'Security Monitoring', 'Performance Checks', 'Content Updates'],
    variant: 'light',
  },
];
