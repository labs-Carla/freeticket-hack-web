# Design System

Status: Sprint 2, pre-implementation. Builds on the full UX set
(`docs/PRODUCT_PRINCIPLES.md` through `docs/WIREFRAMES.md`). This is a
visual language for implementation, not a brand book — every decision
below exists to make the wireframes buildable consistently, not to give
FreeTicket a look. No React yet.

Color guidance in this document follows a validated, CVD-safe palette
methodology (fixed hue order, checked lightness/chroma/contrast bands,
reserved status tokens) rather than hand-picked hex values — see
"Color System" for the concrete tokens and how they were chosen.

---

## Visual Identity

### Design principles

Direct extensions of `docs/PRODUCT_PRINCIPLES.md`, restated as visual
rules:

- **The answer is bigger than the reasoning.** Whatever a screen's
  glance-layer number is, it is visually dominant; everything at the
  context and inspect layers is visually quieter, by size, weight, and
  position — never by color alone.
- **Confidence is felt, not just stated.** A low-confidence number should
  visually read as less certain (softer weight, a visible range, a
  status cue) — never presented with the same visual authority as a
  well-supported one.
- **Nothing here is decorative.** Every color, icon, and animation carries
  meaning (status, identity, or emphasis). If a visual choice doesn't
  encode something, it doesn't belong.
- **Calm under real stakes.** This tool informs staffing and security
  decisions. The visual language stays measured even when the data isn't
  — an uncertain or "needs attention" state is flagged clearly, never with
  alarm-style visual noise (no flashing, no saturated red fields, no
  aggressive iconography).

### Product personality

The product should feel like a **calm, precise, experienced operations
colleague** — not a flashy analytics dashboard, not a consumer app. It has
strong opinions grounded in real signal (per the backend's precision-first
design) and says so plainly, including when it isn't sure. Think: a good
duty manager's handoff notes, not a boardroom slide deck.

### Tone

- Plain, operational language throughout (per `PRODUCT_PRINCIPLES.md`,
  "speak operationally, not technically") — visual tone matches: no
  jargon-coded iconography, no chart types a non-technical reader has to
  learn to parse.
- Confident where the data supports it, explicitly hedged where it
  doesn't — never falsely precise, never needlessly alarmist.
  "Uncertain" is a legitimate, calmly-presented tone, not a warning
  klaxon.
- Consistent voice across all three surfaces. Door Mode is terser, not a
  different personality — the same product talking faster because the
  moment demands it.

---

## Color System

Colors are assigned **by job** (identity, magnitude, status), following a
fixed, pre-validated palette rather than picked ad hoc — this keeps every
color choice colorblind-safe and contrast-checked by construction. Product
engineers should treat the tokens below as the complete palette; do not
introduce a new hex value without re-validating it the same way.

### Primary

`#2a78d6` (light) / `#3987e5` (dark) — a mid saturation blue.

**Use for**: primary interactive elements — primary buttons, links, active
tab/filter state, focus outlines, the confidence "well-supported" accent
where a hue (not a status color) is appropriate. This is categorical slot
1 in the underlying palette; reserved as *the* brand-interactive color, not
reused for status or data identity elsewhere.

### Secondary

`#4a3aa7` (light) / `#9085e9` (dark) — violet.

**Use for**: structural, non-actionable distinctions that aren't
status — specifically the residency-vs-touring badge (per
`docs/WIREFRAMES.md`) and any future "kind of thing" distinction that
isn't a call to action and isn't a health signal. Used sparingly; never
for buttons.

### Success

`#0ca30c` (light) / `#0ca30c` (dark, `#0ca30c`→ contrast-checked at 5.19
against the dark surface).

**Use for**: healthy/normal-range states — an event with strong
confidence, a successfully completed action, the "nothing flagged" empty
state. Always paired with an icon and a label, never color alone (see
Accessibility).

### Warning

`#fab219` (light) / same hex, revalidated for the dark surface at 9.49
contrast.

