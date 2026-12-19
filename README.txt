DREVIA WEBSITE — REBUILD PACKAGE

FILES
- index.html       Home page
- services.html    Solutions page
- about.html       About page
- contact.html     Contact form page
- styles.css       Shared responsive design and typography
- script.js        Navigation, copyright year, and Make webhook submission

BUSINESS CONTACT DETAILS
Email: dreviahq@gmail.com
Phone: (970) 307-2514
Telephone link: tel:+19703072514

MAKE WEBHOOK
The supplied webhook URL is already placed in script.js:
https://hook.us2.make.com/dhkhkftgcdrjpjffog6i1yhw9ttyzyok

MAKE SETUP / TEST
1. Open the Make scenario containing the Custom webhook with the URL above.
2. Click Run once so the webhook is listening.
3. Publish/upload all six website files together, keeping them in the same folder.
4. Open the live contact page, hard refresh, complete every required field, check the consent box, and submit.
5. Return to Make and inspect the Custom webhook output bundle. The expected fields are:
   name, business, email, phone, type, message, consent, source, submitted_at
6. Map those fields into the Airtable Create a Record module, then map the relevant fields into the Telegram notification module.
7. Once the test bundle is received and downstream modules work, activate the Make scenario.

IMPORTANT TECHNICAL NOTE
The form uses a simple URL-encoded POST with fetch mode "no-cors" to avoid a browser CORS preflight/response-read issue. The browser cannot read Make's response in this mode, so a success message in the browser does NOT prove that Make or Airtable/Telegram processed the lead. Always verify the webhook bundle in Make during testing.

If no bundle appears:
- Confirm the Make Custom webhook URL exactly matches the URL in script.js.
- Confirm the live site is serving this new script.js (hard refresh; inspect Network tab for script.js).
- Confirm the Make scenario is on Run once and waiting for data.
- Check browser Console and Network for a blocked request, failed script load, or incorrect deployed file path.

SECURITY / OPERATIONS
The Make webhook URL is present in public-facing JavaScript and should be treated as public. Do not put Airtable API tokens, passwords, or Telegram bot tokens in website files. If the webhook receives spam, regenerate the webhook URL in Make and update script.js. For stronger production protection, place a server-side endpoint or trusted form service between the public website and Make.

BUTTONS
Navigation, contact links, email links, phone links, and contact-form submit are connected. No booking calendar or social account URLs were supplied, so this rebuild does not invent those destinations.
