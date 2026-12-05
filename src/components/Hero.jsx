import { ChevronDown, MapPin, MessageCircle, ShieldCheck, Star } from 'lucide-react';
import { SITE, MESSAGES, waLink } from '../config/site.js';
import { btn } from './ui.jsx';

export default function Hero() {
  const delay = (ms) => ({ '--d': `${ms}ms` });

  return (
    <section id="home" className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-ink pt-24">
      {/* The brand image as the background visual: blurred and darkened so text stays readable */}
      <img
        src={SITE.logo}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 -z-20 h-full w-full scale-125 object-cover opacity-30 blur-2xl"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/85 to-navy-950/70" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-ink to-transparent" />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-5 pb-28 pt-8 lg:grid-cols-[1.15fr_0.85fr] lg:px-8">
        <div>
          <h1 className="rise text-4xl font-semibold leading-[1.1] tracking-wide text-white sm:text-5xl lg:text-6xl">
            FIND YOUR PLACE.
            <span className="mt-2 block bg-gold-gradient bg-clip-text text-transparent">
              INVEST IN YOUR FUTURE.
            </span>
          </h1>
          <p className="rise mt-7 max-w-xl text-lg leading-relaxed text-white/80" style={delay(150)}>
            Discover property opportunities and real estate services designed around your comfort, confidence and
            future.
          </p>

          <div className="rise mt-9 flex flex-col gap-3 sm:flex-row" style={delay(300)}>
            <a href="#properties" className={btn('gold')}>
              EXPLORE PROPERTIES
            </a>
            <a
              href={waLink(MESSAGES.general)}
              target="_blank"
              rel="noopener noreferrer"
              className={btn('outline')}
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              CONTACT OUR AGENT
            </a>
          </div>

          <ul className="rise mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-white/80" style={delay(450)}>
            <li className="flex items-center gap-2">
              <Star className="h-4 w-4 fill-gold-300 text-gold-300" aria-hidden="true" />
              {SITE.rating.score}/5 on Google from {SITE.rating.count} reviews
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-gold-300" aria-hidden="true" />
              Ikenegbu, Owerri
            </li>
            <li className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-gold-300" aria-hidden="true" />
              {SITE.registration}
            </li>
          </ul>
        </div>

        <div className="rise relative mx-auto w-full max-w-sm lg:max-w-md" style={delay(250)}>
          <div className="absolute -inset-5 rounded-[2rem] bg-gold-500/10 blur-2xl" aria-hidden="true" />
          <img
            src={SITE.logo}
            width={SITE.logoSize.width}
            height={SITE.logoSize.height}
            alt="VALVINDO Real Estate logo: your comfort is our priority"
            className="relative w-full rounded-3xl border border-gold-500/30 shadow-2xl shadow-black/60"
          />
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to the About section"
        className="absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center text-gold-300/80 transition hover:text-gold-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300"
      >
        <span className="text-xs tracking-[0.25em]">SCROLL</span>
        <ChevronDown className="cue mt-1 h-5 w-5" aria-hidden="true" />
      </a>
    </section>
  );
}
