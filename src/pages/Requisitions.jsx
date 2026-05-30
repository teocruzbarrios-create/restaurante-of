import { useMemo, useState } from 'react'
import Badge from '../components/Badge'
import Modal from '../components/Modal'
import PageHeader from '../components/PageHeader'
import SimpleTable from '../components/SimpleTable'
import { AREAS, PRIORITIES, REQUISITION_STATUSES, UNITS } from '../data/constants'
import { useApp } from '../context/AppContext'
import { getUserName, today } from '../utils/formatters'
import { canSetRequisitionStatus, isAdmin, isWorker } from '../utils/permissions'

const blankForm = {
  date: today(),
  area: 'Cocina',
  product_name: '',
  quantity: 1,
  unit: 'piezas',
  priority: 'Media',
  comment: '',
}

export default function Requisitions() {
  const { scoped, database, role, addRequisition, updateRequisitionStatus } = useApp()
  const [filters, setFilters] = useState({ area: 'Todas', status: 'Todos' })
  const [isOpen, setIsOpen] = useState(false)
  const [form, setForm] = useState(blankForm)

  const availableAreas = isAdmin(role) || isWorker(role) ? AREAS : [role]
  const canChangeStatus = canSetRequisitionStatus(role)

  const rows = useMemo(() => {
    return scoped.requisitions.filter((item) => {
      const areaOk = filters.area === 'Todas' || item.area === filters.area
      const statusOk = filters.status === 'Todos' || item.status === filters.status
      return areaOk && statusOk
    })
  }, [filters, scoped.requisitions])

  const openForm = () => {
    setForm({ ...blankForm, area: availableAreas[0] })
    setIsOpen(true)
  }

  const submit = (event) => {
    event.preventDefault()
    addRequisition(form)
    setIsOpen(false)
  }

  return (
    <>
      <PageHeader
        title="Requisiciones"
        description="Solicitudes operativas por área con folio automático, prioridad y actualización de estado."
        action={<button className="btn btn-primary" onClick={openForm}>Nueva requisición</button>}
      />

      <div className="mb-4 grid gap-3 sm:grid-cols-2 lg:w-2/3">
        <select className="field" value={filters.area} onChange={(event) => setFilters({ ...filters, area: event.target.value })}>
          <option>Todas</option>
          {availableAreas.map((area) => <option key={area}>{area}</option>)}
        </select>
        <select className="field" value={filters.status} onChange={(event) => setFilters({ ...filters, status: event.target.value })}>
          <option>Todos</option>
          {REQUISITION_STATUSES.map((status) => <option key={status}>{status}</option>)}
        </select>
      </div>

      <SimpleTable
        rows={rows}
        getRowKey={(row) => row.id}
        columns={[
          { key: 'folio', label: 'Folio' },
          { key: 'date', label: 'Fecha' },
          { key: 'area', label: 'Área', render: (row) => <Badge>{row.area}</Badge> },
          { key: 'product_name', label: 'Producto' },
          { key: 'quantity', label: 'Cantidad', render: (row) => `${row.quantity} ${row.unit}` },
          { key: 'priority', label: 'Prioridad', render: (row) => <Badge>{row.priority}</Badge> },
          { key: 'status', label: 'Estado', render: (row) => <Badge>{row.status}</Badge> },
          { key: 'requested_by', label: 'Solicitante', render: (row) => getUserName(database.users, row.requested_by) },
          {
            key: 'actions',
            label: 'Actualizar',
            render: (row) => (
              <select
                className="field min-w-36"
                value={row.status}
                disabled={!canChangeStatus}
                onChange={(event) => updateRequisitionStatus(row.id, event.target.value)}
              >
                {REQUISITION_STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            ),
          },
        ]}
      />

      {isOpen ? (
        <Modal title="Nueva requisición" onClose={() => setIsOpen(false)}>
          <form className="grid gap-4 sm:grid-cols-2" onSubmit={submit}>
            <label>
              <span className="label">Fecha</span>
              <input className="field mt-1" type="date" value={form.date} onChange={(event) => setForm({ ...form, date: event.target.value })} />
            </label>
            <label>
              <span className="label">Área</span>
              <select className="field mt-1" value={form.area} onChange={(event) => setForm({ ...form, area: event.target.value })}>
                {availableAreas.map((area) => <option key={area}>{area}</option>)}
              </select>
            </label>
            <label className="sm:col-span-2">
              <span className="label">Producto solicitado</span>
              <input required className="field mt-1" value={form.product_name} onChange={(event) => setForm({ ...form, product_name: event.target.value })} />
            </label>
            <label>
              <span className="label">Cantidad</span>
              <input required min="0.1" step="0.1" className="field mt-1" type="number" value={form.quantity} onChange={(event) => setForm({ ...form, quantity: event.target.value })} />
            </label>
            <label>
              <span className="label">Unidad</span>
              <select className="field mt-1" value={form.unit} onChange={(event) => setForm({ ...form, unit: event.target.value })}>
                {UNITS.map((unit) => <option key={unit}>{unit}</option>)}
              </select>
            </label>
            <label>
              <span className="label">Prioridad</span>
              <select className="field mt-1" value={form.priority} onChange={(event) => setForm({ ...form, priority: event.target.value })}>
                {PRIORITIES.map((priority) => <option key={priority}>{priority}</option>)}
              </select>
            </label>
            <label className="sm:col-span-2">
              <span className="label">Comentario</span>
              <textarea className="field mt-1" rows="3" value={form.comment} onChange={(event) => setForm({ ...form, comment: event.target.value })} />
            </label>
            <div className="flex justify-end gap-2 sm:col-span-2">
              <button type="button" className="btn btn-secondary" onClick={() => setIsOpen(false)}>Cancelar</button>
              <button className="btn btn-primary">Crear</button>
            </div>
          </form>
        </Modal>
      ) : null}
    </>
  )
}
