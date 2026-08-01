import type { HTMLAttributes } from 'react'
import styles from './Card.module.css'

/**
 * Flat surface, hairline border, consistent padding/radius — the base
 * card contract from docs/DESIGN_SYSTEM.md "Components: Cards". No
 * shadow (reserved for genuinely elevated content like Confidence
 * Detail), no domain awareness — purely presentational.
 */
export function Card({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  const combined = className ? `${styles.card} ${className}` : styles.card
  return <div className={combined} {...rest} />
}
