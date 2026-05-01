export default function PageLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="text-4xl animate-bounce mb-3">🌍</div>
        <p className="text-sm" style={{ color: 'var(--color-muted)' }}>Loading...</p>
      </div>
    </div>
  )
}
