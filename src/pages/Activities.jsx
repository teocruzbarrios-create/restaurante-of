import { useMemo, useState } from 'react'
import Badge from '../components/Badge'
import Modal from '../components/Modal'
import PageHeader from '../components/PageHeader'
import SimpleTable from '../components/SimpleTable'
import { ACTIVITY_STATUSES, AREAS, SHIFT_TYPES } from '../data/constants'
import { useApp } from '../context/AppContext'
import { getUserName, today } from '../utils/formatters'
import { isAdmin, isWorker } from '../utils/permissions'

const blankActivity = {
  area: 'Cocina',
  shift_type: 'Apertura',
  title: '',
  responsible_user_id: '',
  due_date: today(),
  due_time: '09:00',
  status: 'Pendiente',
  comment: '',
}

export default function Activities() {
  const { scoped, database, role, addActivity, updateActivity } = useApp()
  const [filters, setFilters] = useState({ area: 'Todas', status: 'Todos', shift: 'Todas', date: '' })
  const [isOpen, setIsOpen] = useState(false)
  const [form, setForm] = useState(blankActivity)

  const availableAreas = isAdmin(role) || isWorker(role) ? AREAS : [role]
  const availableUsers = database.users.filter((user) => availableAreas.includes(user.role))

  const rows = useMemo(() => {
    return scoped.activities.filter((activity) => {
      const areaOk = filters.area === 'Todas' || activity.area === filters.area
      const statusOk = filters.status === 'Todos' || activity.status === filters.status
      const shiftOk = filters.shift === 'Todas' || activity.shift_type === filters.shift
      const dateOk = !filters.date || activity.due_date === filters.date
      return areaOk && statusOk && shiftOk && dateOk
    })
  }, [filters, scoped.activities])

  const openForm = () => {
    const area = availableAreas[0]
    const user = database.users.find((item) => item.role === area) ?? database.users[0]
    setForm({ ...blankActivity, area, responsible_user_id: user.id })
    setIsOpen(true)
  }

  const submit = (event) => {
    event.preventDefault()
    addActivity(form)
    setIsOpen(false)
  }

  return (
    <>
      <PageHeader
        title="Actividades"
        description="Rutinas operativas por área y jornada para apertura, operación y cierre."
        action={<button className="btn btn-primary" onClick={openForm}>Nueva actividad</button>}
      />

      <div className="mb-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <select className="field" value={filters.area} onChange={(event) => setFilters({ ...filters, area: event.target.value })}>
          <option>Todas</option>
          {availableAreas.map((area) => <option key={area}>{area}</option>)}
        </select>
        <select className="field" value={filters.status} onChange={(event) => setFilters({ ...filters, status: event.target.value })}>
          <option>Todos</option>
          {ACTIVITY_STATUSES.map((status) => <option key={status}>{status}</option>)}
        </select>
        <select className="field" value={filters.shift} onChange={(event) => setFilters({ ...filters, shift: event.target.value })}>
          <option>Todas</option>
          {SHIFT_TYPES.map((shift) => <option key={shift}>{shift}</option>)}
        </select>
        <input className="field" type="date" value={filters.date} onChange={(event) => setFilters({ ...filters, date: event.target.value })} />
      </div>

      <SimpleTable
        rows={rows}
        getRowKey={(row) => row.id}
        columns={[
          { key: 'area', label: 'Área', render: (row) => <Badge>{row.area}</Badge> },
          { key: 'shift_type', label: 'Jornada' },
          { key: 'title', label: 'Actividad' },
          { key: 'responsible_user_id', label: 'Responsable', render: (row) => getUserName(database.users, row.responsible_user_id) },
          { key: 'due_date', label: 'Fecha' },
          { key: 'due_time', label: 'Hora límite' },
          { key: 'status', label: 'Estado', render: (row) => <Badge>{row.status}</Badge> },
          {
            key: 'actions',
            label: 'Actualizar',
            render: (row) => (
              <div className="grid min-w-44 gap-2">
                <select className="field" value={row.status} onChange={(event) => updateActivity(row.id, { status: event.target.value })}>
                  {ACTIVITY_STATUSES.map((status) => <option key={status}>{status}</option>)}
                </select>
                <select className="field" value={row.responsible_user_id} onChange={(event) => updateActivity(row.id, { responsible_user_id: event.target.value })}>
                  {availableUsers.map((user) => <option key={user.id} value={user.id}>{user.name}</option>)}
                </select>
              </div>
            ),
          },
        ]}
      />

      {isOpen ? (
        <Modal title="Nueva actividad" onClose={() => setIsOpen(false)}>
          <form className="grid gap-4 sm:grid-cols-2" onSubmit={submit}>
            <label>
              <span className="label">Área</span>
              <select className="field mt-1" value={form.area} onChange={(event) => setForm({ ...form, area: event.target.value })}>
                {availableAreas.map((area) => <option key={area}>{area}</option>)}
              </select>
            </label>
            <label>
              <span className="label">Jornada</span>
              <select className="field mt-1" value={form.shift_type} onChange={(event) => setForm({ ...form, shift_type: event.target.value })}>
                {SHIFT_TYPES.map((shift) => <option key={shift}>{shift}</option>)}
              </select>
            </label>
            <label className="sm:col-span-2">
              <span className="label">Actividad</span>
              <input required className="field mt-1" value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} />
            </label>
            <label>
              <span className="label">Responsable</span>
              <select className="field mt-1" value={form.responsible_user_id} onChange={(event) => setForm({ ...form, responsible_user_id: event.target.value })}>
                {availableUsers.map((user) => <option key={user.id} value={user.id}>{user.name}</option>)}
              </select>
            </label>
            <label>
              <span className="label">Estado</span>
              <select className="field mt-1" value={form.status} onChange={(event) => setForm({ ...form, status: event.target.value })}>
                {ACTIVITY_STATUSES.map((status) => <option key={status}>{status}</option>)}
              </select>
            </label>
            <label>
              <span className="label">Fecha</span>
              <input className="field mt-1" type="date" value={form.due_date} onChange={(event) => setForm({ ...form, due_date: event.target.value })} />
            </label>
            <label>
              <span className="label">Hora límite</span>
              <input className="field mt-1" type="time" value={form.due_time} onChange={(event) => setForm({ ...form, due_time: event.target.value })} />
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
