import { seedData } from '../data/seedData'

const STORAGE_KEY = 'restaurante-operacion-mvp-v2'
const REQUIRED_TABLES = ['users', 'products', 'inventory_movements', 'requisitions', 'activities']
let memoryDatabase = null

const cloneSeed = () => JSON.parse(JSON.stringify(seedData))

const isValidDatabase = (database) => {
  return database && REQUIRED_TABLES.every((table) => Array.isArray(database[table]))
}

const readStoredDatabase = () => {
  try {
    return window.localStorage.getItem(STORAGE_KEY)
  } catch {
    return null
  }
}

const writeStoredDatabase = (database) => {
  memoryDatabase = database
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(database))
  } catch {
    // Some embedded browsers can block localStorage. The in-memory copy keeps the app usable.
  }
}

export function loadDatabase() {
  if (isValidDatabase(memoryDatabase)) return memoryDatabase

  const stored = readStoredDatabase()
  if (!stored) {
    const initialData = cloneSeed()
    writeStoredDatabase(initialData)
    return initialData
  }

  try {
    const parsed = JSON.parse(stored)
    if (isValidDatabase(parsed)) return parsed

    const initialData = cloneSeed()
    writeStoredDatabase(initialData)
    return initialData
  } catch {
    const initialData = cloneSeed()
    writeStoredDatabase(initialData)
    return initialData
  }
}

export function saveDatabase(database) {
  writeStoredDatabase(database)
}

export function resetDatabase() {
  const initialData = cloneSeed()
  writeStoredDatabase(initialData)
  return initialData
}
