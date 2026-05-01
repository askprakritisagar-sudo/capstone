export default function Pagination({ page, perPage, total, onPageChange }) {
  const pages = Math.ceil(total / perPage)
  if (pages <= 1) return null

  return (
    <div className="flex items-center justify-center gap-1 mt-6">
      <button
        disabled={page === 1}
        onClick={() => onPageChange(page - 1)}
        className="px-3 py-1.5 rounded-lg text-sm transition-colors disabled:opacity-30"
        style={{ border: '1px solid var(--color-border)' }}
      >←</button>

      {Array.from({ length: pages }, (_, i) => i + 1).map(p => (
        <button
          key={p}
          onClick={() => onPageChange(p)}
          className={`w-8 h-8 rounded-lg text-sm font-medium transition-colors ${
            p === page ? 'bg-sand-500 text-white' : ''
          }`}
          style={p !== page ? { border: '1px solid var(--color-border)' } : {}}
        >
          {p}
        </button>
      ))}

      <button
        disabled={page === pages}
        onClick={() => onPageChange(page + 1)}
        className="px-3 py-1.5 rounded-lg text-sm transition-colors disabled:opacity-30"
        style={{ border: '1px solid var(--color-border)' }}
      >→</button>

      <span className="text-xs ml-2" style={{ color: 'var(--color-muted)' }}>
        {total} results
      </span>
    </div>
  )
}
