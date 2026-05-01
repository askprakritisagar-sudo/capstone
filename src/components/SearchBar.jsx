import { useState, useEffect } from 'react'
import { useDebounce } from '../hooks/useDebounce'

export default function SearchBar({ value, onChange, placeholder = 'Search...' }) {
  const [local, setLocal] = useState(value)
  const debounced = useDebounce(local, 400)

  useEffect(() => { onChange(debounced) }, [debounced])
  useEffect(() => { if (value !== local) setLocal(value) }, [value])

  return (
    <div className="relative">
      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm" style={{ color: 'var(--color-muted)' }}>🔍</span>
      <input
        value={local}
        onChange={e => setLocal(e.target.value)}
        placeholder={placeholder}
        className="input pl-9 pr-9"
      />
      {local && (
        <button
          onClick={() => { setLocal(''); onChange('') }}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-xs"
          style={{ color: 'var(--color-muted)' }}
        >✕</button>
      )}
    </div>
  )
}
