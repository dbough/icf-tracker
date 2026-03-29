interface Props {
  percent: number // 0–1
  label: string
  colorClass: string // e.g. 'emerald' | 'blue' | 'violet'
}

const COLOR_STROKES: Record<string, string> = {
  emerald: '#10b981',
  blue: '#3b82f6',
  violet: '#8b5cf6',
}

const COLOR_TEXT: Record<string, string> = {
  emerald: '#059669',
  blue: '#2563eb',
  violet: '#7c3aed',
}

export function OverallProgressRing({ percent, label, colorClass }: Props) {
  const radius = 80
  const strokeWidth = 12
  const size = (radius + strokeWidth) * 2
  const cx = size / 2
  const cy = size / 2
  const circumference = 2 * Math.PI * radius
  const clamped = Math.min(1, Math.max(0, percent))
  const offset = circumference * (1 - clamped)
  const displayPct = Math.round(clamped * 100)

  const stroke = COLOR_STROKES[colorClass] ?? COLOR_STROKES.blue
  const textColor = COLOR_TEXT[colorClass] ?? COLOR_TEXT.blue

  return (
    <div className="flex flex-col items-center gap-3">
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        role="img"
        aria-label={`Overall progress: ${displayPct}%`}
      >
        {/* Background track */}
        <circle
          cx={cx}
          cy={cy}
          r={radius}
          fill="none"
          stroke="#e2e8f0"
          strokeWidth={strokeWidth}
        />
        {/* Progress arc */}
        <circle
          cx={cx}
          cy={cy}
          r={radius}
          fill="none"
          stroke={stroke}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          transform={`rotate(-90 ${cx} ${cy})`}
          style={{ transition: 'stroke-dashoffset 0.6s ease' }}
        />
        {/* Center text */}
        <text
          x={cx}
          y={cy - 6}
          textAnchor="middle"
          dominantBaseline="middle"
          fontSize="28"
          fontWeight="700"
          fill={textColor}
        >
          {displayPct}%
        </text>
        <text
          x={cx}
          y={cy + 20}
          textAnchor="middle"
          fontSize="11"
          fill="#94a3b8"
          fontWeight="500"
        >
          overall
        </text>
      </svg>
      <p className="text-sm font-medium text-slate-600">{label}</p>
    </div>
  )
}
