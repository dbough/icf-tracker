import { useState } from 'react'
import type { CredentialLevel } from '../../types/tracker'
import { CREDENTIALS, CREDENTIAL_LEVELS } from '../../config/credentials'
import { useTrackerStore } from '../../store/useTrackerStore'

const CREDENTIAL_DESCRIPTIONS: Record<CredentialLevel, string> = {
  ACC: '100 coaching hours · 60 training hrs · Entry level',
  PCC: '500 coaching hours · 125 training hrs · Intermediate',
  MCC: '2,500 coaching hours · 200 training hrs · Master level',
}

export function OnboardingFlow() {
  const { completeOnboarding } = useTrackerStore()
  const [name, setName] = useState('')
  const [credential, setCredential] = useState<CredentialLevel>('ACC')

  function handleStart() {
    completeOnboarding(name.trim(), credential)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl max-w-lg w-full p-8">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-indigo-100 mb-4">
            <svg className="w-8 h-8 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-slate-900">ICF Credential Tracker</h1>
          <p className="mt-2 text-slate-500">Track your progress toward ICF certification</p>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Your name <span className="text-slate-400 font-normal">(optional)</span>
            </label>
            <input
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="Coach name"
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-3">
              Which credential are you working toward?
            </label>
            <div className="space-y-2">
              {CREDENTIAL_LEVELS.map(level => (
                <button
                  key={level}
                  onClick={() => setCredential(level)}
                  className={`w-full text-left px-4 py-3 rounded-lg border-2 transition-colors ${
                    credential === level
                      ? 'border-indigo-500 bg-indigo-50'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-900">{level}</span>
                    <span className="text-xs text-slate-500">{CREDENTIALS[level].label}</span>
                  </div>
                  <p className="mt-0.5 text-xs text-slate-500">{CREDENTIAL_DESCRIPTIONS[level]}</p>
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleStart}
            className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg transition-colors"
          >
            Start Tracking
          </button>

          <p className="text-xs text-center text-slate-400">
            Your data is stored locally in your browser — nothing is sent to a server.
          </p>
        </div>
      </div>
    </div>
  )
}
