import { useState, useRef, useEffect } from 'react'
import type { CredentialProgress } from '../types/tracker'

export type CelebrationCategory = 'training' | 'experience' | 'mentoring' | 'evaluations' | 'exam' | 'overall'

interface CelebrationState {
  active: boolean
  category: CelebrationCategory | null
  message: string
}

const MESSAGES: Record<CelebrationCategory, string> = {
  training:    'Training hours complete! Your foundation is solid.',
  experience:  'Coaching experience requirement met! You\'ve put in the hours.',
  mentoring:   'Mentoring complete! You\'ve been guided and grown.',
  evaluations: 'Recorded sessions submitted! Your coaching is on record.',
  exam:        'Exam passed! You\'ve proven your knowledge.',
  overall:     'All requirements complete! You\'re ready to apply for your credential.',
}

function getCategoryCompletion(progress: CredentialProgress): Record<CelebrationCategory, boolean> {
  return {
    training:    progress.training.isComplete,
    experience:  progress.experience.isComplete,
    mentoring:   progress.mentoring.isComplete,
    evaluations: progress.evaluations.isComplete,
    exam:        progress.exam.isComplete,
    overall:     progress.overall >= 1,
  }
}

export function useCelebration(progress: CredentialProgress) {
  const prevRef = useRef<Record<CelebrationCategory, boolean> | null>(null)
  const [celebration, setCelebration] = useState<CelebrationState>({
    active: false,
    category: null,
    message: '',
  })

  useEffect(() => {
    const current = getCategoryCompletion(progress)
    const prev = prevRef.current

    if (prev) {
      // Check overall first (highest priority)
      if (!prev.overall && current.overall) {
        setCelebration({ active: true, category: 'overall', message: MESSAGES.overall })
        prevRef.current = current
        return
      }
      // Check individual categories
      const categories: CelebrationCategory[] = ['training', 'experience', 'mentoring', 'evaluations', 'exam']
      for (const cat of categories) {
        if (!prev[cat] && current[cat]) {
          setCelebration({ active: true, category: cat, message: MESSAGES[cat] })
          break
        }
      }
    }

    prevRef.current = current
  }, [progress])

  function dismiss() {
    setCelebration(s => ({ ...s, active: false }))
  }

  return { celebration, dismiss }
}
