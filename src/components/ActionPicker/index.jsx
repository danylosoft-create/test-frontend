import { useEffect } from 'react'
import { ACTION_REGISTRY, CATEGORIES } from '../../lib'
import './index.css'

export default function ActionPicker({ onSelect, onClose }) {
  useEffect(() => {
    const handler = e => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [onClose])

  const grouped = Object.values(ACTION_REGISTRY).reduce((acc, action) => {
    acc[action.category] = acc[action.category] ?? []
    acc[action.category].push(action)
    return acc
  }, {})

  return (
    <div className="picker-overlay" onClick={onClose}>
      <div className="picker" onClick={e => e.stopPropagation()}>
        <div className="picker-header">
          <span className="picker-title">Choose an action</span>
          <button className="picker-close" onClick={onClose} aria-label="Close">×</button>
        </div>
        <div className="picker-list">
          {Object.entries(grouped).map(([category, actions]) => (
            <div key={category}>
              <p className="picker-category">{CATEGORIES[category]}</p>
              {actions.map((action, i) => (
                <button
                  key={action.id}
                  className="picker-item"
                  onClick={() => onSelect(action.id)}
                >
                  <span className="picker-item-icon">{i + 1}</span>
                  <div className="picker-item-info">
                    <span className="picker-item-label">{action.label}</span>
                    <span className="picker-item-desc">{action.description}</span>
                  </div>
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
