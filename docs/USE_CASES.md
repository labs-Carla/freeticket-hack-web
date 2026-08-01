# Use Cases

Status: Sprint 2, pre-design. Builds on `docs/PRODUCT_UNDERSTANDING.md`,
`docs/PRODUCT_PRINCIPLES.md`, `docs/PRODUCT_VISION.md`, and
`docs/USER_PERSONAS.md`. Describes operational scenarios the product must
support — not screens or layout. Each use case names the actor, the
decision it serves (per the "decision-first UX" principle), and what
"done" looks like.

---

## UC-1: Operations Manager plans across upcoming events

**Primary actor**: Operations Manager

**Goal**: Identify which upcoming events, out of the full slate, need
staffing attention above the default baseline — and act on that before the
week's events happen.

**Trigger**: Start of a planning session (typically weekly, ahead of the
coming days'/week's shows), or an ad hoc check when reallocating a limited
staffing pool.

**Preconditions**: A current forecast snapshot exists (per
`PRODUCT_VISION.md` scope, sourced from the backend's `forecast.csv`); the
Operations Manager has no prior context on any single event loaded.

**Main flow**:
1. Opens the cross-event planning view and sees all upcoming events, not
   one at a time.
2. Scans for events that stand out — largest gap between sold tickets and
   expected turnout, widest uncertainty band, or lowest confidence — rather
   than reading every event in ticket-sold order.
3. Selects an event that looks like it needs attention.
4. Reviews that event's forecast, confidence, and the reason it stood out
   (thin history, low match coverage, heavy courtesy mix, etc.) — this
   step is UC-4, invoked from here.
5. Decides a staffing adjustment, or decides the event needs closer
   attention from the relevant Venue Manager and flags it (see UC-5 for
   how a recommendation is framed).
6. Repeats steps 2–5 across as many events as the session requires,
   without losing the overall list.

**Alternate / exception flows**:
- **Snapshot is stale**: the view must say so plainly (per
  `PRODUCT_PRINCIPLES.md`, "empty states" and "error handling") before the
  manager plans against outdated numbers.
- **No events currently need attention**: the view should make that a
  clear, positive state, not an empty-looking list the manager might
  mistake for a loading failure.
- **An event has very low match coverage** (most buyers unmatched): the
  manager should be able to tell this from the confidence signal without
  drilling in, since it changes how much weight to put on the number.

**Postconditions / success**: the manager leaves the session knowing which
specific events need staffing changes and why, without having manually
cross-referenced sold tickets against forecast in a spreadsheet.

**Related principles**: Decision-first UX, Progressive disclosure, Trust
and confidence, Desktop-first for Operations.

---

## UC-2: Venue Manager prepares a single upcoming event

**Primary actor**: Venue Manager

**Goal**: Understand what a specific upcoming show at their venue actually
looks like operationally — expected turnout against physical capacity —
and translate that into venue-specific prep (bar stock, extra lanes,
security).

**Trigger**: Days ahead of a specific show at their venue, either
self-initiated (routine prep) or arriving via a flag from the Operations
Manager (UC-1) or the Operations Manager's recommendation (UC-5).

**Preconditions**: The event exists in the current forecast snapshot; the
manager knows which venue/event they're preparing for (this use case is
scoped to one event, not a list).

**Main flow**:
1. Opens the event/venue detail view for the specific upcoming show.
2. Sees expected turnout set against known capacity and historical fill —
   is this closer to a near-sellout or a quiet night.
3. Sees whether this is a residency show (with July siblings to lean on)
   or a touring show (thinner history) — because that changes how much to
   trust the number (UC-4).
4. Sees the ticket-type mix (paid vs. courtesy) driving the forecast,
   since courtesy-heavy shows behave differently at the door.
5. Decides venue-specific prep: staffing level, whether to open
   additional entry lanes, catering/bar minimums.
6. Optionally escalates a concern back to the Operations Manager if the
   event looks under-resourced beyond what the venue can absorb alone.

**Alternate / exception flows**:
- **Residency show looks different from its usual pattern**: the product
  should make a deviation from the normal residency baseline noticeable,
  not require the manager to remember what "normal" looked like last time.
- **Touring show with little history**: confidence should visibly reflect
  that this forecast leans almost entirely on population-level and
  Boom-match signal, not July siblings.
- **Event capacity is near sellout with a wide uncertainty band**: this is
  the highest-stakes combination (physical crowding risk plus real
  uncertainty) and should be impossible to miss on this view.

**Postconditions / success**: the manager has a concrete, venue-specific
prep decision made, grounded in expected turnout rather than tickets sold
alone.

**Related principles**: Decision-first UX, Trust and confidence,
Simplicity over density, Operational workflows.

---

## UC-3: Door Staff checks expectations before/during a shift

**Primary actor**: Door Staff

**Goal**: Get a fast, trustworthy read on what kind of night this is —
before clocking in, and possibly again during the shift — to staff and run
the check-in line appropriately.

**Trigger**: Shortly before a shift starts, standing at or near the venue;
possibly re-checked once during the shift if the line behavior seems to
diverge from expectations.

**Preconditions**: The staff member knows which event/night they're
working; may be on a poor or intermittent connection.

