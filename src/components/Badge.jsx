const styles = {
  Pendiente: 'bg-neutral-800 text-neutral-100',
  Aprobada: 'bg-neutral-900 text-white',
  Entregada: 'bg-neutral-700 text-white',
  Rechazada: 'bg-red-950 text-red-100',
  'En proceso': 'bg-neutral-700 text-neutral-50',
  Completada: 'bg-neutral-700 text-white',
  Alta: 'bg-red-950 text-red-100',
  Media: 'bg-neutral-800 text-neutral-100',
  Baja: 'bg-neutral-900 text-neutral-300',
  Cocina: 'bg-neutral-700 text-white',
  Salón: 'bg-neutral-800 text-white',
  'Stock bajo': 'bg-red-950 text-red-100',
}

export default function Badge({ children }) {
  return (
    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${styles[children] ?? 'bg-neutral-800 text-neutral-100'}`}>
      {children}
    </span>
  )
}
