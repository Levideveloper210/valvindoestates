// ─────────────────────────────────────────────────────────────
// PROPERTY LISTINGS
//
// The entries below are clearly marked SAMPLE cards (sample: true) that show
// how real listings will look. They are NOT real VALVINDO properties.
//
// To add a real listing:
//   1. Put the photo in /public/properties/ (e.g. /public/properties/house-1.jpg)
//   2. Add an object like this and DELETE `sample: true`:
//        {
//          id: 'house-1',
//          title: '4 Bedroom Duplex',
//          location: 'Ikenegbu, Owerri',
//          type: 'Residential house',
//          price: '₦00,000,000',
//          description: 'Short description of the property.',
//          image: '/properties/house-1.jpg',
//        }
//   3. Remove the sample entries once real ones are in place.
//
// If the array is empty, the section shows a "contact us for available properties" panel.
// ─────────────────────────────────────────────────────────────

const photo = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=70`;

export const PROPERTIES = [
  {
    id: 'sample-house',
    sample: true,
    title: 'Modern Family Residence',
    location: 'Location on request',
    type: 'Residential house',
    price: 'Price on request',
    description:
      'A placeholder card showing how a house listing will appear. Ask our agent about homes currently for sale.',
    image: photo('photo-1568605114967-8130f3a36994'),
  },
  {
    id: 'sample-apartment',
    sample: true,
    title: 'Contemporary Apartment',
    location: 'Location on request',
    type: 'Apartment or flat',
    price: 'Price on request',
    description:
      'A placeholder card for an apartment listing. Ask our agent about apartments to buy, rent or lease.',
    image: photo('photo-1545324418-cc1a3fa10c00'),
  },
  {
    id: 'sample-villa',
    sample: true,
    title: 'Executive Villa',
    location: 'Location on request',
    type: 'Residential house',
    price: 'Price on request',
    description:
      'A placeholder card for a premium listing. Contact us to hear about properties that match your budget.',
    image: photo('photo-1512917774080-9991f1c4c750'),
  },
];
