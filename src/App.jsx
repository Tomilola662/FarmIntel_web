import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import SensorGrid from './components/SensorGrid'
import InferencePanel from './components/InferencePanel'
import AnalyticsPanel from './components/AnalyticsPanel'
import AboutPanel from './components/AboutPanel'
import Footer from './components/Footer'
import { LoadingScreen, ErrorScreen } from './components/ErrorScreen'
import { useDashboardData } from './hooks/useDashboardData'

export default function App() {
  const [activeTab, setActiveTab] = useState('home')
  const {
    data,
    status,
    errorMessage,
    lastUpdated,
    isRecommending,
    recommendation,
    generateRecommendation,
    refresh,
    parameterOrder,
  } = useDashboardData()

  return (
    <div>
      <Navbar activeTab={activeTab} onNavigate={setActiveTab} connectionStatus={status} />

      {status === 'connecting' && <LoadingScreen />}

      {status === 'error' && <ErrorScreen message={errorMessage} onRetry={refresh} />}

      {status === 'live' && (
        <>
          {activeTab === 'home' && (
            <>
              <Hero status={status} lastUpdated={lastUpdated} />
              <SensorGrid
                latestReading={data?.latestReading}
                parameterOrder={parameterOrder}
                isLoading={!data}
              />
              <InferencePanel
                isRecommending={isRecommending}
                recommendation={recommendation}
                onGenerate={generateRecommendation}
                hasReading={Boolean(data?.latestReading?.N != null)}
              />
            </>
          )}

          {activeTab === 'analytics' && (
            <AnalyticsPanel history={data?.history ?? []} parameterOrder={parameterOrder} />
          )}

          {activeTab === 'about' && <AboutPanel />}
        </>
      )}

      <Footer />
    </div>
  )
}

