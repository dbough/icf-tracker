import { Video } from 'lucide-react'
import type { CredentialProgress } from '../../types/tracker'
import { RequirementCard } from './RequirementCard'
import { useTrackerStore } from '../../store/useTrackerStore'

interface Props {
  progress: CredentialProgress['evaluations']
}

export function EvaluationCard({ progress }: Props) {
  const { state, setEvaluations } = useTrackerStore()

  return (
    <RequirementCard
      title="Recorded Sessions"
      icon={<Video size={16} />}
      isComplete={progress.isComplete}
      percent={progress.percent}
    >
      <p className="text-xs text-slate-500">
        {progress.required === 1
          ? 'Submit 1 recorded coaching session for evaluation.'
          : `Submit ${progress.required} recorded coaching sessions for evaluation.`}
      </p>

      <div className="flex items-center gap-3 pt-1">
        {Array.from({ length: progress.required }).map((_, i) => (
          <button
            key={i}
            onClick={() => setEvaluations(state.evaluationsCompleted === i + 1 ? i : i + 1)}
            className={`flex-1 py-3 rounded-lg border-2 font-medium text-sm transition-colors ${
              i < state.evaluationsCompleted
                ? 'border-emerald-400 bg-emerald-50 text-emerald-700'
                : 'border-slate-200 text-slate-400 hover:border-indigo-300'
            }`}
          >
            {i < state.evaluationsCompleted ? '✓' : `#${i + 1}`}
          </button>
        ))}
      </div>

      <p className="text-xs text-slate-400 text-center">
        {state.evaluationsCompleted} of {progress.required} submitted
      </p>
    </RequirementCard>
  )
}
