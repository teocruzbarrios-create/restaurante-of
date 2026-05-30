import { useState } from 'react'
import Badge from '../components/Badge'
import Modal from '../components/Modal'
import PageHeader from '../components/PageHeader'
import SimpleTable from '../components/SimpleTable'
import { useApp } from '../context/AppContext'
import { ROLES } from '../data/constants'
import { canManageUsers } from '../utils/permissions'

const blankUser = {
  name: '',
  email: '',
  role: 'Cocina',
}

export default function Users() {
  const { database, role, addUser, updateUser } = useApp()
  const [modal, setModal] = useState(null)
  const canManage = canManageUsers(role)

  const openNewUser = () => {
    setModal({ mode: 'create', values: blankUser })
  }

  const openEditUser = (user) => {
    setModal({ mode: 'edit', values: { ...user } })
  }

  const setValue = (key, value) => {
    setModal({ ...modal, values: { ...modal.values, [key]: value } })
  }

  const saveUser = (event) => {
    event.preventDefault()
    if (modal.mode === 'create') addUser(modal.values)
    if (modal.mode === 'edit') updateUser(modal.values.id, modal.values)
    setModal(null)
  }

  return (
    <>
      <PageHeader
        title="Usuarios"
        description="Alta y edición básica de usuarios. Solo el Administrador puede modificar esta información."
        action={canManage ? <button className="btn btn-primary" onClick={openNewUser}>Nuevo usuario</button> : null}
      />
      <SimpleTable
        rows={database.users}
        getRowKey={(row) => row.id}
        columns={[
          { key: 'name', label: 'Nombre' },
          { key: 'email', label: 'Email' },
          { key: 'role', label: 'Rol', render: (row) => <Badge>{row.role}</Badge> },
          {
            key: 'actions',
            label: 'Acciones',
            render: (row) =>
              canManage ? (
                <button className="btn btn-secondary py-1.5" onClick={() => openEditUser(row)}>
                  Editar
                </button>
              ) : (
                <span className="text-sm text-neutral-400">Solo Administrador</span>
              ),
          },
        ]}
      />

      {modal ? (
        <Modal title={modal.mode === 'create' ? 'Nuevo usuario' : 'Editar usuario'} onClose={() => setModal(null)}>
          <form className="grid gap-4" onSubmit={saveUser}>
            <label>
              <span className="label">Nombre</span>
              <input required className="field mt-1" value={modal.values.name} onChange={(event) => setValue('name', event.target.value)} />
            </label>
            <label>
              <span className="label">Email</span>
              <input required className="field mt-1" type="email" value={modal.values.email} onChange={(event) => setValue('email', event.target.value)} />
            </label>
            <label>
              <span className="label">Rol</span>
              <select className="field mt-1" value={modal.values.role} onChange={(event) => setValue('role', event.target.value)}>
                {ROLES.map((roleName) => (
                  <option key={roleName}>{roleName}</option>
                ))}
              </select>
            </label>
            <div className="flex justify-end gap-2">
              <button type="button" className="btn btn-secondary" onClick={() => setModal(null)}>
                Cancelar
              </button>
              <button className="btn btn-primary">Guardar</button>
            </div>
          </form>
        </Modal>
      ) : null}
    </>
  )
}
