import { useEffect, useRef } from 'react'
import confetti from 'canvas-confetti'
import type { CelebrationCategory } from '../../hooks/useCelebration'
import { X, Star } from 'lucide-react'

interface Props {
  active: boolean
  category: CelebrationCategory | null
  message: string
  onDismiss: () => void
}

const CATEGORY_LABELS: Record<CelebrationCategory, string> = {
  training: 'Training Complete',
  experience: 'Experience Complete',
  mentoring: 'Mentoring Complete',
  evaluations: 'Evaluations Complete',
  exam: 'Exam Passed',
  overall: 'All Requirements Met!',
}

function fireConfetti(isOverall: boolean) {
  const count = isOverall ? 200 : 80
  const spread = isOverall ? 70 : 50

  confetti({
    particleCount: count,
    spread,
    origin: { x: 0.5, y: 0.6 },
    colors: ['#6366f1', '#10b981', '#f59e0b', '#3b82f6', '#ec4899'],
  })

  if (isOverall) {
    setTimeout(() => {
      confetti({ particleCount: 80, angle: 60, spread: 55, origin: { x: 0, y: 0.6 } })
      confetti({ particleCount: 80, angle: 120, spread: 55, origin: { x: 1, y: 0.6 } })
    }, 250)
  }
}

export function CelebrationModal({ active, category, message, onDismiss }: Props) {
  const firedRef = useRef(false)

  useEffect(() => {
    if (active && !firedRef.current) {
      firedRef.current = true
      fireConfetti(category === 'overall')
    }
    if (!active) {
      firedRef.current = false
    }
  }, [active, category])

  if (!active || !category) return null

  const isOverall = category === 'overall'

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <div className="relative bg-white rounded-2xl shadow-2xl max-w-sm w-full p-8 text-center animate-in">
        <button
          onClick={onDismiss}
          className="absolute top-4 right-4 p-1 text-slate-400 hover:text-slate-600"
          aria-label="Close"
        >
          <X size={18} />
        </button>

        <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full mb-4 ${isOverall ? 'bg-indigo-100' : 'bg-emerald-100'}`}>
          <Star className={isOverall ? 'text-indigo-600' : 'text-emerald-600'} size={28} />
        </div>

        <h2 className="text-xl font-bold text-slate-900 mb-2">
          {CATEGORY_LABELS[category]}
        </h2>
        <p className="text-slate-500 mb-6">{message}</p>

        <button
          onClick={onDismiss}
          className={`w-full py-3 px-4 rounded-xl font-semibold text-white transition-colors ${
            isOverall
              ? 'bg-indigo-600 hover:bg-indigo-700'
              : 'bg-emerald-600 hover:bg-emerald-700'
          }`}
        >
          Keep going!
        </button>
      </div>
    </div>
  )
}
