const base =
  'inline-flex items-center justify-center gap-2 rounded-full text-sm font-semibold tracking-wide transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300 focus-visible:ring-offset-2 focus-visible:ring-offset-ink';

const variants = {
  gold: 'bg-gold-gradient text-ink shadow-lg shadow-gold-700/20 hover:brightness-110',
  outline: 'border border-gold-500/60 text-gold-100 hover:bg-gold-500/10',
};

const sizes = { md: 'px-6 py-3.5', sm: 'px-4 py-3' };

// Class string for links/buttons: btn('gold'), btn('outline', 'sm')
export const btn = (variant = 'gold', size = 'md') => `${base} ${variants[variant]} ${sizes[size]}`;

export function Section({ id, className = '', children }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`py-20 sm:py-28 ${className}`}>
      <div className="mx-auto max-w-7xl px-5 lg:px-8">{children}</div>
    </section>
  );
}

export function SectionHeading({ id, title, children }) {
  return (
    <div className="max-w-2xl">
      <h2 id={`${id}-title`} className="text-3xl font-semibold tracking-wide text-white sm:text-4xl">
        {title}
      </h2>
      <div className="mt-5 h-px w-24 bg-gold-gradient" aria-hidden="true" />
      {children && <p className="mt-5 text-base leading-relaxed text-mist sm:text-lg">{children}</p>}
    </div>
  );
}
