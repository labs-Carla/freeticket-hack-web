import type { ReactNode } from 'react'
import styles from './PlaceholderNotice.module.css'

/**
 * Build-time scaffold marker — NOT the product's "empty state" pattern
 * (docs/DESIGN_SYSTEM.md "Empty, Loading and Error States" is a distinct,
 * user-facing concept meaning "confirmed no data"). This component only
 * exists during Sprint 2.1 to mark screens that don't have real content
 * yet, and is used immediately by all four foundation pages — a real,
 * not hypothetical, case of shared reuse per
 * docs/FRONTEND_ARCHITECTURE.md's promotion rule.
 */
export function PlaceholderNotice({ children }: { children: ReactNode }) {
  return (
    <div className={styles.notice} role="status">
      {children}
    </div>
  )
}
