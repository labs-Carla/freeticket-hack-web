# Information Architecture

Status: Sprint 2, pre-design. Builds on `docs/PRODUCT_UNDERSTANDING.md`,
`docs/PRODUCT_PRINCIPLES.md`, `docs/PRODUCT_VISION.md`,
`docs/USER_PERSONAS.md`, `docs/USE_CASES.md`, and `docs/USER_JOURNEY.md`.
Defines structure — navigation, pages, hierarchy, reusable sections — not
visual design. No colors, components, or wireframes here; that starts in
screen design, after this is reviewed.

## Approach

`USER_JOURNEY.md`'s central finding drives this whole structure: there is
no single user who walks through the whole product start to finish. There
are three narrower, role-scoped journeys that hand off context at defined
points. So the information architecture is not one app with one navigation
tree — it's **three entry points sharing a common vocabulary and a common
set of reusable sections**, sized to each role's actual context of use.

Two things stay constant across all three: the underlying event/forecast
data model, and the confidence/recommendation logic (UC-4, UC-5). What
changes per role is scope (how many events at once), depth (how much detail
is reachable), and device assumption (per `PRODUCT_PRINCIPLES.md`'s
mobile-first/desktop-first split).

## Navigation

Three role-scoped entry points, not one navigation tree a user picks a
role from inside the app — the persona's context (who they are, what
device they're on) determines where they land, consistent with
`USER_JOURNEY.md`'s observation that Door Staff in particular has no
reason to ever see planning-side navigation at all.

- **Operations entry** → lands on the cross-event planning view. Full
  navigation between events within the session; this role browses.
- **Venue entry** → lands on a venue-scoped event list (that venue's
  upcoming shows only). Navigation is scoped to "my venue," not the full
  slate — the Venue Manager doesn't need or want the Operations Manager's
  full-company view, per `USER_PERSONAS.md`.
- **Door Staff entry** → lands directly on a single event's glance view —
  effectively zero navigation. If a staff member works entries for more
  than one concurrent event (edge case), a minimal switch is available,
  but the default is one event, one screen, no menu to get there.

*(How role is determined — login, a shared link per venue, a role
selector — is an open architecture question already flagged in
`PRODUCT_UNDERSTANDING.md`'s open questions around auth; this document
assumes role-scoped entry exists but does not resolve the mechanism.)*

Within the Operations and Venue entries, navigation is a simple two-level
drill: list → detail, with confidence and recommendations reachable *from*
detail rather than as separate nav destinations (see "Reusable sections").
There is no deep multi-level menu anywhere in this product — the journey
work showed every use case resolves in at most two hops from entry.

## Pages

| Page | Primary persona(s) | Serves | Scope |
|---|---|---|---|
| **Cross-event planning view** | Operations Manager | UC-1 | All upcoming events, triaged |
| **Venue event list** | Venue Manager | UC-2 (entry) | One venue's upcoming events |
| **Event detail** | Operations Manager, Venue Manager | UC-1 (drill-in), UC-2 | One event, full operational context |
| **Door-staff glance** | Door Staff | UC-3 | One event, minimal |
| **Confidence detail** *(reusable section, not a standalone destination)* | All | UC-4 | Attached to whichever event is in view |
| **Recommendation panel** *(reusable section, not a standalone destination)* | Operations Manager, Venue Manager | UC-5 | Attached to whichever event is in view |

Confidence detail and recommendations are deliberately **not** rows in the
navigable page list — `USER_JOURNEY.md` found both are threaded into every
"before" moment, never a destination someone navigates to on their own.
Modeling them as pages would misrepresent how they're actually used.

No page exists yet for post-event review — `USER_JOURNEY.md` flagged that
as an open, undecided question, not something to architect a page for
prematurely.

## Page hierarchy

```
Operations entry
  └─ Cross-event planning view                [glance: triaged list]
       └─ Event detail                        [inspect: full context]
            ├─ Confidence detail (inline/expand)
            └─ Recommendation panel (inline/expand)

Venue entry
  └─ Venue event list                         [glance: scoped list]
       └─ Event detail (venue-scoped context)  [inspect: full context]
            ├─ Confidence detail (inline/expand)
            └─ Recommendation panel (inline/expand)

Door Staff entry
  └─ Door-staff glance                        [glance only — no drill-in]
       └─ (optional) one supporting detail line, inline — never a
          separate page (per UC-3 and mobile-first performance principle)
```

Two levels deep, maximum, for the planning-side roles; one level, no
drill-in, for Door Staff. `Event detail` is a shared page shape reused by
two personas with different framing (Operations sees it in the context of
"is this worth reallocating staff for," Venue sees it in the context of
"what does my room need") — same structure, different emphasis, not two
separate pages to maintain.

