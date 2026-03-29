import { Users } from 'lucide-react'
import type { CredentialProgress } from '../../types/tracker'
import { RequirementCard, ProgressBar } from './RequirementCard'
import { useTrackerStore } from '../../store/useTrackerStore'

interface Props {
  progress: CredentialProgress['mentoring']
}

export function MentoringCard({ progress }: Props) {
  const { state, setMentoring } = useTrackerStore()

  function update(field: 'total' | 'individual' | 'months', value: number) {
    const t = field === 'total' ? value : state.mentoringTotalHours
    const i = field === 'individual' ? value : state.mentoringIndividualHours
    const m = field === 'months' ? value : state.mentoringMonthsSpan
    setMentoring(t, i, m)
  }

  return (
    <RequirementCard
      title="Mentoring"
      icon={<Users size={16} />}
      isComplete={progress.isComplete}
      percent={progress.percent}
    >
      <div className="space-y-3">
        <ProgressBar
          value={Math.min(1, progress.totalHours / progress.totalRequired)}
          label="Total mentoring hours"
          sublabel={`${progress.totalHours} / ${progress.totalRequired} hrs`}
        />
        {progress.individualRequired > 0 && (
          <ProgressBar
            value={Math.min(1, progress.individualHours / progress.individualRequired)}
            label="1-on-1 hours"
            sublabel={`${progress.individualHours} / ${progress.individualRequired} hrs`}
          />
        )}
        <ProgressBar
          value={Math.min(1, progress.monthsSpan / progress.monthsRequired)}
          label="Duration"
          sublabel={`${progress.monthsSpan} / ${progress.monthsRequired} months`}
        />
      </div>

      <div className="pt-2 border-t border-slate-100 space-y-3">
        <div>
          <label className="block text-xs text-slate-500 mb-1">Total mentoring hours</label>
          <input
            type="number"
            value={state.mentoringTotalHours || ''}
            onChange={e => update('total', Math.max(0, parseFloat(e.target.value) || 0))}
            placeholder="0"
            min="0"
            step="0.5"
            className="w-full text-sm px-2 py-1.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
        </div>
        {progress.individualRequired > 0 && (
          <div>
            <label className="block text-xs text-slate-500 mb-1">
              1-on-1 hours <span className="text-slate-400">({progress.individualRequired} required)</span>
            </label>
            <input
              type="number"
              value={state.mentoringIndividualHours || ''}
              onChange={e => update('individual', Math.max(0, parseFloat(e.target.value) || 0))}
              placeholder="0"
              min="0"
              step="0.5"
              className="w-full text-sm px-2 py-1.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
          </div>
        )}
        <div>
          <label className="block text-xs text-slate-500 mb-1">
            Months span <span className="text-slate-400">(must be 3+ months)</span>
          </label>
          <input
            type="number"
            value={state.mentoringMonthsSpan || ''}
            onChange={e => update('months', Math.max(0, parseFloat(e.target.value) || 0))}
            placeholder="0"
            min="0"
            max="24"
            className="w-full text-sm px-2 py-1.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
        </div>
      </div>
    </RequirementCard>
  )
}
