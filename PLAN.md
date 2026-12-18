# Local Lineup — plan

Source: [IdeaBrowser, December 17 2026](https://www.ideabrowser.com/emails/2026-12-17). Build a sponsor kit, local business pitch drafts, and follow-up tracker for small-school college athletes.

## Goal and acceptance

An athlete can edit a profile, preview and explicitly create a sponsor-facing share link, add local business prospects, write and copy tailored outreach, and track each prospect through completion or decline. The app does not send messages, verify claims, guarantee deals, or determine NIL eligibility.

## Product requirements

1. Profile: name, sport, school, division, city, bio, achievements, audience stats with date, social links, offered deliverables, and dedicated public contact; field validation and limits.
2. Sponsor kit: public-field whitelist, explicit share action, read-only viewer on a separate origin, self-reported and unverified label, copy and print support. Link snapshots cannot be recalled.
3. Outreach: prospect business/category/contact/fit notes, editable subject and pitch from athlete-provided facts only, copy controls, no automatic sending.
4. Pipeline: stages, notes, deliverables, deal value, follow-up dates, school-review status, due and overdue views. Terminal stages do not show overdue.
5. Data: private browser localStorage plus validated JSON export/import. No account or sync; disclose risk of local loss.
6. Compliance: prompt for real promotional work, campus/state review, no pay-for-play, restricted categories, school marks, and possible reporting. Link official sources. Never mark a deal legally compliant.
7. Quality: responsive, keyboard accessible, labeled fields, visible focus, safe text rendering, no third-party scripts or tracking.

## Architecture

One private GitHub repo contains dependency-free static sites in `app/` and `kit/`, deployed as separate Vercel Git projects and origins. The workspace stores private prospects; the viewer stores none. Kit data lives in a URL fragment so it is not part of the HTTP request. A strict field whitelist, input size caps, schema validation, safe URL protocols, and DOM text rendering protect the viewer. The athlete supplies local business leads. [EADA](https://ope.ed.gov/athletics/index.html) identifies schools and sports, not athletes or sponsors.

All source is committed directly to GitHub. Builds and tests run in the cloud. Claude reviews each implementation milestone. No project files are created on the user's computer.

## Steps and exit checks

| Step | Deliverable | Exit check |
|---|---|---|
| 0 | Plan and private repo | Idea and privacy confirmed |
| 1 | Profile workspace | Save, reload, validation |
| 2 | Public kit viewer | Separate origin; no private fields in link |
| 3 | Prospects and pitches | Add, edit, copy, no invented facts |
| 4 | Pipeline and backup | Due/overdue, safe import/export |
| 5 | Compliance and quality | Official links, keyboard and phone pass |
| 6 | Vercel | Both URLs load and core flow succeeds |

## Limits

Single-browser, single-athlete release. In-app reminders appear only while open. Share links are snapshots and cannot be revoked; recipients may keep copies. Later work may add accounts, sync, revocable kits, notifications, and prospect discovery.

## Sources

[NCAA NIL overview](https://www.ncaa.org/student-athletes/name-image-likeness/) · [College Sports Commission guidance](https://www.collegesportscommission.org/guidance-memo/third-party-nil-deals-revenue-share-reminder-april-7-2026/) · [EADA](https://ope.ed.gov/athletics/index.html)

