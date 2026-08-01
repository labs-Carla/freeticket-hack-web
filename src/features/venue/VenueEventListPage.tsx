import { PlaceholderNotice } from '@/components/PlaceholderNotice/PlaceholderNotice'
import styles from './VenueEventListPage.module.css'

/**
 * Route: /venue
 * Serves UC-2 (docs/USE_CASES.md). Real content — this venue's own
 * upcoming shows, per docs/WIREFRAMES.md "Venue Event List" — lands once
 * CSV ingestion and data hooks exist (docs/FRONTEND_ARCHITECTURE.md).
 */
export function VenueEventListPage() {
  return (
    <div className={styles.page}>
      <h1>Venue Event List</h1>
      <PlaceholderNotice>
        <p>This venue&rsquo;s upcoming shows — not yet implemented.</p>
        <p>
          Scoped list, narrower than the Operations Dashboard, per
          docs/INFORMATION_ARCHITECTURE.md.
        </p>
      </PlaceholderNotice>
    </div>
  )
}
