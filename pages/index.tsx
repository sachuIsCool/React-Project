import { useState } from 'react'
import Sidebar from '../components/Sidebar'
import InputsSection from '../components/InputsSection'
import TradesSection from '../components/TradesSection'

export default function Home() {
  const [activeTab, setActiveTab] = useState<'main' | 'history' | 'logs'>('main')

  return (
    <div style={{ display: 'flex', height: '100vh' }}>
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="main-content">
        <div className="header">
          <h1>Zerodha TPSL and MT Copy Bot</h1>
        </div>
        
        {activeTab === 'main' && (
          <>
            <InputsSection />
            <TradesSection />
          </>
        )}
        
        {activeTab === 'history' && (
          <div>
            <h2>History</h2>
            <p>History content will be displayed here.</p>
          </div>
        )}
        
        {activeTab === 'logs' && (
          <div>
            <h2>Logs</h2>
            <p>Logs content will be displayed here.</p>
          </div>
        )}
      </div>
    </div>
  )
}


