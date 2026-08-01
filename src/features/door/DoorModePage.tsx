import { useParams } from 'react-router-dom'
import { PlaceholderNotice } from '@/components/PlaceholderNotice/PlaceholderNotice'
import styles from './DoorModePage.module.css'

/**
 * Route: /door/:eventId — rendered outside AppShell, deliberately.
 *
 * Serves UC-3 (docs/USE_CASES.md). No navigation chrome, no scroll to
 * reach the primary answer, per docs/SCREEN_FLOW.md "Door Mode (mobile)"
 * and docs/DESIGN_SYSTEM.md "Door Mode (mobile) — special case". The
 * real busy/quiet/uncertain headline lands once data ingestion exists.
 */
export function DoorModePage() {
  const { eventId } = useParams<{ eventId: string }>()

  return (
    <div className={styles.page}>
      <h1>Door Mode</h1>
      <p>
        Event: <code>{eventId}</code>
      </p>
      <div className={styles.notice}>
        <PlaceholderNotice>
          <p>Tonight&rsquo;s headline — not yet implemented.</p>
        </PlaceholderNotice>
      </div>
    </div>
  )
}
