import { Link, useLocation, useParams } from 'react-router-dom'
import { ArrowLeft, AlertTriangle, ShieldAlert, Info, CheckCircle2 } from 'lucide-react'
import { Card } from '@/components/Card/Card'
import { ConfidenceIndicator } from '@/components/ConfidenceIndicator/ConfidenceIndicator'
import type { StatusTone } from '@/components/StatusChip/StatusChip'
import { getEventDetail } from './mockEventDetail'
import styles from './EventDetailPage.module.css'

const RECOMMENDATION_ICON: Record<StatusTone, typeof AlertTriangle> = {
  warning: AlertTriangle,
  danger: ShieldAlert,
  info: Info,
  success: CheckCircle2,
}

const RECOMMENDATION_CLASS: Record<StatusTone, string> = {
  warning: styles.recWarning,
  danger: styles.recDanger,
  info: styles.recInfo,
  success: styles.recSuccess,
}

function framingFor(pathname: string): 'Operations' | 'Venue' {
  return pathname.startsWith('/venue') ? 'Venue' : 'Operations'
}

export function EventDetailPage() {
  const { eventId } = useParams<{ eventId: string }>()
  const location = useLocation()
  const framing = framingFor(location.pathname)
  const backHref = framing === 'Venue' ? '/venue' : '/ops'

  const event = getEventDetail(eventId)
  const fillRate = Math.round((event.sold / event.capacity) * 100)
  const mixTotal = event.ticketMix.paid.count + event.ticketMix.courtesy.count
  const paidPct = Math.round((event.ticketMix.paid.count / mixTotal) * 100)
  const courtesyPct = 100 - paidPct

  const RecIcon = event.recommendation ? RECOMMENDATION_ICON[event.recommendation.tone] : null

  return (
    <div className={styles.page}>
      <Link to={backHref} className={styles.backLink}>
        <ArrowLeft size={14} style={{ verticalAlign: '-2px', marginRight: 4 }} />
        Back to {framing}
      </Link>

      <div>
        <div className={styles.titleRow}>
          <h1>
            {event.artist} — {event.venue}
          </h1>
          {event.residency && <span className={styles.badge}>Residency</span>}
        </div>
        <p className={styles.meta}>
          {event.date} · Viewed from {framing}
        </p>
      </div>

      <Card className={styles.heroCard}>
        <span className={styles.heroLabel}>Expected attendance</span>
        <div>
          <span className={styles.heroValue}>{event.expected}</span>
          <span className={styles.heroRange}>
            likely range {event.rangeLow}–{event.rangeHigh}
          </span>
        </div>
        <div className={styles.statsRow}>
          <span>
            Capacity: <strong>{event.capacity}</strong>
          </span>
          <span>
            Sold: <strong>{event.sold}</strong>
          </span>
          <span>
            Fill: <strong>{fillRate}%</strong>
          </span>
        </div>
        <div className={styles.confidenceRow}>
          <ConfidenceIndicator level={event.confidenceLevel} label={event.confidenceLabel} />
        </div>
      </Card>

      <div className={styles.grid}>
        <Card>
          <h3 className={styles.sectionTitle}>Ticket mix</h3>
          <div className={styles.mixRow}>
            <div className={styles.mixLabelRow}>
              <span>Paid ({event.ticketMix.paid.count})</span>
              <span>{Math.round(event.ticketMix.paid.historicalRate * 100)}% historically show up</span>
            </div>
            <div className={styles.mixTrack}>
              <div className={styles.mixFillPaid} style={{ width: `${paidPct}%` }} />
            </div>
          </div>
          <div className={styles.mixRow}>
            <div className={styles.mixLabelRow}>
              <span>Courtesy ({event.ticketMix.courtesy.count})</span>
              <span>{Math.round(event.ticketMix.courtesy.historicalRate * 100)}% historically show up</span>
            </div>
            <div className={styles.mixTrack}>
              <div className={styles.mixFillCourtesy} style={{ width: `${courtesyPct}%` }} />
            </div>
          </div>
        </Card>

        <Card>
          <h3 className={styles.sectionTitle}>Why this confidence level</h3>
          <ul className={styles.reasonsList}>
            {event.confidenceReasons.map((reason) => (
              <li key={reason}>{reason}</li>
            ))}
          </ul>
        </Card>
      </div>

      {event.recommendation && RecIcon && (
        <Card className={`${styles.recommendationCard} ${RECOMMENDATION_CLASS[event.recommendation.tone]}`}>
          <RecIcon size={20} className={styles.recIcon} style={{ color: 'var(--color-text-secondary)' }} />
          <div>
            <div className={styles.recHeadline}>{event.recommendation.headline}</div>
            <div className={styles.recDetail}>{event.recommendation.detail}</div>
          </div>
        </Card>
      )}
    </div>
  )
}
