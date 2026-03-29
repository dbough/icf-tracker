import { useState } from 'react'
import { Clock, Trash2, AlertTriangle, Info } from 'lucide-react'
import type { CoachingTransactionType, CoachingEntry } from '../../types/tracker'
import type { ExperienceProgress } from '../../types/tracker'
import { RequirementCard, ProgressBar } from './RequirementCard'
import { useTrackerStore } from '../../store/useTrackerStore'

const TYPE_LABELS: Record<CoachingTransactionType, string> = {
  paid: 'Paid',
  barter: 'Barter / Exchange',
  pro_bono: 'Pro Bono',
}

const TYPE_COLORS: Record<CoachingTransactionType, string> = {
  paid: 'bg-emerald-100 text-emerald-700',
  barter: 'bg-blue-100 text-blue-700',
  pro_bono: 'bg-amber-100 text-amber-700',
}

function EntryRow({ entry, onRemove }: { entry: CoachingEntry; onRemove: () => void }) {
  return (
    <li className="flex items-start justify-between gap-2 py-2 border-b border-slate-50 last:border-0">
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-sm font-medium text-slate-800">{entry.clientId}</span>
          <span className={`text-xs px-1.5 py-0.5 rounded font-medium ${TYPE_COLORS[entry.transactionType]}`}>
            {TYPE_LABELS[entry.transactionType]}
          </span>
        </div>
        <div className="flex items-center gap-3 mt-0.5 text-xs text-slate-400">
          <span>{entry.hours} hrs</span>
          <span>{new Date(entry.date).toLocaleDateString()}</span>
          {entry.note && <span className="truncate">{entry.note}</span>}
        </div>
      </div>
      <button
        onClick={onRemove}
        className="flex-shrink-0 p-1 text-slate-300 hover:text-red-400 transition-colors"
        aria-label="Remove entry"
      >
        <Trash2 size={14} />
      </button>
    </li>
  )
}

interface Props {
  progress: ExperienceProgress
  recentMonths: number
}