**Main flow**:
1. Opens the door-staff view for tonight's specific event — a single-event
   entry point, not a list to search through.
2. Sees, in seconds, one clear signal: busy night or quiet night (the
   glance layer per `PRODUCT_PRINCIPLES.md`).
3. Optionally sees one supporting detail if it changes how they'd run the
   line (e.g. a heavy courtesy-ticket mix implies a shorter, faster-moving
   line than the raw ticket count suggests).
4. Acts: staffs the line accordingly, without needing to consult anyone
   else or interpret a chart.

**Alternate / exception flows**:
- **No connection at shift start**: the view must show the last cached
  known-good number with a visible staleness indicator, rather than
  failing to load anything at all.
- **Very low confidence for tonight's event** (e.g. new touring act, poor
  match coverage): the glance answer should still resolve to something
  actionable ("uncertain — plan for a wider range") rather than presenting
  a falsely precise single number.
- **Mid-shift recheck**: the same view, same speed — this is never a
  multi-step flow.

**Postconditions / success**: the staff member made a same-day staffing/
line decision without needing planning-side context, jargon, or more than
a few seconds of reading.

**Related principles**: Mobile-first for Door Staff, Performance,
Progressive disclosure, Error handling.

---

## UC-4: Reviewing event confidence

**Primary actor**: Any of the three personas, invoked from within another
use case (UC-1, UC-2, or UC-3) rather than as a standalone destination —
this is the "inspect" layer named throughout `PRODUCT_PRINCIPLES.md`.

**Goal**: Understand *how much to trust* a given event's forecast before
acting on it — without needing to understand the backend's matching or
forecasting methodology.

**Trigger**: The person is looking at a forecast number and needs to
decide how much weight to put on it — e.g. before committing a staffing
change (UC-1, UC-2), or when the glance-level signal in UC-3 already reads
as uncertain.

**Preconditions**: An event with a forecast is already in view.

**Main flow**:
1. Person requests more detail on why this event's confidence is what it
   is (progressive disclosure — one step down from the glance number).
2. Sees the operationally-translated reasons behind the confidence level
   — e.g. "this is a touring show with no prior date at this venue," or
   "most buyers for this show matched to known history," or "this
   forecast rests mostly on a population average, not this show's own
   buyers" — never raw backend terms (per "speak operationally, not
   technically").
3. Sees the plausible range (translated from `p10`/`p90`), not just the
   point estimate, when the decision at hand benefits from a range (UC-1,
   UC-2) — the door-staff glance (UC-3) resolves this to a simpler
   busy/quiet/uncertain signal instead.
4. Person returns to their originating task with an informed sense of how
   much to trust the number.

**Alternate / exception flows**:
- **Event is one of the known anomalies** (forecast falls outside its own
  range, per `PRODUCT_UNDERSTANDING.md`): this must not read as broken —
  it needs its own honest, plain-language explanation.
- **Confidence is low for multiple compounding reasons** (e.g. thin
  history *and* low match coverage): these should be legible together, not
  force the person to infer which factor dominates.

**Postconditions / success**: the person can correctly distinguish a
number worth planning against directly from one that needs a manual buffer
or closer manual judgment.

**Related principles**: Trust and confidence, Progressive disclosure,
Simplicity over density.

---

## UC-5: Reviewing operational recommendations

**Primary actor**: Operations Manager and Venue Manager (Door Staff
receives the resolved, simplified form of this via UC-3, not this use case
directly).

**Goal**: Turn a forecast + confidence signal into a concrete suggested
operational action, so the product's output is a recommendation to weigh,
not just a number to interpret from scratch every time.

**Trigger**: While reviewing an event in UC-1 or UC-2, the person wants to
know not just "what's the forecast" but "what should I consider doing
about it."

**Preconditions**: An event's forecast and confidence are already
established (may depend on UC-4 having been consulted).

**Main flow**:
1. Person sees a recommendation framed around the decision they actually
   need to make — e.g. "this event's uncertainty is wide enough that
   staffing for the upper end is safer than staffing for the point
   estimate," or "this show's courtesy-ticket load is unusually high;
   expect the line to run lighter than tickets sold would suggest."
2. Recommendation is explicit about the confidence behind it (a
   recommendation from a well-matched, residency-backed event should read
   differently from one built on a thin, unmatched touring event).
3. Person accepts, adjusts, or disregards the recommendation based on
   context the product doesn't have (e.g. a known local factor) — the
   recommendation is a decision aid, not an automated action.

**Alternate / exception flows**:
- **Recommendation would be based on very low confidence data**: it
  should be framed as more tentative, or withheld in favor of surfacing
  the raw uncertainty plainly, rather than asserting a confident-sounding
  suggestion the data doesn't support.
- **No recommendation applies** (event looks routine/unremarkable): the
  absence of a flagged recommendation is itself informative and should
  read as "nothing unusual here," not as a missing feature.

**Postconditions / success**: the manager has an operational suggestion
they can act on or consciously override, grounded visibly in the
forecast's own confidence — never a black-box directive.

**Related principles**: Decision-first UX, Trust and confidence,
Simplicity over density, Operational workflows.

---

Waiting for review before continuing.
