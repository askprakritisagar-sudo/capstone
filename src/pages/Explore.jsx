import { useSelector, useDispatch } from 'react-redux'
import {
  selectPaginatedDestinations,
  setExploreSearch, setFilterRegion, setExploreSortBy, setPage,
  REGIONS,
} from '../store/exploreSlice'
import SearchBar from '../components/SearchBar'
import DestinationCard from '../components/DestinationCard'
import Pagination from '../components/Pagination'
import DestinationModal from '../components/DestinationModal'

export default function Explore() {
  const dispatch = useDispatch()
  const { filterRegion, sortBy, searchQuery } = useSelector(s => s.explore)
  const { items, total, page, perPage } = useSelector(selectPaginatedDestinations)

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      <div className="animate-fadeInUp">
        <h1 className="page-title mb-1">Explore India</h1>
        <p style={{ color: 'var(--color-muted)' }}>Discover amazing destinations with live weather & country info.</p>
      </div>

      {/* Search + Filters */}
      <div className="flex flex-col md:flex-row gap-3 animate-fadeInUp" style={{ animationDelay: '0.1s' }}>
        <div className="flex-1">
          <SearchBar
            value={searchQuery}
            onChange={v => dispatch(setExploreSearch(v))}
            placeholder="Search destinations, regions..."
          />
        </div>

        {/* Region filter */}
        <div className="flex gap-2 flex-wrap">
          <button
            onClick={() => dispatch(setFilterRegion('all'))}
            className={`px-3 py-2 rounded-xl text-xs font-medium transition-colors ${filterRegion === 'all' ? 'bg-sand-500 text-white' : 'btn-secondary'}`}
          >All</button>
          {REGIONS.map(r => (
            <button
              key={r}
              onClick={() => dispatch(setFilterRegion(r))}
              className={`px-3 py-2 rounded-xl text-xs font-medium transition-colors ${filterRegion === r ? 'bg-sand-500 text-white' : 'btn-secondary'}`}
            >{r}</button>
          ))}
        </div>

        {/* Sort */}
        <select
          value={sortBy}
          onChange={e => dispatch(setExploreSortBy(e.target.value))}
          className="input w-auto text-xs"
        >
          <option value="rating">Sort: Rating</option>
          <option value="name">Sort: Name</option>
          <option value="cost">Sort: Cost</option>
        </select>
      </div>

      {/* Wishlist summary */}
      <WishlistBar />

      {/* Grid */}
      {items.length > 0 ? (
        <>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {items.map(d => <DestinationCard key={d.id} dest={d} />)}
          </div>
          <Pagination page={page} perPage={perPage} total={total} onPageChange={p => dispatch(setPage(p))} />
        </>
      ) : (
        <div className="card p-12 text-center">
          <p className="text-3xl mb-2">🔍</p>
          <p className="font-medium">No destinations found</p>
          <p className="text-sm mt-1" style={{ color: 'var(--color-muted)' }}>Try a different search or filter.</p>
        </div>
      )}

      {/* Modal */}
      <DestinationModal />
    </div>
  )
}

function WishlistBar() {
  const { wishlist, destinations } = useSelector(s => s.explore)
  if (wishlist.length === 0) return null
  const wished = destinations.filter(d => wishlist.includes(d.id))
  return (
    <div className="card p-3 flex items-center gap-3 text-sm">
      <span>❤️</span>
      <span className="font-medium">Wishlist ({wishlist.length}):</span>
      <span style={{ color: 'var(--color-muted)' }}>{wished.map(d => d.name).join(', ')}</span>
    </div>
  )
}
