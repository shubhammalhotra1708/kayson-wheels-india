# Enquiry email setup — Gmail SMTP

The website now posts validated enquiries to the Vercel `/api/enquiry` function. The function sends through Gmail SMTP to **kaysoncycles@gmail.com**. The recipient is fixed on the server; visitors cannot change it. Replies go to the visitor’s validated email address.

The endpoint and form are implemented. **Actual sending is pending the owner’s Gmail app password.** Without it, the server returns an unavailable response and the form keeps the details and offers a prefilled email link. It never reports a successful submission merely because the visitor clicked Send.

## Owner setup

1. Sign in to the Google account that will send the mail, normally `kaysoncycles@gmail.com`.
2. Enable [2-Step Verification](https://myaccount.google.com/security), then create an app password at [Google App Passwords](https://myaccount.google.com/apppasswords). Name it something recognizable, such as “Kayson website”. Availability depends on the account’s security/administrator settings.
3. Open [Vercel environment settings](https://vercel.com/shubhammalhotra1708s-projects/kayson-wheels-india/settings/environment-variables). Add **`GMAIL_APP_PASSWORD`** for Production, with the generated password as the value. Do not paste it into chat or commit it. Do not use the ordinary Gmail password.
4. `SMTP_USER` defaults to `kaysoncycles@gmail.com`. If a different Gmail account sends the emails, add `SMTP_USER` with that account’s email and use its matching app password. The destination stays `kaysoncycles@gmail.com`.
5. Redeploy the Vercel production project so the function receives the new configuration.
6. Submit a clearly identified test enquiry. Check the destination inbox and Spam, then reply and verify Reply-To reaches the submitted visitor email. Check dealer, OEM, catalogue and product contexts.

No separate server, database, verified sending domain or paid email provider is required for this Gmail setup. Gmail’s account limits and anti-abuse rules still apply. SMTP acceptance is not proof of inbox receipt; the final inbox/reply test needs the account owner.

## Behaviour and protections

- Server-side schema/contact validation, field and payload limits, fixed sender/recipient, plain-text content and Reply-To validation.
- Same-origin checks, a honeypot, no-store responses and a best-effort five-attempt/ten-minute limit per warm function instance. This limit is not distributed across serverless instances. Use a durable limiter or managed challenge if abuse warrants it.
- Sending, success and failure states; double-click protection while sending; entered details remain after failure. Once successful, editing a field enables a new enquiry.
- No attachments, URL fetching, application database or enquiry/credential logging. Email is retained in the business mailbox under the owner’s management. The form provides a short use-of-details notice and contact for correction/deletion.
- SMTP behaviour is tested with a mocked mail transport; no real test mail has been sent without credentials.

## Local development and alternatives

`npm run dev` serves the same endpoint through Vite’s server middleware. Set credentials only in the shell environment of the development server; they are never bundled into browser code. `.env.example` documents the variables. Vercel production uses its environment settings. API tests live outside `api/` so they are not deployed as functions.

If the account cannot create app passwords, use a transactional provider such as Resend with a verified sender domain, or the business mailbox provider’s supported authentication. That would require changing the server transport; no external provider has been provisioned.
