export default function MetricCard({ label, value, tone = 'default' }) {
  const tones = {
    default: 'border-line bg-neutral-950',
    alert: 'border-red-900/70 bg-red-950/30',
    kitchen: 'border-white/20 bg-neutral-800 text-white',
    floor: 'border-line bg-neutral-900',
  }

  const dark = tone === 'kitchen'

  return (
    <div className={`rounded-lg border p-5 shadow-soft ${tones[tone]}`}>
      <p className={`text-sm font-medium ${dark ? 'text-white/70' : 'text-neutral-400'}`}>{label}</p>
      <p className="mt-3 text-3xl font-bold text-white">{value}</p>
    </div>
  )
}
