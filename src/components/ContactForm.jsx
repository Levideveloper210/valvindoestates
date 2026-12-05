import { useState } from 'react';
import { Mail, MessageCircle } from 'lucide-react';
import { SITE, waLink } from '../config/site.js';
import { PROPERTY_TYPES } from '../data/content.js';
import { btn } from './ui.jsx';

const INITIAL = { name: '', phone: '', email: '', type: '', message: '' };

const validate = (v) => {
  const errors = {};
  if (v.name.trim().length < 2) errors.name = 'Enter your full name.';
  const digits = v.phone.replace(/[\s()+-]/g, '');
  if (!/^\d{10,15}$/.test(digits)) errors.phone = 'Enter a valid phone number, for example 08012345678.';
  if (v.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) {
    errors.email = 'Enter a valid email address, or leave this blank.';
  }
  if (!v.type) errors.type = 'Choose the type of property you are interested in.';
  if (v.message.trim().length < 10) errors.message = 'Tell us a little more (at least 10 characters).';
  return errors;
};

const buildMessage = (v) => {
  const lines = [
    `Hello ${SITE.name}. I visited your website and would like to make an inquiry.`,
    '',
    `Name: ${v.name.trim()}`,
    `Phone: ${v.phone.trim()}`,
  ];
  if (v.email.trim()) lines.push(`Email: ${v.email.trim()}`);
  lines.push(`Interested in: ${v.type}`, '', `Message: ${v.message.trim()}`);
  return lines.join('\n');
};

const field =
  'w-full rounded-xl border bg-ink/60 px-4 py-3 text-white placeholder:text-mist/60 focus:border-gold-300 focus:outline-none focus:ring-2 focus:ring-gold-300/40';

function Field({ id, label, optional, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-white">
        {label}
        {optional && <span className="font-normal text-mist"> (optional)</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-red-300">
          {error}
        </p>
      )}
    </div>
  );
}

export default function ContactForm() {
  const [values, setValues] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(null);

  const onChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    const keys = Object.keys(found);
    if (keys.length) {
      document.getElementById(`contact-${keys[0]}`)?.focus();
      return;
    }
    const text = buildMessage(values);
    const waUrl = waLink(text);
    const mailUrl = `mailto:${SITE.email}?subject=${encodeURIComponent('Property inquiry from website')}&body=${encodeURIComponent(text)}`;
    setSent({ waUrl, mailUrl });
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  const reset = () => {
    setValues(INITIAL);
    setErrors({});
    setSent(null);
  };

  if (sent) {
    return (
      <div role="status" className="rounded-3xl border border-gold-500/30 bg-navy-900 p-8 sm:p-10">
        <h3 className="text-2xl font-semibold text-white">Your inquiry is ready to send</h3>
        <p className="mt-3 leading-relaxed text-mist">
          We opened WhatsApp with your message filled in. Press Send there to deliver it to our agent. If WhatsApp did not
          open, use the buttons below.
        </p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <a href={sent.waUrl} target="_blank" rel="noopener noreferrer" className={btn('gold')}>
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Open WhatsApp
          </a>
          <a href={sent.mailUrl} className={btn('outline')}>
            <Mail className="h-4 w-4" aria-hidden="true" />
            Send by email instead
          </a>
        </div>
        <button type="button" onClick={reset} className="mt-6 text-sm font-semibold text-gold-300 hover:text-gold-100">
          Write another inquiry
        </button>
      </div>
    );
  }

  const props = (key) => ({
    id: `contact-${key}`,
    name: key,
    value: values[key],
    onChange,
    'aria-invalid': errors[key] ? 'true' : 'false',
    'aria-describedby': errors[key] ? `contact-${key}-error` : undefined,
    className: `${field} ${errors[key] ? 'border-red-400' : 'border-white/15'}`,
  });

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="space-y-5 rounded-3xl border border-white/10 bg-navy-900 p-6 sm:p-8"
      aria-label="Contact inquiry form"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="contact-name" label="Full Name" error={errors.name}>
          <input type="text" autoComplete="name" placeholder="Your full name" {...props('name')} />
        </Field>
        <Field id="contact-phone" label="Phone Number" error={errors.phone}>
          <input type="tel" autoComplete="tel" inputMode="tel" placeholder="08012345678" {...props('phone')} />
        </Field>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="contact-email" label="Email" optional error={errors.email}>
          <input type="email" autoComplete="email" placeholder="you@example.com" {...props('email')} />
        </Field>
        <Field id="contact-type" label="Type of Property Interested In" error={errors.type}>
          <select {...props('type')}>
            <option value="">Select a property type</option>
            {PROPERTY_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </Field>
      </div>
      <Field id="contact-message" label="Message" error={errors.message}>
        <textarea rows={5} placeholder="Tell us what you are looking for, your preferred area and budget." {...props('message')} />
      </Field>

      <button type="submit" className={`${btn('gold')} w-full`}>
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
        Send inquiry on WhatsApp
      </button>
      <p className="text-center text-xs leading-relaxed text-mist">
        This site does not store your details. Sending opens WhatsApp with your message ready, so you stay in control of
        what is sent.
      </p>
    </form>
  );
}
