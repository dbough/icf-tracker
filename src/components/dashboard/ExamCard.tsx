import { Award } from 'lucide-react'
import type { CredentialProgress } from '../../types/tracker'
import { RequirementCard } from './RequirementCard'
import { useTrackerStore } from '../../store/useTrackerStore'

interface Props {
  progress: CredentialProgress['exam']
}

export function ExamCard({ progress }: Props) {
  const { state, setExamPassed } = useTrackerStore()

  return (
    <RequirementCard
      title="Coach Knowledge Assessment"
      icon={<Award size={16} />}
      isComplete={progress.isComplete}
      percent={progress.percent}
    >
      <p className="text-xs text-slate-500">
        Pass the ICF Coach Knowledge Assessment (CKA) exam.
      </p>

      <div className="flex gap-3">
        <button
          onClick={() => setExamPassed(false)}
          className={`flex-1 py-3 rounded-lg border-2 font-medium text-sm transition-colors ${
            !state.examPassed
              ? 'border-slate-400 bg-slate-50 text-slate-700'
              : 'border-slate-200 text-slate-400 hover:border-slate-300'
          }`}
        >
          Not yet
        </button>
        <button
          onClick={() => setExamPassed(true)}
          className={`flex-1 py-3 rounded-lg border-2 font-medium text-sm transition-colors ${
            state.examPassed
              ? 'border-emerald-400 bg-emerald-50 text-emerald-700'
              : 'border-slate-200 text-slate-400 hover:border-emerald-300'
          }`}
        >
          {state.examPassed ? 'Passed ✓' : 'Passed'}
        </button>
      </div>
    </RequirementCard>
  )
}
