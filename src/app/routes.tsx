import { createBrowserRouter, Navigate } from 'react-router-dom'
import { AppShell } from './AppShell'
import { OperationsDashboardPage } from '@/features/operations/OperationsDashboardPage'
import { VenueEventListPage } from '@/features/venue/VenueEventListPage'
import { EventDetailPage } from '@/features/events/EventDetailPage'
import { DoorModePage } from '@/features/door/DoorModePage'

/**
 * Role-scoped route prefixes, per docs/FRONTEND_ARCHITECTURE.md
 * "Routing strategy" — not one navigation tree with a role switch inside
 * it. Event Detail is one shared component reached from two prefixes.
 *
 * Deliberately deferred (out of scope for Sprint 2.1, per the requested
 * page list): the `/ops/recommendations` route named in the approved
 * architecture. It reuses the Operations Dashboard's list, filtered —
 * adding it now, before that list has any real content, would be
 * scaffolding ahead of what was asked. See the Sprint 2.1 summary.
 *
 * The `/` → `/ops` redirect is a placeholder default, not a real role
 * decision — how a person actually lands in the right role-scoped
 * experience is still an open question (docs/PRODUCT_UNDERSTANDING.md).
 */
export const router = createBrowserRouter([
  {
    element: <AppShell />,
    children: [
      { path: '/', element: <Navigate to="/ops" replace /> },
      { path: '/ops', element: <OperationsDashboardPage /> },
      { path: '/ops/events/:eventId', element: <EventDetailPage /> },
      { path: '/venue', element: <VenueEventListPage /> },
      { path: '/venue/events/:eventId', element: <EventDetailPage /> },
    ],
  },
  {
    // No AppShell — Door Mode has no navigation chrome at all,
    // per docs/SCREEN_FLOW.md.
    path: '/door/:eventId',
    element: <DoorModePage />,
  },
])
