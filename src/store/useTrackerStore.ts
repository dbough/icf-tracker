import { createContext, useContext, useState, useEffect, useMemo, createElement } from 'react'
import type { ReactNode } from 'react'
import type { TrackerState, CoachingEntry, CredentialLevel } from '../types/tracker'

const STORAGE_KEY = 'icf-tracker-v1'

function generateId(): string {
  return Math.random().toString(36).slice(2) + Date.now().toString(36)
}

function defaultState(): TrackerState {
  return {
    userId: generateId(),
    coachName: '',
    onboardingComplete: false,
    selectedCredential: 'ACC',
    coachingEntries: [],
    trainingHours: 0,
    trainingCoreHours: 0,
    mentoringTotalHours: 0,
    mentoringIndividualHours: 0,
    mentoringMonthsSpan: 0,
    evaluationsCompleted: 0,
    examPassed: false,
  }
}

function loadFromStorage(): TrackerState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return defaultState()
    return { ...defaultState(), ...JSON.parse(raw) }
  } catch {
    return defaultState()
  }
}

function saveToStorage(state: TrackerState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // storage full or unavailable — fail silently in MVP
  }
}

export interface TrackerActions {
  completeOnboarding: (coachName: string, credential: CredentialLevel) => void
  setSelectedCredential: (credential: CredentialLevel) => void
  addCoachingEntry: (entry: Omit<CoachingEntry, 'id'>) => void
  removeCoachingEntry: (id: string) => void
  setTrainingHours: (total: number, core: number) => void
  setMentoring: (total: number, individual: number, months: number) => void
  setEvaluations: (completed: number) => void
  setExamPassed: (passed: boolean) => void
  resetAll: () => void
}

export interface TrackerStore extends TrackerActions {
  state: TrackerState
}

const TrackerContext = createContext<TrackerStore | null>(null)

export function TrackerProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<TrackerState>(loadFromStorage)

  useEffect(() => {
    saveToStorage(state)
  }, [state])

  const actions = useMemo<TrackerActions>(() => ({
    completeOnboarding(coachName, credential) {
      setState(s => ({ ...s, coachName, selectedCredential: credential, onboardingComplete: true }))
    },
    setSelectedCredential(credential) {
      setState(s => ({ ...s, selectedCredential: credential }))
    },
    addCoachingEntry(entry) {
      setState(s => ({
        ...s,
        coachingEntries: [...s.coachingEntries, { ...entry, id: generateId() }],
      }))
    },
    removeCoachingEntry(id) {
      setState(s => ({
        ...s,
        coachingEntries: s.coachingEntries.filter(e => e.id !== id),
      }))
    },
    setTrainingHours(total, core) {
      setState(s => ({ ...s, trainingHours: total, trainingCoreHours: core }))
    },
    setMentoring(total, individual, months) {
      setState(s => ({
        ...s,
        mentoringTotalHours: total,
        mentoringIndividualHours: individual,
        mentoringMonthsSpan: months,
      }))
    },
    setEvaluations(completed) {
      setState(s => ({ ...s, evaluationsCompleted: completed }))
    },
    setExamPassed(passed) {
      setState(s => ({ ...s, examPassed: passed }))
    },
    resetAll() {
      setState(defaultState())
    },
  }), [])

  const store = useMemo<TrackerStore>(() => ({ state, ...actions }), [state, actions])

  return createElement(TrackerContext.Provider, { value: store }, children)
}

export function useTrackerStore(): TrackerStore {
  const ctx = useContext(TrackerContext)
  if (!ctx) throw new Error('useTrackerStore must be used within TrackerProvider')
  return ctx
}
