import { useMemo, useState } from 'react'
import Badge from '../components/Badge'
import Modal from '../components/Modal'
import PageHeader from '../components/PageHeader'
import SimpleTable from '../components/SimpleTable'
import { AREAS, CATEGORIES_BY_AREA, MOVEMENT_TYPES, UNITS } from '../data/constants'
import { useApp } from '../context/AppContext'
import { canManageCatalog, isAdmin, isWorker } from '../utils/permissions'

const blankProduct = {
  name: '',
  category: 'Proteínas',
  area: 'Cocina',
  current_stock: 0,
  unit: 'piezas',
  min_stock: 1,
}

const blankMovement = {
  productId: '',
  type: 'entrada',
  quantity: 1,
  comment: '',
}

export default function Inventory() {
  const { scoped, role, addProduct, updateProduct, registerMovement } = useApp()
  const [filters, setFilters] = useState({ area: 'Todas', status: 'Todos' })
  const [productModal, setProductModal] = useState(null)
  const [movementModal, setMovementModal] = useState(null)

  const availableAreas = isAdmin(role) || isWorker(role) ? AREAS : [role]
  const canManageProducts = canManageCatalog(role)

  const rows = useMemo(() => {
    return scoped.products.filter((product) => {
      const areaOk = filters.area === 'Todas' || product.area === filters.area
      const statusOk =
        filters.status === 'Todos' ||
        (filters.status === 'Stock bajo' ? product.current_stock <= product.min_stock : product.current_stock > product.min_stock)
      return areaOk && statusOk
    })
  }, [filters, scoped.products])

  const openNewProduct = () => {
    const area = availableAreas[0]
    setProductModal({ mode: 'create', values: { ...blankProduct, area, category: CATEGORIES_BY_AREA[area][0] } })
  }

  const openEditProduct = (product) => {
    setProductModal({ mode: 'edit', values: { ...product } })
  }

  const saveProduct = (event) => {
    event.preventDefault()
    if (productModal.mode === 'create') addProduct(productModal.values)
    if (productModal.mode === 'edit') updateProduct(productModal.values.id, productModal.values)
    setProductModal(null)
  }

  const openMovement = (product) => {
    setMovementModal({ ...blankMovement, productId: product.id })
  }

  const saveMovement = (event) => {
    event.preventDefault()
    registerMovement(movementModal)
    setMovementModal(null)
  }

  const setProductValue = (key, value) => {
    const next = { ...productModal.values, [key]: value }
    if (key === 'area') next.category = CATEGORIES_BY_AREA[value][0]
    setProductModal({ ...productModal, values: next })
  }

  return (
    <>
      <PageHeader
        title="Inventario"
        description="Control de existencias por producto, área responsable y movimientos de entrada, salida o ajuste."
        action={canManageProducts ? <button className="btn btn-primary" onClick={openNewProduct}>Agregar producto</button> : null}
      />

      <div className="mb-4 grid gap-3 sm:grid-cols-2 lg:w-2/3">
        <select className="field" value={filters.area} onChange={(event) => setFilters({ ...filters, area: event.target.value })}>
          <option>Todas</option>
          {availableAreas.map((area) => <option key={area}>{area}</option>)}
        </select>
        <select className="field" value={filters.status} onChange={(event) => setFilters({ ...filters, status: event.target.value })}>
          <option>Todos</option>
          <option>Stock bajo</option>
          <option>Stock suficiente</option>
        </select>
      </div>

      <SimpleTable
        rows={rows}
        getRowKey={(row) => row.id}
        columns={[
          {
            key: 'name',
            label: 'Producto',
            render: (row) => (
              <div>
                <p className="font-semibold text-white">{row.name}</p>
                <p className="text-xs text-neutral-400">{row.category}</p>
              </div>
            ),
          },
          { key: 'area', label: 'Área', render: (row) => <Badge>{row.area}</Badge> },
          {
            key: 'current_stock',
            label: 'Existencia',
            render: (row) => (
              <span className={row.current_stock <= row.min_stock ? 'font-bold text-red-300' : 'font-semibold text-white'}>
                {row.current_stock} {row.unit}
              </span>
            ),
          },
          { key: 'min_stock', label: 'Mínimo', render: (row) => `${row.min_stock} ${row.unit}` },
          {
            key: 'alert',
            label: 'Alerta',
            render: (row) => (row.current_stock <= row.min_stock ? <Badge>Stock bajo</Badge> : <span className="text-sm text-neutral-400">OK</span>),
          },
          {
            key: 'actions',
            label: 'Acciones',
            render: (row) => (
              <div className="flex flex-wrap gap-2">
                {canManageProducts ? <button className="btn btn-secondary py-1.5" onClick={() => openEditProduct(row)}>Editar</button> : null}
                <button className="btn btn-secondary py-1.5" onClick={() => openMovement(row)}>Movimiento</button>
              </div>
            ),
          },
        ]}
      />

      {productModal ? (
        <Modal title={productModal.mode === 'create' ? 'Agregar producto' : 'Editar producto'} onClose={() => setProductModal(null)}>
          <form className="grid gap-4 sm:grid-cols-2" onSubmit={saveProduct}>
            <label className="sm:col-span-2">
              <span className="label">Nombre del producto</span>
              <input required className="field mt-1" value={productModal.values.name} onChange={(event) => setProductValue('name', event.target.value)} />
            </label>
            <label>
              <span className="label">Área responsable</span>
              <select className="field mt-1" value={productModal.values.area} onChange={(event) => setProductValue('area', event.target.value)}>
                {availableAreas.map((area) => <option key={area}>{area}</option>)}
              </select>
            </label>
            <label>
              <span className="label">Categoría</span>
              <select className="field mt-1" value={productModal.values.category} onChange={(event) => setProductValue('category', event.target.value)}>
                {CATEGORIES_BY_AREA[productModal.values.area].map((category) => <option key={category}>{category}</option>)}
              </select>
            </label>
            <label>
              <span className="label">Existencia actual</span>
              <input required min="0" step="0.1" className="field mt-1" type="number" value={productModal.values.current_stock} onChange={(event) => setProductValue('current_stock', event.target.value)} />
            </label>
            <label>
              <span className="label">Unidad</span>
              <select className="field mt-1" value={productModal.values.unit} onChange={(event) => setProductValue('unit', event.target.value)}>
                {UNITS.map((unit) => <option key={unit}>{unit}</option>)}
              </select>
            </label>
            <label>
              <span className="label">Stock mínimo</span>
              <input required min="0" step="0.1" className="field mt-1" type="number" value={productModal.values.min_stock} onChange={(event) => setProductValue('min_stock', event.target.value)} />
            </label>
            <div className="flex justify-end gap-2 sm:col-span-2">
              <button type="button" className="btn btn-secondary" onClick={() => setProductModal(null)}>Cancelar</button>
              <button className="btn btn-primary">Guardar</button>
            </div>
          </form>
        </Modal>
      ) : null}

      {movementModal ? (
        <Modal title="Registrar movimiento" onClose={() => setMovementModal(null)}>
          <form className="grid gap-4" onSubmit={saveMovement}>
            <label>
              <span className="label">Tipo</span>
              <select className="field mt-1" value={movementModal.type} onChange={(event) => setMovementModal({ ...movementModal, type: event.target.value })}>
                {MOVEMENT_TYPES.map((type) => <option key={type}>{type}</option>)}
              </select>
            </label>
            <label>
              <span className="label">{movementModal.type === 'ajuste' ? 'Nueva existencia' : 'Cantidad'}</span>
              <input required min="0" step="0.1" className="field mt-1" type="number" value={movementModal.quantity} onChange={(event) => setMovementModal({ ...movementModal, quantity: event.target.value })} />
            </label>
            <label>
              <span className="label">Comentario</span>
              <textarea className="field mt-1" rows="3" value={movementModal.comment} onChange={(event) => setMovementModal({ ...movementModal, comment: event.target.value })} />
            </label>
            <div className="flex justify-end gap-2">
              <button type="button" className="btn btn-secondary" onClick={() => setMovementModal(null)}>Cancelar</button>
              <button className="btn btn-primary">Registrar</button>
            </div>
          </form>
        </Modal>
      ) : null}
    </>
  )
}
