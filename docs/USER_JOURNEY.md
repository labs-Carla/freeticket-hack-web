# User Journey

Status: Sprint 2, pre-design. Builds on `docs/PRODUCT_UNDERSTANDING.md`,
`docs/PRODUCT_PRINCIPLES.md`, `docs/PRODUCT_VISION.md`,
`docs/USER_PERSONAS.md`, and `docs/USE_CASES.md`. Describes how the three
personas move through the product across the lifecycle of a single event —
before, during, and after — not screens or layout.

A single show is the natural unit of this journey: different personas
touch it at different times, with different needs, and the product needs
to serve each moment without forcing any persona through another's
workflow. This document threads the use cases in `USE_CASES.md` (UC-1
through UC-5) onto a timeline.

## Journey overview

```
BEFORE ─────────────────────────────▶ DURING ──────────────▶ AFTER
weeks/days out        hours before    doors open→close      next day+

Operations Mgr:  ██████████████████
Venue Manager:              ████████████
Door Staff:                            ████████████████
                                                              ░░░░░░░░
                                                        (all personas,
                                                         lighter touch)
```

The three personas' active windows overlap but are not simultaneous — this
is the same "two operational clocks" idea from `PRODUCT_PRINCIPLES.md`,
extended across all three roles rather than just two.

---

## Before the event

### Weeks to days out — Operations Manager

Enters the journey first, scanning across the whole upcoming slate rather
than any single show (UC-1). This is where staffing gets allocated across
events, so the key need is comparison: which of the 30 August events stand
out as needing more attention than their ticket count alone would suggest.
Confidence review (UC-4) happens inline here — a manager won't commit a
staffing decision without knowing how much to trust the number behind it.
Output of this stage, when it surfaces something venue-specific, is a
flag or recommendation (UC-5) handed to the relevant Venue Manager.

**Data reality to design around**: the forecast the Operations Manager
sees here is a snapshot (per `PRODUCT_UNDERSTANDING.md` — the backend
pipeline is not live). The longer the gap between "when this snapshot was
generated" and "when the manager is looking at it," the more that gap
itself is information worth surfacing, not hiding.

### Days out — Venue Manager

Picks up either self-initiated (routine prep cadence for their venue) or
because something was flagged upstream by the Operations Manager. Scope
narrows from "the whole slate" to "this one show at my venue" (UC-2).
Confidence review (UC-4) matters just as much here, but the question is
different in kind: not "does this event need attention relative to
others" but "how much should I trust this specific number when deciding
what my room needs." Residency vs. touring status is a first-class
consideration at this stage — it changes how much history backs the
number.

Output of this stage is concrete and physical: staffing level, entry
lanes, bar/catering minimums — decisions that need to be finalized with
enough lead time to actually execute them, not discovered day-of.

### Hours before — Venue Manager and Door Staff overlap

The Venue Manager's prep work is largely done; Door Staff enter the
journey for the first time, individually, shortly before their shift
(UC-3). This is the handoff point between planning-oriented and
execution-oriented use of the product — the Door Staff member has none of
the context the Operations Manager or Venue Manager accumulated over the
preceding days, and the product must not require them to.

**Design implication carried into Information Architecture**: whatever the
Door Staff member sees here must be self-contained — it cannot assume
they've seen, or would understand, the planning-side view.

---

## During the event

### Doors open → event runs — Door Staff

The only persona actively engaged with the product while the event is
happening. The need is unchanged from the "hours before" moment but the
context is now live-adjacent: standing at the door, one-handed, on their
phone, possibly rechecking mid-shift if the actual line behavior seems to
diverge from what they expected (UC-3, mid-shift recheck flow).

This is the moment where the "not a real-time system" non-goal
(`PRODUCT_VISION.md`) matters most for expectation-setting: the product
gives Door Staff a same-day forecast to plan around, not a live headcount
of who has actually checked in. The journey must make that distinction
legible in the moment, not just in a help doc — a person glancing at their
phone mid-line needs to instantly know whether the number in front of them
is a forecast or a live count.

Operations Manager and Venue Manager are typically disengaged from the
product during this window — their work already happened "before." Any
touch they have now is exceptional (e.g. an unusually chaotic night
prompting a manager to check in), not the designed path.

---

## After the event

### Next day and later — Operations Manager, Venue Manager (light touch)

Neither persona has a designed "review" workflow in this product today —
`PRODUCT_VISION.md` explicitly scopes out backtesting/accuracy validation
as backend work, not this product's job. What legitimately belongs here,
within scope, is lighter: an Operations Manager or Venue Manager noticing,
in the course of planning the *next* event, whether last time's forecast
matched what they observed — an informal trust-building loop, not a
formal feature.

**Open consideration for Information Architecture**: whether a lightweight
"how did last week's forecasts hold up" surface belongs in scope at all,
or whether that trust-building happens entirely outside the product for
now (word of mouth, informal comparison) is not yet decided — flagged here
rather than assumed either way, consistent with the open questions already
raised in `PRODUCT_UNDERSTANDING.md`.

Door Staff have no after-event touchpoint — their engagement with the
product ends when their shift does.

---

## Cross-cutting observations for Information Architecture

- **No persona experiences the full before/during/after arc alone.** The
  product is not one continuous journey per user — it's three
  overlapping, narrower journeys that hand off context at defined points
  (Operations Manager → Venue Manager via flags/recommendations; planning
  → Door Staff via the snapshot itself). Navigation and entry points
  should reflect that handoff, not assume a single user journeys through
  every stage.
- **Door Staff's entire journey is the narrowest and most self-contained.**
  It has no "before" in the planning sense and no "after" at all — this
  reinforces `PRODUCT_PRINCIPLES.md`'s mobile-first treatment: this
  persona needs a direct, standalone entry point, not a path that starts
  from the same place the planning personas start from.
- **Confidence review (UC-4) and recommendations (UC-5) are not separate
  stages on this timeline** — they're threaded into every "before" stage,
  which is why Information Architecture should treat them as reusable
  sections available wherever a forecast number appears, not as
  destination pages of their own.
- **Snapshot staleness is a cross-stage concern, not a one-time detail.**
  It matters differently at each stage (a manager planning two weeks out
  tolerates more staleness than a Door Staff member relying on tonight's
  number) — Information Architecture needs a consistent way to surface
  "as of" information that scales its prominence to how much staleness
  matters at that moment.

---

Waiting for review before continuing.
