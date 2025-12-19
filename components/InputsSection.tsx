import { useState } from 'react'
import InputCard from './InputCard'

interface InputValues {
  enabled: boolean
  profit1: string
  profit2: string
  profit3: string
  stopLoss: string
}

interface AllInputs {
  spot: InputValues
  futures: InputValues
  options: InputValues
  mtCopy: InputValues
}

const InputsSection: React.FC = () => {
  // Initialize state for all input cards with default values
  const [inputs, setInputs] = useState<AllInputs>({
    spot: {
      enabled: true,
      profit1: '1.25',
      profit2: '8',
      profit3: '12',
      stopLoss: '12'
    },
    futures: {
      enabled: true,
      profit1: '5.25',
      profit2: '10',
      profit3: '15',
      stopLoss: '10'
    },
    options: {
      enabled: true,
      profit1: '7.5',
      profit2: '17.5',
      profit3: '27.5',
      stopLoss: '30'
    },
    mtCopy: {
      enabled: true,
      profit1: '5.25',
      profit2: '5.25',
      profit3: '5.25',
      stopLoss: '5.25'
    }
  })

  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'success' | 'error'>('idle')
  const [saveMessage, setSaveMessage] = useState('')

  // Update handler for each card
  const updateCard = (cardType: keyof AllInputs, field: keyof InputValues, value: string | boolean) => {
    setInputs(prev => ({
      ...prev,
      [cardType]: {
        ...prev[cardType],
        [field]: value
      }
    }))
  }

  // Save handler - sends data to backend API
  const handleSave = async () => {
    setSaveStatus('saving')
    setSaveMessage('')

    try {
      const response = await fetch('/api/save-inputs', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(inputs),
      })

      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`)
      }

      const data = await response.json()
      setSaveStatus('success')
      setSaveMessage(data.message || 'Inputs saved successfully!')
      
      // Clear success message after 3 seconds
      setTimeout(() => {
        setSaveStatus('idle')
        setSaveMessage('')
      }, 3000)
    } catch (error) {
      setSaveStatus('error')
      setSaveMessage(error instanceof Error ? error.message : 'Failed to save inputs. Please try again.')
      
      // Clear error message after 5 seconds
      setTimeout(() => {
        setSaveStatus('idle')
        setSaveMessage('')
      }, 5000)
    }
  }

  return (
    <div className="inputs-section">
      <h2 className="section-title">Inputs</h2>
      <p className="section-subtitle">Inputs for spot, futures and options</p>
      
      <div className="inputs-grid">
        <InputCard
          title="Spot"
          values={inputs.spot}
          onChange={(field, value) => updateCard('spot', field, value)}
        />
        <InputCard
          title="Futures"
          values={inputs.futures}
          onChange={(field, value) => updateCard('futures', field, value)}
        />
        <InputCard
          title="Options"
          values={inputs.options}
          onChange={(field, value) => updateCard('options', field, value)}
        />
        <InputCard
          title="MT Copy"
          values={inputs.mtCopy}
          onChange={(field, value) => updateCard('mtCopy', field, value)}
        />
      </div>

      <button
        className={`save-button ${saveStatus === 'success' ? 'success' : ''} ${saveStatus === 'error' ? 'error' : ''}`}
        onClick={handleSave}
        disabled={saveStatus === 'saving'}
      >
        {saveStatus === 'saving' ? 'Saving...' : 'Save'}
      </button>

      {saveMessage && (
        <div className={`message ${saveStatus === 'success' ? 'success' : 'error'}`}>
          {saveMessage}
        </div>
      )}
    </div>
  )
}

export default InputsSection


