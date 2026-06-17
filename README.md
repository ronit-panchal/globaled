# GlobalEd Website

Premium study abroad consultancy website built with Next.js App Router and Tailwind CSS.

## What is included

- Conversion-focused home page
- Dedicated pages for destinations, courses, exams, student essentials, about, and contact
- Reusable lead forms
- API route for lead capture
- Google Sheets webhook integration via Google Apps Script
- Setup documentation for local testing and launch

## Quick start

```powershell
npm install
npm run dev
```

Then open `http://localhost:3000`.

## Environment setup

Copy `.env.example` to `.env.local`.

```env
GOOGLE_APPS_SCRIPT_URL=
GOOGLE_APPS_SCRIPT_SECRET=
LEAD_DEBUG_MODE=true
```

See `SETUP.md` for the full Google Sheets connection flow.
