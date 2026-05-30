export const AREAS = ['Cocina', 'Salón']
export const ROLES = ['Administrador', 'Cocina', 'Salón']
export const SESSION_ROLES = ['Administrador', 'Trabajador']
export const UNITS = ['kg', 'litros', 'piezas', 'cajas']
export const PRIORITIES = ['Alta', 'Media', 'Baja']
export const REQUISITION_STATUSES = ['Pendiente', 'Aprobada', 'Entregada', 'Rechazada']
export const ACTIVITY_STATUSES = ['Pendiente', 'En proceso', 'Completada']
export const SHIFT_TYPES = ['Apertura', 'Operación', 'Cierre']
export const MOVEMENT_TYPES = ['entrada', 'salida', 'ajuste']

export const KITCHEN_CATEGORIES = ['Proteínas', 'Verduras', 'Abarrotes', 'Bebidas', 'Salsas']
export const FLOOR_CATEGORIES = ['Desechables', 'Limpieza', 'Papelería', 'Uniformes', 'Cristalería']

export const CATEGORIES_BY_AREA = {
  Cocina: KITCHEN_CATEGORIES,
  Salón: FLOOR_CATEGORIES,
}

export const DEFAULT_ROLE = 'Trabajador'
export const ADMIN_EMAIL = 'ana@restaurante.local'
export const ADMIN_PASSWORD = 'xuva2026'
