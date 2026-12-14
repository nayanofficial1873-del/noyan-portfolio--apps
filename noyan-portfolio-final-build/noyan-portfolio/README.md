# Noyan Portfolio — Full Application Build

English-only public portfolio with a private owner content studio.

## Included
- Responsive public portfolio with dynamic sections.
- Private `/studio` email/password sign-in using Supabase Auth.
- Add, edit, publish/unpublish, and delete profile, services, projects, skills, process steps, certificates, experience, education, and CV records.
- Upload project images and certificate/CV documents to Supabase Storage (15 MB per file).
- Public pages show only published records; empty sections remain hidden.
- Supabase SQL migration with Row Level Security and storage policies.
- Fixed approved palette: `#F7F8FA`, `#17212B`, `#2563EB`, `#0F766E`, `#FFFFFF`, `#64748B`, `#E2E8F0`, `#DBEAFE`.

## Setup before use
1. Use Node.js 20 or later and run `npm install`.
2. Create a Supabase project on its free tier.
3. In Supabase SQL Editor, run `supabase/migrations/001_portfolio.sql`.
4. In Supabase Authentication, enable Email provider and create the owner's account. Disable public sign-ups after creating the owner account.
5. Copy `.env.example` to `.env.local` and add the Supabase project URL and anon/public key. Never put the service-role key in browser code or commit secrets.
6. Run `npm run dev` and open `/studio` to sign in.
7. In Supabase Auth settings, enable and require TOTP MFA for the owner before public launch. The current Studio login uses Supabase email/password; MFA enrollment/challenge UI must be configured and tested as a launch gate before calling the deployment production-ready.

## Important limitations / launch gates
- This build is source code, not a deployed/live website. It has not been connected to your Supabase account, and no account or deployment changes have been made.
- The contact submission form and private contact inbox are included. Public submissions currently have basic field-length validation only; add CAPTCHA/rate limiting before launch.
- Backup/restore, analytics integration, automated email notifications, CAPTCHA/rate limiting, certificate-specific metadata validation, a guided MFA enrollment/challenge screen, and automated cleanup of unreferenced media remain to be completed and tested before launch. Reordering is supported by changing each item’s display-order number.
- The upload UI accepts JPG, PNG, WEBP, and PDF. The app does not automatically delete orphaned storage files when a content record is deleted; review storage before cleanup.
- Add real project/profile details only when verified. The starter profile contains a placeholder email and no invented project results.
- Free service tiers have limits and can change. No paid plan is enabled by this project.

## Commands
```bash
npm install
npm run dev
npm run build
```

## Deployment
Deployment is intentionally not performed. Choose and verify the free-tier hosting target, configure environment secrets, run security and end-to-end tests, and obtain explicit owner approval before publishing.
