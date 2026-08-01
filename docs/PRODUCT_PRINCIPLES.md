# Product Principles

Status: Sprint 2, pre-design. Builds on `docs/PRODUCT_UNDERSTANDING.md`
(approved). This document is philosophy, not UI — it defines how the
product should think, not what it should look like. Screen design starts
after `PRODUCT_VISION.md` and `USER_PERSONAS.md` are also approved.

These principles exist to be argued with when a screen decision gets made
later. If a design choice can't be justified by one of these, that's a
signal to revisit the principle, not to quietly ignore it.

## Decision-first UX

`matches.csv` and `forecast.csv` are analysis artifacts. The product is not
a viewer for them. Nobody opens this tool to "look at the forecast" — they
open it to decide something: how many door staff to schedule, whether a
show needs a reminder push to Cortesía holders, whether tonight's numbers
match what was planned.

**Rule**: before any screen is designed, name the decision it serves. If a
number doesn't change what someone does next, it doesn't belong on the
primary view — it belongs in a drill-down, or not at all. This is also the
test for whether raw backend fields (`confidence`, `p10`/`p90`,
`fill_rate`) earn a place in the UI at all, versus staying input to
something the UI computes instead.

## Operational workflows

The product exists inside real operational rhythms, not a generic
dashboard-browsing session. There are at least two distinct rhythms today:
*planning* (days ahead, comparing events, deciding staffing) and *day-of*
(at the venue, one show, real-time judgment calls). A workflow is not just
a screen — it's the sequence of "what did I just learn → what do I check
next → what do I decide," and each surface should be built around that
sequence for the person using it, not around what data happens to be
available.

**Rule**: design flows, not screens in isolation. Before laying out a view,
trace the three or four steps a real person takes in a real shift or
planning session, and make sure the product supports that path end to end
rather than a series of disconnected panels.

## Progressive disclosure

Nobody planning staffing needs to see a Monte Carlo band before they see
the number itself. The default view of anything is the smallest honest
answer — a single expected number, a status, a flag — with the reasoning
(confidence breakdown, ticket-type mix, match rate behind the estimate)
available one level down for whoever needs to justify or double-check it.

**Rule**: design every data view in at least two layers — *glance* (what do
I do) and *inspect* (why should I trust it) — and never force the glance
layer to carry inspect-layer detail.

## Trust and confidence

The backend is explicit that it hasn't earned unconditional trust yet: no
backtest has been run, ~45% of sales never match by design, and two events
have a forecast that falls outside its own confidence band. Presenting
`forecast.csv` numbers as flat facts would overstate what's actually known.

**Rule**: the product's own confidence must be visible and proportionate,
not uniform. An event whose forecast rests almost entirely on a population
average should not look as certain as one backed by four July siblings and
a well-matched buyer base. Silence about uncertainty is itself a design
choice, and the wrong one here — but this doesn't mean exposing backend
internals (see "Simplicity over density" and "empty states" below); it
means the *feeling* of confidence in the UI should track the *actual*
confidence in the data. Abstention (no match, wide band) is a legitimate
answer, not a gap to hide — treat "we don't know" as a first-class, clearly
labeled state, never a blank cell or a silent omission.

## Simplicity over density

The backend pipeline is intentionally layered (baseline → ticket-type →
Boom-decomposed, with residency/touring and matched/unmatched branches) —
that complexity is appropriate *there*, where it produces one correct
number. It is not appropriate to reproduce that branching in the UI. More
data on screen is not more useful data; it's more work for someone who
came here to make one decision quickly.

**Rule**: when in doubt between showing more of how a number was derived
versus showing less, default to less, and rely on progressive disclosure to
make the "more" reachable rather than default. Speak in operational
language, not backend language: terms like *confidence score*,
*shrinkage*, *Monte Carlo simulation*, *blocking*, *ambiguity margin*,
*p10/p90* are implementation vocabulary — correct for `NOTAS.md`, wrong for
a door staff member or an ops manager mid-decision. If a plain-language
translation can't be found that preserves the meaning, that's a sign the
concept shouldn't surface directly at all — show its consequence instead
of its name.

## Mobile-first for Door Staff

