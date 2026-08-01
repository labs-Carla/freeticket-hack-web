# Wireframes

Status: Sprint 2, UX Design phase. Builds on `docs/SCREEN_FLOW.md` and the
full architecture set. ASCII layout only — no visual styling, no
components, no React. Every block is annotated with its tier from
`docs/INFORMATION_ARCHITECTURE.md`'s information hierarchy:
**[GLANCE]** = primary, always visible · **[CONTEXT]** = secondary, visible
at a glance but denser · **[INSPECT]** = tertiary, reachable on demand
only. Keeping that tier visible in each wireframe is the point of this
document — layout choices below exist to serve it, not decoration.

---

## Operations Dashboard (desktop)

```
┌──────────────────────────────────────────────────────────────────────┐
│ FreeTicket Ops                                   snapshot: as of 2h ago│ [CONTEXT]
├──────────────────────────────────────────────────────────────────────┤
│  [ All upcoming (30) ]   [ Needs attention (4) ]        sort: risk ▾  │ [GLANCE]
├──────────────────────────────────────────────────────────────────────┤
│ EVENT                 DATE     SOLD→EXPECTED        CONF   FLAG      │
│ ──────────────────────────────────────────────────────────────────── │
│ ▶ Artist A — Venue X   Aug 12   420 → 260 (±40)      ●●●○   ⚠ narrow  │ [GLANCE]
│ ▶ Artist B — Venue Y   Aug 12   180 → 165 (±10)      ●●●●            │
│ ▶ Artist C — Venue X   Aug 13   600 → 310 (±90)      ●●○○   ⚠ wide   │
│ ▶ Artist D — Venue Z   Aug 14   150 → 141 (±8)       ●●●●            │
│ ...                                                                    │
└──────────────────────────────────────────────────────────────────────┘
   ▲ row = event summary (reusable section)     ▲ tap row → Event Detail
```

Hierarchy: row order and the sold→expected gap are **[GLANCE]** — the
whole point of this screen is triage without opening anything. Confidence
dots and the flag are **[CONTEXT]** — visible per row, but no reasoning
text here (reasoning is Confidence Detail, reached from Event Detail).

---

## Venue Event List (desktop + mobile)

**Desktop** — same row pattern as Operations Dashboard, scoped and
unfiltered (no "needs attention" split — this list is already narrow):

```
┌──────────────────────────────────────────────────────────────────────┐
│ Venue X — Upcoming shows                          snapshot: as of 2h  │
├──────────────────────────────────────────────────────────────────────┤
│ EVENT                    DATE      SOLD→EXPECTED         CONF         │
│ ──────────────────────────────────────────────────────────────────── │
│ ▶ Artist A                Aug 12    420 → 260 (±40)       ●●●○        │
│ ▶ Artist C                Aug 13    600 → 310 (±90)       ●●○○        │
│ ▶ Artist E (residency)    Aug 16    300 → 275 (±15)       ●●●●        │
└──────────────────────────────────────────────────────────────────────┘
```

**Mobile** — stacked cards, same fields, one column:

```
┌───────────────────────────┐
│ Venue X — Upcoming          │
│ as of 2h ago                │
├───────────────────────────┤
│ Artist A · Aug 12            │
│ 420 sold → 260 exp (±40)     │
│ ●●●○                          │
├───────────────────────────┤
│ Artist C · Aug 13            │
│ 600 sold → 310 exp (±90)     │
│ ●●○○                          │
├───────────────────────────┤
│ Artist E (residency)· Aug 16 │
│ 300 sold → 275 exp (±15)     │
│ ●●●●                          │
└───────────────────────────┘
   tap card → Event Detail
```

---

## Event Detail (desktop)

