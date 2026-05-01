import { Component } from 'react'

export default class ErrorBoundary extends Component {
  state = { error: null }

  static getDerivedStateFromError(error) {
    return { error }
  }

  componentDidCatch(error, info) {
    console.error('ErrorBoundary caught:', error, info)
  }

  render() {
    if (this.state.error) {
      return (
        <div className="min-h-screen flex items-center justify-center p-8">
          <div className="card max-w-md w-full p-8 text-center">
            <div className="text-5xl mb-4">⚠️</div>
            <h2 className="font-display text-xl font-bold mb-2">Something went wrong</h2>
            <p className="text-sm mb-5" style={{ color: 'var(--color-muted)' }}>
              {this.state.error.message}
            </p>
            <button
              className="btn-primary"
              onClick={() => { this.setState({ error: null }); window.location.href = '/' }}
            >
              Go Home
            </button>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}
