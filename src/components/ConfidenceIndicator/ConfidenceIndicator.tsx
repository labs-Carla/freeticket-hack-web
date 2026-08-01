import styles from './ConfidenceIndicator.module.css'

export type ConfidenceLevel = 1 | 2 | 3 | 4

export interface ConfidenceIndicatorProps {
  level: ConfidenceLevel
  label: string
}

const DOT_COUNT = 4

/**
 * The 4-segment dot scale from docs/DESIGN_SYSTEM.md "Confidence
 * indicators" — dot count is the redundant, colorblind-safe encoding
 * (never color alone), always paired with a plain-language label.
 *
 * Tone mapping follows the token usage rules in docs/DESIGN_SYSTEM.md's
 * "Color System": the lowest tier is Danger, the second-lowest is
 * Warning, and the well-supported tiers use the Primary confidence
 * accent — not Success, which is reserved for a different kind of
 * "healthy" state (completed actions, the empty "nothing flagged" view).
 */
function toneFor(level: ConfidenceLevel): string {
  if (level <= 1) return 'var(--color-danger)'
  if (level === 2) return 'var(--color-warning)'
  return 'var(--color-primary)'
}

export function ConfidenceIndicator({ level, label }: ConfidenceIndicatorProps) {
  const dots = Array.from({ length: DOT_COUNT }, (_, i) => i < level)

  return (
    <span
      className={styles.indicator}
      style={{ '--dot-color': toneFor(level) } as React.CSSProperties}
    >
      <span className={styles.dots} aria-hidden="true">
        {dots.map((filled, i) => (
          <span key={i} className={filled ? styles.dotFilled : styles.dotEmpty}>
            ●
          </span>
        ))}
      </span>
      <span>{label}</span>
    </span>
  )
}