```
┌──────────────────────────────────────────────────────────────────────┐
│ ← Back        Artist C — Venue X — Aug 13              as of 2h ago   │
├──────────────────────────────────────────────────────────────────────┤
│                                                                        │
│   EXPECTED ATTENDANCE                                                 │ [GLANCE]
│   310 people  (likely range: 270–350)                                 │ [GLANCE]
│   Capacity: 650   ·   Sold: 600   ·   Fill: 92%                       │ [GLANCE]
│                                                                        │
│   Confidence: ●●○○  Lower — touring show, thin history      [Details ▾]│ [CONTEXT]→[INSPECT]
│                                                                        │
├──────────────────────────────────────────────────────────────────────┤
│  TICKET MIX                                                            │ [CONTEXT]
│  Paid:      380 tickets  (historically ~94% show up)                  │
│  Courtesy:  220 tickets  (historically ~40% show up — drives most      │
│             of the gap between sold and expected)                     │
├──────────────────────────────────────────────────────────────────────┤
│  RECOMMENDATION                                                        │ [CONTEXT]
│  ⚠ Wide uncertainty — staff toward the upper end of the range (350),  │
│    not the point estimate. This event has little history to lean on.  │
├──────────────────────────────────────────────────────────────────────┘
```

**Mobile** — same content, single column, confidence and recommendation
collapsed by default (tap to expand), so the glance block is reachable
without scrolling:

```
┌───────────────────────────┐
│ ← Artist C · Aug 13           │
│ as of 2h ago                  │
├───────────────────────────┤
│ EXPECTED                       │
│ 310 people                     │ [GLANCE]
│ range 270–350                  │
│ sold 600 · cap 650 · 92% full  │
├───────────────────────────┤
│ Confidence ●●○○  [Details ▾]   │ [CONTEXT]
├───────────────────────────┤
│ ⚠ Recommendation  [Show ▾]     │ [CONTEXT]
└───────────────────────────┘
```

Framing note: when entered from **Operations Dashboard**, the header
emphasizes cross-event relevance ("why this made the attention list");
when entered from **Venue Event List**, the header emphasizes venue prep
context (capacity/fill front and center, as drawn above). Same screen,
same layout skeleton — only the opening emphasis line differs, per
`docs/SCREEN_FLOW.md`.

---

## Operations Recommendations (desktop)

```
┌──────────────────────────────────────────────────────────────────────┐
│ ← All events        Needs attention (4)                as of 2h ago   │
├──────────────────────────────────────────────────────────────────────┤
│ ▶ Artist C — Venue X — Aug 13                                          │
│   ⚠ Wide uncertainty (270–350) — thin history, staff toward upper end │ [GLANCE]
│ ──────────────────────────────────────────────────────────────────── │
│ ▶ Artist F — Venue Y — Aug 15                                          │
│   ⚠ Heavy courtesy mix — expect line to move faster than sold count   │
│     suggests                                                          │
│ ──────────────────────────────────────────────────────────────────── │
│ ▶ Artist G — Venue Z — Aug 16                                          │
│   ⚠ Low match coverage — forecast leans mostly on population average  │
└──────────────────────────────────────────────────────────────────────┘
   ▲ tap row → Event Detail (full reasoning)
```

Hierarchy: the recommendation text itself is **[GLANCE]** here (that's the
entire purpose of this filtered screen) — full reasoning/data behind it
stays one level down, in Event Detail → Confidence Detail.

---

## Confidence Details (expansion — desktop panel / mobile sheet)

**Desktop** (inline expansion within Event Detail):

```
┌──────────────────────────────────────────────────────────────────────┐
│  CONFIDENCE — Artist C, Aug 13                              [Close ×] │
├──────────────────────────────────────────────────────────────────────┤
│  Overall: ●●○○  Lower confidence                                      │ [GLANCE]
│                                                                        │
│  Why:                                                                  │ [INSPECT]
│   • Touring show — no prior date at this venue to compare against     │
│   • Most buyers for this show could not be matched to known history   │
│   • Forecast relies mostly on this artist's average from other shows  │
│                                                                        │
│  Likely range: 270–350 people (vs. point estimate of 310)             │
│  This range is wider than usual because of the two factors above.     │
└──────────────────────────────────────────────────────────────────────┘
```

**Mobile** (bottom sheet, same content, full width):

```
┌───────────────────────────┐
│  Confidence           [×]  │
├───────────────────────────┤
│  ●●○○  Lower confidence    │ [GLANCE]
│                                │
│  Why:                          │ [INSPECT]
│  • Touring — no venue history  │
│  • Most buyers unmatched       │
│  • Leans on artist average     │
│                                │
│  Range: 270–350 (est. 310)     │
└───────────────────────────┘
```

---

## Door Mode (mobile)

