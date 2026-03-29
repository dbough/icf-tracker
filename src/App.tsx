import { TrackerProvider, useTrackerStore } from './store/useTrackerStore'
import { OnboardingFlow } from './components/onboarding/OnboardingFlow'
import { Header } from './components/layout/Header'
import { CredentialTabs } from './components/dashboard/CredentialTabs'
import { CredentialDashboard } from './components/dashboard/CredentialDashboard'

function AppInner() {
  const { state } = useTrackerStore()

  if (!state.onboardingComplete) {
    return <OnboardingFlow />
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <CredentialTabs />
      <main>
        <CredentialDashboard credential={state.selectedCredential} />
      </main>
    </div>
  )
}

export default function App() {
  return (
    <TrackerProvider>
      <AppInner />
    </TrackerProvider>
  )
}
