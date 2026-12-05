import { useEffect, useState } from 'react';
import { Menu, X, MessageCircle } from 'lucide-react';
import { SITE, MESSAGES, waLink } from '../config/site.js';
import { NAV_LINKS } from '../data/content.js';
import { btn } from './ui.jsx';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          scrolled || open ? 'border-b border-gold-500/20 bg-ink/90 backdrop-blur-md' : 'bg-transparent'
        }`}
      >
        <nav aria-label="Main" className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
          <a href="#home" className="flex items-center gap-3" onClick={close}>
            <img
              src={SITE.logo}
              width={SITE.logoSize.width}
              height={SITE.logoSize.height}
              alt="VALVINDO Real Estate Agency logo"
              className="h-14 w-auto rounded-lg"
            />
            <span aria-hidden="true" className="hidden font-display leading-tight sm:block">
              <span className="block text-lg font-semibold tracking-[0.18em] text-gold-100">VALVINDO</span>
              <span className="block text-[11px] tracking-[0.3em] text-mist">REAL ESTATE</span>
            </span>
          </a>

          <ul className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm font-medium text-white/80 transition hover:text-gold-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <a href="#contact" className={`${btn('gold', 'sm')} hidden lg:inline-flex`}>
              Contact Us
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-gold-500/40 text-gold-100 transition hover:bg-gold-500/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300 lg:hidden"
            >
              {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Rendered outside <header> so the header's backdrop blur can't trap this fixed panel */}
      {open && (
        <div id="mobile-menu" className="fixed inset-0 z-40 overflow-y-auto bg-ink px-5 pb-10 pt-28 lg:hidden">
          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={close}
                  className="block border-b border-white/10 py-4 font-display text-2xl text-white transition hover:text-gold-300"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-8 grid gap-3">
            <a href="#contact" onClick={close} className={btn('gold')}>
              Contact Us
            </a>
            <a
              href={waLink(MESSAGES.general)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={close}
              className={btn('outline')}
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Chat on WhatsApp
            </a>
          </div>
          <p className="mt-8 text-sm text-mist">
            Prefer to call?{' '}
            <a href={`tel:+${SITE.phoneIntl}`} className="font-semibold text-gold-300 hover:text-gold-100">
              {SITE.phoneDisplay}
            </a>
          </p>
        </div>
      )}
    </>
  );
}
