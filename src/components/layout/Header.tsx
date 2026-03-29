import { useTrackerStore } from '../../store/useTrackerStore'

export function Header() {
  const { state, resetAll } = useTrackerStore()

  return (
    <header className="bg-white border-b border-slate-200 px-4 py-3">
      <div className="max-w-4xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center">
            <svg className="w-4 h-4 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
            </svg>
          </div>
          <span className="font-bold text-slate-900">ICF Tracker</span>
        </div>

        <div className="flex items-center gap-3">
          {state.coachName && (
            <span className="text-sm text-slate-500">{state.coachName}</span>
          )}
          <button
            onClick={() => {
              if (window.confirm('Reset all data? This cannot be undone.')) {
                resetAll()
              }
            }}
            className="text-xs text-slate-400 hover:text-red-500 transition-colors"
          >
            Reset
          </button>
        </div>
      </div>
    </header>
  )
}
