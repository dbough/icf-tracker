import { useState, type ReactNode } from 'react'
import { CheckCircle2, ChevronDown, ChevronUp } from 'lucide-react'

interface ProgressBarProps {
  value: number // 0–1
  label: string
  sublabel?: string
  warning?: boolean
  exceeded?: boolean
  colorClass?: string
}

export function ProgressBar({ value, label, sublabel, warning, exceeded, colorClass = 'indigo' }: ProgressBarProps) {
  const pct = Math.min(1, Math.max(0, value))
  const bg = exceeded ? 'bg-red-500' : warning ? 'bg-amber-400' : `bg-${colorClass}-500`

  return (
    <div className="space-y-1">
      <div className="flex justify-between items-baseline">
        <span className="text-xs font-medium text-slate-600">{label}</span>
        {sublabel && (
          <span className={`text-xs ${exceeded ? 'text-red-500 font-semibold' : warning ? 'text-amber-500 font-semibold' : 'text-slate-400'}`}>
            {sublabel}
          </span>
        )}
      </div>
      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-500 ${bg}`}
          style={{ width: `${pct * 100}%` }}
        />
      </div>
    </div>
  )
}

interface RequirementCardProps {
  title: string
  icon: ReactNode
  isComplete: boolean
  percent: number // 0–1
  children: ReactNode
  defaultOpen?: boolean
}

export function RequirementCard({ title, icon, isComplete, percent, children, defaultOpen = false }: RequirementCardProps) {
  const [open, setOpen] = useState(defaultOpen)
  const displayPct = Math.round(Math.min(1, percent) * 100)

  return (
    <div className={`bg-white rounded-xl border-2 transition-colors ${isComplete ? 'border-emerald-200' : 'border-slate-100'} shadow-sm overflow-hidden`}>
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-center gap-3 px-4 py-4 text-left hover:bg-slate-50 transition-colors"
        aria-expanded={open}
      >
        <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${isComplete ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-100 text-slate-500'}`}>
          {isComplete ? <CheckCircle2 size={18} /> : icon}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <span className="font-semibold text-slate-900">{title}</span>
            <span className={`text-sm font-bold tabular-nums ${isComplete ? 'text-emerald-600' : 'text-slate-400'}`}>
              {displayPct}%
            </span>
          </div>
          <div className="mt-1.5 h-1.5 bg-slate-100 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${isComplete ? 'bg-emerald-500' : 'bg-indigo-500'}`}
              style={{ width: `${displayPct}%` }}
            />
          </div>
        </div>
        <div className="flex-shrink-0 text-slate-400">
          {open ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </div>
      </button>

      {open && (
        <div className="px-4 pb-4 pt-1 border-t border-slate-100 space-y-4">
          {children}
        </div>
      )}
    </div>
  )
}
