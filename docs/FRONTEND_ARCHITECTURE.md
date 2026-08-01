# Frontend Architecture

Status: Sprint 2, pre-implementation. Builds on the full approved set
(`docs/PRODUCT_UNDERSTANDING.md` through `docs/DESIGN_SYSTEM.md`). Defines
how the codebase is organized and how data flows through it — not
components, not visual output. No UI is built yet.

The current repo is an unmodified Vite + React 19 + TypeScript scaffold
(`react-dom` only; no router or state library installed yet). This
document defines what gets added and how it's structured, so
implementation starts from an agreed shape rather than accreting one
ad hoc.

## A note on scope before the folder structure

Reviewing the backend's `docs/DATA_MODEL.md` against what the approved
wireframes actually need surfaced a real gap worth stating up front,
because it shapes several sections below: **`matches.csv` and
`forecast.csv` — the only two contract-stable deliverable files per
`docs/PRODUCT_UNDERSTANDING.md` — do not carry venue, capacity, ticket-type
mix, or residency/touring status.** Those fields live in the backend's
`freeticket.events`/`freeticket.artists` resources, which the backend
pipeline consumes internally but does not re-export as a deliverable.
Event Detail, the Operations Dashboard, and Confidence Detail all need
those fields per `docs/WIREFRAMES.md`.

Two non-exclusive resolutions exist, neither decided yet: (a) the backend
deliverable contract gets extended to include an events export, or (b) the
frontend fetches `freeticket.events`/`freeticket.artists` directly from the
same hackathon API the backend uses (`docs/IMPLEMENTATION_PLAN.md`
confirms these are public, paginated resources independent of the backend
repo's own pipeline). This architecture is built so either resolution is
a data-layer change only — see "CSV ingestion strategy" and "Future API
integration strategy." For now, mock data models the enriched shape the
UI needs, flagged clearly as a mock-only assumption.

---

## Folder structure

```
src/
  app/                    # composition root: routing, providers, layout shell
    App.tsx
    routes.tsx
    providers.tsx

  features/                # route-level screens, one folder per screen group
    operations/             # Operations Dashboard, Operations Recommendations
    venue/                    # Venue Event List
    events/                    # Event Detail + Confidence Detail (shared, see below)
    door/                        # Door Mode

  components/               # design-system primitives — shared, presentational only
    Card/  Button/  Badge/  KPICard/  StatusChip/
    ConfidenceIndicator/  RecommendationCard/  Table/
    charts/  DumbbellRow/  RangeWhisker/  StackedBar/  Meter/  TrendLine/
    EmptyState/  LoadingSkeleton/  ErrorBanner/

  data/                      # the only layer that knows where data comes from
    csv/                        # CSV fetch + parse (current source)
    mock/                        # fixtures for local dev (flagged where enriched)
    repository.ts                 # the port interface features/hooks depend on

  models/                     # domain types + pure derivation logic
  hooks/                        # data-access hooks (fetch + cache domain models)
  lib/                            # pure, dependency-free utilities

  styles/                       # design tokens, global/reset styles
  assets/                        # images, static files

  main.tsx
```

This is feature-first, not type-first (no top-level `pages/`, `containers/`,
`views/` split) — `docs/INFORMATION_ARCHITECTURE.md` already established
three role-scoped surfaces sharing common data and components, and the
folder structure mirrors that directly rather than inventing a parallel
grouping.

---

## Module boundaries

A single dependency direction, checked by convention (and, once the team
wants it, by lint rule) — deliberately modeled on the backend's own
one-way `matching/ → forecasting/` discipline
(`freeticket-hack-backend/docs/PROJECT_ARCHITECTURE.md` §2), because the
same reasoning applies: a layer that can't be imported backward into is a
layer that stays independently testable and safe to change.

```
lib/            no internal dependencies — pure functions only
   ▲
models/         domain types + derivation; may use lib/
   ▲
data/           csv parsing, mocks, repository; uses models/ + lib/
   ▲
hooks/          data access/caching; uses data/ + models/
   ▲
components/     presentational primitives; uses lib/ only — never data/ or hooks/
   ▲
features/       screen composition; uses hooks/, models/, components/, lib/
   ▲                — never another feature's internals, never data/ directly
app/            routing + providers; uses features/ + hooks/ (for providers)
```

**Rules that follow from this**:
- `components/` never fetches data and never imports a feature or a hook —
  it receives everything through props. This is what makes the Design
  System's shared elements (confidence indicator, status chip,
  recommendation card, KPI card) safely reusable across three different
  screens without drift.
