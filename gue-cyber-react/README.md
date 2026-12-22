# Gue Cyber Website (React + Vite)

This repository contains a React + Vite website adapted for Gue Cyber — a cyber security company focused on Digital Transformation, MSME Support, and Infrastructure & Technology. The site is based on a minimal React + Vite template and customised for the company's cyber services and messaging.

## Booking enquiries

The contact and assessment forms call the `create-booking-and-calendar` Supabase Edge Function. Pushing the website
does not deploy the function. Deploy it separately to the intended Supabase project, for example with
`supabase functions deploy create-booking-and-calendar` from this directory after linking the project.

The function reports success only if SMTP accepts the notification or the request is saved in `booking_requests`.
Configure and verify the booking table and SMTP secrets in Supabase; email is disabled unless `ENABLE_BOOKING_SMTP`
is set to `true`. The mail profile uses `SMTP_HOST=mail.guecyber.com`, `SMTP_PORT=465` and implicit TLS. Set
`SMTP_USER` to the sending mailbox and `SMTP_PASS` to that mailbox's password using Supabase secrets; never commit
the password. Set `BOOKING_TO_EMAIL` to the monitored recipient. Ports 25 and 587 are blocked by Supabase Edge
Functions. If relying on database storage, arrange for the team to monitor saved requests. Check function logs for
failed delivery or persistence, and verify an end-to-end enquiry in production before launch.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
