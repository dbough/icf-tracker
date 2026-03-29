export type CoachingTransactionType = 'paid' | 'barter' | 'pro_bono'

export type CredentialLevel = 'ACC' | 'PCC' | 'MCC'

export interface CoachingEntry {
  id: string
  date: string // ISO date string
  hours: number
  clientId: string // free text client name
  transactionType: CoachingTransactionType
  note?: string
}

export interface TrackerState {
  userId: string
  coachName: string
  onboardingComplete: boolean
  selectedCredential: CredentialLevel

  // Coaching experience entries (detailed for accurate computation)
  coachingEntries: CoachingEntry[]

  // Training hours (simple numbers for MVP)
  trainingHours: number
  trainingCoreHours: number // ACC requires 24 core competency hours

  // Mentoring
  mentoringTotalHours: number
  mentoringIndividualHours: number
  mentoringMonthsSpan: number

  // Evaluations (recorded sessions)
  evaluationsCompleted: number

  // Exam
  examPassed: boolean
}

export interface ExperienceProgress {
  totalEffective: number
  totalRequired: number
  totalPercent: number

  paidBarterHours: number
  paidRequired: number
  paidPercent: number

  actualProBono: number
  proBonoCap: number
  proBonoPercent: number
  proBonoWarning: boolean // >80% of cap used
  proBonoExceeded: boolean // over cap

  recentHours: number
  recentRequired: number
  recentPercent: number

  uniqueClients: number
  minClients: number
  clientsPercent: number

  isComplete: boolean
}

export interface CategoryProgress {
  percent: number // 0–1
  isComplete: boolean
}

export interface CredentialProgress {
  training: CategoryProgress & {
    hours: number
    required: number
    coreHours: number
    coreRequired: number
  }
  experience: ExperienceProgress
  mentoring: CategoryProgress & {
    totalHours: number
    totalRequired: number
    individualHours: number
    individualRequired: number
    monthsSpan: number
    monthsRequired: number
  }
  evaluations: CategoryProgress & {
    completed: number
    required: number
  }
  exam: CategoryProgress

  overall: number // 0–1, average of all 5 categories
}