- `features/*` never import from each other's internals. Event Detail is
  shared by the Operations and Venue surfaces (per `docs/SCREEN_FLOW.md`)
  by living in its own `features/events/` folder that both `operations/`
  and `venue/` route into — not by one feature reaching into the other.
- `data/` is the only place that knows whether information came from a
  CSV file, a mock fixture, or (later) an API call. Nothing above it cares.
- No cycles, same as the backend's own explicit design decision — a
  feature never gets imported by a hook, a hook never gets imported by
  `data/`, etc.

---

## Component organization

Two tiers, matching the split `docs/DESIGN_SYSTEM.md` already draws
between design-system primitives and screen composition:

- **`components/`** — the visual vocabulary itself: `Card`, `Button`,
  `Badge`, `KPICard`, `ConfidenceIndicator`, `RecommendationCard`,
  `StatusChip`, `Table`, the chart primitives (`DumbbellRow`,
  `RangeWhisker`, `StackedBar`, `Meter`, `TrendLine`), and the shared
  `EmptyState`/`LoadingSkeleton`/`ErrorBanner` patterns. Each is a folder
  with the component, its styles (see "Styling organization"), and its
  own prop types — no business logic, no data fetching, no knowledge of
  "an event" or "a recommendation" as a domain concept beyond the props
  it's given.
- **`features/*/components/`** — composition specific to one screen group:
  e.g. `features/operations/components/EventRow.tsx` assembles
  `DumbbellRow` + `StatusChip` + `ConfidenceIndicator` into the specific
  row shape the Operations Dashboard needs. These components know about
  domain concepts and are not reused outside their feature folder — if one
  ever needs to be reused by a second feature, that's the signal to
  promote it into `components/` (see next section), not to import it
  across feature folders.

---

## Shared vs. feature components

The promotion rule is mechanical, not judgment-based, to avoid the
folder structure drifting over the course of implementation:

- **Lives in `components/` if**: it appears on more than one screen
  (per the reuse already documented in `docs/SCREEN_FLOW.md` and
  `docs/WIREFRAMES.md` — confidence indicator, status chip, recommendation
  card, and KPI/stat tile are known-shared from day one), **or** it's a
  pure design-system primitive with no domain awareness (`Card`, `Button`,
  `Badge`, `Table`).
- **Lives in `features/*/components/` if**: it's a specific composition
  of shared primitives for one screen's layout, and nothing in the
  approved wireframes suggests it's reused elsewhere (e.g. the Operations
  Dashboard's filter-tab bar, Door Mode's headline block).
- **Promotion, never duplication**: if a second feature later needs
  something that currently lives in one feature's folder, it moves to
  `components/` and both features import the shared version — it is never
  copy-pasted into the second feature.

---

## Routing strategy

A router (React Router or equivalent) with **role-scoped top-level
prefixes**, matching the three separate entry points
`docs/INFORMATION_ARCHITECTURE.md` defines — this is not one navigation
tree with a role switch inside it:

```
/ops                          → Operations Dashboard
/ops/recommendations           → Operations Recommendations (same list
                                  component, filtered — a real route so
                                  it's directly linkable/back-button-safe,
                                  per docs/SCREEN_FLOW.md's exit points)
/ops/events/:eventId            → Event Detail (Operations framing)

/venue                            → Venue Event List
/venue/events/:eventId              → Event Detail (Venue framing)

/door/:eventId                        → Door Mode (pre-scoped, no further routes)
```

