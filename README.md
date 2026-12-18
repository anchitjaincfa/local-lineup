# Local Lineup

A working first release of the [IdeaBrowser December 17, 2026 NIL sponsorship idea](https://www.ideabrowser.com/emails/2026-12-17): a sponsor kit, local business pitch drafts, and a follow-up pipeline for college athletes.

- [Athlete workspace](https://local-lineup-app.vercel.app/)
- [Sponsor kit viewer](https://local-lineup-kit.vercel.app/) — opens a kit only when given a share link from the workspace
- [Detailed product and delivery plan](PLAN.md)

## How to try it

1. Complete and save an athlete profile in the workspace. Use a dedicated public contact email.
2. Preview the kit, then create and copy its share link. Only the profile fields shown in the preview enter the link.
3. Add a local business prospect. Open its pitch, replace the bracketed reason with a real detail, and copy or save the draft. The app does not send messages.
4. Move the prospect through the pipeline, set follow-up dates, and record school-review status.
5. Export JSON to back up your work. Import replaces the browser's current workspace after validation and confirmation.

## Data and limits

The workspace is a static browser app. Profile drafts, prospects, notes, and deal values are stored in this browser only, without an account or sync. Clearing browser data can erase them. A sponsor kit is a snapshot encoded in the URL fragment and shown on a separate origin. Anyone holding that link can keep a copy; links cannot be revoked. Share links carry only the explicit public kit fields, including the public contact email. The kit is self-reported and unverified.

Follow-up indicators appear only when the workspace is open. Athletes should check current school, conference, state, and applicable reporting rules with their campus NIL office. This app does not determine compliance.

## Structure

- `app/`: athlete workspace, private browser storage
- `kit/`: read-only sponsor viewer, no storage
- `PLAN.md`: scope, architecture, milestones, and official sources

Both sites are dependency-free static HTML, CSS, and JavaScript, deployed separately from this private repository to Vercel. Security headers are in each site's `vercel.json`.

