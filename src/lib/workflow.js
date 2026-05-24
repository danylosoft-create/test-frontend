import { ACTION_REGISTRY } from './actions'

export function validate(steps) {
  for (const step of steps) {
    const def = ACTION_REGISTRY[step.type]
    for (const field of def.fields) {
      if (!field.required) continue
      if (field.visibleWhen && !field.visibleWhen(step.config)) continue
      if (field.type === 'kvpairs') {
        const pairs = step.config[field.key] || []
        if (!pairs.some(r => r.k.trim())) return false
      } else if (!step.config[field.key]?.trim()) {
        return false
      }
    }
  }
  return true
}
