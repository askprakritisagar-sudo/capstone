import { useDispatch, useSelector } from 'react-redux'
import { toggleWishlist, selectDestination } from '../store/exploreSlice'

export default function DestinationCard({ dest }) {
  const dispatch = useDispatch()
  const wishlist = useSelector(s => s.explore.wishlist)
  const wished = wishlist.includes(dest.id)

  return (
    <div className="card overflow-hidden hover:shadow-lg transition-shadow duration-200 animate-fadeInUp cursor-pointer group"
      onClick={() => dispatch(selectDestination(dest))}>
      {/* Color band */}
      <div className="h-2 bg-gradient-to-r from-sand-400 to-ocean-400" />

      <div className="p-5">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="text-3xl">{dest.emoji}</span>
            <div>
              <h3 className="font-display font-semibold text-base group-hover:text-sand-600 transition-colors">
                {dest.name}
              </h3>
              <p className="text-xs" style={{ color: 'var(--color-muted)' }}>{dest.country}</p>
            </div>
          </div>
          <button
            onClick={e => { e.stopPropagation(); dispatch(toggleWishlist(dest.id)) }}
            className={`text-xl transition-transform hover:scale-125 ${wished ? 'opacity-100' : 'opacity-30 hover:opacity-60'}`}
          >
            {wished ? '❤️' : '🤍'}
          </button>
        </div>

        {/* Region badge */}
        <span className="badge-amber mb-3">{dest.region}</span>

        {/* Desc */}
        <p className="text-xs leading-relaxed mb-4" style={{ color: 'var(--color-muted)' }}>
          {dest.desc}
        </p>

        {/* Meta */}
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div>
            <p style={{ color: 'var(--color-muted)' }}>Best Time</p>
            <p className="font-medium">{dest.bestTime}</p>
          </div>
          <div>
            <p style={{ color: 'var(--color-muted)' }}>Avg Cost</p>
            <p className="font-medium">{dest.avgCost}</p>
          </div>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-1 mt-3 text-xs">
          <span className="text-yellow-400">{'★'.repeat(Math.round(dest.rating))}</span>
          <span style={{ color: 'var(--color-muted)' }}>{dest.rating}</span>
        </div>
      </div>
    </div>
  )
}
