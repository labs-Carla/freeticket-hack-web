# Product Understanding

Status: Sprint 2 kickoff, pre-design. Written after reviewing the frozen
Sprint 1 backend (`labs-Carla/freeticket-hack-backend`: `README.md`,
`NOTAS.md`, `docs/DATA_MODEL.md`, `docs/MATCHING_STRATEGY.md`,
`docs/FORECAST_STRATEGY.md`, `docs/IMPLEMENTATION_PLAN.md`,
`docs/PROJECT_ARCHITECTURE.md`). No screens designed yet — this document is
the shared understanding to align on before that starts.

## Business problem

FreeTicket sells tickets to live events (concerts/shows across multiple
artists, some touring, some recurring weekly "residency" acts at a fixed
venue). A large share of tickets — the free `Cortesía` category — go unused:
July data shows paid tickets (`General`/`Preferencial`/`VIP`) show up ~94% of
the time, but `Cortesía` tickets show up only ~39–42% of the time. That gap
is the core planning problem: **FreeTicket and venues don't know how many of
the people who "have a ticket" for an August show will actually walk in the
door**, which makes staffing, security, catering, and revenue-adjacent
planning (e.g. bar minimums) a guessing game, especially for shows with a
high proportion of courtesy tickets.

Separately, FreeTicket ticket buyers are largely anonymous to the business —
a `sale` only carries a self-reported name/email/phone, often messy or
partially wrong. Boom, a separate membership/loyalty platform, holds richer
behavioral history (used vs. unused entries, tenure, referral source) for
~6,000 members, but the two platforms share no user ID and no endpoint
returns both. Whenever a FreeTicket buyer *is* also a Boom member, their Boom
history is a meaningfully better predictor of whether they'll actually show
up than a population average — but today nothing connects the two systems,
so that signal is invisible to whoever plans an event.

The backend was built to close both gaps: identify which FreeTicket buyers
are Boom members (identity resolution across two messy, uncoordinated
datasets), and use that plus FreeTicket's own July history to forecast
August attendance per event. Sprint 2's job is to turn those two data
artifacts into something an operator can actually use to make a decision
before a show.

## Current backend capabilities

The backend is a Python batch pipeline (`fetch → match → forecast`, one
command: `./run.sh`), not a live service — there is no running API a
frontend can call yet. It pulls all 8 resources fresh from the hackathon API
(~6,000 Boom users, ~22k Boom tickets, 62 FreeTicket events, ~6,400 sales,
~12k FreeTicket tickets), then runs two independent stages:

- **Matching** (`sales → Boom users`): a precision-first fuzzy matcher
  (email → phone → name+city blocking, weighted scoring, a 0.6 acceptance
  threshold, an ambiguity margin, a minimum-corroborating-fields gate). It
  deliberately **abstains** rather than guess — a false match is treated as
  worse than no match, because it would corrupt the forecast with the wrong
  person's history. Roughly 55% of sales match confidently; the rest are
  left out, not marked as errors.
- **Forecasting** (per-August-event attendance): a per-ticket show-up
  probability model, not a single event-level regression — built from July
  ticket-type base rates (paid vs. courtesy), refined per artist/residency
  cohort, and further refined for Boom-matched buyers using their own
  Boom history (shrunk toward the population rate when their personal
  sample is thin). Uncertainty (`p10`/`p90`) comes from a seeded 2,000-draw
  Monte Carlo simulation per event, not a closed-form formula.

The pipeline is deterministic (seeded) and idempotent — re-running with the
same source data always produces byte-identical output files. There is
**no backtest yet**: current thresholds/weights/shrinkage are principled
starting points, not validated against July ground truth. That's an
explicitly flagged next step in the backend's own `NOTAS.md`, not something
Sprint 2 should treat as already proven.

## Backend outputs

Three files, all at the backend repo root, regenerated on every pipeline
run:

**`matches.csv`** — one row per *confidently matched* sale only (3,524 of
6,383 sales, ~55%, in the sampled pull):
| column | type | meaning |
|---|---|---|
| `sale_id` | string | FreeTicket sale |
| `boom_user_id` | string | matched Boom member |
| `confidence` | float, 0.633–1.0 | match score |

A sale absent from this file means "no confident match" — it is not an
error state, and roughly 45% of sales will always look like this given the
stated precision-first design (a chunk of buyers are genuinely not Boom
members).

