import { ACTION_REGISTRY, getStepSummary } from '../../lib'
import './index.css'

export default function WorkflowStep({ step, index, isFirst, isLast, showErrors, onRemove, onConfigChange, onMove, disabled }) {
  const def = ACTION_REGISTRY[step.type]
  const summary = getStepSummary(def, step.config)

  function isInvalid(field) {
    if (!showErrors || !field.required) return false
    if (field.type === 'kvpairs') {
      const pairs = step.config[field.key] || []
      return !pairs.some(r => r.k.trim())
    }
    return !step.config[field.key]?.trim()
  }

  const visibleFields = def.fields.filter(f => !f.visibleWhen || f.visibleWhen(step.config))

  return (
    <div className={`workflow-step${step.status ? ` workflow-step--${step.status}` : ''}`}>
      <div className="workflow-step-header">
        <div className="workflow-step-title">
          <span className="workflow-step-num">{index + 1}</span>
          <div className="workflow-step-title-text">
            <span className="workflow-step-label">{def.label}</span>
            {summary && <span className="workflow-step-summary">{summary}</span>}
          </div>
        </div>
        <div className="workflow-step-controls">
          {step.status === 'running' && (
            <span className="workflow-step-badge running">
              {def.category === 'logic' ? 'Checking…' : 'Running…'}
            </span>
          )}
          {step.status === 'success' && (
            <span className="workflow-step-badge success">
              {def.category === 'logic' ? 'Met' : 'Done'}
            </span>
          )}
          {step.status === 'failed' && (
            <span className="workflow-step-badge failed">Not met</span>
          )}
          {!disabled && (
            <div className="workflow-step-move">
              <button
                className="workflow-step-move-btn"
                onClick={() => onMove(-1)}
                disabled={isFirst}
                aria-label="Move up"
              >↑</button>
              <button
                className="workflow-step-move-btn"
                onClick={() => onMove(1)}
                disabled={isLast}
                aria-label="Move down"
              >↓</button>
            </div>
          )}
          {!disabled && (
            <button className="workflow-step-delete" onClick={onRemove} aria-label="Remove">×</button>
          )}
        </div>
      </div>

      <div className="workflow-step-body">
        {visibleFields.map(field => (
          <div key={field.key} className="workflow-field">
            <label className="workflow-field-label">
              {field.label}
              {field.required && <span className="workflow-field-required"> *</span>}
            </label>

            {field.type === 'kvpairs' && (
              <div className={`workflow-kvpairs${isInvalid(field) ? ' is-invalid' : ''}`}>
                {(step.config[field.key] || []).map((row, i) => (
                  <div key={i} className="workflow-kvrow">
                    <input
                      className="workflow-field-input"
                      placeholder="field name"
                      value={row.k}
                      onChange={e => onConfigChange(field.key, step.config[field.key].map((r, j) => j === i ? { ...r, k: e.target.value } : r))}
                      disabled={disabled}
                    />
                    <input
                      className="workflow-field-input"
                      placeholder="value"
                      value={row.v}
                      onChange={e => onConfigChange(field.key, step.config[field.key].map((r, j) => j === i ? { ...r, v: e.target.value } : r))}
                      disabled={disabled}
                    />
                    {!disabled && (
                      <button
                        className="workflow-step-delete"
                        onClick={() => onConfigChange(field.key, step.config[field.key].filter((_, j) => j !== i))}
                        type="button"
                        aria-label="Remove row"
                      >×</button>
                    )}
                  </div>
                ))}
                {!disabled && (
                  <button
                    className="workflow-kv-add"
                    onClick={() => onConfigChange(field.key, [...(step.config[field.key] || []), { k: '', v: '' }])}
                    type="button"
                  >+ Add field</button>
                )}
              </div>
            )}

            {field.type === 'textarea' && (
              <textarea
                className={`workflow-field-input workflow-field-textarea${isInvalid(field) ? ' is-invalid' : ''}`}
                value={step.config[field.key]}
                placeholder={field.placeholder}
                onChange={e => onConfigChange(field.key, e.target.value)}
                disabled={disabled}
                rows={3}
              />
            )}

            {field.type === 'select' && (
              <select
                className="workflow-field-input workflow-field-select"
                value={step.config[field.key]}
                onChange={e => onConfigChange(field.key, e.target.value)}
                disabled={disabled}
              >
                {field.options.map(opt => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            )}

            {field.type !== 'textarea' && field.type !== 'select' && field.type !== 'kvpairs' && (
              <input
                className={`workflow-field-input${isInvalid(field) ? ' is-invalid' : ''}`}
                type={field.type}
                value={step.config[field.key]}
                placeholder={field.placeholder}
                onChange={e => onConfigChange(field.key, e.target.value)}
                disabled={disabled}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
