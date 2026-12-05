import { MessageCircle, Phone } from 'lucide-react';
import { SITE, MESSAGES, waLink } from '../config/site.js';
import { REASONS } from '../data/content.js';
import { Section, SectionHeading, btn } from './ui.jsx';

export default function WhyUs() {
  return (
    <Section id="why-us" className="relative overflow-hidden bg-navy-900">
      <div
        className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-gold-500/10 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading id="why-us" title="WHY CHOOSE VALVINDO?">
            Buying, renting or investing in property is a big decision. We keep the process clear and the
            communication easy.
          </SectionHeading>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={waLink(MESSAGES.general)} target="_blank" rel="noopener noreferrer" className={btn('gold')}>
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Talk to our agent
            </a>
            <a href={`tel:+${SITE.phoneIntl}`} className={btn('outline')}>
              <Phone className="h-4 w-4" aria-hidden="true" />
              {SITE.phoneDisplay}
            </a>
          </div>
        </div>

        <ul className="divide-y divide-white/10 border-y border-white/10">
          {REASONS.map(({ title, text, icon: Icon }) => (
            <li key={title} className="flex gap-5 py-7">
              <span className="flex h-12 w-12 flex-none items-center justify-center rounded-full border border-gold-500/40 text-gold-300">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-lg font-semibold text-white">{title}</h3>
                <p className="mt-2 leading-relaxed text-mist">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
