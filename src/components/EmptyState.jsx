export default function EmptyState({ title = 'Sin resultados', description = 'Ajusta los filtros o crea un nuevo registro.' }) {
  return (
    <div className="rounded-lg border border-dashed border-line bg-neutral-950 px-4 py-10 text-center">
      <p className="font-semibold text-white">{title}</p>
      <p className="mt-1 text-sm text-neutral-400">{description}</p>
    </div>
  )
}
