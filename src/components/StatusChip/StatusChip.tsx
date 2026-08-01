import type { LucideIcon } from 'lucide-react'
import styles from './StatusChip.module.css'

export type StatusTone = 'success' | 'warning' | 'danger' | 'info'

export interface StatusChipProps {
  tone: StatusTone
  label: string
  icon: LucideIcon
}

/**
 * Icon + label + status-color, per docs/DESIGN_SYSTEM.md "Status chips".
 * The label is required (not optional) — color is a redundant accent
 * here, never the only signal.
 */
export function StatusChip({ tone, label, icon: Icon }: StatusChipProps) {
  return (
    <span className={`${styles.chip} ${styles[tone]}`}>
      <Icon className={styles.icon} aria-hidden="true" />
      {label}
    </span>
  )
}
