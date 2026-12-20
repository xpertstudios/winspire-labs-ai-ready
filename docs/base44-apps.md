# Base44 studio builds: six sample apps for the portfolio

A build brief for a session that has the **Base44 connector** (connect it at
claude.ai/customize/connectors, then start a new session). Approved by the owner: build all six.

## Rules for every app

- **Studio samples, not client work.** Use made-up businesses and people. Every app shows a small
  "Demo data" note (footer or banner) and seeds realistic but clearly fictional records. No real
  brands, logos or people.
- **Theme:** Winspire Labs brand only. Navy `#0B1020`, soft white `#F8FAFF`, blue `#2563FF`,
  cyan `#06B6D4`, gold `#F59E0B` as a rare accent. Inter or a similar clean sans. Not colourful:
  one accent per screen, generous spacing, rounded cards, clear hierarchy.
- **AI features** use Base44's built-in LLM integration (no API keys). Show the AI output as a
  draft the user can edit before it is saved or sent.
- **Responsive:** every screen works at 390 px wide; the Coach app is designed phone-first.
- **No real email or SMS** goes out from demo data. Where an app "sends" something, show it in an
  in-app outbox.
- **Publishing is the owner's call.** Build and test, then ask before publishing any app.
- When an app is done, list what works, what was tested and the app's URL.

## 1. AI Quote Builder (AI & Automation)

A tradesperson describes a job in plain words; AI turns it into an itemised quote; the client
approves or declines it from a link.

- **Entities:** `Business` (name, trade, hourly_rate, materials_markup_pct, tax_pct, terms),
  `Client` (name, email, phone, address), `Quote` (client, title, job_description, status:
  draft/sent/approved/declined, valid_until, subtotal, tax, total, approved_at, decline_reason),
  `QuoteLine` (quote, kind: labour/material/fee, description, qty, unit, unit_price, line_total).
- **Pages:** Dashboard (quotes by status, win rate, value approved this month); New quote (job
  description box → "Draft with AI" → editable lines → totals update live); Quote detail;
  Client view at a shareable link (approve with name, or decline with a reason); Settings.
- **AI:** from the job description and the business's rates, propose lines with sensible
  quantities and a short scope summary. Never invent a price outside the business's rates.
- **Demo data:** "Northline Electrical", 8 clients, 14 quotes across all statuses.

## 2. Lead Desk, a mini CRM (Web & SaaS)

Leads from a web form land on a pipeline board; AI scores each one and drafts a first reply.

- **Entities:** `Lead` (name, company, email, source, message, budget_band, stage:
  new/contacted/qualified/proposal/won/lost, score 0–100, score_reason, owner, next_follow_up),
  `Activity` (lead, type: note/email/call/stage_change, body, at), `ReplyDraft` (lead, subject,
  body, status: draft/sent).
- **Pages:** Public enquiry form; Pipeline board (drag between stages); Lead detail with timeline,
  AI score and reason, "Draft reply" and follow-up date; Today (follow-ups due, new leads);
  Reports (leads by source, conversion by stage).
- **AI:** score fit and urgency from the message and budget with a one-line reason; draft a short
  personal first reply. Both editable.
- **Demo data:** "Brightpath Studio" agency, 30 leads across stages and sources.

## 3. QR Table Ordering (Ecommerce)

Diners scan a table code, order from the menu, and the kitchen works from a live board.

- **Entities:** `MenuCategory` (name, sort), `MenuItem` (category, name, description, price,
  dietary_tags, available, image), `Table` (number, code), `Order` (table, status:
  placed/preparing/ready/served/paid, notes, total, placed_at), `OrderItem` (order, item, qty,
  modifiers, price).
- **Pages:** Diner menu for `?table=<code>` (categories, dietary filters, cart, place order, live
  order status); Kitchen board (columns by status, oldest first, tap to advance); Owner dashboard
  (today's sales, best sellers, average ticket); Menu editor; Printable table codes.
- **AI:** optional "describe this dish" helper in the menu editor.
- **Demo data:** "Harbour Kitchen", 6 categories, 28 items, 12 tables, a day of orders.

## 4. Coach Check-in (Mobile Apps)

A phone-first app: clients log workouts and weekly check-ins; the coach tracks progress.

- **Entities:** `ClientProfile` (user, goal, start_weight, target, coach), `Program` (name,
  weeks), `Workout` (program, day, exercises as list of {name, sets, reps, rest}), `WorkoutLog`
  (client, workout, date, completed_sets, rpe, notes), `CheckIn` (client, week, weight, sleep,
  energy, adherence, photos, notes, coach_reply).
- **Pages (client):** Today (workout with tick-off sets and rest timer), Check-in form with photo
  upload, Progress charts. **Pages (coach):** Clients list with flags (missed check-in, low
  adherence), client detail with charts and check-in history, reply box.
- **AI:** summarise a client's last four check-ins for the coach and suggest one focus point.
- **Demo data:** coach "Sam Rivera", 6 clients, 8 weeks of logs and check-ins.

## 5. Repair Request Tracker (Web & SaaS)

Tenants report issues with photos; a manager assigns a contractor and tracks each job.

- **Entities:** `Property` (name, address, units), `Unit` (property, label, tenant), `Request`
  (unit, title, description, category, priority: low/normal/urgent, photos, status:
  reported/assigned/scheduled/in_progress/done/closed, contractor, scheduled_for, due_by,
  closed_at), `Contractor` (name, trade, phone), `RequestEvent` (request, status, note, at, by).
- **Pages:** Tenant: report an issue (photos, category, availability) and see status. Manager:
  board by status with overdue flags, request detail with timeline and assignment, contractors,
  reports (open by property, average time to close).
- **AI:** suggest category and priority from the description and photos' captions; draft the
  update message to the tenant.
- **Demo data:** "Elm & Vale Lettings", 3 properties, 24 units, 40 requests.

## 6. Tournament Hub (Games & 3D)

Brackets, team sign-ups and live leaderboards for game communities.

- **Entities:** `Tournament` (name, game, format: single_elim/double_elim/round_robin, team_size,
  starts_at, status: open/live/finished, rules), `Team` (tournament, name, captain, members),
  `Match` (tournament, round, slot, team_a, team_b, score_a, score_b, winner, status),
  `LeaderboardEntry` (tournament, team, wins, losses, points).
- **Pages:** Tournaments list; tournament page with rules and sign-up; live bracket (winners
  advance automatically when a score is entered); leaderboard; organiser console (seed teams,
  enter scores, start and finish).
- **AI:** generate a short recap of a finished match or tournament from its scores.
- **Demo data:** fictional community "Night Shift League", 3 tournaments (one per format) using
  made-up game titles, plus one using the studio's own Relay Rush.

## After the apps are built: the portfolio

1. Ask the owner which apps to publish. Only published apps get a live link.
2. Record a 9 s, 960×600 silent clip of each app in use plus a `.webp` first frame, into
   `public/media/previews/<slug>.mp4` and `.webp` (H.264 crf 30, no audio). Recording needs the
   app's exact host allowed in this environment's network settings; ask for it, or ask the owner
   to upload a recording.
3. Add each to `studioBuilds` in `src/data/portfolio.ts` with its category above, and its slug to
   `previewSlugs` in `src/lib/portfolioView.ts`. Studio builds currently open their footage only;
   give ones with a published app a link to it (for example `liveUrl` with an "Open the app"
   action) so the card links out like the client work does.
4. Draft each card's copy (title, one-line summary, three tags) for the owner's approval.
5. Push to the working branch and `staging` only. Push to `main` only after the owner says
   "Push to main".
