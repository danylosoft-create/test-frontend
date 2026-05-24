const STORAGE_KEY = 'workflow-steps'

export function loadSteps() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export function saveSteps(steps) {
  const toSave = steps.map(({ status, ...rest }) => rest)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave))
}
