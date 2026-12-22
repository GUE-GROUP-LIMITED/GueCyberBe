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

## Privacy and regulatory review

The website processes enquiries and job applications, including CV files. The `candidate-cv` bucket must remain
private; dashboard/service-role access is used to retrieve CVs. Do not add a blanket read policy for authenticated
users. New CV object names use random identifiers; older object names may include applicant email addresses.

The company's regulatory scope has not been legally determined. NIS2 has size and sector criteria and exceptions;
the applicable Irish and Belgian rules and customer obligations must be reviewed as the company and its services
change. DORA applicability and contractual obligations should likewise be reviewed with counsel. Do not describe the
website or company as certified or fully compliant on this basis.

Before making a compliance claim, the company must:

- Confirm processing purposes and lawful bases, maintain a processing register, and have the privacy notice reviewed.
- Confirm supplier contracts, data-processing agreements, data locations and international transfer safeguards,
  including Vercel, Supabase, the mail provider and EmailJS if configured.
- Establish and carry out a documented retention/deletion schedule for enquiries, applications, CVs, email copies,
  logs and backups. No automatic retention or deletion mechanism is currently provided by this project.
- Establish procedures for data-subject requests, access reviews, incident response, breach assessment and reporting,
  backups and recovery, and periodic security review.
- Review recruitment uploads for orphaned CVs when application submission fails; deletion of these files is not
  guaranteed by the current public upload workflow.

Any retention periods must reflect actual business and legal requirements and be reviewed by qualified counsel;
GDPR does not prescribe one universal period.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
