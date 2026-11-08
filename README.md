# AC & Electronics Service — Booking Website

A responsive service website for **Tunggal Jaya Tehnik**, designed to help customers explore home-appliance services, understand pricing, and send a structured booking request through WhatsApp.

**[Visit live website](https://ac-service-website-one.vercel.app/)** · [Developer portfolio](https://portfolio-naja-andika.vercel.app/)

![Actual homepage of the AC and electronics service website](docs/preview.webp)

## What the website includes

- Service landing page with clear calls to action.
- Service listings for AC units and home electronics.
- Pricing overview and a service gallery.
- Booking form that organizes customer details into a WhatsApp message.
- Responsive navigation and layouts for desktop and mobile.

## Tech stack

- **Astro** — pages, components, and layouts.
- **Tailwind CSS** — responsive UI styling.
- **Vite** — development tooling through the Astro project.

This repository is **frontend-only**. The booking form hands off to WhatsApp for confirmation; it does not store appointments in a backend database or provide an automated scheduling API.

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Landing page |
| `/layanan` | Service catalog |
| `/harga` | Pricing |
| `/galeri` | Gallery |
| `/booking` | WhatsApp booking form |

## Run locally

```bash
git clone https://github.com/najaandika/ac-service.git
cd ac-service
npm ci
npm run dev
```

Build and preview:

```bash
npm run build
npm run preview
```

Content for the service business is maintained in `src/data/site.js`; page templates live in `src/pages/`.

**Live demo:** https://ac-service-website-one.vercel.app/
