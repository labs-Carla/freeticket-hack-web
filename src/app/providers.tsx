import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import type { ReactNode } from 'react'

/**
 * Cross-cutting providers only — routing lives in `routes.tsx`.
 *
 * The query client is configured but nothing queries through it yet
 * (see docs/FRONTEND_ARCHITECTURE.md "State management strategy" —
 * CSV ingestion and data hooks land in a later sprint). Wiring the
 * provider now means feature work in Sprint 2.2+ never has to touch
 * app composition again.
 */
const queryClient = new QueryClient()

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  )
}
