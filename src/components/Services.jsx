import { MessageCircle } from 'lucide-react';
import { MESSAGES, waLink } from '../config/site.js';
import { SERVICES } from '../data/content.js';
import { Section, SectionHeading } from './ui.jsx';

export default function Services() {
  return (
    <Section id="services" className="bg-navy-950">
      <SectionHeading id="services" title="OUR SERVICES">
        Buying, renting, leasing or investing: tell us what you need and our team will reply on WhatsApp.
      </SectionHeading>

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map(({ title, description, icon: Icon }) => (
          <article
            key={title}
            className="flex flex-col rounded-2xl border border-white/10 bg-gradient-to-b from-navy-800 to-navy-900 p-7 transition-colors hover:border-gold-500/50"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-gold-500/40 text-gold-300">
              <Icon className="h-6 w-6" aria-hidden="true" />
            </span>
            <h3 className="mt-6 text-xl font-semibold text-white">{title}</h3>
            <p className="mt-3 leading-relaxed text-mist">{description}</p>
            <a
              href={waLink(MESSAGES.service(title))}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-gold-300 transition hover:text-gold-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Inquire about this service
            </a>
          </article>
        ))}
      </div>
    </Section>
  );
}
