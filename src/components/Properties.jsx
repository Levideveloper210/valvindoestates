import { useCallback, useEffect, useState } from 'react';
import { MapPin, MessageCircle, Phone, X } from 'lucide-react';
import { SITE, MESSAGES, waLink } from '../config/site.js';
import { PROPERTIES } from '../data/properties.js';
import { Section, SectionHeading, btn } from './ui.jsx';
import PropertyImage from './PropertyImage.jsx';

function PropertyCard({ property, onView }) {
  const { title, location, type, price, description, image, sample } = property;
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-navy-900">
      <div className="relative aspect-[4/3] overflow-hidden">
        <PropertyImage src={image} alt={title} className="h-full w-full" />
        {sample && (
          <span className="absolute left-3 top-3 rounded-full bg-ink/85 px-3 py-1 text-xs font-semibold text-gold-100 ring-1 ring-gold-500/50">
            Sample listing
          </span>
        )}
        <span className="absolute bottom-3 left-3 rounded-full bg-gold-gradient px-3 py-1 text-xs font-semibold text-ink">
          {type}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-semibold text-white">{title}</h3>
        <p className="mt-2 flex items-center gap-1.5 text-sm text-mist">
          <MapPin className="h-4 w-4 text-gold-300" aria-hidden="true" />
          {location}
        </p>
        <p className="mt-4 font-display text-lg text-gold-300">{price}</p>
        <p className="mt-3 text-sm leading-relaxed text-mist">{description}</p>
        <div className="mt-auto flex flex-wrap gap-3 pt-6">
          <button type="button" onClick={() => onView(property)} className={`${btn('outline', 'sm')} min-w-[9rem] flex-1`}>
            View Details
          </button>
          <a
            href={waLink(MESSAGES.property(title))}
            target="_blank"
            rel="noopener noreferrer"
            className={`${btn('gold', 'sm')} min-w-[9rem] flex-1`}
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            WhatsApp Inquiry
          </a>
        </div>
      </div>
    </article>
  );
}

function PropertyModal({ property, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  const { title, location, type, price, description, image, sample } = property;

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center bg-black/80 sm:items-center sm:p-6" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="property-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl border border-gold-500/30 bg-navy-900 sm:rounded-3xl"
      >
        <button
          type="button"
          autoFocus
          onClick={onClose}
          aria-label="Close property details"
          className="absolute right-3 top-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-ink/80 text-white transition hover:text-gold-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
        <div className="aspect-[16/9] overflow-hidden">
          <PropertyImage src={image} alt={title} className="h-full w-full" />
        </div>
        <div className="p-6 sm:p-8">
          {sample && <p className="mb-3 text-sm font-semibold text-gold-100">Sample listing: not a real VALVINDO property</p>}
          <h3 id="property-modal-title" className="text-2xl font-semibold text-white">{title}</h3>
          <dl className="mt-5 grid gap-4 sm:grid-cols-3">
            {[['Type', type], ['Location', location], ['Price', price]].map(([k, v]) => (
              <div key={k}>
                <dt className="text-xs text-mist">{k}</dt>
                <dd className="mt-1 font-semibold text-white">{v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 leading-relaxed text-mist">{description}</p>
          <p className="mt-3 text-sm text-mist">
            Size, documents, availability and viewing arrangements are shared by our agent when you inquire.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a href={waLink(MESSAGES.property(title))} target="_blank" rel="noopener noreferrer" className={btn('gold')}>
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp Inquiry
            </a>
            <a href={`tel:+${SITE.phoneIntl}`} className={btn('outline')}>
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call {SITE.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Properties() {
  const [selected, setSelected] = useState(null);
  const closeModal = useCallback(() => setSelected(null), []);
  const hasSamples = PROPERTIES.some((p) => p.sample);

  return (
    <Section id="properties" className="bg-ink">
      <SectionHeading id="properties" title="FEATURED PROPERTIES">
        Browse the showcase, then message our agent about anything that interests you or about what is available right now.
      </SectionHeading>

      {hasSamples && (
        <div className="mt-10 flex flex-col gap-4 rounded-2xl border border-gold-500/30 bg-navy-900/60 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <p className="max-w-3xl text-sm leading-relaxed text-white/90 sm:text-base">
            <span className="font-semibold text-gold-100">These are sample cards.</span> They show how our listings will
            look and are not real VALVINDO properties. Contact us for currently available properties.
          </p>
          <a href={waLink(MESSAGES.listings)} target="_blank" rel="noopener noreferrer" className={`${btn('gold', 'sm')} flex-none`}>
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Ask what is available
          </a>
        </div>
      )}

      {PROPERTIES.length > 0 ? (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PROPERTIES.map((p) => (
            <PropertyCard key={p.id} property={p} onView={setSelected} />
          ))}
        </div>
      ) : (
        <div className="mt-12 rounded-3xl border border-gold-500/30 bg-navy-900 p-10 text-center">
          <h3 className="text-2xl font-semibold text-white">Contact us for available properties</h3>
          <p className="mx-auto mt-3 max-w-xl text-mist">
            Our current listings are shared directly by our agent. Tell us what you are looking for and we will reply.
          </p>
          <a href={waLink(MESSAGES.listings)} target="_blank" rel="noopener noreferrer" className={`${btn('gold')} mt-7`}>
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Ask on WhatsApp
          </a>
        </div>
      )}

      {selected && <PropertyModal property={selected} onClose={closeModal} />}
    </Section>
  );
}
