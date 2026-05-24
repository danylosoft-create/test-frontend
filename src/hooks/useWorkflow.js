import { useState, useEffect } from 'react'
import { ACTION_REGISTRY, validate, delay, loadSteps, saveSteps } from '../lib'

export function useWorkflow() {
  const [steps, setSteps] = useState(loadSteps)
  const [pickerOpen, setPickerOpen] = useState(false)
  const [runStatus, setRunStatus] = useState(null)
  const [showErrors, setShowErrors] = useState(false)

  const isRunning = runStatus === 'running'

  useEffect(() => {
    saveSteps(steps)
  }, [steps])

  function addStep(actionId) {
    const def = ACTION_REGISTRY[actionId]
    const config = { ...def.defaultConfig }
    def.fields.forEach(f => {
      if (f.type === 'kvpairs') config[f.key] = [{ k: '', v: '' }]
    })
    setSteps(prev => [
      ...prev,
      { id: crypto.randomUUID(), type: actionId, config, status: null },
    ])
    setPickerOpen(false)
    setRunStatus(null)
    setShowErrors(false)
  }

  function removeStep(id) {
    setSteps(prev => prev.filter(s => s.id !== id))
    setRunStatus(null)
    setShowErrors(false)
  }

  function moveStep(id, dir) {
    setSteps(prev => {
      const idx = prev.findIndex(s => s.id === id)
      const next = [...prev]
      const swap = idx + dir
      if (swap < 0 || swap >= next.length) return prev
      ;[next[idx], next[swap]] = [next[swap], next[idx]]
      return next
    })
  }

  function updateConfig(id, key, value) {
    setSteps(prev =>
      prev.map(s => s.id === id ? { ...s, config: { ...s.config, [key]: value } } : s)
    )
    setShowErrors(false)
  }

  function setStepStatus(id, status) {
    setSteps(prev => prev.map(s => s.id === id ? { ...s, status } : s))
  }

  async function runWorkflow() {
    if (steps.length === 0 || isRunning) return

    if (!validate(steps)) {
      setShowErrors(true)
      return
    }

    setShowErrors(false)
    setSteps(prev => prev.map(s => ({ ...s, status: null })))
    setRunStatus('running')

    for (const step of steps) {
      const def = ACTION_REGISTRY[step.type]
      setStepStatus(step.id, 'running')
      await delay(700 + Math.random() * 600)

      if (def.category === 'logic') {
        const passed = Math.random() > 0.4
        if (!passed) {
          setStepStatus(step.id, 'failed')
          setRunStatus('stopped')
          return
        }
      }

      setStepStatus(step.id, 'success')
    }

    setRunStatus('done')
  }

  return {
    steps,
    pickerOpen,
    runStatus,
    showErrors,
    isRunning,
    openPicker:  () => setPickerOpen(true),
    closePicker: () => setPickerOpen(false),
    addStep,
    removeStep,
    moveStep,
    updateConfig,
    runWorkflow,
  }
}