Door staff work in the moment, at the venue, on the day: one show, one
glance, a decision measured in seconds ("are we expecting a slow or heavy
night"), often on a phone with one hand free, poor venue connectivity, and
no time or inclination to read anything longer than a headline. This
surface is designed from the phone outward: the smallest useful screen,
the largest tap targets, the fewest taps to the one number that matters,
and graceful behavior offline or on a slow connection (cache the last known
good number, be honest about staleness rather than failing silently).

**Rule**: nothing on a door-staff surface should require scrolling to see
the primary answer, require two hands, or depend on a live connection to
show *something* useful.

## Desktop-first for Operations

Operations managers work days ahead of a show: comparing events across a
list, spotting which ones are under-resourced, cross-referencing capacity
against forecast, planning staffing across a whole week or roster. This is
desk work — multi-event comparison, longer sessions, more screen real
estate to go from summary to detail without losing place, and enough
density to compare N events side by side without it becoming
"Simplicity over density" violated (the summary layer still stays simple;
what's larger here is the number of summaries visible at once, not the
detail per summary).

**Rule**: design the operations surface from a wide viewport and a
multi-event view outward; don't retrofit it from a mobile layout stretched
wider. These are not the same product with a bigger screen — each surface
is designed from its own primary constraint outward, and a feature right
for one is often wrong for the other.

## Accessibility

This is an operational tool people rely on to make real staffing and
safety-adjacent decisions (security levels, door capacity) — it cannot
silently exclude anyone who needs to use it, including door staff working
in bright sun/low light or with a cracked/older device, or anyone relying
on a screen reader or keyboard navigation on the operations side.

**Rule**: meet WCAG 2.1 AA as a floor, not an aspiration — sufficient color
contrast (never color-only encoding for confidence/status, since risk and
trust states must also be legible to colorblind users), real semantic
structure and labels (not div soup) so screen readers can navigate it,
visible focus states, and touch targets sized for one-handed, imprecise use
on the door-staff surface specifically. Accessibility is verified, not
assumed — it gets checked before a flow ships, not retrofitted after
complaints.

## Performance

Door staff need the primary number to appear before they've finished
pulling out their phone; a slow-loading "spinner" is a failure state for a
tool meant to be glanced at, not sat with. Operations managers tolerate
slightly more latency for a richer comparison view, but not enough to break
their flow across events.

**Rule**: the door-staff glance view is a performance budget as much as a
design spec — treat "time to the one number" as a metric to hit, not an
afterthought. Design for the data being a static snapshot (per
`PRODUCT_UNDERSTANDING.md` constraints): that means the product can lean on
aggressive caching and precomputation rather than live queries, and should,
since nothing here needs to be computed fresh per view.

## Empty states

Given the backend's own numbers — ~45% of sales unmatched, some events with
thin July history, a snapshot that may be stale relative to "right now" —
empty and partial states are not edge cases here, they are common,
expected states that need as much design attention as the full-data state.
"No data" should never look indistinguishable from "broken."

**Rule**: every view needs a designed answer for zero-match, low-confidence,
and stale-snapshot states before it's considered complete — not a generic
placeholder. An empty state should tell the person what it means and, where
possible, what to do about it (e.g. "forecast last generated 2 days ago" is
actionable; a blank chart is not).

## Error handling

A failure here (data didn't load, a file is missing, a number couldn't be
computed) is happening to someone who may be about to make a staffing or
security call. Errors must never be silently swallowed into a
zero-looking-like-real-zero, and must never block someone from at least
seeing the last known good state.

**Rule**: distinguish, visibly, between "this is genuinely zero/unmatched"
(a real answer, see Trust and confidence) and "this failed to load" (not an
answer at all) — these must never look the same. Prefer showing stale data
with a clear staleness indicator over showing nothing. Error messages speak
in operational language ("couldn't reach the latest data — showing
[timestamp]'s numbers"), never backend/stack-trace language.

## Product Commandments

A condensed reference for fast decisions during design and build:

1. **Every screen serves a named decision** — if it doesn't change what
   someone does next, cut it or bury it.
2. **Show the answer before the mechanism** — glance first, inspect on
   request, always.
3. **Confidence is visible, not uniform** — certainty in the UI must track
   certainty in the data.
4. **"We don't know" is a valid, designed answer** — never hidden, never
   blank.
5. **One product, two surfaces** — door staff and operations are each
   designed from their own primary constraint, not from each other.
6. **Speak operationally, not technically** — no backend vocabulary
   leaks into user-facing copy.
7. **Less on screen beats more on screen** — density is earned per surface
   (operations), not assumed everywhere.
8. **Accessible and fast are launch requirements**, not polish passes.
9. **Stale beats blank, and both beat broken-looking** — always show the
   most useful truthful thing available.
10. **When a principle and a real decision conflict, the decision wins** —
    but the exception gets written down, not silently made.

---

Waiting for review before continuing.
