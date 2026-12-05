import { Mail, MapPin, Phone } from 'lucide-react';
import { SITE } from '../config/site.js';
import { NAV_LINKS, SERVICES } from '../data/content.js';

const ICONS = {
  facebook: (
    <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.6-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8v3h2.7V21h2.8z" />
  ),
  tiktok: (
    <path d="M16.6 3h-3v11.6a2.4 2.4 0 1 1-2.4-2.4c.2 0 .4 0 .6.1V9.2a5.4 5.4 0 1 0 4.8 5.4V9a6.7 6.7 0 0 0 3.9 1.3V7.3A3.9 3.9 0 0 1 16.6 3z" />
  ),
};

function Social({ item }) {
  const inner = (
    <>
      <span className="flex h-10 w-10 flex-none items-center justify-center rounded-full border border-gold-500/40 text-gold-300">
        <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
          {ICONS[item.id]}
        </svg>
      </span>
      <span>
        <span className="block text-sm font-semibold text-white">{item.platform}</span>
        <span className="block text-sm text-mist">{item.label}</span>
      </span>
    </>
  );

  return item.url ? (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-3 transition hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300"
    >
      {inner}
    </a>
  ) : (
    <div className="flex items-center gap-3">{inner}</div>
  );
}

const heading = 'font-display text-base font-semibold tracking-wide text-gold-100';
const link = 'text-sm text-mist transition hover:text-gold-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300';

export default function Footer() {
  return (
    <footer className="border-t border-gold-500/20 bg-[#070708]">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1fr_1.2fr] lg:px-8">
        <div>
          <img
            src={SITE.logo}
            width={SITE.logoSize.width}
            height={SITE.logoSize.height}
            loading="lazy"
            alt="VALVINDO Real Estate Agency logo"
            className="h-28 w-auto rounded-xl"
          />
          <p className="mt-5 font-display text-lg font-semibold tracking-wide text-white">{SITE.name}</p>
          <p className="mt-2 text-sm tracking-wider text-gold-300">{SITE.tagline}</p>
        </div>

        <nav aria-label="Quick links">
          <h2 className={heading}>Quick Links</h2>
          <ul className="mt-5 space-y-3">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className={link}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className={heading}>Services</h2>
          <ul className="mt-5 space-y-3">
            {SERVICES.map((s) => (
              <li key={s.title}>
                <a href="#services" className={link}>
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className={heading}>Contact</h2>
          <ul className="mt-5 space-y-4 text-sm text-mist">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 flex-none text-gold-300" aria-hidden="true" />
              <span>{SITE.addressLine}</span>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-4 w-4 flex-none text-gold-300" aria-hidden="true" />
              <a href={`tel:+${SITE.phoneIntl}`} className={link}>
                {SITE.phoneDisplay}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-4 w-4 flex-none text-gold-300" aria-hidden="true" />
              <a href={`mailto:${SITE.email}`} className={`${link} break-all`}>
                {SITE.email}
              </a>
            </li>
          </ul>
          <div className="mt-6 space-y-4">
            {SITE.social.map((item) => (
              <Social key={item.id} item={item} />
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-sm text-mist sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <p>
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
          <p>{SITE.registration}</p>
        </div>
      </div>
    </footer>
  );
}
