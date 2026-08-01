# User Personas

Status: Sprint 2, pre-design. Builds on `docs/PRODUCT_UNDERSTANDING.md`,
`docs/PRODUCT_PRINCIPLES.md`, and `docs/PRODUCT_VISION.md`. These three
personas are the named users this product designs for; anyone else
(marketing, finance) is explicitly out of scope per `PRODUCT_VISION.md`'s
non-goals. Personas are grounded in what the backend data can actually
support — no capability is assumed that `matches.csv`/`forecast.csv`/
`NOTAS.md` don't provide.

---

## Operations Manager

**"I need to know, across everything happening this month, where I'm
about to get caught short."**

Owns staffing and resourcing decisions across the full slate of upcoming
FreeTicket events — not any single venue, but the whole August calendar.
Reports upward on whether the business is adequately resourced; reports
sideways to venue managers on what staffing plan to expect. Plans days to
weeks ahead of any given show, in blocks of desk time, usually reviewing
several events in one sitting rather than one at a time.

### Goals
- Spot, without manually cross-referencing a spreadsheet, which upcoming
  events are most likely to be under- or over-resourced relative to plan.
- Allocate a limited staffing/security budget across many events
  proportionate to actual expected risk, not just ticket volume sold.
- Walk into a planning meeting with a defensible number, not a gut feeling.
- Understand, at a glance, which forecasts are solid and which are
  thin, so confidence isn't spent evenly across events that don't deserve
  it equally.

### Frustrations
- Today, the only number available is tickets sold — which, per
  `PRODUCT_UNDERSTANDING.md`, is known to overstate actual turnout
  significantly for courtesy-heavy events, so it leads to visibly wrong
  staffing calls after the fact.
- No easy way to compare 30 events against each other; the raw
  `forecast.csv` is a flat table, not a triaged list of what needs
  attention.
- Has been burned before by tools that present a model's output as
  gospel; wants to see confidence, not just a bare number, or they won't
  trust it enough to act on it.
- Doesn't have time to read a data-science methodology doc before every
  planning cycle — needs the "why trust this" answered in the interface
  itself, briefly.

### Decisions they need to make
- Which events, out of all upcoming ones, need staffing above the
  default baseline this week.
- How to allocate a finite pool of door/security staff across multiple
  same-week events.
- Whether a given forecast is solid enough to plan against directly, or
  needs a manual buffer because it's thin (new touring artist, low match
  coverage).
- When to escalate an event to a venue manager for closer attention
  (e.g. capacity near sellout with high uncertainty).

### Technical proficiency
Comfortable with spreadsheets, dashboards, and basic statistical concepts
(ranges, percentages) at a working level — not a data scientist and has no
interest in becoming one. Will trust a well-explained confidence indicator
but will not read documentation to understand what "p90" means; that
translation is the product's job (per `PRODUCT_PRINCIPLES.md`, "speak
operationally, not technically").

### Context of use
Desktop, at a desk, planning session of 15–30+ minutes, multiple events
open/compared in one sitting, likely mid-week ahead of the coming
weekend's shows. Low time pressure per screen compared to door staff, but
needs to move through many events without losing their place — this is
the primary desktop-first surface named in `PRODUCT_PRINCIPLES.md`.

---

## Venue Manager

**"Tell me what tonight actually looks like for my room, not the whole
company's slate."**

Owns a specific venue (or a small set of them) and is accountable for what
happens inside it: capacity limits, bar/catering minimums, physical safety,
and the on-the-ground staffing plan for that room's own events. Sits
between the Operations Manager's cross-event planning and the Door Staff's
in-the-moment execution — cares about one venue's events in real depth,
not all 30 events shallowly.

### Goals
- Understand, per event at their venue, how forecasted turnout compares
  to physical capacity and historical fill — is this a near-sellout crush
  or a quiet night.
- Decide venue-specific operational details: bar stock, extra security,
  whether to open additional entry lanes — informed by expected
  attendance, not just tickets sold.
