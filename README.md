# VALVINDO Real Estate Agency website

Premium, mobile-first website for VALVINDO REAL ESTATE AGENCY (Ikenegbu, Owerri, Imo State).
Built with React, Vite, Tailwind CSS (v3) and Lucide React icons.

## Run it

```bash
npm install
npm run dev        # local development
npm run build      # production build into /dist
npm run preview    # preview the production build
```

Requires Node.js 18 or newer.

## Deploy: GitHub → Vercel

1. Create a GitHub repository and push this folder to it.
2. In Vercel choose **Add New → Project** and import the repository.
3. Vercel detects Vite automatically (build command `npm run build`, output `dist`). Click **Deploy**.

If you attach a custom domain, add an environment variable in Vercel named `VITE_SITE_URL`
(for example `https://www.valvindo.com`) and redeploy. It is used for the social-preview image,
canonical link and structured data. On the default `*.vercel.app` address this is automatic.

## What to edit

| What | Where |
| --- | --- |
| Phone, email, address, rating, **social links** | `src/config/site.js` |
| WhatsApp number | `src/config/site.js` (`phoneDisplay`; the international format is derived automatically) |
| WhatsApp pre-filled messages | `MESSAGES` in `src/config/site.js` |
| Services, reasons, reviews, nav links | `src/data/content.js` |
| **Property listings** | `src/data/properties.js` (instructions at the top of the file) |

### Social links
`SITE.social` in `src/config/site.js` has Facebook and TikTok entries with an empty `url`.
While `url` is empty the name is displayed as text. Paste the real profile link into `url` and it becomes a link.

### Property listings
The three cards currently shown are marked **Sample listing** and are not real properties.
Add real listings to `src/data/properties.js`, put their photos in `public/properties/`, and delete the sample
entries. If the list is empty the section shows a "Contact us for available properties" panel.
Sample cards use stock photos hosted on Unsplash; if a photo cannot load, a branded illustration is shown instead.

### Reviews
Only the three real Google reviews supplied by the client are shown, with the overall 5.0 rating from 4 reviews.
Do not add reviews that were not written by real customers.

## Contact form
There is no backend. A valid submission opens WhatsApp with the visitor's message pre-filled
(and offers an email fallback). Nothing is stored by the site.

## Structure
```
public/            logo, favicon, robots.txt
src/config/        business details + WhatsApp helpers
src/data/          services, reviews, property listings
src/components/    Navbar, Hero, About, Services, Properties, WhyUs, Testimonials, Contact, Footer…
```

The logo file `public/valvindo-logo.png` is the client's original image and is displayed unmodified.
