import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { selectDestination, fetchDestinationWeather, fetchCountryInfo } from '../store/exploreSlice'

export default function DestinationModal() {
  const dispatch = useDispatch()
  const { selectedDestination: dest, weatherData, weatherStatus, countryInfo, countryStatus } = useSelector(s => s.explore)

  useEffect(() => {
    if (!dest) return
    dispatch(fetchDestinationWeather({ lat: dest.lat, lon: dest.lon, name: dest.name }))
    dispatch(fetchCountryInfo(dest.country))
  }, [dest?.id])

  if (!dest) return null

  return (
    <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center p-4" onClick={() => dispatch(selectDestination(null))}>
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
      <div
        className="card relative w-full max-w-lg max-h-[90vh] overflow-y-auto animate-fadeInUp"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between p-5 border-b"
          style={{ background: 'var(--color-card)', borderColor: 'var(--color-border)' }}>
          <div className="flex items-center gap-3">
            <span className="text-3xl">{dest.emoji}</span>
            <div>
              <h2 className="font-display font-bold text-xl">{dest.name}</h2>
              <p className="text-sm" style={{ color: 'var(--color-muted)' }}>{dest.country} · {dest.region}</p>
            </div>
          </div>
          <button onClick={() => dispatch(selectDestination(null))} className="text-xl p-1">✕</button>
        </div>

        <div className="p-5 space-y-5">
          {/* About */}
          <div>
            <p className="label">About</p>
            <p className="text-sm leading-relaxed">{dest.desc}</p>
          </div>

          {/* Quick facts */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: 'Best Time',  value: dest.bestTime },
              { label: 'Avg Cost',   value: dest.avgCost },
              { label: 'Rating',     value: `⭐ ${dest.rating}` },
            ].map(f => (
              <div key={f.label} className="text-center p-3 rounded-xl" style={{ background: 'var(--color-bg)' }}>
                <p className="label">{f.label}</p>
                <p className="text-sm font-medium">{f.value}</p>
              </div>
            ))}
          </div>

          {/* Live Weather */}
          <div>
            <p className="label">Live Weather</p>
            {weatherStatus === 'loading' && (
              <div className="space-y-2">
                <div className="skeleton h-10 w-full" />
              </div>
            )}
            {weatherStatus === 'succeeded' && weatherData && (
              <div className="flex items-center gap-4 p-4 rounded-xl" style={{ background: 'var(--color-bg)' }}>
                <span className="text-3xl">
                  {weatherData.weather.weathercode <= 3 ? '☀️' : weatherData.weather.weathercode <= 60 ? '⛅' : '🌧️'}
                </span>
                <div>
                  <p className="font-display font-bold text-2xl">{weatherData.weather.temperature}°C</p>
                  <p className="text-xs" style={{ color: 'var(--color-muted)' }}>Wind: {weatherData.weather.windspeed} km/h</p>
                </div>
              </div>
            )}
            {weatherStatus === 'failed' && (
              <p className="text-xs text-red-400">Weather data unavailable</p>
            )}
          </div>

          {/* Country Info */}
          <div>
            <p className="label">Country Info</p>
            {countryStatus === 'loading' && (
              <div className="space-y-2">
                <div className="skeleton h-8 w-3/4" />
                <div className="skeleton h-8 w-1/2" />
              </div>
            )}
            {countryStatus === 'succeeded' && countryInfo && (
              <div className="space-y-2 text-sm">
                <div className="flex gap-2">
                  <img src={countryInfo.flags?.svg} alt={countryInfo.name?.common} className="w-8 h-5 object-cover rounded" />
                  <span className="font-medium">{countryInfo.name?.common}</span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs" style={{ color: 'var(--color-muted)' }}>
                  <span>Capital: <strong style={{ color: 'var(--color-text)' }}>{countryInfo.capital?.[0]}</strong></span>
                  <span>Region: <strong style={{ color: 'var(--color-text)' }}>{countryInfo.subregion}</strong></span>
                  <span>Population: <strong style={{ color: 'var(--color-text)' }}>{(countryInfo.population / 1e6).toFixed(1)}M</strong></span>
                  <span>Timezone: <strong style={{ color: 'var(--color-text)' }}>{countryInfo.timezones?.[0]}</strong></span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