- Distinguish residency shows (a known recurring act at their venue, with
  real history to lean on) from one-off touring shows (thinner history,
  more uncertainty) since the two warrant different confidence and
  different prep.
- Flag concerns upward to the Operations Manager early enough to actually
  get more resourcing, not after the fact.

### Frustrations
- Cross-event dashboards built for the whole company usually bury the one
  or two shows that matter to their specific venue among 30 events they
  don't own.
- Historically has had to reason from "tickets sold" and gut instinct
  about how a given artist's audience tends to behave — with no visibility
  into the newer signal (Boom cross-match behavior) that could sharpen
  that instinct.
- Doesn't want a generic uncertainty caveat repeated on every screen —
  wants to know specifically *why* a given show is uncertain (thin
  history? mostly courtesy tickets? new artist?) so they can act on the
  reason, not just the fact of uncertainty.

### Decisions they need to make
- For each upcoming show at their venue: is this closer to sellout-crowd
  or quiet-night behavior, and does the physical setup need adjusting.
- Whether a residency show's usual routine still applies or this
  particular date looks different from its July siblings.
- Whether to request additional support from the Operations Manager ahead
  of a specific date, and how urgently.
- How to read a courtesy-ticket-heavy event differently from a
  paid-ticket-heavy one, given the very different show-up behavior between
  the two.

### Technical proficiency
Practically minded, venue-operations background rather than data
background; thinks in terms of physical space, headcount, and past show
nights, not statistical models. Wants the product to do the translation
from data to "what does my room need," fully — will disengage from
anything that reads as a data science report.

### Context of use
Mix of desktop (pre-show planning, similar rhythm to Operations Manager
but scoped to their venue) and mobile (checking status while walking the
venue during setup, or from home the night before). Sessions are shorter
and narrower in scope than the Operations Manager's — usually one venue,
one upcoming date, in depth — and slightly more time-pressured as the show
date approaches.

---

## Door Staff

**"Is tonight going to be slow or slammed — I need to know before I clock
in."**

Works the door on the night of the show: checking people in, managing the
line, deciding in real time how entry is flowing. Has no prior involvement
in planning; their first contact with any given event's data is same-day,
often minutes before doors open, on their own phone, standing at or near
the venue.

### Goals
- Get one clear signal — busy night or quiet night — fast, before or
  right as they start their shift.
- Know roughly what to expect for courtesy vs. paid ticket holders showing
  up, since that shapes how the line and check-in process actually behave.
- Trust the number enough to act on it without needing to double check it
  against anything else — there's no time to.

### Frustrations
- Has zero forward visibility today beyond a raw sold-ticket count handed
  down verbally or on a printed list — no sense of how many of those
  people will actually show.
- No patience or context for anything that takes more than a few seconds
  to read; a dashboard built for a desk-based planner is actively unusable
  here.
- Often has spotty venue wifi/cell signal — a tool that fails hard with no
  connection is worse than no tool at all.

### Decisions they need to make
- How to staff the check-in line itself for tonight's realistic volume
  (not sold volume).
- Whether tonight looks like a "grab extra hands" night or a "run lean"
  night, decided quickly, often solo, with no time to consult a manager.
- Whether an unusually large gap between sold tickets and expected
  turnout (a courtesy-heavy show) means the line will move faster and
  shorter than the ticket count alone would suggest.

### Technical proficiency
Lowest and most varied of the three personas — ranges from very
comfortable with phones to minimally so; no assumption of familiarity with
dashboards, charts, or statistical language at all. If it requires reading
more than a headline and maybe one supporting line, it has failed this
persona (per `PRODUCT_PRINCIPLES.md`, "mobile-first for Door Staff").

### Context of use
Mobile only, one-handed, standing up, at or near the venue, immediately
before or during a shift, frequently on a poor or intermittent connection.
Single-event focus — this is never a comparison or planning session, it's
"tell me about tonight, right now." The defining surface for
`PRODUCT_PRINCIPLES.md`'s mobile-first, performance, and graceful-offline
requirements.

---

Waiting for review before continuing.
