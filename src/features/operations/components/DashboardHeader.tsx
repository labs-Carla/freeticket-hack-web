import styles from './DashboardHeader.module.css'

export function DashboardHeader() {
  return (
    <header className={styles.header}>
      <h1 className={styles.title}>Operations Dashboard</h1>
      <p className={styles.subtitle}>
        All upcoming August events, triaged for staffing attention.
      </p>
      <div className={styles.tabs}>
        <span className={styles.tabActive}>All upcoming (30)</span>
        <span className={styles.tab}>Needs attention (3)</span>
      </div>
    </header>
  )
}
