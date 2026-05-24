import { useWorkflow } from '../../hooks/useWorkflow'
import ActionPicker from '../ActionPicker'
import WorkflowStep from '../WorkflowStep'
import './index.css'

export default function WorkflowPanel() {
  const {
    steps, pickerOpen, runStatus, showErrors, isRunning,
    openPicker, closePicker, addStep, removeStep, moveStep, updateConfig, runWorkflow,
  } = useWorkflow()

  return (
    <div className="workflow-panel">
      <div className="workflow-section">
        <p className="workflow-label">When this happens</p>
        <div className="workflow-trigger-chip">
          <span>Button clicked</span>
        </div>
      </div>

      <div className="workflow-connector">↓</div>

      <p className="workflow-label">Then do this</p>
      <div className="workflow-steps">
        {steps.length === 0 ? (
          <div className="workflow-empty">
            <span className="workflow-empty-icon"></span>
            <span className="workflow-empty-text">No actions yet</span>
          </div>
        ) : (
          steps.map((step, index) => (
            <WorkflowStep
              key={step.id}
              step={step}
              index={index}
              isFirst={index === 0}
              isLast={index === steps.length - 1}
              showErrors={showErrors}
              onRemove={() => removeStep(step.id)}
              onConfigChange={(key, value) => updateConfig(step.id, key, value)}
              onMove={dir => moveStep(step.id, dir)}
              disabled={isRunning}
            />
          ))
        )}
      </div>

      <button
        className="workflow-add-btn"
        onClick={openPicker}
        disabled={isRunning}
      >
        + Add action
      </button>

      <div className="workflow-run">
        <button
          className="workflow-run-btn"
          onClick={runWorkflow}
          disabled={steps.length === 0 || isRunning}
        >
          {isRunning ? 'Running…' : 'Test Workflow'}
        </button>
        {showErrors && (
          <p className="workflow-run-message error">Fill in all required fields (*) to test</p>
        )}
        {runStatus === 'done' && !showErrors && (
          <p className="workflow-run-message success">All steps completed</p>
        )}
        {runStatus === 'stopped' && !showErrors && (
          <p className="workflow-run-message error">Condition not met — workflow stopped</p>
        )}
      </div>

      {pickerOpen && (
        <ActionPicker
          onSelect={addStep}
          onClose={closePicker}
        />
      )}
    </div>
  )
}
