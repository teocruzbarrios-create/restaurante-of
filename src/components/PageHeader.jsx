export default function PageHeader({ title, description, action }) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div>
        <h1 className="text-2xl font-bold text-white sm:text-3xl">{title}</h1>
        {description ? <p className="mt-1 max-w-3xl text-sm text-neutral-400">{description}</p> : null}
      </div>
      {action}
    </div>
  )
}
