# Land and budget

A phone app (installable web app) for:

- **Home**: what you owe, what is left to spend, and anything needing attention. The + button scans a bill or adds any entry.
- **Land project**: works, bills (with photos/PDFs), advances and payments. The bill amount and the optional amount paid are filled in from the bill photo when they can be read; shows billed, paid, balance left to pay and advance held.
- **Monthly budget**: salary/income and expenses by category, monthly limits, daily allowance and monthly repeating expenses.
- **Reports**: land spending by work, and a yearly budget summary.

## Privacy and storage
All records and bill files are stored **only on the phone** (browser IndexedDB). The one exception: if automatic translation is turned on, each bill photo or PDF is sent to Google Gemini to be read.
Use **Settings → Save backup** regularly and keep the backup file safe (Google Drive, WhatsApp to yourself). **Restore** brings everything back on a new phone.

**Language** (Settings): English, Kannada or Hindi. Phrases live in `lang.js`; add a row there for any new text, and bump its `?v=` in `index.html` and `sw.js`.

**App lock** (Settings) asks for a PIN, or fingerprint/face where the phone supports it. It keeps casual eyes out; records and backup files are not encrypted.

## Reading Kannada bills
Bill photos are read on the phone with [Tesseract.js](https://github.com/naptha/tesseract.js) (Apache-2.0) using the Kannada and English models in `vendor/`. Works offline after first use. Bills already in English are not translated. "Translate to English" opens Google Translate with the text.

## Install on a phone
Open the site link → Chrome menu ⋮ → **Add to Home screen / Install app** (Android), or Safari Share → **Add to Home Screen** (iPhone).

## Updating
Change the files, bump `VERSION` in `sw.js`, push. Phones pick up the update next time the app is opened online.
