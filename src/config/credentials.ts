import type { CredentialLevel } from '../types/tracker'

export interface ExperienceConfig {
  totalRequired: number
  paidRequired: number // paid + barter count toward this
  proBonoCap: number // max pro bono hours that count toward total
  recentHoursRequired: number
  recentMonths: number
  minClients: number
}

export interface TrainingConfig {
  totalRequired: number
  coreRequired: number // 0 if not applicable
}

export interface MentoringConfig {
  totalRequired: number
  individualRequired: number
  monthsRequired: number
}

export interface CredentialConfig {
  level: CredentialLevel
  label: string
  color: string // Tailwind color class token
  experience: ExperienceConfig
  training: TrainingConfig
  mentoring: MentoringConfig
  evaluationsRequired: number
}

export const CREDENTIALS: Record<CredentialLevel, CredentialConfig> = {
  ACC: {
    level: 'ACC',
    label: 'Associate Certified Coach',
    color: 'emerald',
    experience: {
      totalRequired: 100,
      paidRequired: 75,
      proBonoCap: 25,
      recentHoursRequired: 25,
      recentMonths: 18,
      minClients: 8,
    },
    training: { totalRequired: 60, coreRequired: 24 },
    mentoring: { totalRequired: 10, individualRequired: 3, monthsRequired: 3 },
    evaluationsRequired: 1,
  },

  PCC: {
    level: 'PCC',
    label: 'Professional Certified Coach',
    color: 'blue',
    experience: {
      totalRequired: 500,
      paidRequired: 450,
      proBonoCap: 50,
      recentHoursRequired: 50,
      recentMonths: 18,
      minClients: 25,
    },
    training: { totalRequired: 125, coreRequired: 0 },
    mentoring: { totalRequired: 10, individualRequired: 3, monthsRequired: 3 },
    evaluationsRequired: 2,
  },

  MCC: {
    level: 'MCC',
    label: 'Master Certified Coach',
    color: 'violet',
    experience: {
      // NOTE: MCC recent hours window unconfirmed — verify at ICF before relying on this
      totalRequired: 2500,
      paidRequired: 2250,
      proBonoCap: 250,
      recentHoursRequired: 0,
      recentMonths: 18,
      minClients: 35,
    },
    training: { totalRequired: 200, coreRequired: 0 },
    mentoring: { totalRequired: 10, individualRequired: 0, monthsRequired: 3 },
    evaluationsRequired: 1,
  },
}

export const CREDENTIAL_LEVELS: CredentialLevel[] = ['ACC', 'PCC', 'MCC']
