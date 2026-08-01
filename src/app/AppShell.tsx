import { Outlet, useLocation } from 'react-router-dom'
import styles from './AppShell.module.css'

/**
 * Shell chrome for the Operations and Venue surfaces — a slim, persistent
 * top bar (wayfinding + snapshot status), per docs/DESIGN_SYSTEM.md
 * "Navigation". No deep menu: docs/INFORMATION_ARCHITECTURE.md keeps this
 * product two levels deep at most, so there's nothing more to put here.
 *
 * Door Mode deliberately does not use this shell — see
 * docs/SCREEN_FLOW.md "Door Mode (mobile)": no navigation chrome at all.
 */
function sectionLabel(pathname: string): string {
  if (pathname.startsWith('/venue')) return 'Venue'
  if (pathname.startsWith('/ops')) return 'Operations'
  return 'FreeTicket Ops'
}

export function AppShell() {
  const location = useLocation()

  return (
    <div className={styles.shell}>
      <header className={styles.topBar}>
        <span className={styles.section}>{sectionLabel(location.pathname)}</span>
        <span className={styles.snapshot}>Snapshot: 2 hours ago</span>
      </header>
      <main className={styles.content}>
        <Outlet />
      </main>
    </div>
  )
}
