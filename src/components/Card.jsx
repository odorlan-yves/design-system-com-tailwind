export default function Card({ title, description, children, className = '' }) {
  return (
    <section className={`rounded-2xl border border-slate-200 bg-white p-6 shadow-sm ${className}`}>
      {title && <h2 className="text-lg font-bold text-slate-900">{title}</h2>}
      {description && <p className="mt-1 text-sm leading-6 text-slate-500">{description}</p>}
      {children && <div className={title || description ? 'mt-5' : ''}>{children}</div>}
    </section>
  )
}