```
┌───────────────────────────┐
│  Artist B — Venue Y            │
│  Tonight                       │ [GLANCE]
├───────────────────────────┤
│                                │
│                                │
│        BUSY NIGHT              │ [GLANCE]
│       ~165 expected            │ [GLANCE]
│      (150–180 likely)          │
│                                │
│                                │
├───────────────────────────┤
│  Mostly paid tickets —          │ [CONTEXT]
│  line will track sold count     │
│  closely tonight.               │
├───────────────────────────┤
│  as of 6h ago                   │ [CONTEXT]
└───────────────────────────┘
```

One screen, no scrolling to reach the headline, no navigation elsewhere.
The single supporting line is the only **[CONTEXT]** allowed to share the
screen with the **[GLANCE]** answer — nothing from **[INSPECT]** ever
appears here, per `docs/SCREEN_FLOW.md`'s Door Mode definition.

---

## Empty states

**Operations Dashboard — nothing needs attention** (a positive state, must
not look broken or blank):

```
┌──────────────────────────────────────────────────────────────────────┐
│  [ All upcoming (30) ]   [ Needs attention (0) ]                      │
├──────────────────────────────────────────────────────────────────────┤
│                                                                        │
│              ✓  Nothing flagged right now.                            │
│                 All 30 upcoming events look within normal range.      │
│                                                                        │
└──────────────────────────────────────────────────────────────────────┘
```

**Door Mode — no event assigned to this device/shift**:

```
┌───────────────────────────┐
│                                │
│    No event assigned to        │
│    this device right now.       │
│                                │
│    Check with your manager      │
│    if this seems wrong.         │
│                                │
└───────────────────────────┘
```

---

## Loading states

**Operations Dashboard — skeleton rows** (structure visible immediately,
content fills in — never a blank screen with only a spinner):

```
┌──────────────────────────────────────────────────────────────────────┐
│  [ All upcoming ]   [ Needs attention ]                                │
├──────────────────────────────────────────────────────────────────────┤
│ ░░░░░░░░░░░░░░░░░░░░░  ░░░░░░░░  ░░░░░░░░░░░░░░░░  ░●○○               │
│ ░░░░░░░░░░░░░░░░░░░░░  ░░░░░░░░  ░░░░░░░░░░░░░░░░  ░●○○               │
│ ░░░░░░░░░░░░░░░░░░░░░  ░░░░░░░░  ░░░░░░░░░░░░░░░░  ░●○○               │
└──────────────────────────────────────────────────────────────────────┘
```

**Door Mode — loading, showing last cached value if one exists** (must
never show a bare spinner with no fallback — this is the highest-stakes
screen for that failure per `docs/PRODUCT_PRINCIPLES.md`):

```
┌───────────────────────────┐
│  Artist B — Venue Y            │
│  Tonight                       │
├───────────────────────────┤
│    Updating…                   │
│    Showing last known:          │
│                                │
│      ~165 expected              │
│     (150–180 likely)            │
│                                │
│    as of 6h ago                 │
└───────────────────────────┘
```

---

## Error states

**Operations Dashboard — stale snapshot** (data loaded, but old enough to
flag — this is a warning banner, not a blocking error):

```
┌──────────────────────────────────────────────────────────────────────┐
│ ⚠ This snapshot is 3 days old — numbers may not reflect recent sales. │
├──────────────────────────────────────────────────────────────────────┤
│  [ All upcoming (30) ]   [ Needs attention (4) ]                      │
├──────────────────────────────────────────────────────────────────────┤
│  ... rows shown normally, still usable ...                            │
└──────────────────────────────────────────────────────────────────────┘
```

**Door Mode — failed to load, no cache available** (the true failure
case — rare, since a cache should almost always exist, but must degrade
honestly rather than show a fake number):

```
┌───────────────────────────┐
│  Artist B — Venue Y            │
│  Tonight                       │
├───────────────────────────┤
│                                │
│   Couldn't reach tonight's      │
│   numbers, and nothing is       │
│   cached on this device.        │
│                                │
│   [ Try again ]                 │
│                                │
│   Ask your manager for a        │
│   verbal estimate if this        │
│   doesn't clear up.             │
└───────────────────────────┘
```

Every error/stale state speaks in operational language, per
`docs/PRODUCT_PRINCIPLES.md` — no status codes, no "fetch failed," no
backend terminology.

---

Waiting for review before implementation.
