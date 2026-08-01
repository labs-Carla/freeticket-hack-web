import styles from './DashboardSidebar.module.css'

export function DashboardSidebar() {
  return (
    <aside className={styles.sidebar} aria-label="Dashboard context">
      <div className={styles.block}>
        <span className={styles.blockLabel}>Scope</span>
        <div className={styles.blockCard}>
          <strong>All venues</strong>
          6 venues · 30 upcoming events
        </div>
      </div>
      <div className={styles.block}>
        <span className={styles.blockLabel}>Snapshot</span>
        <div className={styles.blockCard}>
          <strong>2 hours ago</strong>
          Aug 1, 2026 · 10:42 AM
        </div>
      </div>
    </aside>
  )
}