**Event Detail is one shared route component** rendered from two path
prefixes, with framing (per `docs/SCREEN_FLOW.md`'s "opening emphasis line
differs") driven by which prefix it was reached from — not two separate
implementations.

**Confidence Detail is not a route.** Per
`docs/INFORMATION_ARCHITECTURE.md`, it's an expand/panel interaction
within Event Detail, implemented as local component state
(open/closed), not a navigation. It may optionally sync to a query
param later for shareability — not required for the MVP.

**Role determination**: no authentication exists yet
(`docs/PRODUCT_UNDERSTANDING.md` open question, still unresolved). For
this phase, the route prefix itself *is* the role boundary — reaching
`/door/...` is what puts a person in the Door Mode experience. This is
intentionally the simplest mechanism that satisfies the approved
information architecture without building access-control infrastructure
`docs/PRODUCT_VISION.md` explicitly scopes out for now; real
authorization is future work, not a Sprint 2 blocker.

Door Mode's route is a natural code-splitting boundary
(`React.lazy`/dynamic import) — it should ship as its own chunk so its
performance budget isn't coupled to the Operations/Venue bundle, per
`docs/DESIGN_SYSTEM.md`'s implementation guidance.

---

## State management strategy

Three distinct kinds of state, handled by three different mechanisms —
deliberately not one global store, because the data in this product is
overwhelmingly *read-only, cacheable, and derived*, not mutable app
state:

1. **Remote/derived data** (events, forecasts, matches, confidence,
   recommendations): fetched and cached through a small query layer
   (TanStack Query is the recommendation — lightweight, well-established,
   and it buys three things this product genuinely needs for free: caching
   with a visible "last fetched" timestamp for the snapshot-staleness
   indicator, background refetch, and a built-in stale-but-usable cache
   for Door Mode's offline/last-known-good requirement from
   `docs/WIREFRAMES.md`). This lives in `hooks/`, wrapping `data/`.
2. **Local UI state** (which filter tab is active, whether Confidence
   Detail is expanded, mobile nav open/closed): plain React `useState` /
   `useReducer`, scoped to the component or feature that owns it — no
   need to lift this higher than where it's used.
3. **Cross-cutting app state** (theme/light-dark override, if the app
   ships an explicit toggle beyond OS preference): a single small React
   Context at the `app/` level — not a general-purpose global store,
   just the one or two values that genuinely need to be available
   anywhere.

**No Redux/Zustand/global client store.** There's no complex,
cross-screen mutable state in this product — it's a read-and-decide tool
per `docs/PRODUCT_VISION.md`'s non-goals, not an app with forms, writes,
or optimistic updates. Introducing a general state library would be
solving a problem this product doesn't have.

---

## Mock data strategy

Needed now because the real data-delivery mechanism is still an open
question (`docs/PRODUCT_UNDERSTANDING.md`) and because, per the scope note
above, some fields the UI needs aren't in the two contract-stable CSVs at
all.

- **`data/mock/`** holds fixture data shaped exactly like the domain
  models in `models/` (not raw CSV rows) — small, hand-crafted, covering
  the states the wireframes explicitly call out: a well-matched residency
  event, a thin-history touring event, a near-sellout event, an event
  with an active recommendation, and at least one of each empty/stale/
  error condition from `docs/WIREFRAMES.md`.
- Fixtures for `matches.csv`/`forecast.csv`-derived fields are shaped
  like the real backend output (per `docs/PRODUCT_UNDERSTANDING.md`'s
  documented schemas) so swapping in real files is a drop-in.
- Fixtures for the **enriched fields** (capacity, venue, ticket mix,
  residency status) that aren't in the two deliverable CSVs are clearly
  commented as mock-only assumptions pending the scope decision noted
  above — so nobody mistakes a mocked capacity number for a validated one
  once real integration starts.
- The mock repository implements the exact same `repository.ts` interface
  the real CSV-backed one does (see "CSV ingestion strategy"), selected by
  a single dev-time flag — `features/`, `hooks/`, and `components/` never
  know or care which is active.

---

## CSV ingestion strategy

- **Parsing**: a small, proven CSV parser (e.g. PapaParse) rather than a
  hand-rolled splitter — event titles and buyer-adjacent free text fields
  in the source data are exactly the kind of content that breaks a naive
  comma-split (embedded commas, quoting), and this is cheap insurance for
  a very small dependency.
- **Fetch, don't bundle.** CSVs are fetched at runtime (`fetch()` against
  a static path for now) rather than statically imported at build time —
  this keeps "where the file lives" a runtime concern, so pointing at a
  synced location, a small API, or a different host later doesn't require
  a rebuild or a code change in the parsing layer.
- **Pipeline inside `data/csv/`**: fetch raw text → parse rows → validate/
  coerce against the raw row types (reject or flag malformed rows loudly,
  never silently coerce a bad row into a plausible-looking one — this
  mirrors the backend's own precision-first "abstain rather than guess"
  posture) → hand off to `models/` for joining/deriving into domain
  shapes.
- **Nothing outside `data/csv/` ever sees a raw CSV row.** Features and
  components consume only the domain models `models/` produces —
  identical to how the mock path works, which is what makes the two
  interchangeable behind `repository.ts`.

