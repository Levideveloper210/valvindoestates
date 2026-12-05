// ─────────────────────────────────────────────────────────────
// Single source of truth for business details.
// Edit this file to change contact details or social links.
// ─────────────────────────────────────────────────────────────

// 08104920868 -> 2348104920868 (international format used by wa.me)
const toInternational = (local) => {
  const digits = local.replace(/\D/g, '');
  return digits.startsWith('234') ? digits : `234${digits.replace(/^0/, '')}`;
};

export const SITE = {
  name: 'VALVINDO REAL ESTATE AGENCY',
  shortName: 'VALVINDO',
  tagline: 'YOUR COMFORT IS OUR PRIORITY.',
  registration: 'REG 8803475',
  address: ['59 Ekwema Crescent', 'Ikenegbu, Owerri 460242', 'Imo State, Nigeria.'],
  addressLine: '59 Ekwema Crescent, Ikenegbu, Owerri 460242, Imo State, Nigeria.',
  phoneDisplay: '08104920868',
  phoneIntl: toInternational('08104920868'),
  email: 'valvindorealestate@gmail.com',
  rating: { score: '5.0', count: 4 },
  logo: '/valvindo-logo.png',
  logoSize: { width: 653, height: 559 },

  // Paste the real profile links into `url` when you have them.
  // While `url` is empty the name is shown as plain text (no broken links).
  social: [
    { id: 'facebook', platform: 'Facebook', label: 'Valvindo REAL Estate Agency', url: '' },
    { id: 'tiktok', platform: 'TikTok', label: 'Valvindo REAL Estate Agency', url: '' },
  ],
};

const mapQuery = encodeURIComponent(SITE.addressLine);
export const MAP_EMBED_URL = `https://www.google.com/maps?q=${mapQuery}&output=embed`;
export const MAP_DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`;

export const waLink = (message) =>
  `https://wa.me/${SITE.phoneIntl}?text=${encodeURIComponent(message)}`;

export const MESSAGES = {
  general: `Hello ${SITE.name}. I visited your website and would like to make an inquiry about your real estate services.`,
  property: (title) =>
    `Hello ${SITE.name}. I visited your website and I am interested in "${title}". Please share more details about availability and the next steps.`,
  service: (service) =>
    `Hello ${SITE.name}. I visited your website and would like to inquire about your ${service} service.`,
  listings: `Hello ${SITE.name}. I visited your website and would like to know which properties are currently available.`,
};
