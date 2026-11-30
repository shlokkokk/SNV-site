# SNV Website: Developer Guide

This folder holds the code for the Shree Narayan Vidhyalay website. For what the site is and what it shows, see the [main README](../README.md).

---

## Run it locally

You need **Node.js 20 or newer** (22 recommended).

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The page reloads as you edit.

To test the production build before deploying:

```bash
npm run build
npm run start
```

---

## Where to change things

| I want to change... | Edit this |
|---|---|
| Admissions open date, end date, phone number | `lib/admissions.ts` |
| SNET exam date and countdown | `TEST_DATE` in `components/SNESTSection.tsx` |
| Early Bird deadline text ("Till 31 Dec") | Search the project for `31 Dec`. It appears in `HeroSection`, `HeroCallTag`, `AdmissionsTab`, `AdmissionsBanner` and `ContactSection`. |
| Phone number everywhere | `lib/admissions.ts`, and also the links in `Navbar`, `Footer`, `ContactSection`, `AdmissionsBanner`, `SNESTSection` and `AdmissionsTab` (search for `95375`) |
| Page title and search description | `app/layout.tsx` |
| Colors, fonts, spacing | `:root` tokens at the top of `app/globals.css` |
| Logo and images | `public/` |

**Admissions notice behaviour:** the hero tag, marquee, edge tab and banner all read from `lib/admissions.ts`. Setting an `endDate` hides the notice the day after.

**Testing admissions states:** in dev mode only, add `?admNow=2026-12-01` to the URL to see the site as if it were that date.

---

## Project layout

```
snv-site/
├── app/
│   ├── layout.tsx        Page title, metadata, global admissions tab
│   ├── page.tsx          Page order: which sections appear and in what order
│   └── globals.css       Colors, fonts and all styling
├── components/
│   ├── HeroSection.tsx, HeroParticles.tsx   Hero and the particle logo
│   ├── LegacySection.tsx                    Vision, mission, numbers, leadership
│   ├── AcademicsSection.tsx                 Stage-wise programmes
│   ├── WhyUsSection.tsx                     Two-session day
│   ├── SNESTSection.tsx                     SNET countdown and registration
│   ├── FacilitiesSection.tsx                Labs, library, transport, canteen
│   ├── AdmissionsBanner.tsx                 Full admissions announcement
│   ├── DealRoomSection.tsx                  Commerce showcase
│   ├── ContactSection.tsx, Footer.tsx       Contact and footer
│   └── admissions/                          Marquee, edge tab and hero call tag
├── lib/                  Admissions config and date logic
└── public/               Logo files and brochure images
```

To reorder, add or remove a section, edit `app/page.tsx`.

---

## Deploying on Hostinger

The site is deployed from GitHub as a Node.js web app. Use these settings:

| Setting | Value |
|---|---|
| Framework | Next.js |
| Branch | `main` |
| Node version | 22.x |
| Root directory | `snv-site` |
| Build and output | Default for Next.js |
| Environment variables | None needed |

**Updating the live site:** commit and push to `main`. Hostinger redeploys from there. If something looks wrong after a deploy, check **Deployments** and **Runtime logs** in the Hostinger panel for the site.

**Domain:** the domain's nameservers point to Hostinger, so DNS records (including any email records) are managed in the Hostinger panel under the domain's DNS settings. Check email records before changing anything there.

---

## Before you push a change

- [ ] `npm run build` passes locally
- [ ] Phone number and dates match across hero, banner, contact and footer
- [ ] Checked on a phone-width screen (about 360px)