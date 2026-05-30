export function getUserName(users, userId) {
  if (userId === 'u-worker') return 'Trabajador común'
  return users.find((user) => user.id === userId)?.name ?? 'Sin asignar'
}

export function nextId(prefix, items) {
  const max = items.reduce((highest, item) => {
    const numeric = Number(String(item.id).split('-').at(-1))
    return Number.isFinite(numeric) ? Math.max(highest, numeric) : highest
  }, 0)
  return `${prefix}-${String(max + 1).padStart(3, '0')}`
}

export function nextFolio(requisitions) {
  const max = requisitions.reduce((highest, requisition) => {
    const numeric = Number(String(requisition.folio).split('-').at(-1))
    return Number.isFinite(numeric) ? Math.max(highest, numeric) : highest
  }, 0)
  return `REQ-${String(max + 1).padStart(4, '0')}`
}

export function today() {
  return new Date().toISOString().slice(0, 10)
}