## Layout

Structural patterns per surface, not visual styling:

- **Cross-event planning view (desktop)**: a scannable list/grid of
  events, each row summarized enough to triage without opening it (per
  UC-1's "scan, don't read every event" flow) — comparison is the point,
  so layout favors seeing many rows over seeing one row in depth.
- **Venue event list (desktop/mobile mixed)**: same list pattern, narrower
  scope, and needs to hold up reasonably on mobile too, since
  `USER_PERSONAS.md` places the Venue Manager on both devices depending on
  moment (planning at a desk vs. checking status while walking the venue).
- **Event detail (desktop-primary, used by both planning roles)**: a
  single-event layout with room for the forecast, its confidence
  explanation, capacity/venue context, and the recommendation — structured
  so the glance-level summary (principle: progressive disclosure) is
  visible without scrolling, and inspect-level detail (confidence
  breakdown, recommendation reasoning) expands below or alongside it.
- **Door-staff glance (mobile-only)**: single column, single screen, no
  scroll required for the primary answer — the strictest layout
  constraint in the product, per `PRODUCT_PRINCIPLES.md`'s mobile-first
  and performance principles. Anything beyond the headline number and one
  supporting line is out of place here structurally, not just visually.

No page in this product uses a layout that requires horizontal scrolling
or hidden overflow to reach primary content — comparison-heavy views
(cross-event planning) handle density through row count, not through
squeezing more into one row.

## Reusable sections

Shared building blocks that appear across multiple pages, each mapped to
a use case rather than invented per page:

- **Event summary row/card** — the glance-level representation of one
  event (forecast, capacity context, a confidence signal), used in both
  the cross-event planning view and the venue event list, scaled to each
  list's density needs.
- **Confidence indicator** — a compact, glanceable trust signal attached
  to every event summary; expands into the full confidence detail (UC-4)
  on demand. Appears at every layer, from the door-staff glance (as the
  simplified busy/quiet/uncertain read) up to the event detail's full
  breakdown — same underlying signal, different resolution per surface,
  consistent with `PRODUCT_PRINCIPLES.md`'s "confidence is visible, not
  uniform."
- **Recommendation block** — the UC-5 operational suggestion, attached to
  an event detail view when one applies; absent (not empty-looking) when
  nothing is flagged.
- **Snapshot status / "as of" indicator** — persistent wherever a forecast
  number appears, at prominence scaled to how much staleness matters at
  that moment (per `USER_JOURNEY.md`'s cross-cutting observation) — subtle
  on the planning views, unmissable on the door-staff glance.
- **Empty / stale / low-confidence state pattern** — a single consistent
  design pattern (per `PRODUCT_PRINCIPLES.md`, "empty states") reused
  everywhere a number might be missing, thin, or old, rather than each
  page inventing its own.
- **Residency vs. touring badge/context** — a reusable signal distinguishing
  which kind of history backs an event's forecast, used in event
  summaries and detail alike (UC-2, UC-4).

## Global navigation

Deliberately minimal, and different per entry:

- **Operations / Venue surfaces**: a persistent, lightweight wayfinding
  element (where am I: which list, which event) and a way back to the
  list from any event detail — no deep global menu, since the whole
  product is two levels deep at most.
- **Door Staff surface**: no global navigation at all. The glance view is
  the entire experience; adding a menu would violate the performance and
  simplicity principles for a persona with no other destination to go to.

Nothing in this product has a global search, settings hub, or account
management surface in this phase — none of the five use cases require one,
and `PRODUCT_VISION.md` scopes out general admin functionality.

## Information hierarchy

Within any page, content is layered by the same glance/inspect split named
throughout `PRODUCT_PRINCIPLES.md`, applied consistently:

1. **Primary (glance)**: the one number/status the persona came for —
   expected turnout vs. capacity on planning surfaces, busy/quiet/uncertain
   on the door-staff surface. Always visible without interaction.
2. **Secondary (context)**: what makes this event notable — confidence
   signal, residency/touring status, ticket-type mix — visible at a
   glance on planning surfaces (small, scannable), collapsed to a single
   supporting line at most on the door-staff surface.
3. **Tertiary (inspect)**: full confidence reasoning (UC-4) and
   recommendation detail (UC-5) — reachable on demand from planning
   surfaces, not present at all on the door-staff surface, per its
   single-layer design.

This three-tier ordering is the same ordering `USE_CASES.md` and
`USER_JOURNEY.md` independently converged on — the information
architecture formalizes it structurally so screen design has a single,
already-agreed hierarchy to build from rather than re-deriving it per
screen.

---

Waiting for review before continuing to screen design.