export function ExperienceCard({ progress, recentMonths }: Props) {
  const { state, addCoachingEntry, removeCoachingEntry } = useTrackerStore()

  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10))
  const [hours, setHours] = useState('')
  const [clientId, setClientId] = useState('')
  const [transactionType, setTransactionType] = useState<CoachingTransactionType>('paid')
  const [note, setNote] = useState('')
  const [showAll, setShowAll] = useState(false)

  function handleAdd() {
    const h = parseFloat(hours)
    if (!clientId.trim() || isNaN(h) || h <= 0) return
    addCoachingEntry({ date, hours: h, clientId: clientId.trim(), transactionType, note: note.trim() || undefined })
    setHours('')
    setClientId('')
    setNote('')
  }

  const entries = state.coachingEntries
  const displayedEntries = showAll ? entries : entries.slice(-10)

  return (
    <RequirementCard
      title="Coaching Experience"
      icon={<Clock size={16} />}
      isComplete={progress.isComplete}
      percent={Math.min(progress.totalPercent, progress.paidPercent, progress.recentPercent, progress.clientsPercent)}
      defaultOpen
    >
      {/* Sub-metrics */}
      <div className="space-y-3">
        <ProgressBar
          value={progress.totalPercent}
          label="Total hours"
          sublabel={`${Math.round(progress.totalEffective * 10) / 10} / ${progress.totalRequired} hrs`}
        />
        <ProgressBar
          value={progress.paidPercent}
          label="Paid / barter hours"
          sublabel={`${Math.round(progress.paidBarterHours * 10) / 10} / ${progress.paidRequired} hrs`}
        />
        <ProgressBar
          value={progress.proBonoPercent}
          label={`Pro bono (cap: ${progress.proBonoCap} hrs)`}
          sublabel={`${Math.round(progress.actualProBono * 10) / 10} hrs`}
          warning={progress.proBonoWarning && !progress.proBonoExceeded}
          exceeded={progress.proBonoExceeded}
        />
        {progress.recentRequired > 0 && (
          <ProgressBar
            value={progress.recentPercent}
            label={`Recent hours (last ${recentMonths} mo)`}
            sublabel={`${Math.round(progress.recentHours * 10) / 10} / ${progress.recentRequired} hrs`}
          />
        )}

        {/* Chips row */}
        <div className="flex flex-wrap gap-2 pt-1">
          <span className={`inline-flex items-center gap-1 text-xs px-2 py-1 rounded-full font-medium ${
            progress.clientsPercent >= 1
              ? 'bg-emerald-100 text-emerald-700'
              : 'bg-slate-100 text-slate-500'
          }`}>
            <span>{progress.uniqueClients} / {progress.minClients} clients</span>
          </span>
        </div>

        {progress.proBonoExceeded && (
          <div className="flex items-start gap-2 p-2 bg-red-50 rounded-lg text-xs text-red-600">
            <AlertTriangle size={14} className="flex-shrink-0 mt-0.5" />
            <span>Pro bono hours exceed the {progress.proBonoCap}-hr cap — extra hours don't count toward your total.</span>
          </div>
        )}
        {progress.proBonoWarning && !progress.proBonoExceeded && (
          <div className="flex items-start gap-2 p-2 bg-amber-50 rounded-lg text-xs text-amber-700">
            <AlertTriangle size={14} className="flex-shrink-0 mt-0.5" />
            <span>Approaching pro bono cap ({progress.proBonoCap} hrs). Additional pro bono hours won't count toward your total.</span>
          </div>
        )}
      </div>

      {/* Add entry form */}
      <div className="pt-2 border-t border-slate-100">
        <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-3">Log a session</h4>

        {/* Transaction type */}
        <div className="grid grid-cols-3 gap-1 mb-3">
          {(['paid', 'barter', 'pro_bono'] as CoachingTransactionType[]).map(t => (
            <button
              key={t}
              onClick={() => setTransactionType(t)}
              className={`py-1.5 text-xs font-medium rounded-lg border transition-colors ${
                transactionType === t
                  ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                  : 'border-slate-200 text-slate-600 hover:border-slate-300'
              }`}
            >
              {TYPE_LABELS[t]}
            </button>
          ))}
        </div>

        {transactionType === 'paid' && (
          <div className="flex items-start gap-1.5 p-2 bg-slate-50 rounded-lg text-xs text-slate-500 mb-3">
            <Info size={12} className="flex-shrink-0 mt-0.5" />
            <span>Per ICF, any compensation counts — including $1 or a coffee. Barter also qualifies as paid.</span>
          </div>
        )}

        <div className="grid grid-cols-2 gap-2 mb-2">
          <div>
            <label className="block text-xs text-slate-500 mb-1">Date</label>
            <input
              type="date"
              value={date}
              onChange={e => setDate(e.target.value)}
              className="w-full text-sm px-2 py-1.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
          </div>
          <div>
            <label className="block text-xs text-slate-500 mb-1">Hours</label>
            <input
              type="number"
              value={hours}
              onChange={e => setHours(e.target.value)}
              placeholder="1.5"
              min="0.1"
              step="0.25"
              className="w-full text-sm px-2 py-1.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
          </div>
        </div>

        <div className="mb-2">
          <label className="block text-xs text-slate-500 mb-1">Client name</label>
          <input
            type="text"
            value={clientId}
            onChange={e => setClientId(e.target.value)}
            placeholder="Client name"
            className="w-full text-sm px-2 py-1.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
        </div>

        <div className="mb-3">
          <label className="block text-xs text-slate-500 mb-1">Note <span className="text-slate-400">(optional)</span></label>
          <input
            type="text"
            value={note}
            onChange={e => setNote(e.target.value)}
            placeholder="Short note"
            className="w-full text-sm px-2 py-1.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
        </div>

        <button
          onClick={handleAdd}
          disabled={!clientId.trim() || !hours || parseFloat(hours) <= 0}
          className="w-full py-2 text-sm font-medium bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-200 disabled:text-slate-400 text-white rounded-lg transition-colors"
        >
          Add session
        </button>
      </div>

      {/* Entry list */}
      {entries.length > 0 && (
        <div className="pt-2 border-t border-slate-100">
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
              Sessions ({entries.length})
            </h4>
            {entries.length > 10 && (
              <button
                onClick={() => setShowAll(s => !s)}
                className="text-xs text-indigo-500 hover:text-indigo-700"
              >
                {showAll ? 'Show less' : `Show all ${entries.length}`}
              </button>
            )}
          </div>
          <ul className="divide-y divide-slate-50">
            {displayedEntries.map(entry => (
              <EntryRow
                key={entry.id}
                entry={entry}
                onRemove={() => removeCoachingEntry(entry.id)}
              />
            ))}
          </ul>
        </div>
      )}
    </RequirementCard>
  )
}
