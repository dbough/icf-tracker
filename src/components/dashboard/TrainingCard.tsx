import { BookOpen } from 'lucide-react'
import type { CredentialProgress } from '../../types/tracker'
import { RequirementCard, ProgressBar } from './RequirementCard'
import { useTrackerStore } from '../../store/useTrackerStore'

interface Props {
  progress: CredentialProgress['training']
}

export function TrainingCard({ progress }: Props) {
  const { state, setTrainingHours } = useTrackerStore()

  function handleTotal(e: React.ChangeEvent<HTMLInputElement>) {
    const val = Math.max(0, parseFloat(e.target.value) || 0)
    setTrainingHours(val, state.trainingCoreHours)
  }

  function handleCore(e: React.ChangeEvent<HTMLInputElement>) {
    const val = Math.max(0, parseFloat(e.target.value) || 0)
    setTrainingHours(state.trainingHours, val)
  }

  return (
    <RequirementCard
      title="Training Hours"
      icon={<BookOpen size={16} />}
      isComplete={progress.isComplete}
      percent={progress.percent}
    >
      <div className="space-y-3">
        <ProgressBar
          value={progress.percent}
          label="Total training hours"
          sublabel={`${progress.hours} / ${progress.required} hrs`}
        />
        {progress.coreRequired > 0 && (
          <ProgressBar
            value={Math.min(1, progress.coreHours / progress.coreRequired)}
            label="Core competency hours"
            sublabel={`${progress.coreHours} / ${progress.coreRequired} hrs`}
          />
        )}
      </div>

      <div className="pt-2 border-t border-slate-100 space-y-3">
        <div>
          <label className="block text-xs text-slate-500 mb-1">
            Total training hours
          </label>
          <input
            type="number"
            value={state.trainingHours || ''}
            onChange={handleTotal}
            placeholder="0"
            min="0"
            step="0.5"
            className="w-full text-sm px-2 py-1.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
        </div>
        {progress.coreRequired > 0 && (
          <div>
            <label className="block text-xs text-slate-500 mb-1">
              Core competency hours <span className="text-slate-400">({progress.coreRequired} required)</span>
            </label>
            <input
              type="number"
              value={state.trainingCoreHours || ''}
              onChange={handleCore}
              placeholder="0"
              min="0"
              step="0.5"
              className="w-full text-sm px-2 py-1.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
          </div>
        )}
      </div>
    </RequirementCard>
  )
}
