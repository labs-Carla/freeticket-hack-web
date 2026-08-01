import { useNavigate } from 'react-router-dom'
import { AlertTriangle } from 'lucide-react'
import { KPICard } from '@/components/KPICard/KPICard'
import { ConfidenceIndicator } from '@/components/ConfidenceIndicator/ConfidenceIndicator'
import { StatusChip } from '@/components/StatusChip/StatusChip'
import { mockEvents, kpiSummary } from '../mockData'
import styles from './DashboardMainGrid.module.css'

export function DashboardMainGrid() {
  const navigate = useNavigate()

  return (
    <div className={styles.main}>
      <section aria-label="Key metrics">
        <p className={styles.sectionLabel}>Key metrics</p>
        <div className={styles.kpiRow}>
          <KPICard
            label="Expected attendance today"
            value={kpiSummary.expectedAttendanceToday}
            support={`${kpiSummary.eventsToday} events tonight · ${kpiSummary.ticketsSoldToday} tickets sold`}
          />
          <KPICard
            label="Average forecast confidence"
            value={`${kpiSummary.averageConfidencePct}%`}
            support={
              <ConfidenceIndicator
                level={kpiSummary.averageConfidenceLevel}
                label={kpiSummary.averageConfidenceLabel}
              />
            }
            tone="primary"
          />
          <KPICard
            label="Events requiring attention"
            value={kpiSummary.eventsNeedingAttention}
            support={`of ${kpiSummary.totalUpcomingEvents} upcoming events`}
            tone="warning"
          />
          <KPICard
            label="Operational status"
            value={
              <StatusChip
                tone="warning"
                icon={AlertTriangle}
                label={kpiSummary.operationalStatusLabel}
              />
            }
            support={kpiSummary.operationalStatusSupport}
            tone="warning"
          />
        </div>
      </section>

      <section className={styles.eventListSection} aria-label="Upcoming events">
        <p className={styles.sectionLabel}>Upcoming events</p>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Event</th>
                <th>Sold → Expected</th>
                <th>Confidence</th>
                <th>Flag</th>
              </tr>
            </thead>
            <tbody>
              {mockEvents.map((event) => (
                <tr
                  key={event.id}
                  onClick={() => navigate(`/ops/events/${event.id}`)}
                  style={{ cursor: 'pointer' }}
                >
                  <td>
                    <div className={styles.eventName}>
                      {event.artist} — {event.venue}
                    </div>
                    <div className={styles.eventMeta}>
                      {event.date}
                      {event.residency ? ' · Residency' : ' · Touring'}
                    </div>
                  </td>
                  <td>
                    <span className={`${styles.gap} tabular-nums`}>
                      {event.sold}
                      <span className={styles.gapArrow}>→</span>
                      <span className={styles.gapExpected}>{event.expected}</span>
                      <span className={styles.eventMeta}>
                        ({event.rangeLow}–{event.rangeHigh})
                      </span>
                    </span>
                  </td>
                  <td>
                    <ConfidenceIndicator
                      level={event.confidenceLevel}
                      label={event.confidenceLabel}
                    />
                  </td>
                  <td className={styles.flagCell}>
                    {event.flag ? (
                      <span>
                        <AlertTriangle
                          size={14}
                          style={{ verticalAlign: '-2px', marginRight: 4, color: 'var(--color-warning)' }}
                        />
                        {event.flag}
                      </span>
                    ) : (
                      '—'
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
