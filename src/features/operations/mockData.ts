// Realistic mock data for the demo — not sourced from CSV/API.

import type { ConfidenceLevel } from '@/components/ConfidenceIndicator/ConfidenceIndicator'

export interface MockEvent {
  id: string
  artist: string
  venue: string
  date: string
  sold: number
  expected: number
  rangeLow: number
  rangeHigh: number
  capacity: number
  confidenceLevel: ConfidenceLevel
  confidenceLabel: string
  flag?: string
  residency: boolean
}

export const mockEvents: MockEvent[] = [
  {
    id: 'ft_evt_0050',
    artist: 'Nicolás Reyes',
    venue: 'Teatro Astor',
    date: 'Aug 12',
    sold: 420,
    expected: 260,
    rangeLow: 220,
    rangeHigh: 300,
    capacity: 500,
    confidenceLevel: 3,
    confidenceLabel: 'Good',
    residency: true,
  },
  {
    id: 'ft_evt_0056',
    artist: 'La Otra Orilla',
    venue: 'Casa Diez',
    date: 'Aug 13',
    sold: 600,
    expected: 310,
    rangeLow: 270,
    rangeHigh: 350,
    capacity: 650,
    confidenceLevel: 2,
    confidenceLabel: 'Lower confidence',
    flag: 'Wide uncertainty',
    residency: false,
  },
  {
    id: 'ft_evt_0031',
    artist: 'Bomba Estéreo Tribute',
    venue: 'Salón Amador',
    date: 'Aug 14',
    sold: 180,
    expected: 165,
    rangeLow: 155,
    rangeHigh: 175,
    capacity: 220,
    confidenceLevel: 4,
    confidenceLabel: 'Strong',
    residency: true,
  },
  {
    id: 'ft_evt_0044',
    artist: 'Julieta Venegas',
    venue: 'Teatro Astor',
    date: 'Aug 15',
    sold: 150,
    expected: 141,
    rangeLow: 133,
    rangeHigh: 148,
    capacity: 300,
    confidenceLevel: 4,
    confidenceLabel: 'Strong',
    residency: true,
  },
  {
    id: 'ft_evt_0062',
    artist: 'Monsieur Periné',
    venue: 'Casa Diez',
    date: 'Aug 16',
    sold: 300,
    expected: 275,
    rangeLow: 260,
    rangeHigh: 290,
    capacity: 320,
    confidenceLevel: 3,
    confidenceLabel: 'Good',
    flag: 'Near sellout',
    residency: false,
  },
  {
    id: 'ft_evt_0058',
    artist: 'Diamante Eléctrico',
    venue: 'Salón Amador',
    date: 'Aug 16',
    sold: 540,
    expected: 300,
    rangeLow: 240,
    rangeHigh: 360,
    capacity: 600,
    confidenceLevel: 1,
    confidenceLabel: 'Low confidence',
    flag: 'Low match coverage',
    residency: false,
  },
]

export const kpiSummary = {
  expectedAttendanceToday: 742,
  ticketsSoldToday: 850,
  eventsToday: 6,
  averageConfidencePct: 74,
  averageConfidenceLevel: 3 as ConfidenceLevel,
  averageConfidenceLabel: 'Good',
  eventsNeedingAttention: 3,
  totalUpcomingEvents: 30,
  operationalStatus: 'warning' as const,
  operationalStatusLabel: 'Review recommended',
  operationalStatusSupport: '3 events below confidence threshold',
}
