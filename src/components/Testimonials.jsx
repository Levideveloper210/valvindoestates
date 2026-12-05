import { Quote, Star } from 'lucide-react';
import { SITE } from '../config/site.js';
import { REVIEWS } from '../data/content.js';
import { Section, SectionHeading } from './ui.jsx';

function ReviewCard({ review, featured = false }) {
  return (
    <figure
      className={`flex flex-col rounded-2xl border border-white/10 bg-navy-900 p-7 ${featured ? 'sm:p-10' : ''}`}
    >
      <Quote className="h-8 w-8 text-gold-500" aria-hidden="true" />
      <blockquote
        className={`mt-4 leading-relaxed text-white ${featured ? 'text-2xl sm:text-3xl' : 'text-lg'}`}
      >
        <p>“{review.text}”</p>
      </blockquote>
      <figcaption className="mt-auto pt-6 font-semibold text-gold-300">{review.name}</figcaption>
    </figure>
  );
}

export default function Testimonials() {
  const [first, ...rest] = REVIEWS;

  return (
    <Section id="testimonials" className="bg-ink">
      <SectionHeading id="testimonials" title="WHAT OUR CLIENTS SAY">
        Reviews left by customers on our Google listing.
      </SectionHeading>

      <div className="mt-14 grid gap-6 lg:grid-cols-[0.7fr_1.3fr]">
        <div className="flex flex-col justify-center rounded-3xl border border-gold-500/30 bg-gradient-to-b from-navy-800 to-navy-900 p-10 text-center lg:text-left">
          <p className="font-display text-7xl font-semibold leading-none">
            <span className="bg-gold-gradient bg-clip-text text-transparent">{SITE.rating.score}</span>
          </p>
          <div className="mt-5 flex justify-center gap-1 lg:justify-start" role="img" aria-label="5 out of 5 stars">
            {[0, 1, 2, 3, 4].map((i) => (
              <Star key={i} className="h-6 w-6 fill-gold-300 text-gold-300" aria-hidden="true" />
            ))}
          </div>
          <p className="mt-4 text-lg text-white">Overall rating from {SITE.rating.count} Google reviews</p>
          <p className="mt-2 text-sm text-mist">Three of the reviews are shown here.</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {first && (
            <div className="sm:col-span-2">
              <ReviewCard review={first} featured />
            </div>
          )}
          {rest.map((r) => (
            <ReviewCard key={r.name} review={r} />
          ))}
        </div>
      </div>
    </Section>
  );
}
