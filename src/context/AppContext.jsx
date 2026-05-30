import { createContext, useContext, useMemo, useState } from 'react'
import { ADMIN_EMAIL, ADMIN_PASSWORD, DEFAULT_ROLE } from '../data/constants'
import { loadDatabase, resetDatabase, saveDatabase } from '../services/storageService'
import { nextFolio, nextId, today } from '../utils/formatters'
import { canSetRequisitionStatus, visibleByRole } from '../utils/permissions'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [database, setDatabase] = useState(loadDatabase)
  const [role, setRole] = useState(DEFAULT_ROLE)

  const currentUser = useMemo(() => {
    if (role === 'Trabajador') {
      return {
        id: 'u-worker',
        name: 'Trabajador común',
        email: 'trabajador@xuva.local',
        role: 'Trabajador',
      }
    }

    return database.users.find((user) => user.role === role) ?? database.users[0]
  }, [database.users, role])

  const persist = (updater) => {
    setDatabase((current) => {
      const next = typeof updater === 'function' ? updater(current) : updater
      saveDatabase(next)
      return next
    })
  }

  const resetDemo = () => {
    setDatabase(resetDatabase())
    setRole(DEFAULT_ROLE)
  }

  const loginAdmin = ({ email, password }) => {
    const validEmail = email.trim().toLowerCase() === ADMIN_EMAIL
    const validPassword = password === ADMIN_PASSWORD
    if (!validEmail || !validPassword) return false

    setRole('Administrador')
    return true
  }

  const logoutAdmin = () => {
    setRole(DEFAULT_ROLE)
  }

  const addUser = (user) => {
    persist((current) => ({
      ...current,
      users: [
        ...current.users,
        {
          ...user,
          id: nextId('u', current.users),
        },
      ],
    }))
  }

  const updateUser = (userId, updates) => {
    persist((current) => ({
      ...current,
      users: current.users.map((user) => (user.id === userId ? { ...user, ...updates } : user)),
    }))
  }

  const addProduct = (product) => {
    persist((current) => ({
      ...current,
      products: [
        ...current.products,
        {
          ...product,
          id: nextId('p', current.products),
          current_stock: Number(product.current_stock),
          min_stock: Number(product.min_stock),
          created_at: new Date().toISOString(),
        },
      ],
    }))
  }

  const updateProduct = (productId, updates) => {
    persist((current) => ({
      ...current,
      products: current.products.map((product) =>
        product.id === productId
          ? {
              ...product,
              ...updates,
              current_stock: Number(updates.current_stock),
              min_stock: Number(updates.min_stock),
            }
          : product,
      ),
    }))
  }

  const registerMovement = ({ productId, type, quantity, comment }) => {
    persist((current) => {
      const numericQuantity = Number(quantity)
      const products = current.products.map((product) => {
        if (product.id !== productId) return product
        const nextStock =
          type === 'entrada'
            ? product.current_stock + numericQuantity
            : type === 'salida'
              ? Math.max(0, product.current_stock - numericQuantity)
              : numericQuantity
        return { ...product, current_stock: nextStock }
      })

      return {
        ...current,
        products,
        inventory_movements: [
          {
            id: nextId('m', current.inventory_movements),
            product_id: productId,
            type,
            quantity: numericQuantity,
            comment,
            created_by: currentUser.id,
            created_at: new Date().toISOString(),
          },
          ...current.inventory_movements,
        ],
      }
    })
  }

  const addRequisition = (requisition) => {
    persist((current) => ({
      ...current,
      requisitions: [
        {
          ...requisition,
          id: nextId('r', current.requisitions),
          folio: nextFolio(current.requisitions),
          date: requisition.date || today(),
          quantity: Number(requisition.quantity),
          status: 'Pendiente',
          requested_by: currentUser.id,
          created_at: new Date().toISOString(),
        },
        ...current.requisitions,
      ],
    }))
  }

  const updateRequisitionStatus = (requisitionId, status) => {
    if (!canSetRequisitionStatus(role)) return false
    persist((current) => ({
      ...current,
      requisitions: current.requisitions.map((requisition) =>
        requisition.id === requisitionId ? { ...requisition, status } : requisition,
      ),
    }))
    return true
  }

  const addActivity = (activity) => {
    persist((current) => ({
      ...current,
      activities: [
        {
          ...activity,
          id: nextId('a', current.activities),
          responsible_user_id: activity.responsible_user_id || currentUser.id,
          created_at: new Date().toISOString(),
        },
        ...current.activities,
      ],
    }))
  }

  const updateActivity = (activityId, updates) => {
    persist((current) => ({
      ...current,
      activities: current.activities.map((activity) =>
        activity.id === activityId ? { ...activity, ...updates } : activity,
      ),
    }))
  }

  const scoped = useMemo(
    () => ({
      products: visibleByRole(database.products, role),
      requisitions: visibleByRole(database.requisitions, role),
      activities: visibleByRole(database.activities, role),
    }),
    [database, role],
  )

  const value = {
    database,
    scoped,
    role,
    setRole,
    currentUser,
    resetDemo,
    loginAdmin,
    logoutAdmin,
    addUser,
    updateUser,
    addProduct,
    updateProduct,
    registerMovement,
    addRequisition,
    updateRequisitionStatus,
    addActivity,
    updateActivity,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) throw new Error('useApp debe usarse dentro de AppProvider')
  return context
}