**Use for**: "worth a look" states below full confidence — the 2nd-lowest
confidence tier, a moderately stale snapshot, a recommendation that's
advisory rather than urgent. On the light surface this token sits below
3:1 contrast by design (per the underlying palette's own documentation) —
**always** ship it with a visible icon and text label, never as a
color-only fill or dot.

### Danger

`#d03b3b` (light) / `#e66767`-equivalent step (dark).

**Use for**: the lowest confidence tier, a failed load with no cached
fallback, a hard error state. Reserved for genuinely blocking or
high-severity situations — not for routine "needs attention" flags (that's
Warning). Danger should be rare on screen; if it isn't, the underlying
data situation is the problem, not the palette.

### Information

Primary blue at reduced weight (tinted background, full-strength text) —
**not** a status color. Use for neutral, non-judgmental notices: the
snapshot "as of" indicator, a tip, a non-urgent explanatory note. The
distinction from Warning matters: Information says "here's context,"
Warning says "here's a concern."

### Neutral scale

| Role | Light | Dark |
|---|---|---|
| Page background | `#f9f9f7` | `#0d0d0d` |
| Card/surface background | `#fcfcfb` | `#1a1a19` |
| Primary text | `#0b0b0b` | `#ffffff` |
| Secondary text | `#52514e` | `#c3c2b7` |
| Muted text (axis labels, timestamps) | `#898781` | `#898781` |
| Hairline / gridline | `#e1e0d9` | `#2c2c2a` |
| Border / divider | `rgba(11,11,11,0.10)` | `rgba(255,255,255,0.10)` |

The neutral scale carries the majority of every screen — per "simplicity
over density," color is the exception, not the rule. A screen that's
mostly neutral with a few precise color accents is correct; a screen with
color everywhere has lost the signal.

### When to use which

| Situation | Token |
|---|---|
| A button, link, active filter | Primary |
| Residency/touring or similar structural badge | Secondary |
| Strong confidence, completed action, "all clear" | Success |
| Moderate concern, advisory recommendation, minor staleness | Warning |
| Low confidence, blocking error, major staleness | Danger |
| Contextual/neutral notice, timestamps, tips | Information |
| Everything else — text, backgrounds, borders, chart chrome | Neutral scale |

---

## Typography

### Font family

System sans throughout: `system-ui, -apple-system, "Segoe UI", sans-serif`.
No serif, no display face, anywhere — including hero numbers. This keeps
load performance high (no webfont) and matches the "calm, not decorative"
personality.

### Heading hierarchy

| Level | Use | Weight |
|---|---|---|
| H1 | Page/screen title (e.g. "Operations Dashboard") | Semibold |
| H2 | Major section within a screen (e.g. "Ticket Mix") | Semibold |
| H3 | Subsection / card title | Medium |

Headings are sized for clear hierarchy but never oversized for effect —
this product's hierarchy is carried by the glance/context/inspect
structure (per `docs/INFORMATION_ARCHITECTURE.md`), not by heading
theatrics.

### Body text

Base body text is the default reading size for all descriptive and
supporting copy (recommendation reasoning, confidence explanations, empty/
error state messages). Line height generous enough for quick scanning
under time pressure (Door Mode especially).

### Labels

Small, muted-color, often uppercase-tracked micro-labels for field names
above values (e.g. "EXPECTED ATTENDANCE," "CONFIDENCE") — always paired
with the value they describe, never standalone.

### Numbers

- **Hero/glance numbers** (expected attendance, Door Mode's headline):
  large, proportional figures (not tabular) — these are read as a single
  value, not compared column-to-column.
  Numbers - tabular-nums for tables/aligned figures, proportional for hero numbers
- **Tabular contexts** (tables, aligned columns of sold/expected/capacity):
  `font-variant-numeric: tabular-nums` so digits align vertically for fast
  scanning down a column — this is the Operations Dashboard's primary
  reading mode.

### Tables

Numeric columns right-aligned with tabular figures; text columns
left-aligned. Row height generous enough for comfortable tap targets on
the Venue Manager's mobile use, even though the primary table surface is
desktop.

---

## Spacing

### Grid

An 8px base unit. All spacing (padding, gaps, margins) is a multiple of
8px (with 4px allowed as a half-step for tight contexts like icon-to-label
gaps). This keeps every screen's rhythm consistent without engineers
hand-picking pixel values.

### Margins

Page content is inset from the viewport edge by a consistent margin per
breakpoint — tighter on mobile (16px) to maximize usable width on small
screens, wider on desktop (32–48px) so content doesn't stretch edge to
edge on large monitors.

### Card spacing

Internal card padding is consistent across all card types (event summary
rows, KPI cards, recommendation cards) — generous enough that dense data
(the Operations Dashboard's rows) still reads as separate, scannable
units, not a cramped table. Gap *between* cards in a list is smaller than
the padding *inside* a card, so cards read as grouped content, not
disconnected blocks.

### Page spacing

Major sections within a page (e.g. Event Detail's glance block → ticket
mix → recommendation) are separated by a consistent vertical rhythm large
enough to read as distinct sections without needing heavy dividers to do
that work — the "simplicity over density" principle applies to whitespace,
not just to what data is shown.

---

## Components

Visual behavior only — no implementation detail.

### Cards

Flat surface, hairline border (not heavy shadow) to distinguish from
page background — consistent with the "calm" personality; drop shadows
are reserved for genuinely elevated/overlaid content (Confidence Detail's
panel/sheet), not routine cards. Rounded corners, consistent radius across
all card types. A card is a unit — its whole area is not necessarily
clickable unless the card *is* a navigation target (event summary rows
are; KPI cards on a detail page are not).

### Buttons

Three tiers: **Primary** (solid Primary-color fill, for the one dominant
action on a screen — rare in this product, since most screens are
read-first), **Secondary** (outlined/ghost, for supporting actions like
"switch filter"), **Tertiary/text** (no border, for low-emphasis actions
like "back"). All buttons have a visible focus outline, a hover state, and
a disabled state (reduced opacity, no hover response). Button labels are
always plain-language verbs, never icon-only except for well-understood,
labeled-on-hover cases (e.g. a close `×`).

### Inputs

Minimal input surface in this product (mostly filters/toggles, not forms,
per `docs/INFORMATION_ARCHITECTURE.md`'s minimal navigation finding).
Filter/sort controls follow a consistent pattern: a row of toggle-style
tabs (e.g. "All upcoming" / "Needs attention") rather than a dropdown,
since there are only ever a couple of options — the toggle's active state
uses the Primary color, inactive states stay neutral.

### Tables

Header row is sticky on scroll (Operations Dashboard's long list). Rows
have a subtle hover state (background tint, neutral scale, not a color
token) to aid scanning. No zebra striping — rely on the 8px grid and row
height for separation, keeping the surface calm. Sort/active-column
indicated with a small neutral-colored arrow, never by recoloring the
column.

### Badges

Small, pill-shaped, compact label + optional icon (e.g. "Residency").
Uses the Secondary token for structural badges, status tokens only when a
badge genuinely communicates health/confidence (in which case it follows
Status Chip rules below, not Badge rules).

### KPI cards

Follow a stat-tile contract: one glance-level value, an optional
delta/range shown smaller and secondary-colored beneath it, and an
optional micro-label above. This is the pattern behind Event Detail's
"Expected Attendance" block and any future summary tile — value first,
supporting context clearly subordinate, never a chart squeezed into a
tile that a single number would serve better.

### Confidence indicators

A 4-segment dot scale (●●●●) mapped to the status tokens by fill count and
color together — **never color alone**: the dot count is itself the
redundant, colorblind-safe encoding, and every confidence indicator is
always accompanied by a short plain-language label ("Lower confidence,"
"Well supported"). This is the single most-reused status element in the
product (Dashboard rows, Event Detail, Confidence Detail, Door Mode's
simplified version) — it must look and behave identically everywhere it
appears.

### Recommendation cards

A bordered card (Warning or Danger token for the border/icon only, never a
full-bleed color fill — keeps the "calm" personality even when flagging
something) with a leading icon, a short bolded headline (the
recommendation itself), and a plain-language reasoning line beneath. Only
rendered when a recommendation genuinely applies (per UC-5) — never shown
empty or as a placeholder.

### Status chips

Compact, icon + label + status-color combination, used for anything that
communicates state at a glance in a list context (e.g. a small "⚠ narrow
margin" chip in a dashboard row). Same rule as confidence indicators:
color is never the only signal — the icon and label carry the meaning
independently.

### Navigation

A slim, persistent top bar on the Operations and Venue desktop surfaces:
current scope/wayfinding (which list, which event) on the left, the
snapshot "as of" indicator on the right (per
`docs/INFORMATION_ARCHITECTURE.md`'s reusable snapshot-status section).
No deep menu — consistent with the two-levels-deep information
architecture already agreed. Active tab/filter uses the Primary color
underline or fill; inactive tabs stay neutral.

### Sidebar

Not a primary navigation element in this product — the approved
information architecture is intentionally shallow enough that a full nav
sidebar would be over-building. Where a sidebar-shaped surface is useful
(e.g. holding role/venue scope and the snapshot indicator persistently
alongside a long Operations Dashboard list on very wide viewports), it's a
narrow, optional **utility rail**, not a navigation tree — collapsible,
and absent entirely below desktop width.

### Mobile navigation

Venue Manager's mobile views keep a minimal top bar (back affordance +
current event/venue name + snapshot indicator) — same visual language as
desktop, condensed. Door Mode has **no navigation chrome at all**, per
`docs/SCREEN_FLOW.md` — the entire viewport is the answer.

---

## Charts

Every recommendation below follows a "the data's job picks the form"
rule — color and chart type are chosen for what they encode, not for
visual variety. This product's chart needs are deliberately small (30
events, a handful of encodings) — resist reaching for chart types the data
doesn't call for.

### Attendance forecast (single event)

**Recommend**: a KPI/stat-tile presentation — the expected-attendance
number as the hero figure, with a compact horizontal range mark (min–max)
directly beneath it, not a full chart. **Why**: per the form-selection
rule, "a single current value" is a stat tile, not a chart; wrapping one
number in axes and gridlines would add visual weight without adding
information. The range mark is a lightweight secondary element, not a
second chart.

### Attendance forecast (cross-event comparison — Operations Dashboard)

**Recommend**: a **dumbbell** mark per row — two points (sold, expected)
connected by a line, one hue with two shades (e.g. a muted neutral dot for
"sold," a Primary-colored dot for "expected"). **Why**: this is exactly a
before→after-per-item comparison, which the chart-selection heuristic
maps directly to a dumbbell; it makes the sold-vs-expected *gap* — the
single most decision-relevant fact per event — instantly visible across
many rows without needing a legend per row.

### Confidence interval

**Recommend**: a horizontal range/whisker mark attached to the point
estimate (not a standalone chart) — a thin line spanning the low–high
range with a filled marker at the point estimate. **Why**: this is
magnitude-with-uncertainty on a single axis; a whisker is the minimal mark
that shows both the estimate and its range without introducing a second
chart form or a misleading sense of precision (e.g. a smooth probability
curve would imply more granularity than the underlying Monte Carlo output
actually supports for a lay reader).

### Ticket composition (paid vs. courtesy)

**Recommend**: a horizontal **stacked bar**, two segments (Secondary
categorical slots, not status colors — this is identity/composition, not
health). **Why**: this is a textbook part-to-whole job with only two
categories and event names that can be long — horizontal stacking reads
better than a pie and scales to a list of events better than a donut ever
would.

### Capacity usage (fill rate)

**Recommend**: a **meter** — a same-ramp horizontal track filled to the
`tickets_sold / capacity` ratio. **Why**: this is a single ratio against a
known limit, which is precisely the meter's job per the form-selection
rule — a full bar chart or gauge would overstate a single number's
complexity.

### Historical attendance (July siblings, residency trend)

**Recommend**: a simple **line chart**, one series, single hue (Primary),
shown only where relevant (residency events with real July history, per
UC-2/UC-4) — not present for touring events with no siblings to trend.
**Why**: this is a straightforward trend-over-time job; a single-series
line in one hue is the calmest, most legible way to show "has this been
rising, falling, or steady," which is exactly the question a Venue Manager
asks when they open a residency show's confidence detail.

**Across all charts**: never dual-axis, never a rainbow of colors for what
is fundamentally a two- or three-value comparison, and every chart has a
table-view or plain-text equivalent available for accessibility (see
Accessibility below).

---

## Icons

**Recommend**: a single, consistent outline icon family with uniform
stroke width (e.g. Lucide or an equivalent open, MIT-licensed outline
set) — never mix icon families or mix outline and filled styles within
the same context.

**Usage rules**:
- Icons are always paired with a text label in any status/confidence
  context — per the accessibility rule that color and iconography together
  are never the *only* signal; text is the final, unambiguous layer.
- A small fixed set of sizes only (e.g. compact-inline, standard,
  emphasized) — no arbitrary icon sizing per screen.
- Filled/solid icon variants are reserved for active/selected states only
  (e.g. an active nav item); everything else stays outline, keeping the
  visual language calm and consistent.
- No decorative icons. If an icon doesn't map to a specific, repeatable
  meaning (warning, residency, back, close, expand), it doesn't belong.

---

## Responsive Design

### Desktop

The primary surface for the Operations Manager and the default for the
Venue Manager's planning sessions. Wide enough to show the Operations
Dashboard's full row density and Event Detail's multi-section layout side
by side or in a generous single column, per
`docs/INFORMATION_ARCHITECTURE.md`'s layout guidance. Sidebar/utility
rail (if used) only appears at this width.

### Tablet

Serves the Venue Manager's mixed-device reality — venue event list and
event detail both need to hold up reasonably here. Table layouts condense
toward the mobile card pattern before they'd need horizontal scrolling;
per `docs/INFORMATION_ARCHITECTURE.md`, no page in this product should
ever require horizontal scroll for primary content.

### Mobile

Single-column, card-based throughout for the Venue Manager's mobile
views — same visual language as desktop, denser vertical stacking, larger
tap targets. This is also the Door Staff device, but Door Mode is a
distinct case (below), not just "mobile Operations."

### Door Mode (mobile) — special case

The strictest surface in the system, and the one every other responsive
rule bends toward, not the other way around:

- **No navigation chrome, no scroll for the primary answer** — the
  headline number is visible the instant the screen loads.
- **Large, high-contrast type** for the headline — must be legible in
  bright outdoor light or a dim venue entrance, which pushes contrast
  requirements above the general AA floor wherever feasible.
- **Large tap targets** (44px minimum) for the rare interactive element
  (e.g. "try again" on a failed load) — designed for one-handed,
  imprecise use.
- **Minimal reliance on color** specifically here — bright sunlight
  washes out subtle hue differences more than any other context this
  product is used in, so the busy/quiet/uncertain read leans on bold text
  and icon shape as much as on the status token.
- **Deliberately the smallest, least dense screen in the product** — this
  is not an underdeveloped mobile view of a bigger idea, it's the fully
  realized design for its own constraint, per `docs/PRODUCT_PRINCIPLES.md`.

---

## Motion

Motion in this product is functional, never expressive:

- **Standard transition**: short (roughly 150–200ms), ease-out, used for
  hover states, expand/collapse (Confidence Detail opening), and tab
  switches. Nothing bounces, overshoots, or springs.
- **Expand/collapse** (Confidence Detail, recommendation reveal on
  mobile): height/opacity transition only — content should feel like it's
  being revealed, not flown in.
- **Loading**: a gentle, low-contrast shimmer/pulse on skeleton content
  rather than a spinning indicator wherever a skeleton shape is available
  (per `docs/WIREFRAMES.md`'s loading states) — a spinner is reserved for
  the rare case with no meaningful skeleton to show.
- **Stale/error banners**: a brief slide/fade in, not attention-grabbing
  motion — the message itself carries urgency, not the animation.
- **No chart animation flourishes** — data appears, it doesn't animate in
  bar-by-bar or count up; this keeps the "calm, precise" personality and
  avoids implying real-time movement the data doesn't have (per
  `docs/PRODUCT_PRINCIPLES.md`, "be honest that this is a snapshot").
- **`prefers-reduced-motion` is respected everywhere** — every transition
  above degrades to an instant state change, no exceptions.

---

## Accessibility

### Contrast

Text meets WCAG AA (4.5:1 for body text, 3:1 for large text) against its
surface in both light and dark mode. Where a status token itself sits
below the general contrast floor by design (Warning and Danger on the
light surface, per the palette's own documentation), the token is never
used alone — it always ships with a visible icon and text label, which
carry the required contrast independently.

### Keyboard navigation

Every interactive element (tabs, expandable sections, buttons, table sort
controls) is reachable and operable by keyboard alone, with a visible
focus outline (Primary color) at every stop. Tab order follows the same
glance → context → inspect reading order the information architecture
already defines — a keyboard user encounters information in the same
priority a sighted mouse user would scan it in.

### Color independence

No status, confidence, or category is ever encoded by color alone,
anywhere in the product — every color-carrying element pairs with a
redundant channel: an icon, a text label, a dot count, or shape. This
isn't a nice-to-have layered on afterward — it's load-bearing given how
much of this product's value is "how much should I trust this number,"
which must be legible to colorblind users exactly as clearly as to anyone
else.

### Screen reader considerations

Semantic HTML throughout (real headings, real lists, real tables) rather
than visually-styled divs, so structure is available to assistive tech
without extra work. Icon-only interactive elements (e.g. a close button)
carry an accessible label. Stale/error banners are announced via a live
region so a screen reader user doesn't miss a state change that a sighted
user would see appear. Every chart has a plain data/table equivalent
available, not just a visual rendering.

---

## Empty, Loading and Error States

A consistent visual language across all three, applied per
`docs/WIREFRAMES.md`'s concrete examples:

- **Empty** (a legitimate "nothing here" state, e.g. "nothing flagged
  right now"): neutral tone, a calm icon (not a sad/broken graphic),
  affirmative or explanatory copy — visually this should look
  *intentional*, never like a loading state that got stuck or a page that
  broke.
- **Loading**: skeleton shapes matching the eventual content's layout
  (never a bare centered spinner on a screen that has structure to
  preview), using the Neutral scale only — no status color appears during
  loading, since nothing is known to be good or bad yet. Door Mode's
  loading state specifically always shows the last cached value alongside
  an "updating…" cue rather than blanking the screen.
- **Error/stale**: Warning-token treatment for non-blocking issues (a
  stale snapshot banner sitting above otherwise-usable content) and
  Danger-token treatment reserved for genuinely blocking failures (Door
  Mode with no cache and no connection) — visually distinct from each
  other, and both visually distinct from Empty, so a person can tell at a
  glance "this is fine but old," "this failed," or "there's genuinely
  nothing here" without reading closely.

The rule underneath all three: **never let "nothing to show" and
"something went wrong" look the same.** They require different reactions
from the person looking at them, and the design has to make that
difference legible instantly.

---

## Implementation Guidelines

Practical notes for the React team, once implementation starts:

- **Tokens, not raw values.** Define every color, spacing unit, radius,
  and type size in this document as a design token (CSS custom property or
  equivalent) in one central theme file, referenced by role everywhere —
  never a hardcoded hex or pixel value in a component. This is what makes
  light/dark mode and any future palette adjustment a one-file change.
- **Light/dark via a single mechanism.** Support both the OS-level
  `prefers-color-scheme` and an explicit user toggle, with the explicit
  toggle always winning — define both scopes once in the theme file rather
  than re-implementing the override per component.
- **Build the reused elements once, centrally.** Confidence indicator,
  status chip, recommendation card, and KPI/stat tile each appear on
  multiple screens (per `docs/SCREEN_FLOW.md`) — implement each as a
  single shared component with no per-page variants, so the icon+label+
  color pairing rule can't be silently broken on one screen and not
  another.
- **Keep charts lightweight and hand-built.** Given the small chart
  vocabulary this product actually needs (a dumbbell row, a whisker mark,
  a two-segment stacked bar, a meter, one simple line), prefer minimal
  custom SVG/CSS over pulling in a heavy general-purpose charting library
  — consistent with the backend team's own "don't over-engineer for this
  scale" judgment call, and it keeps Door Mode's performance budget
  (`docs/PRODUCT_PRINCIPLES.md`) protected from unrelated chart-library
  weight.
- **Door Mode is its own lightweight surface.** Consider shipping it as a
  separately-loadable route/bundle so its performance profile isn't
  coupled to the Operations/Venue surfaces' larger footprint.
- **No new colors without re-validation.** If a future screen seems to
  need a color outside this document's token set, that's a signal to
  return to this document and extend it deliberately (with the same
  contrast/colorblind-safety diligence used here) — not to pick a
  one-off hex value in a component file.
- **Accessibility and state-handling are part of "done."** Every component
  ships with its focus/keyboard behavior and its empty/loading/error
  presentation from the start — these are not follow-up polish tickets,
  per `docs/PRODUCT_PRINCIPLES.md`.
- **Respect `prefers-reduced-motion` at the app-shell level once**, so
  individual components don't each need to re-implement the check.

---

Waiting for review before implementation.
