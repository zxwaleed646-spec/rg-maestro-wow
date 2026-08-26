# RG MAESTRO Update Tasks

- [x] Add a dedicated `/live` route with an interactive broadcast console.
- [x] Add chat message input, channel filters, reactions, and local persistence for the live chat UI.
- [x] Add inline registration validation for team name, captain name, email, and duplicate submission states.
- [x] Add animated success and error states to the registration flow.
- [x] Add `/live` to desktop and mobile navigation in both languages.
- [x] Review all pages for broken routes, contrast, overflow, and inconsistent states.
- [x] Add GitHub setup and GitHub Pages deployment instructions to README.md.
- [x] Run TypeScript checks, production build, and representative desktop/mobile screenshots.
- [x] Save a new checkpoint after validation.

- [x] Add database tables for tournaments, teams, applications, and status history.
- [x] Add secure server-side Discord webhook notification for new applications and decisions.
- [x] Add S3 logo upload with file type and size validation.
- [x] Replace local registration storage with database-backed submission and status lookup.
- [x] Add tournament summary fields: name, blurb, team count, sponsor, and caster.
- [x] Add admin-only accept/reject flow and public application status display.
- [x] Add required environment secret documentation for DISCORD_WEBHOOK_URL.
- [x] Add Vitest coverage for validation, status transitions, and Discord payload construction.

- [x] Bind the Tournament page to DB-backed summary data and visibly render name, blurb, approved team count, sponsor, and caster.
- [x] Add Vitest tests for registration validation rules and application status transition behavior.
- [x] Save a fresh checkpoint after the full-stack registration/admin/Discord work and before delivery.

- [x] Add admin tournament settings for create, edit, open/close, sponsor, caster, dates, and team capacity.
- [x] Add admin member directory showing signed-in users from the users table.
- [x] Add admin role editing with protected owner/admin safeguards.
- [x] Add member visibility and role state to the control room UI.
- [x] Improve GitHub Full-Stack deployment documentation and environment setup guidance.
- [x] Add tests for tournament mutation validation and role authorization rules.

- [x] Add Vitest coverage for admin tournament input validation: slug, status, maxTeams, and startsAt.
- [x] Add Vitest coverage for admin role authorization and owner downgrade protection.

- [x] Add explicit invalid status and invalid startsAt tests for tournament settings.
- [x] Add router-level tests for non-admin rejection and positive admin access on member role changes.

- [ ] Fix email validation to accept standard Gmail and common valid email addresses.
- [ ] Inspect and configure the supported Google OAuth flow for the project.
- [ ] Add email notification delivery on approved and rejected application decisions.
- [ ] Add secure email provider secret and sender configuration without exposing credentials.
- [ ] Add tests for email validation and notification payloads.
- [ ] Update README with Google OAuth and email provider setup steps.
- [ ] Run full checks, screenshots, and save a new checkpoint.

- [ ] Configure the supplied Google OAuth and Resend secrets securely.
- [ ] Collect and configure the verified EMAIL_FROM sender address.
