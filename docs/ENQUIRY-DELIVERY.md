# Connecting enquiry delivery

The current form downloads a local draft. It does not send email. The shorter form is ready for a delivery integration once the receiving inbox and sender setup are chosen.

## Recommended: Vercel function + Resend

Flow: website form → Vercel `/api/enquiry` function → Resend email API → Kayson’s inbox. This needs no separate server or database initially.

Setup needed:

1. Confirm the receiving inbox. `kaysonwheels@gmail.com` is currently a provisional packaging contact.
2. Set up the sender domain in Resend and add the DNS records it supplies. The recipient can be Gmail; the sender must use a verified domain for normal production delivery.
3. Put `RESEND_API_KEY`, `ENQUIRY_FROM` and `ENQUIRY_TO` in Vercel’s server environment settings. Never use `VITE_` variables for secrets or commit credentials.
4. Implement `/api/enquiry` with server-side field validation, payload limits and spam controls. Include the selected product, enquiry type and exhibition context. Use the visitor’s validated email as Reply-To, with a fixed verified From address.
5. Connect the form to the endpoint, handle sending/error states and show success only after the provider accepts the request. Preserve entered details when a request fails. Replace the draft download action and preview note with the send flow and a short privacy notice.
6. Test receipt and reply behaviour for dealer, OEM, product and catalogue enquiries. Verify error handling and spam protection before launch. Provider acceptance does not itself prove inbox delivery.

These are proposed configuration names; no email endpoint, provider account or environment settings have been created yet.

## SMTP alternative

If Kayson already has a business mailbox with SMTP access, the same Vercel endpoint can send through it with Nodemailer. Required settings are SMTP host, port, TLS mode, authentication and an authorized sender. Keep all credentials server-side in Vercel. Gmail requires supported authentication, such as an eligible account’s app password, rather than its ordinary account password. Check the mailbox provider’s sending limits and serverless connection requirements.

Resend is the recommended default for this site because it provides a transactional delivery API and delivery logs. SMTP is reasonable when a suitable existing mailbox is available. Confirm current service limits and pricing when choosing the provider; no paid service has been provisioned.
