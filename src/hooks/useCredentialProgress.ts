import { useMemo } from 'react'
import type { TrackerState, CredentialProgress, ExperienceProgress } from '../types/tracker'
import type { CredentialLevel } from '../types/tracker'
import { CREDENTIALS } from '../config/credentials'

function clamp(value: number, min = 0, max = 1): number {
  return Math.min(max, Math.max(min, value))
}

function recentCutoff(months: number): Date {
  const d = new Date()
  d.setMonth(d.getMonth() - months)
  return d
}

function computeExperience(state: TrackerState, level: CredentialLevel): ExperienceProgress {
  const cfg = CREDENTIALS[level].experience
  const entries = state.coachingEntries

  let paidBarterHours = 0
  let actualProBono = 0
  let recentHours = 0

  const cutoff = recentCutoff(cfg.recentMonths)
  const uniqueClientSet = new Set<string>()

  for (const entry of entries) {
    if (entry.transactionType === 'paid' || entry.transactionType === 'barter') {
      paidBarterHours += entry.hours
    } else {
      actualProBono += entry.hours
    }
    uniqueClientSet.add(entry.clientId.trim().toLowerCase())

    const entryDate = new Date(entry.date)
    if (entryDate >= cutoff) {
      recentHours += entry.hours
    }
  }

  const effectiveProBono = Math.min(cfg.proBonoCap, actualProBono)
  const totalEffective = paidBarterHours + effectiveProBono

  const totalPercent = clamp(totalEffective / cfg.totalRequired)
  const paidPercent = clamp(paidBarterHours / cfg.paidRequired)
  const proBonoPercent = cfg.proBonoCap > 0 ? clamp(actualProBono / cfg.proBonoCap) : 1
  const recentPercent = cfg.recentHoursRequired > 0
    ? clamp(recentHours / cfg.recentHoursRequired)
    : 1
  const uniqueClients = uniqueClientSet.size
  const clientsPercent = cfg.minClients > 0
    ? clamp(uniqueClients / cfg.minClients)
    : 1

  const isComplete =
    totalPercent >= 1 &&
    paidPercent >= 1 &&
    recentPercent >= 1 &&
    clientsPercent >= 1

  return {
    totalEffective,
    totalRequired: cfg.totalRequired,
    totalPercent,
    paidBarterHours,
    paidRequired: cfg.paidRequired,
    paidPercent,
    actualProBono,
    proBonoCap: cfg.proBonoCap,
    proBonoPercent,
    proBonoWarning: actualProBono / cfg.proBonoCap >= 0.8,
    proBonoExceeded: actualProBono > cfg.proBonoCap,
    recentHours,
    recentRequired: cfg.recentHoursRequired,
    recentPercent,
    uniqueClients,
    minClients: cfg.minClients,
    clientsPercent,
    isComplete,
  }
}

export function useCredentialProgress(state: TrackerState, level: CredentialLevel): CredentialProgress {
  return useMemo(() => {
    const cfg = CREDENTIALS[level]

    // Training
    const trainingPercent = clamp(state.trainingHours / cfg.training.totalRequired)
    const corePercent = cfg.training.coreRequired > 0
      ? clamp(state.trainingCoreHours / cfg.training.coreRequired)
      : 1
    const trainingComplete = trainingPercent >= 1 && corePercent >= 1
    const training = {
      percent: Math.min(trainingPercent, corePercent),
      isComplete: trainingComplete,
      hours: state.trainingHours,
      required: cfg.training.totalRequired,
      coreHours: state.trainingCoreHours,
      coreRequired: cfg.training.coreRequired,
    }

    // Experience
    const experience = computeExperience(state, level)

    // Mentoring
    const mentoringTotalPct = clamp(state.mentoringTotalHours / cfg.mentoring.totalRequired)
    const mentoringIndPct = cfg.mentoring.individualRequired > 0
      ? clamp(state.mentoringIndividualHours / cfg.mentoring.individualRequired)
      : 1
    const mentoringMonthsPct = clamp(state.mentoringMonthsSpan / cfg.mentoring.monthsRequired)
    const mentoringComplete = mentoringTotalPct >= 1 && mentoringIndPct >= 1 && mentoringMonthsPct >= 1
    const mentoring = {
      percent: Math.min(mentoringTotalPct, mentoringIndPct, mentoringMonthsPct),
      isComplete: mentoringComplete,
      totalHours: state.mentoringTotalHours,
      totalRequired: cfg.mentoring.totalRequired,
      individualHours: state.mentoringIndividualHours,
      individualRequired: cfg.mentoring.individualRequired,
      monthsSpan: state.mentoringMonthsSpan,
      monthsRequired: cfg.mentoring.monthsRequired,
    }

    // Evaluations
    const evalPct = clamp(state.evaluationsCompleted / cfg.evaluationsRequired)
    const evaluations = {
      percent: evalPct,
      isComplete: evalPct >= 1,
      completed: state.evaluationsCompleted,
      required: cfg.evaluationsRequired,
    }

    // Exam
    const exam = {
      percent: state.examPassed ? 1 : 0,
      isComplete: state.examPassed,
    }

    // Overall: average of all 5 categories
    const overall = (training.percent + experience.totalPercent + mentoring.percent + evaluations.percent + exam.percent) / 5

    return { training, experience, mentoring, evaluations, exam, overall }
  }, [state, level])
}
