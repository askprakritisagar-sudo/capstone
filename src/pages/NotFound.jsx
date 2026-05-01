import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center p-8">
      <div className="text-center">
        <div className="text-6xl mb-4">🗺️</div>
        <h1 className="font-display font-bold text-4xl mb-2">404</h1>
        <p className="font-medium text-lg mb-1">Page Not Found</p>
        <p className="text-sm mb-6" style={{ color: 'var(--color-muted)' }}>
          Looks like you've wandered off the map!
        </p>
        <Link to="/" className="btn-primary">← Back to Home</Link>
      </div>
    </div>
  )
}
