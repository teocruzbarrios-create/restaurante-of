export function isAdmin(role) {
  return role === 'Administrador'
}

export function isWorker(role) {
  return role === 'Trabajador'
}

export function visibleByRole(items, role) {
  if (isAdmin(role) || isWorker(role)) return items
  return items.filter((item) => item.area === role)
}

export function canEditArea(role, area) {
  return isAdmin(role) || isWorker(role) || role === area
}

export function canSetRequisitionStatus(role) {
  return isAdmin(role) || isWorker(role)
}

export function canManageCatalog(role) {
  return isAdmin(role)
}

export function canManageUsers(role) {
  return isAdmin(role)
}
