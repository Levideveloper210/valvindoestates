import { ExternalLink, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { SITE, MAP_DIRECTIONS_URL, MAP_EMBED_URL, MESSAGES, waLink } from '../config/site.js';
import { Section, SectionHeading, btn } from './ui.jsx';
import ContactForm from './ContactForm.jsx';

const linkClass =
  'text-white transition hover:text-gold-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300';

export default function Contact() {
  return (
    <Section id="contact" className="bg-navy-950">
      <SectionHeading id="contact" title="CONTACT VALVINDO">
        The quickest way to reach us is WhatsApp. You can also call, email, visit our office or send the form.
      </SectionHeading>

      <div className="mt-14 grid gap-10 lg:grid-cols-2">
        <div>
          <p className="font-display text-xl font-semibold tracking-wide text-gold-100">{SITE.name}</p>
          <ul className="mt-6 space-y-6">
            <li className="flex gap-4">
              <MapPin className="mt-1 h-5 w-5 flex-none text-gold-300" aria-hidden="true" />
              <address className="not-italic leading-relaxed text-white">
                {SITE.address.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
            </li>
            <li className="flex gap-4">
              <Phone className="mt-1 h-5 w-5 flex-none text-gold-300" aria-hidden="true" />
              <a href={`tel:+${SITE.phoneIntl}`} className={linkClass}>
                {SITE.phoneDisplay}
              </a>
            </li>
            <li className="flex gap-4">
              <Mail className="mt-1 h-5 w-5 flex-none text-gold-300" aria-hidden="true" />
              <a href={`mailto:${SITE.email}`} className={`${linkClass} break-all`}>
                {SITE.email}
              </a>
            </li>
          </ul>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={waLink(MESSAGES.general)} target="_blank" rel="noopener noreferrer" className={btn('gold')}>
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Chat on WhatsApp
            </a>
            <a href={MAP_DIRECTIONS_URL} target="_blank" rel="noopener noreferrer" className={btn('outline')}>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              Get directions
            </a>
          </div>

          <div className="mt-8 overflow-hidden rounded-2xl border border-white/10">
            <iframe
              title="Map showing VALVINDO REAL ESTATE AGENCY, 59 Ekwema Crescent, Ikenegbu, Owerri"
              src={MAP_EMBED_URL}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="h-72 w-full border-0"
            />
          </div>
        </div>

        <ContactForm />
      </div>
    </Section>
  );
}
