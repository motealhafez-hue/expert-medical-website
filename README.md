# Expert Medical Center — website

Marketing website for Expert Medical Center (expertmedical.ae), built with
Next.js (App Router), TypeScript, Tailwind CSS v4 and next-intl.

Pages: `/` (home), `/about`, `/services`, `/doctors`, `/book` (appointment request form).

## Requirements

- Node.js 20 or newer
- npm

## Setup

```bash
npm install
cp .env.example .env.local   # then fill in the SMTP values
npm run dev                  # http://localhost:3000
```

## Environment variables

By default `/book` shows clickable clinic phone numbers. Set `BOOKING_FORM_ENABLED=true` and configure SMTP to enable the email request form. All values are read on the server only.

| Variable | Example | Purpose |
|---|---|---|
| `BOOKING_FORM_ENABLED` | `false` | Enables the request form when set to `true` |
| `BOOKING_FORM_SMTP_HOST` | `smtp.example.com` | SMTP server |
| `BOOKING_FORM_SMTP_PORT` | `465` | SMTP port |
| `BOOKING_FORM_SMTP_SECURE` | `true` | `true` for implicit TLS (465), `false` for STARTTLS (587) |
| `BOOKING_FORM_SMTP_USER` | `bookings@example.com` | SMTP login |
| `BOOKING_FORM_SMTP_PASS` | — | SMTP password |
| `BOOKING_FORM_RECIPIENT_EMAIL` | `bookings@example.com` | Mailbox that receives booking requests |

If the settings are missing or sending fails, the visitor is sent back to
`/book?status=error` and sees an error toast; on success they see a confirmation toast.

## Languages

English and Arabic. There is no language prefix in the URL: the choice is stored in the
`NEXT_LOCALE` cookie (set by the EN / AR toggle in the header) and defaults to English.
Arabic pages render right-to-left with the GE SS Two typeface.

- All text lives in `messages/en.json` and `messages/ar.json`.
- `i18n/` holds the locale list, the cookie lookup and the next-intl request config.

## Project structure

```
app/                 routes, root layout, global CSS, fonts
  book/              booking page, server action (actions.ts), form helpers
components/
  shared/            navbar, footer, page hero, CTA, stats, clinics, service card, toaster
  home/              hero slider, mission, services, doctors slider, testimonials
  about/  services/  doctors/
lib/                 static data (doctors, services, clinics) and contact details
messages/            translations
public/              images and icons
```

Doctors, services and clinic locations are edited in `lib/data.ts`; their translated
text is matched by position to the arrays in `messages/*.json`. Phone numbers, email
and social links are in `lib/site.ts`.

`components/shared/floating-contact.tsx` is a floating WhatsApp and call button. It is
switched off, as on the live site. To show it, import it in `app/layout.tsx` and render
`<FloatingContact />` after `<main>`.

## Build and run

```bash
npm run build
npm run lint
```

The project is configured with `output: "standalone"`. After `npm run build`, run the
self-contained server:

```bash
cp -r public .next/standalone/
cp -r .next/static .next/standalone/.next/
node .next/standalone/server.js          # PORT=3000 by default
```

With pm2:

```bash
PORT=3000 pm2 start .next/standalone/server.js --name expert-medical
```

`npm start` (`next start`) also works for a quick local check, but Next.js prints a
warning because of the standalone output setting.

Remember to provide the environment variables to the running server: set them in the
process environment (pm2 ecosystem file or hosting panel), or copy `.env.local` into
`.next/standalone/` next to `server.js`.
