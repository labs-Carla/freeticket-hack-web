import { DashboardHeader } from './components/DashboardHeader'
import { DashboardSidebar } from './components/DashboardSidebar'
import { DashboardMainGrid } from './components/DashboardMainGrid'
import styles from './OperationsDashboardPage.module.css'

/**
 * Route: /ops. Serves UC-1 (docs/USE_CASES.md).
 *
 * Sprint 2.2.1 — structural layout only: header, sidebar (desktop-only
 * utility rail), and the main content grid's shape. No KPI cards, event
 * cards, recommendations, charts, or data — see the component-level
 * comments for what each region defers to.
 */
export function OperationsDashboardPage() {
  return (
    <div className={styles.layout}>
      <DashboardHeader />
      <DashboardSidebar />
      <DashboardMainGrid />
    </div>
  )
}
