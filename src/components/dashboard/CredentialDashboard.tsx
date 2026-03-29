import type { CredentialLevel } from '../../types/tracker'
import { CREDENTIALS } from '../../config/credentials'
import { useTrackerStore } from '../../store/useTrackerStore'
import { useCredentialProgress } from '../../hooks/useCredentialProgress'
import { useCelebration } from '../../hooks/useCelebration'
import { OverallProgressRing } from './OverallProgressRing'
import { TrainingCard } from './TrainingCard'
import { ExperienceCard } from './ExperienceCard'
import { MentoringCard } from './MentoringCard'
import { EvaluationCard } from './EvaluationCard'
import { ExamCard } from './ExamCard'
import { CelebrationModal } from '../celebration/CelebrationModal'

interface Props {
  credential: CredentialLevel
}

export function CredentialDashboard({ credential }: Props) {
  const { state } = useTrackerStore()
  const progress = useCredentialProgress(state, credential)
  const { celebration, dismiss } = useCelebration(progress)
  const cfg = CREDENTIALS[credential]

  const allDone = progress.overall >= 1

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 space-y-6">
      {/* Hero progress ring */}
      <div className="flex justify-center">
        <OverallProgressRing
          percent={progress.overall}
          label={`${credential} — ${cfg.label}`}
          colorClass={cfg.color}
        />
      </div>

      {/* Ready to apply banner */}
      {allDone && (
        <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl p-5 text-white text-center shadow-lg">
          <p className="text-lg font-bold">You're ready to apply for {credential}!</p>
          <p className="text-sm mt-1 text-indigo-100">All requirements are complete. Visit ICF to submit your application.</p>
        </div>
      )}

      {/* Requirement cards grid */}
      <div className="grid gap-4 md:grid-cols-2">
        <ExperienceCard
          progress={progress.experience}
          recentMonths={cfg.experience.recentMonths}
        />
        <TrainingCard progress={progress.training} />
        <MentoringCard progress={progress.mentoring} />
        <EvaluationCard progress={progress.evaluations} />
        <ExamCard progress={progress.exam} />
      </div>

      {/* MCC notice */}
      {credential === 'MCC' && (
        <p className="text-xs text-center text-slate-400">
          Note: MCC recent-hours window is unconfirmed. Verify at ICF before relying on this calculation.
        </p>
      )}

      <CelebrationModal
        active={celebration.active}
        category={celebration.category}
        message={celebration.message}
        onDismiss={dismiss}
      />
    </div>
  )
}