**`forecast.csv`** — one row per August event only (30 events; July events
are excluded, they're already-known ground truth):
| column | type | meaning |
|---|---|---|
| `event_id` | string | FreeTicket event (August/`is_upcoming` only) |
| `expected_attendance` | float | point estimate — sum of per-ticket show-up probabilities |
| `p10` / `p90` | int | Monte Carlo 10th/90th percentile band |

Known limitation carried over from the backend: for 2 of the 30 events,
`expected_attendance` falls just outside its own `[p10, p90]` band (both
within ~1% of the band edge) — a documented, intentional side effect of how
thin-sample rates are handled, not a bug. Any UI that shows both numbers
together needs to not silently imply the band is a hard bound the point
estimate always respects.

**`NOTAS.md`** — the backend's own dev-facing notes: assumptions made,
strongest predictive signal (ticket-type mix dominates; Boom cross-match is
a real secondary signal specifically *within* Cortesía tickets), the
p10/p90 limitation explained above, and next steps (backtest, tuning) that
haven't happened yet. This is not meant for end users verbatim, but its
caveats should inform how confidently the frontend presents numbers.

Two more files (`matches_debug.csv`, `forecast_debug.csv`) exist but are
explicitly **out of scope for frontend consumption** — internal reasoning
trails, gitignored, regenerated per run.

## Operational users

No named personas or roles were specified by the backend brief or by the
user yet — the following are inferred from what the data supports and need
confirmation (see Open questions):

- **Event/operations planner** — needs, ahead of an August show, "how many
  people will actually show up" to plan door staff, security, and capacity
  — the primary consumer of `forecast.csv`, especially `p10`/`p90` for
  worst/best-case staffing.
- **Marketing / retention** — could use the Boom-matched segment within
  Cortesía ticket holders to identify who's likely to no-show and worth a
  reminder push, or who's a highly loyal Boom member worth cultivating
  further — a use of `matches.csv` + Boom profile data the backend computes
  internally but doesn't expose as a standalone segment today.
- **Finance / leadership** — likely wants an aggregate, cross-event view
  (expected turnout vs. capacity vs. revenue-adjacent signals like
  `gross_revenue`, `fill_rate`) rather than a single-event drill-down.
- **Door / day-of staff** — potentially the most literal consumer of a
  per-event number, but the backend produces one static forecast per
  pipeline run, not a live-updating count as doors open — a gap worth
  surfacing (see Constraints).

## Product opportunities

- **Risk-ranked event dashboard**: surface the 30 August events sorted by
  what actually needs attention — largest gap between `capacity`/`tickets_sold`
  and `expected_attendance`, widest `p10`–`p90` band (least certain), or
  highest share of Cortesía tickets (least predictable segment) — rather
  than a flat table.
- **Match-quality transparency as a first-class element**: since ~45% of
  sales never match, and the whole forecast leans on that 55%, the product
  could make "how much of this event's forecast rests on Boom-verified vs.
  population-average behavior" a visible trust signal per event, not a
  buried caveat.
- **Segment view for marketing**: a view built from `matches.csv` joined to
  Boom profile fields (already computed inside the backend, not currently
  exposed as an artifact) — e.g. "Cortesía holders with weak personal Boom
  history" as an actionable, exportable list rather than a number baked
  into an aggregate.
- **Residency vs. touring distinction surfaced in the UI**: the backend's
  forecast confidence genuinely differs between the two (residency events
  have ~4 July siblings to lean on; touring events lean almost entirely on
  the Boom cross-match) — this is a real trust-level difference the product
  could communicate rather than presenting all 30 events as equally certain.
- **Honest handling of the known p10/p90 anomaly** and the "no backtest yet"
  status — both are documented backend-side; the product opportunity is
  building UI that degrades gracefully to "here's our confidence in this
  number" rather than presenting `forecast.csv` as ground truth.

## Constraints

- **No live backend API.** The pipeline is a local batch script producing
  three files; there is no deployed service today for a frontend to call.
  How the frontend actually ingests `matches.csv`/`forecast.csv` (static
  file drop, a thin API wrapper, scheduled sync) is undecided —
  `PROJECT_ARCHITECTURE.md` names wrapping `pipeline.py` in FastAPI as a
  *future* improvement, not something built in Sprint 1.
- **Not real-time.** One pipeline run = one snapshot (fetch ~30s + match
  ~45s + forecast a few seconds). Nothing re-forecasts as more August
  tickets sell or as the show date approaches; a "live" attendance counter
  is not something the current backend can support without new work.
- **Coverage is inherently partial.** `matches.csv` covers ~55% of sales by
  design (precision-first, abstains on ambiguity) — this is a floor the
  frontend has to design around, not a bug to hide.
- **Forecast covers August only** (30 events); July events are already
  known/labeled and excluded from `forecast.csv`.
- **Unvalidated numbers.** No backtest has been run — current
  threshold/weight/shrinkage values are defensible defaults, not
  empirically tuned. This should shape how confidently the UI asserts
  numbers (e.g. avoid false precision in copy/design).
- **Debug files are not a frontend data source** — only the three
  documented deliverable files are contract-stable.
- **Data-quality realities baked into the source data**: buyer
  email/phone/name are deliberately corrupted upstream (typos, missing
  digits, alternate formats, sometimes another household member's contact
  info) and `use_rate` in Boom's raw `profile` blends two structurally
  different ticket types — the frontend should not re-derive metrics
  directly from raw fields without going through the backend's logic.

## Open questions

- Who are the actual named operational users/roles at FreeTicket for this
  product (ops planner, marketing, finance, door staff, some combination)?
  This determines which of the "Product opportunities" above are in scope
  for Sprint 2 vs. later.
- How will `matches.csv`/`forecast.csv` reach the frontend at runtime —
  static files checked in or synced, a small API service, manual export?
  This affects the whole frontend architecture, not just data-fetching
  details.
- What refresh cadence does the business actually need (daily before doors?
  on-demand? once per event cycle?), given the pipeline isn't push-updating?
- Should the frontend surface data-quality/trust caveats (match rate,
  no-backtest status, the p10/p90 anomaly) directly to end users, or keep
  that framing internal/dev-only?
- Is this meant to be read-only reporting, or should operators be able to
  act inside the tool (e.g. flag an event as reviewed, export a marketing
  segment, adjust a staffing plan)?
- Any authentication/access-control requirements for who can see this data?
- Is there a need to also show July (labeled, already-known) events for
  context/trust-building, or is the product August-forecast-only?
- What's the actual deployment target and timeline for Sprint 2?

---

Waiting for review before proceeding to screen design.
