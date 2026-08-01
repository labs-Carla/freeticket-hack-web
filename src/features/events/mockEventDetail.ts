// Realistic mock data for the Event Detail demo screen.

import type { ConfidenceLevel } from '@/components/ConfidenceIndicator/ConfidenceIndicator'
import type { StatusTone } from '@/components/StatusChip/StatusChip'

export interface EventDetail {
  id: string
  artist: string
  venue: string
  date: string
  residency: boolean
  capacity: number
  sold: number
  expected: number
  rangeLow: number
  rangeHigh: number
  confidenceLevel: ConfidenceLevel
  confidenceLabel: string
  confidenceReasons: string[]
  ticketMix: {
    paid: { count: number; historicalRate: number }
    courtesy: { count: number; historicalRate: number }
  }
  recommendation?: {
    tone: StatusTone
    headline: string
    detail: string
  }
}

const details: Record<string, EventDetail> = {
  ft_evt_0050: {
    id: 'ft_evt_0050',
    artist: 'Nicolás Reyes',
    venue: 'Teatro Astor',
    date: 'Wed, Aug 12',
    residency: true,
    capacity: 500,
    sold: 420,
    expected: 260,
    rangeLow: 220,
    rangeHigh: 300,
    confidenceLevel: 3,
    confidenceLabel: 'Good',
    confidenceReasons: [
      'Residency show — 4 July dates at this venue to compare against',
      'Most buyers for this show matched to known Boom history',
    ],
    ticketMix: {
      paid: { count: 260, historicalRate: 0.94 },
      courtesy: { count: 160, historicalRate: 0.4 },
    },
    recommendation: {
      tone: 'warning',
      headline: 'Staff toward the upper end of the range (300)',
      detail:
        'Expected attendance sits close to this event’s own confidence band edge — a known, documented effect for thin-sample residency weeks. Plan capacity for 300, not just the 260 point estimate.',
    },
  },
  ft_evt_0056: {
    id: 'ft_evt_0056',
    artist: 'La Otra Orilla',
    venue: 'Casa Diez',
    date: 'Thu, Aug 13',
    residency: false,
    capacity: 650,
    sold: 600,
    expected: 310,
    rangeLow: 270,
    rangeHigh: 350,
    confidenceLevel: 2,
    confidenceLabel: 'Lower confidence',
    confidenceReasons: [
      'Touring show — no prior date at this venue to compare against',
      'Forecast relies mostly on this artist’s average from other shows',
      'Wide uncertainty band relative to other upcoming events',
    ],
    ticketMix: {
      paid: { count: 380, historicalRate: 0.94 },
      courtesy: { count: 220, historicalRate: 0.4 },
    },
    recommendation: {
      tone: 'warning',
      headline: 'Wide uncertainty — staff toward 350, not 310',
      detail:
        'This event has little history to lean on. Consider a flexible staffing plan that can scale up if early line volume runs ahead of the point estimate.',
    },
  },
  ft_evt_0031: {
    id: 'ft_evt_0031',
    artist: 'Bomba Estéreo Tribute',
    venue: 'Salón Amador',
    date: 'Fri, Aug 14',
    residency: true,
    capacity: 220,
    sold: 180,
    expected: 165,
    rangeLow: 155,
    rangeHigh: 175,
    confidenceLevel: 4,
    confidenceLabel: 'Strong',
    confidenceReasons: [
      'Residency show with 4 consistent July siblings',
      'High Boom match coverage among ticket holders',
    ],
    ticketMix: {
      paid: { count: 150, historicalRate: 0.95 },
      courtesy: { count: 30, historicalRate: 0.45 },
    },
  },
  ft_evt_0044: {
    id: 'ft_evt_0044',
    artist: 'Julieta Venegas',
    venue: 'Teatro Astor',
    date: 'Sat, Aug 15',
    residency: true,
    capacity: 300,
    sold: 150,
    expected: 141,
    rangeLow: 133,
    rangeHigh: 148,
    confidenceLevel: 4,
    confidenceLabel: 'Strong',
    confidenceReasons: [
      'Residency show with stable weekly attendance',
      'Mostly paid tickets — the most predictable segment',
    ],
    ticketMix: {
      paid: { count: 140, historicalRate: 0.96 },
      courtesy: { count: 10, historicalRate: 0.4 },
    },
  },
  ft_evt_0062: {
    id: 'ft_evt_0062',
    artist: 'Monsieur Periné',
    venue: 'Casa Diez',
    date: 'Sun, Aug 16',
    residency: false,
    capacity: 320,
    sold: 300,
    expected: 275,
    rangeLow: 260,
    rangeHigh: 290,
    confidenceLevel: 3,
    confidenceLabel: 'Good',
    confidenceReasons: [
      'Strong artist-level July average despite no venue history',
      'Good Boom match coverage among ticket holders',
    ],
    ticketMix: {
      paid: { count: 250, historicalRate: 0.94 },
      courtesy: { count: 50, historicalRate: 0.42 },
    },
    recommendation: {
      tone: 'info',
      headline: 'Near sellout — confirm entry lane capacity',
      detail:
        'Fill rate is 94% with a tight confidence band. Physical crowding at the door is the main risk here, not forecast uncertainty.',
    },
  },
  ft_evt_0058: {
    id: 'ft_evt_0058',
    artist: 'Diamante Eléctrico',
    venue: 'Salón Amador',
    date: 'Sun, Aug 16',
    residency: false,
    capacity: 600,
    sold: 540,
    expected: 300,
    rangeLow: 240,
    rangeHigh: 360,
    confidenceLevel: 1,
    confidenceLabel: 'Low confidence',
    confidenceReasons: [
      'Touring show — no prior date at this venue',
      'Most buyers for this show could not be matched to Boom history',
      'Forecast leans almost entirely on the population-level rate',
    ],
    ticketMix: {
      paid: { count: 320, historicalRate: 0.93 },
      courtesy: { count: 220, historicalRate: 0.38 },
    },
    recommendation: {
      tone: 'danger',
      headline: 'Low match coverage — treat this forecast as a rough guide',
      detail:
        'Fewer than half of buyers matched to known history. Consider a wider staffing buffer and re-check closer to the event date.',
    },
  },
}

const fallback = details.ft_evt_0050

export function getEventDetail(id: string | undefined): EventDetail {
  if (id && details[id]) return details[id]
  return fallback
}
