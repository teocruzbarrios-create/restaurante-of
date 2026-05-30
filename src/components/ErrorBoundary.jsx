import React from 'react'

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { error: null }
  }

  static getDerivedStateFromError(error) {
    return { error }
  }

  render() {
    if (this.state.error) {
      return (
        <main className="min-h-screen bg-black p-6 text-white">
          <div className="mx-auto max-w-2xl rounded-lg border border-red-900 bg-neutral-950 p-5 shadow-soft">
            <p className="text-sm font-bold uppercase tracking-wide text-red-700">Error al cargar la app</p>
            <h1 className="mt-2 text-2xl font-bold">Operación Restaurante no pudo iniciar</h1>
            <p className="mt-3 text-sm text-neutral-400">
              Recarga la página. Si el problema continúa, reinicia la demo o revisa el mensaje técnico.
            </p>
            <pre className="mt-4 overflow-auto rounded-md bg-black p-4 text-xs text-white">
              {this.state.error.message}
            </pre>
          </div>
        </main>
      )
    }

    return this.props.children
  }
}
