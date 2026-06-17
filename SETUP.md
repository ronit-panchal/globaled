# GlobalEd Setup Guide

## 1. Install dependencies

```powershell
npm install
```

## 2. Create environment file

Copy `.env.example` to `.env.local` and fill the values:

```env
GOOGLE_APPS_SCRIPT_URL=
GOOGLE_APPS_SCRIPT_SECRET=
LEAD_DEBUG_MODE=true
```

## 3. Local development

```powershell
npm run dev
```

Open `http://localhost:3000`.

## 4. How lead storage works

The app submits all enquiry forms to `/api/leads`.

- If `GOOGLE_APPS_SCRIPT_URL` is set, the API forwards the lead to your Google Apps Script web app.
- If `LEAD_DEBUG_MODE=true` and no webhook is configured, the lead route returns success and logs the payload locally for testing.

## 5. Google Sheets setup

1. Create a new Google Sheet.
2. Add a header row in this order:
   - `timestamp`
   - `fullName`
   - `phone`
   - `email`
   - `city`
   - `destination`
   - `desiredCourse`
   - `intake`
   - `qualification`
   - `budget`
   - `message`
   - `formType`
   - `sourcePage`
   - `utmSource`
   - `utmMedium`
   - `utmCampaign`
3. Open Google Apps Script from the sheet.
4. Paste the code from `google-apps-script/Code.gs`.
5. Set the script property `GLOBAL_ED_SECRET` to the same value as `GOOGLE_APPS_SCRIPT_SECRET`.
6. Deploy the script as a web app:
   - Execute as: `Me`
   - Who has access: `Anyone`
7. Copy the deployment URL into `GOOGLE_APPS_SCRIPT_URL`.

## 6. Pre-sell testing checklist

- Submit the hero form
- Submit the consultation form
- Submit the contact form
- Check that the Google Sheet receives rows in the right order
- Test mobile sticky action bar
- Replace placeholder phone, WhatsApp, email, and office address
- Replace starter legal pages with client-approved text

## 7. Production launch notes

- Set `LEAD_DEBUG_MODE=false`
- Add the real business phone number
- Add analytics and ad tracking if required
- Add final domain SEO metadata and OG images
