# Screen Flow

Status: Sprint 2, UX Design phase. Builds on the full architecture set
(`docs/PRODUCT_UNDERSTANDING.md` through `docs/INFORMATION_ARCHITECTURE.md`).
Describes every screen and how a person moves between them. No visual
design yet — see `docs/WIREFRAMES.md` for layout. No React.

## Screen map

```
Operations Manager entry
        │
        ▼
┌─────────────────────┐   filter: "needs      ┌───────────────────────────┐
│ Operations Dashboard │──  attention" tab ───▶│ Operations Recommendations│
└─────────┬────────────┘                       └─────────────┬─────────────┘
          │ select event                        select event │
          ▼                                                  ▼
                        ┌───────────────────┐
                        │   Event Detail     │◀── shared screen, two
                        │ (Ops or Venue      │    entry framings
                        │  framing)          │
                        └─────────┬───────────┘
                                  │ expand
                                  ▼
                        ┌───────────────────┐
                        │ Confidence Detail  │
                        └───────────────────┘

Venue Manager entry
        │
        ▼
┌─────────────────────┐  select event
│  Venue Event List    │───────────────────▶  Event Detail (venue framing)
└──────────────────────┘

Door Staff entry
        │
        ▼
┌─────────────────────┐
│      Door Mode        │  (no further navigation — single screen)
└──────────────────────┘
```

Six screens total. `Confidence Detail` and the recommendation content
inside `Event Detail` are reachable only from within another screen —
consistent with `docs/INFORMATION_ARCHITECTURE.md`'s finding that neither
is a destination someone navigates to directly.

---

## Operations Dashboard

**Entry point**: Default landing screen for the Operations Manager role
(role-scoped entry, per `INFORMATION_ARCHITECTURE.md`; mechanism TBD).

**Navigation**: Root of the Operations surface. A persistent tab/filter
switches between "All upcoming events" (default) and "Needs attention"
(→ Operations Recommendations). No screen navigates back *to* here except
via an explicit back action from Event Detail.

**User goal**: Scan the full upcoming slate and identify which events
warrant a staffing decision, per UC-1.

**Primary action**: Select an event row to open Event Detail.

**Secondary actions**:
- Switch to the "Needs attention" filter (→ Operations Recommendations).
- Re-sort/re-scan the list by a different signal (e.g. widest uncertainty
  vs. largest sold-vs-expected gap) — sorting, not navigation.

**Exit points**:
- → Event Detail (select a row).
- → Operations Recommendations (filter tab).
- No further "back" — this is the root of the Operations journey.

---

## Venue Event List

**Entry point**: Default landing screen for the Venue Manager role,
pre-scoped to that manager's own venue(s).

**Navigation**: Root of the Venue surface — analogous in structure to
Operations Dashboard but scoped, and available on both desktop and
mobile per `USER_PERSONAS.md`'s mixed-device context for this persona.

**User goal**: See this venue's own upcoming shows and identify which one
needs prep attention next, per UC-2.

**Primary action**: Select an event to open Event Detail (venue framing).

**Secondary actions**: None beyond selection — this list is intentionally
narrow in scope (one venue, not the full slate), so it doesn't need the
Operations Dashboard's filter/sort complexity.

**Exit points**:
- → Event Detail (select a row).
- No further "back" — root of the Venue journey.

---

## Event Detail

**Entry point**: Reached only from Operations Dashboard, Operations
Recommendations, or Venue Event List — never a direct/bookmarkable landing
screen in this phase.

**Navigation**: One screen, shared by both planning personas, with framing
that adapts to how it was entered (Operations framing emphasizes
cross-event staffing relevance; Venue framing emphasizes physical
capacity/prep) per `INFORMATION_ARCHITECTURE.md`. Available on both
desktop (primary) and mobile (secondary, for Venue Manager's on-the-go
checks).

**User goal**: Get full operational context for one event — forecast,
capacity, ticket-type mix, residency/touring status — to make a concrete
staffing or prep decision (UC-1 continuation, UC-2).

**Primary action**: Read the forecast and its context to inform a
staffing/prep decision made *outside* this screen (this product
recommends and informs; it doesn't execute staffing assignments).

**Secondary actions**:
- Expand confidence reasoning (→ Confidence Detail).
- View the recommendation for this event, if one applies (inline
  Recommendation block, per UC-5 — not a separate screen).
- Navigate back to whichever list this was entered from.

**Exit points**:
- → Confidence Detail (expand).
- → back to Operations Dashboard, Operations Recommendations, or Venue
  Event List (whichever was the entry screen).

---

## Operations Recommendations

**Entry point**: Reached only via the "needs attention" filter/tab from
Operations Dashboard — not an independent landing screen.

**Navigation**: A focused, filtered variant of the same event-list
pattern as the Dashboard, showing only events with an active
recommendation (UC-5). Switching back to "All upcoming events" returns to
the Dashboard.

**User goal**: See, without scanning the full 30-event slate, exactly
which events currently have a flagged operational suggestion and why.

**Primary action**: Select a flagged event to open Event Detail and see
the full recommendation reasoning.

**Secondary actions**: Switch back to the full Dashboard view.

**Exit points**:
- → Event Detail (select a row).
- → Operations Dashboard (switch filter back).

---

## Confidence Detail

**Entry point**: Reached only by expanding the confidence section within
Event Detail — never a standalone screen or direct link, per UC-4 and
`INFORMATION_ARCHITECTURE.md`.

**Navigation**: Presented as an expansion of Event Detail (inline panel on
desktop, expandable sheet on mobile), not a route change — closing it
returns to Event Detail exactly where the person left it.

**User goal**: Understand *why* this event's forecast has the confidence
level it does, in plain operational language, before committing to a
decision (UC-4).

**Primary action**: Read the confidence reasoning and the plausible range;
no data-changing action on this screen.

**Secondary actions**: None — this is a read-only inspect layer.

**Exit points**:
- → collapse/close, returning to Event Detail.

---

## Door Mode (mobile)

**Entry point**: Default and only landing screen for the Door Staff role,
pre-scoped to the specific event they're working — no list, no selection
step (per UC-3 and `USER_JOURNEY.md`'s "narrowest, most self-contained
journey" finding).

**Navigation**: None. This is intentionally a single screen with no
onward navigation, consistent with `PRODUCT_PRINCIPLES.md`'s mobile-first
and performance principles. If a person genuinely works more than one
concurrent event (edge case), a minimal event switch may exist, but it is
not a designed drill-down — it replaces the single event shown, it
doesn't add a layer.

**User goal**: Get a busy/quiet/uncertain read on tonight in a few
seconds, per UC-3.

**Primary action**: Glance at the primary signal — no interaction
required to get the answer.

**Secondary actions**: Optionally view the one supporting detail line
(e.g. ticket-type mix note), if present — an inline reveal, not a
navigation.

**Exit points**: None within the product — the person's next action is
physical (staffing the door), not a further screen.

---

## State variants (apply across the screens above)

Per `PRODUCT_PRINCIPLES.md` ("empty states," "error handling") and
`INFORMATION_ARCHITECTURE.md`'s reusable state pattern, every list/detail
screen above has designed **empty**, **loading**, and **error/stale**
variants — these are not separate screens in this flow, they're states of
the screens already listed. Wireframed explicitly in
`docs/WIREFRAMES.md` for: Operations Dashboard, Door Mode (the two
highest-stakes surfaces for getting these states wrong — one due to
planning consequence, one due to time pressure and connectivity).

---

Waiting for review before continuing to `docs/WIREFRAMES.md`.
