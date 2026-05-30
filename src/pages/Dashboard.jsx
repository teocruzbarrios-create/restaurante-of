import Badge from '../components/Badge'
import MetricCard from '../components/MetricCard'
import PageHeader from '../components/PageHeader'
import SimpleTable from '../components/SimpleTable'
import { useApp } from '../context/AppContext'
import { getUserName } from '../utils/formatters'

export default function Dashboard() {
  const { scoped, database } = useApp()
  const pendingRequisitions = scoped.requisitions.filter((item) => item.status === 'Pendiente')
  const lowStock = scoped.products.filter((item) => item.current_stock <= item.min_stock)
  const kitchenPending = scoped.activities.filter((item) => item.area === 'Cocina' && item.status !== 'Completada')
  const floorPending = scoped.activities.filter((item) => item.area === 'Salón' && item.status !== 'Completada')

  return (
    <>
      <PageHeader title="Dashboard" description="Resumen operativo para revisar pendientes de requisiciones, inventario y actividades por área." />
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Requisiciones pendientes" value={pendingRequisitions.length} />
        <MetricCard label="Productos con stock bajo" value={lowStock.length} tone="alert" />
        <MetricCard label="Actividades Cocina" value={kitchenPending.length} tone="kitchen" />
        <MetricCard label="Actividades Salón" value={floorPending.length} tone="floor" />
      </section>

      <section className="mt-7 grid gap-6 xl:grid-cols-2">
        <div>
          <h2 className="mb-3 text-lg font-bold text-white">Requisiciones pendientes</h2>
          <SimpleTable
            rows={pendingRequisitions.slice(0, 5)}
            getRowKey={(row) => row.id}
            columns={[
              { key: 'folio', label: 'Folio' },
              { key: 'area', label: 'Área', render: (row) => <Badge>{row.area}</Badge> },
              { key: 'product_name', label: 'Producto' },
              { key: 'priority', label: 'Prioridad', render: (row) => <Badge>{row.priority}</Badge> },
            ]}
          />
        </div>
        <div>
          <h2 className="mb-3 text-lg font-bold text-white">Stock bajo</h2>
          <SimpleTable
            rows={lowStock.slice(0, 5)}
            getRowKey={(row) => row.id}
            columns={[
              { key: 'name', label: 'Producto' },
              { key: 'area', label: 'Área', render: (row) => <Badge>{row.area}</Badge> },
              { key: 'current_stock', label: 'Actual', render: (row) => `${row.current_stock} ${row.unit}` },
              { key: 'min_stock', label: 'Mínimo', render: (row) => `${row.min_stock} ${row.unit}` },
            ]}
          />
        </div>
      </section>

      <section className="mt-7">
        <h2 className="mb-3 text-lg font-bold text-white">Actividades pendientes</h2>
        <SimpleTable
          rows={scoped.activities.filter((item) => item.status !== 'Completada').slice(0, 8)}
          getRowKey={(row) => row.id}
          columns={[
            { key: 'area', label: 'Área', render: (row) => <Badge>{row.area}</Badge> },
            { key: 'shift_type', label: 'Jornada' },
            { key: 'title', label: 'Actividad' },
            { key: 'responsible_user_id', label: 'Responsable', render: (row) => getUserName(database.users, row.responsible_user_id) },
            { key: 'status', label: 'Estado', render: (row) => <Badge>{row.status}</Badge> },
          ]}
        />
      </section>
    </>
  )
}
