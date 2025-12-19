import React from 'react'

interface InputValues {
  enabled: boolean
  profit1: string
  profit2: string
  profit3: string
  stopLoss: string
}

interface InputCardProps {
  title: string
  values: InputValues
  onChange: (field: keyof InputValues, value: string | boolean) => void
}

const InputCard: React.FC<InputCardProps> = ({ title, values, onChange }) => {
  return (
    <div className="input-card">
      <div className="card-header">
        <h3 className="card-title">{title}</h3>
        <label className="toggle-switch">
          <input
            type="checkbox"
            checked={values.enabled}
            onChange={(e) => onChange('enabled', e.target.checked)}
          />
          <span className="toggle-slider"></span>
        </label>
      </div>

      <div className="input-group">
        <label className="input-label">Profit 1%</label>
        <input
          type="number"
          className="input-field"
          value={values.profit1}
          onChange={(e) => onChange('profit1', e.target.value)}
          step="0.01"
          disabled={!values.enabled}
        />
      </div>

      <div className="input-group">
        <label className="input-label">Profit 2%</label>
        <input
          type="number"
          className="input-field"
          value={values.profit2}
          onChange={(e) => onChange('profit2', e.target.value)}
          step="0.01"
          disabled={!values.enabled}
        />
      </div>

      <div className="input-group">
        <label className="input-label">Profit 3%</label>
        <input
          type="number"
          className="input-field"
          value={values.profit3}
          onChange={(e) => onChange('profit3', e.target.value)}
          step="0.01"
          disabled={!values.enabled}
        />
      </div>

      <div className="input-group">
        <label className="input-label">Stop Loss%</label>
        <input
          type="number"
          className="input-field"
          value={values.stopLoss}
          onChange={(e) => onChange('stopLoss', e.target.value)}
          step="0.01"
          disabled={!values.enabled}
        />
      </div>
    </div>
  )
}

export default InputCard


