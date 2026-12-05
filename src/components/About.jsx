import { CheckCircle2 } from 'lucide-react';
import { SITE } from '../config/site.js';
import { Section, SectionHeading } from './ui.jsx';

const HIGHLIGHTS = [
  ['Customer satisfaction', 'We measure a good result by how comfortable you feel with the outcome.'],
  ['Professional service', 'Courteous, organised and responsive from the first message.'],
  ['Trust and transparency', 'Straight answers about what is available and what happens next.'],
  ['Real estate opportunities', 'Options for buyers, renters, tenants and investors.'],
  ['Client-focused assistance', 'Support shaped around your goals, budget and timeline.'],
];

export default function About() {
  return (
    <Section id="about" className="bg-ink">
      <div className="grid items-center gap-16 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="relative mx-auto w-full max-w-md lg:mx-0">
          <div className="absolute -left-4 -top-4 h-full w-full rounded-3xl border border-gold-500/30" aria-hidden="true" />
          <img
            src={SITE.logo}
            width={SITE.logoSize.width}
            height={SITE.logoSize.height}
            loading="lazy"
            alt="VALVINDO Real Estate logo with the line: your comfort is our priority"
            className="relative w-full rounded-3xl border border-gold-500/20 shadow-2xl shadow-black/50"
          />
          <p className="absolute -bottom-5 right-5 rounded-full border border-gold-500/40 bg-navy-900 px-5 py-2 text-sm font-semibold text-gold-100">
            {SITE.registration}
          </p>
        </div>

        <div>
          <SectionHeading id="about" title="YOUR TRUSTED REAL ESTATE PARTNER" />
          <div className="mt-6 space-y-4 text-base leading-relaxed sm:text-lg">
            <p>
              VALVINDO Real Estate Agency helps people explore property opportunities from our office in Ikenegbu,
              Owerri. Whether you want to buy, rent, lease or invest, our team listens first and guides you step by step.
            </p>
            <p>
              Our name carries a simple promise: your comfort is our priority. That means clear communication, honest
              answers and a service built around what you need.
            </p>
          </div>

          <ul className="mt-9 space-y-5">
            {HIGHLIGHTS.map(([title, text]) => (
              <li key={title} className="flex gap-4">
                <CheckCircle2 className="mt-0.5 h-6 w-6 flex-none text-gold-300" aria-hidden="true" />
                <p>
                  <span className="block font-semibold text-white">{title}</span>
                  <span className="text-mist">{text}</span>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
