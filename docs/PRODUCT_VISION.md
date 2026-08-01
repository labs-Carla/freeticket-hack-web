# Product Vision

Status: Sprint 2, pre-design. Builds on `docs/PRODUCT_UNDERSTANDING.md`
and `docs/PRODUCT_PRINCIPLES.md`. Defines what the product is for and how
we'll know it's working — not what it looks like.

## Vision

A show night where every FreeTicket event is staffed, secured, and
resourced for the number of people who actually walk in — not the number
of tickets that were sold.

FreeTicket and its venue partners currently plan around sales counts,
because that's the only number they trust. This product replaces that
guess with an operationally usable answer, so that "how many people are
really coming" stops being a source of anxiety before every show and
becomes a number people plan around with confidence.

## Mission

Turn the Sprint 1 backend's matching and forecasting output — currently
two CSV files and a notes document only a developer can read — into a
tool that an operations manager, a venue manager, and door staff can each
open, trust, and act on inside their own workflow, without needing to
understand matching thresholds, shrinkage, or Monte Carlo simulation to do
so.

## Value proposition

For the people who plan and run FreeTicket events, this product turns raw
attendance uncertainty into an operational plan:

- **Operations managers** get a cross-event view that surfaces which
  upcoming shows are under-resourced or unusually uncertain, instead of
  auditing 30 events by hand or defaulting to "staff for full capacity
  everywhere."
- **Venue managers** get a per-show, per-venue read that connects
  forecasted turnout to the physical realities they own — capacity, fill
  rate, courtesy-ticket load — without needing to interpret raw sales
  exports.
- **Door staff** get a single trustworthy number, glanceable in seconds on
  a phone, instead of no forward visibility at all beyond "X tickets were
  sold."

The underlying bet: a forecast nobody can act on quickly is worth nothing,
no matter how statistically sound it is. The value this product adds is
entirely in translation — from a precision-first data pipeline into
decisions made under real time pressure.

## Success metrics

Because this is a Sprint 2 hackathon-scale product built on an unvalidated
backend (no backtest run yet, per `PRODUCT_UNDERSTANDING.md`), success here
is about *usable, trustworthy delivery of what the backend already knows*,
not about improving forecast accuracy itself — that's the backend's next
phase, not this one's.

- **Time-to-answer**: a door staff member can get "what kind of night is
  this" in under a few seconds of looking at their phone, without
  scrolling or interpreting a chart.
- **Coverage clarity**: every event and every buyer segment shown has a
  visible, correct trust/confidence signal — zero cases where the UI
  implies more certainty than the underlying match/forecast actually has.
- **Decision alignment**: operations and venue managers can identify,
  without cross-referencing a spreadsheet, which of the 30 August events
  most need staffing attention (widest uncertainty, largest gap between
  sold and expected) — this is the single highest-leverage workflow to get
  right.
- **No silent failure**: stale, partial, or unmatched data is always
  visibly labeled as such (per `PRODUCT_PRINCIPLES.md` — empty states,
  error handling); zero instances of "unknown" rendering as "zero."
- **Adoption proxy** (since there's no live user base yet): each of the
  three personas in `USER_PERSONAS.md` has at least one end-to-end
  workflow they could complete using only this product, with no need to
  fall back to the raw CSVs.

## Scope

Sprint 2 scope, consuming the frozen Sprint 1 backend outputs
(`matches.csv`, `forecast.csv`, `NOTAS.md`) as-is:

- A cross-event operational view for planning ahead of August shows.
- A per-event / per-venue detail view connecting forecast to physical
  capacity and ticket-type mix.
- A day-of glanceable view for door staff, one show at a time.
- Honest, designed representation of match coverage, forecast confidence,
  and data staleness throughout, per `PRODUCT_PRINCIPLES.md`.
- Consuming the backend's existing snapshot output; how that data actually
  reaches the frontend (static file, sync, thin API) is an open
  architecture question already flagged in `PRODUCT_UNDERSTANDING.md`, to
  be resolved before screen design finalizes data-fetching assumptions.

## Non-goals

- **Not improving the forecast or matching logic itself.** Backend
  modeling, thresholds, and weights are Sprint 1's concern and are frozen;
  this product consumes their output and does not second-guess or
  recompute it client-side.
- **Not a real-time attendance system.** The backend produces a batch
  snapshot, not a live feed; this product will not imply live, per-minute
  door-count tracking (see `PRODUCT_PRINCIPLES.md`, "Be honest that this
  is a snapshot").
- **Not a general-purpose FreeTicket or Boom admin tool.** No ticket
  sales, refunds, membership management, or CRM functionality — this is a
  read-and-decide tool scoped to attendance forecasting and its
  operational consequences.
- **Not a marketing/retention campaign tool in this phase.** The
  Boom-matched segment view named as a "product opportunity" in
  `PRODUCT_UNDERSTANDING.md` is a candidate for a later phase, not this
  one — Sprint 2's named personas are operational (Operations Manager,
  Venue Manager, Door Staff), not marketing.
- **Not validating or backtesting the forecast.** Presenting the backend's
  own confidence honestly (per `PRODUCT_PRINCIPLES.md`, "Trust and
  confidence") is in scope; independently verifying forecast accuracy
  against ground truth is backend work, out of scope here.
- **Not building authentication/authorization infrastructure** unless and
  until a real access-control requirement is confirmed — currently an open
  question in `PRODUCT_UNDERSTANDING.md`.

---

Waiting for review before continuing.
