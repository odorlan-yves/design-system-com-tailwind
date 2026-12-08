const variants = {
  success: 'border-emerald-200 bg-emerald-50 text-emerald-800',
  error: 'border-rose-200 bg-rose-50 text-rose-800',
  warning: 'border-amber-200 bg-amber-50 text-amber-900',
}

const icons = { success: '✓', error: '!', warning: '⚠' }

export default function Alert({ variant = 'success', title, children }) {
  const style = variants[variant] ?? variants.success
  return (
    <div role="alert" className={`flex gap-3 rounded-xl border p-4 ${style}`}>
      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/70 text-sm font-bold">{icons[variant] ?? icons.success}</span>
      <div>
        {title && <p className="font-semibold">{title}</p>}
        <div className="text-sm leading-6">{children}</div>
      </div>
    </div>
  )
}