---

## TypeScript model organization

Three distinct layers, kept in three distinct places rather than one
shared `types.ts` — mirroring the backend's own separation of "what the
API returns" from "what the app operates on"
(`freeticket-hack-backend/docs/PROJECT_ARCHITECTURE.md`'s `data/schemas.py`
rationale):

1. **Raw row types** — mirror the source CSV columns 1:1 (`MatchRow`,
   `ForecastRow`, and an `EventResourceRow` for the enriched-fields gap
   noted above). Colocated with the parser in `data/csv/`, never imported
   outside it.
2. **Domain models** — the shapes the rest of the app actually consumes:
   `Event`, `Confidence`, `TicketMix`, `Recommendation`. Centralized in
   `models/`, each paired with the pure derivation function that builds
   it from raw rows (e.g. `deriveConfidence(forecastRow, matchRows):
   Confidence` — this is also where a raw `p10`/`p90`/match-coverage
   figure gets turned into the plain-language confidence tier
   `docs/DESIGN_SYSTEM.md` requires, in one place, not re-derived per
   component).
3. **Component prop types** — colocated with each component in
   `components/` or `features/*/components/`, not centralized. A prop
   type is an implementation detail of its component, not a domain
   concept, and doesn't belong in `models/`.

---

## Assets organization

- **`assets/`** holds static, non-component visual assets: the existing
  `hero.png`, favicon, and any illustration used in empty states.
- **Icons are a component library, not static asset files** — per
  `docs/DESIGN_SYSTEM.md`'s recommendation (an outline set such as
  Lucide), imported as React components so stroke color follows the
  current design token automatically rather than requiring multiple
  exported color variants of the same icon as image files.
- The current placeholder scaffold assets (`react.svg`, `vite.svg`) are
  removed once real UI replaces the default Vite starter page.

---

## Styling organization

- **Design tokens** (`docs/DESIGN_SYSTEM.md`'s color, spacing, type, and
  radius values) defined once as CSS custom properties in
  `styles/tokens.css`, following the same light/dark pattern already
  adopted for this project (`prefers-color-scheme` for the OS default,
  a `data-theme` attribute scope for an explicit user override that wins
  both ways). No component ever hardcodes a hex value or a raw pixel
  spacing — always a token reference.
- **Component styling**: CSS Modules, colocated with each component
  (`Card/Card.module.css` next to `Card/Card.tsx`) — scoped by default
  (no naming collisions), zero runtime cost, works natively with the
  existing Vite setup, and needs no new heavy dependency. Appropriate for
  a hackathon-scale MVP while still keeping styles next to the component
  they belong to rather than in one global stylesheet.
- **Global styles** (`styles/global.css`): resets and base element
  styling only — typography defaults, box-sizing, the token
  definitions' `:root` block. Feature and component-specific rules never
  live here.

---

## Future API integration strategy

The whole point of the `data/` boundary (see "Module boundaries") is that
this section is a data-layer change, not an application-wide one:

- **`repository.ts` defines the port** — a small interface
  (`getEvents()`, `getEventDetail(id)`, `getSnapshotStatus()`, etc.) that
  `hooks/` depends on and that both the CSV-backed and mock
  implementations satisfy today.
- **Adding a real API later** means writing one new implementation of
  that same interface (`data/api/`) — reading from a live endpoint instead
  of a fetched CSV — and swapping which implementation
  `repository.ts` exports, most likely behind an environment variable.
  `hooks/`, `features/`, and `components/` do not change at all. This
  mirrors the backend's own explicit design decision to isolate storage
  choice inside `data/io.py`
  (`freeticket-hack-backend/docs/PROJECT_ARCHITECTURE.md` §6) so the rest
  of its pipeline never knows whether data came from CSV or a future
  database.
- **Resolves the scope note from the top of this document** the same
  way: if the events/artists enrichment ends up coming from a direct call
  to the hackathon API rather than an extended backend deliverable, that's
  simply a second data source composed inside the same `data/api/`
  implementation — still invisible above the repository boundary.
- **Open items this doesn't resolve** (and isn't meant to): the actual
  refresh cadence, and whether the frontend or a backend service owns
  triggering a new pipeline run, remain the open questions already on
  record in `docs/PRODUCT_UNDERSTANDING.md`. This architecture makes
  either answer cheap to adopt later rather than deciding it now.

---

Waiting for review before implementation.
