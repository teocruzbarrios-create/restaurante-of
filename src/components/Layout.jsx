import { useState } from 'react'
import { useApp } from '../context/AppContext'
import Modal from './Modal'

const navItems = ['Dashboard', 'Requisiciones', 'Inventario', 'Actividades', 'Usuarios']

const blankLogin = {
  email: '',
  password: '',
}

export default function Layout({ activePage, onNavigate, children }) {
  const { role, currentUser, resetDemo, loginAdmin, logoutAdmin } = useApp()
  const [menuOpen, setMenuOpen] = useState(false)
  const [loginOpen, setLoginOpen] = useState(false)
  const [loginForm, setLoginForm] = useState(blankLogin)
  const [loginError, setLoginError] = useState('')

  const navigate = (page) => {
    onNavigate(page)
    setMenuOpen(false)
  }

  const submitLogin = (event) => {
    event.preventDefault()
    const ok = loginAdmin(loginForm)
    if (!ok) {
      setLoginError('Usuario o contraseña incorrectos.')
      return
    }

    setLoginError('')
    setLoginForm(blankLogin)
    setLoginOpen(false)
  }

  const openLogin = () => {
    setLoginError('')
    setLoginForm({ email: 'ana@restaurante.local', password: '' })
    setLoginOpen(true)
  }

  return (
    <div className="min-h-screen bg-black text-white lg:flex">
      <aside className={`${menuOpen ? 'block' : 'hidden'} fixed inset-y-0 left-0 z-40 w-72 border-r border-white/10 bg-black p-5 text-white lg:sticky lg:top-0 lg:block lg:h-screen`}>
        <div className="flex h-full flex-col">
          <div>
            <div className="rounded-md border border-white/20 bg-black px-4 py-5 text-center">
              <p className="font-serif text-5xl font-semibold tracking-wide text-white">XUVA&rsquo;</p>
            </div>
            <p className="mt-4 text-xs font-bold uppercase tracking-[0.2em] text-white/55">Restaurante</p>
            <h1 className="mt-2 text-xl font-bold leading-tight text-white">Operación diaria</h1>
          </div>

          <nav className="mt-8 space-y-1">
            {navItems.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => navigate(item)}
                className={`w-full rounded-md px-3 py-2 text-left text-sm font-semibold transition ${
                  activePage === item ? 'bg-neutral-800 text-white' : 'text-white/70 hover:bg-white/10 hover:text-white'
                }`}
              >
                {item}
              </button>
            ))}
          </nav>

          <div className="mt-auto space-y-4 border-t border-white/15 pt-5">
            <div className="rounded-md border border-white/10 bg-white/5 p-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-white/55">Sesión activa</p>
              <p className="mt-2 text-sm font-bold text-white">{role}</p>
              <p className="mt-1 text-xs text-white/50">{currentUser.name}</p>
            </div>

            {role === 'Administrador' ? (
              <button type="button" className="btn w-full border border-white/20 bg-white/10 text-white hover:bg-white/20" onClick={logoutAdmin}>
                Salir de administrador
              </button>
            ) : (
              <button type="button" className="btn btn-primary w-full" onClick={openLogin}>
                Acceder como administrador
              </button>
            )}

            <button type="button" className="btn w-full border border-white/20 bg-white/10 text-white hover:bg-white/20" onClick={resetDemo}>
              Reiniciar demo
            </button>
          </div>
        </div>
      </aside>

      {menuOpen ? <button className="fixed inset-0 z-30 bg-ink/30 lg:hidden" onClick={() => setMenuOpen(false)} aria-label="Cerrar menú" /> : null}

      <main className="min-w-0 flex-1">
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-white/10 bg-black/95 px-4 py-3 backdrop-blur lg:hidden">
          <button type="button" className="btn btn-secondary" onClick={() => setMenuOpen(true)}>
            Menú
          </button>
          <span className="text-sm font-bold text-white">{activePage}</span>
        </div>
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">{children}</div>
      </main>

      {loginOpen ? (
        <Modal title="Acceso de administrador" onClose={() => setLoginOpen(false)}>
          <form className="grid gap-4" onSubmit={submitLogin}>
            <label>
              <span className="label">Usuario</span>
              <input
                required
                className="field mt-1"
                type="email"
                value={loginForm.email}
                onChange={(event) => setLoginForm({ ...loginForm, email: event.target.value })}
              />
            </label>
            <label>
              <span className="label">Contraseña</span>
              <input
                required
                className="field mt-1"
                type="password"
                value={loginForm.password}
                onChange={(event) => setLoginForm({ ...loginForm, password: event.target.value })}
              />
            </label>
            {loginError ? <p className="rounded-md border border-red-900 bg-red-950/40 px-3 py-2 text-sm text-red-100">{loginError}</p> : null}
            <div className="flex justify-end gap-2">
              <button type="button" className="btn btn-secondary" onClick={() => setLoginOpen(false)}>
                Cancelar
              </button>
              <button className="btn btn-primary">Entrar</button>
            </div>
          </form>
        </Modal>
      ) : null}
    </div>
  )
}
