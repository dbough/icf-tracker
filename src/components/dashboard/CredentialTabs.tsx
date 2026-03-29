import type { CredentialLevel } from '../../types/tracker'
import { CREDENTIAL_LEVELS, CREDENTIALS } from '../../config/credentials'
import { useTrackerStore } from '../../store/useTrackerStore'
import { useCredentialProgress } from '../../hooks/useCredentialProgress'

const COLOR_ACTIVE: Record<string, string> = {
  emerald: 'border-emerald-500 text-emerald-700 bg-emerald-50',
  blue: 'border-blue-500 text-blue-700 bg-blue-50',
  violet: 'border-violet-500 text-violet-700 bg-violet-50',
}

function TabBadge({ credential }: { credential: CredentialLevel }) {
  const { state } = useTrackerStore()
  const progress = useCredentialProgress(state, credential)
  const pct = Math.round(progress.overall * 100)
  const cfg = CREDENTIALS[credential]
  return (
    <span className={`text-xs font-semibold px-1.5 py-0.5 rounded-full bg-${cfg.color}-100 text-${cfg.color}-700`}>
      {pct}%
    </span>
  )
}

export function CredentialTabs() {
  const { state, setSelectedCredential } = useTrackerStore()
  const selected = state.selectedCredential

  return (
    <div className="bg-white border-b border-slate-200">
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex gap-0">
          {CREDENTIAL_LEVELS.map(level => {
            const cfg = CREDENTIALS[level]
            const isActive = selected === level
            return (
              <button
                key={level}
                onClick={() => setSelectedCredential(level)}
                className={`flex items-center gap-2 px-5 py-3 text-sm font-semibold border-b-2 transition-colors ${
                  isActive
                    ? COLOR_ACTIVE[cfg.color]
                    : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
                }`}
              >
                {level}
                <TabBadge credential={level} />
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
