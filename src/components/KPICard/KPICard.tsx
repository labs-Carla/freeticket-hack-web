import type { ReactNode } from 'react'
import { Card } from '@/components/Card/Card'
import styles from './KPICard.module.css'

export interface KPICardProps {
  label: string
  value: ReactNode
  support?: ReactNode
  tone?: 'neutral' | 'primary' | 'warning' | 'danger'
}

/** Stat-tile contract from docs/DESIGN_SYSTEM.md "KPI cards". */
export function KPICard({ label, value, support, tone = 'neutral' }: KPICardProps) {
  return (
    <Card className={`${styles.card} ${styles[tone]}`}>
      <span className={styles.label}>{label}</span>
      <span className={styles.value}>{value}</span>
      {support ? <span className={styles.support}>{support}</span> : null}
    </Card>
  )
}
