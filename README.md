# Land and budget

A phone app (installable web app) for:

- **Land project**: works, bills (with photos/PDFs), advances and payments. The bill amount and the optional amount paid are filled in from the bill photo when they can be read; shows billed, paid, balance left to pay and advance held.
- **Monthly budget**: salary/income and expenses by category, monthly limits, yearly summary.

## Privacy and storage
All records and bill photos are stored **only on the phone** (browser IndexedDB). Nothing is sent to a server.
Use **Settings → Save backup** regularly and keep the backup file safe (Google Drive, WhatsApp to yourself). **Restore from backup** brings everything back on a new phone.

## Reading Kannada bills
Bill photos are read on the phone with [Tesseract.js](https://github.com/naptha/tesseract.js) (Apache-2.0) using the Kannada and English models in `vendor/`. Works offline after first use. Bills already in English are not translated. "Translate to English" opens Google Translate with the text.

## Install on a phone
Open the site link → Chrome menu ⋮ → **Add to Home screen / Install app** (Android), or Safari Share → **Add to Home Screen** (iPhone).

## Updating
Change the files, bump `VERSION` in `sw.js`, push. Phones pick up the update next time the app is opened online.
