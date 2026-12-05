import {
  Building2,
  Handshake,
  KeyRound,
  Lightbulb,
  TrendingUp,
  Compass,
  Users,
  BadgeCheck,
  ShieldCheck,
  Star,
  MessageCircle,
} from 'lucide-react';

// Order follows the brief: Home, About Us, Properties, Our Services, Testimonials, Contact
export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Properties', href: '#properties' },
  { label: 'Our Services', href: '#services' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

export const SERVICES = [
  {
    title: 'Property Sales',
    icon: Building2,
    description:
      'Talk to our team about properties available for sale and get clear guidance through each step of buying.',
  },
  {
    title: 'Property Acquisition',
    icon: Handshake,
    description:
      'Tell us what you are looking for and we will help you search for a suitable property and move forward with confidence.',
  },
  {
    title: 'Property Rentals and Leasing',
    icon: KeyRound,
    description:
      'Ask about homes and spaces for rent or lease, and get help with the practical next steps.',
  },
  {
    title: 'Real Estate Consultation',
    icon: Lightbulb,
    description:
      'Not sure where to start? Speak with an agent about your options before you commit to anything.',
  },
  {
    title: 'Property Investment Assistance',
    icon: TrendingUp,
    description:
      'Explore real estate opportunities with an agent who will listen to your goals and budget first.',
  },
  {
    title: 'Real Estate Advisory',
    icon: Compass,
    description:
      'Get straightforward advice on property decisions so you understand what each choice involves.',
  },
];

export const REASONS = [
  {
    title: 'Client-focused approach',
    icon: Users,
    text: 'Your goals, budget and timeline lead the conversation, so the options we discuss actually fit you.',
  },
  {
    title: 'Professional assistance',
    icon: BadgeCheck,
    text: 'Courteous, organised support from your first inquiry to the moment you make a decision.',
  },
  {
    title: 'Trust and transparency',
    icon: ShieldCheck,
    text: 'You get clear information about what is available and what each next step involves.',
  },
  {
    title: 'Commitment to customer satisfaction',
    icon: Star,
    text: 'Our tagline is a working principle: your comfort comes first in how we deal with every client.',
  },
  {
    title: 'Convenient communication',
    icon: MessageCircle,
    text: 'Message us on WhatsApp, call, or send the inquiry form. Use whichever way is easiest for you.',
  },
];

// Exactly as supplied. Do not add reviews that were not written by real customers.
export const REVIEWS = [
  { name: 'Prisca Asilonu', text: 'Strong real estate company. I love their services.' },
  { name: 'Nnamdi Ume', text: "They're good." },
  { name: 'dj xtombeat', text: 'Extremely serious business man.' },
];

export const PROPERTY_TYPES = [
  'Land',
  'Residential house',
  'Apartment or flat',
  'Commercial property',
  'Rental or lease',
  'Investment opportunity',
  'Not sure yet',
];
