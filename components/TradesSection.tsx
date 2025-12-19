import { useState } from 'react'

const TradesSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'sltp' | 'mtCopy'>('sltp')

  return (
    <div className="trades-section">
      <div className="tabs">
        <button
          className={`tab ${activeTab === 'sltp' ? 'active' : ''}`}
          onClick={() => setActiveTab('sltp')}
        >
          SLTP Trades
        </button>
        <button
          className={`tab ${activeTab === 'mtCopy' ? 'active' : ''}`}
          onClick={() => setActiveTab('mtCopy')}
        >
          MT Copy Trades
        </button>
      </div>

      {activeTab === 'sltp' && (
        <div>
          <h2 className="section-title">SLTP Trades</h2>
          <p className="section-subtitle">Trades and status of orders</p>
          
          <div className="trades-table">
            <table>
              <thead>
                <tr>
                  <th>Symbol</th>
                  <th>InstrType</th>
                  <th>Position</th>
                  <th colSpan={2}>Entry</th>
                  <th colSpan={3}>Profit 1</th>
                  <th colSpan={3}>Profit 2</th>
                  <th colSpan={3}>Profit 3</th>
                  <th colSpan={2}>Stop Loss</th>
                </tr>
                <tr>
                  <th></th>
                  <th></th>
                  <th></th>
                  <th>Qty</th>
                  <th>AvgPrice</th>
                  <th>Qty</th>
                  <th>Price</th>
                  <th>Status</th>
                  <th>Qty</th>
                  <th>Price</th>
                  <th>Status</th>
                  <th>Qty</th>
                  <th>Price</th>
                  <th>Status</th>
                  <th>Price</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td colSpan={16} className="empty-state">
                    No copy trades yet.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'mtCopy' && (
        <div>
          <h2 className="section-title">MT Copy Trades</h2>
          <p className="section-subtitle">MT Copy trades and status</p>
          
          <div className="trades-table">
            <table>
              <thead>
                <tr>
                  <th>Symbol</th>
                  <th>InstrType</th>
                  <th>Position</th>
                  <th>Entry</th>
                  <th>Exit</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td colSpan={6} className="empty-state">
                    No copy trades yet.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}

export default TradesSection


