import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import SensorGrid from './components/SensorGrid'
import InferencePanel from './components/InferencePanel'
import AnalyticsPanel from './components/AnalyticsPanel'
import AboutPanel from './components/AboutPanel'
import Footer from './components/Footer'
import { useDashboardData } from './hooks/useDashboardData'

export default function App() {
  const [activeTab, setActiveTab] = useState('home')
  const {
    data,
    status,
    lastUpdated,
    isRecommending,
    recommendation,
    generateRecommendation,
    parameterOrder,
  } = useDashboardData()

  return (
    <div>
      <Navbar activeTab={activeTab} onNavigate={setActiveTab} connectionStatus={status} />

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
        <AnalyticsPanel history={data?.history ?? []} parameterOrder={parameterOrder} status={status} />
      )}

      {activeTab === 'about' && <AboutPanel />}

      <Footer />
    </div>
  )
}
