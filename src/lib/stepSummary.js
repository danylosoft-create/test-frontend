export function getStepSummary(def, config) {
  if (def.summary) return def.summary(config)
  for (const field of def.fields) {
    if (field.type === 'kvpairs' || field.type === 'textarea') continue
    const val = config[field.key]
    if (val?.trim()) return val.trim()
  }
  return null
}
