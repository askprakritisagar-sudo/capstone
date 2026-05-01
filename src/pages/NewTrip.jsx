import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { addTrip } from '../store/tripsSlice'
import { genId } from '../utils/helpers'

const STEPS = ['Basics', 'Dates & Budget', 'Details']

const EMOJIS = ['✈️','🏖️','🏔️','🌿','🕌','🏜️','🐠','☕','🪔','🏕️','👑','🗿','❄️','🌸','🌊']
const STATUS_OPTS = ['planning','upcoming']
const TAG_OPTS = ['Heritage','Culture','Beach','Nature','Adventure','Relaxation','Desert','Mountains','Spiritual','Budget','Luxury']

export default function NewTrip() {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const [step, setStep] = useState(0)
  const [errors, setErrors] = useState({})

  const [form, setForm] = useState({
    title: '',
    destination: '',
    country: 'India',
    coverEmoji: '✈️',
    startDate: '',
    endDate: '',
    budget: '',
    status: 'planning',
    notes: '',
    tags: [],
  })

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const validate = () => {
    const e = {}
    if (step === 0) {
      if (!form.title.trim())       e.title       = 'Title is required'
      if (!form.destination.trim()) e.destination = 'Destination is required'
      if (!form.country.trim())     e.country     = 'Country is required'
    }
    if (step === 1) {
      if (!form.startDate) e.startDate = 'Start date required'
      if (!form.endDate)   e.endDate   = 'End date required'
      if (form.startDate && form.endDate && form.endDate < form.startDate)
        e.endDate = 'End must be after start'
      if (!form.budget || isNaN(form.budget) || Number(form.budget) <= 0)
        e.budget = 'Enter a valid budget'
    }
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const next = () => { if (validate()) setStep(s => s + 1) }
  const prev = () => setStep(s => s - 1)

  const handleSubmit = () => {
    const trip = {
      ...form,
      id: genId(),
      budget: Number(form.budget),
      spent: 0,
      expenses: [],
      itinerary: [],
    }
    dispatch(addTrip(trip))
    navigate('/trips')
  }

  const Field = ({ label, error, children }) => (
    <div>
      <label className="label">{label}</label>
      {children}
      {error && <p className="text-xs text-red-400 mt-1">{error}</p>}
    </div>
  )

  return (
    <div className="p-6 max-w-lg mx-auto space-y-6">
      <div>
        <h1 className="page-title mb-1">Plan a New Trip</h1>
        <p style={{ color: 'var(--color-muted)' }}>Step {step + 1} of {STEPS.length}</p>
      </div>

      {/* Step indicators */}
      <div className="flex gap-2">
        {STEPS.map((s, i) => (
          <div key={s} className="flex items-center gap-2">
            <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
              i < step ? 'bg-green-500 text-white' : i === step ? 'bg-sand-500 text-white' : 'border'
            }`} style={i > step ? { borderColor: 'var(--color-border)', color: 'var(--color-muted)' } : {}}>
              {i < step ? '✓' : i + 1}
            </div>
            <span className={`text-sm ${i === step ? 'font-medium' : ''}`} style={i !== step ? { color: 'var(--color-muted)' } : {}}>
              {s}
            </span>
            {i < STEPS.length - 1 && <span style={{ color: 'var(--color-border)' }}>›</span>}
          </div>
        ))}
      </div>

      {/* Step 0: Basics */}
      {step === 0 && (
        <div className="card p-5 space-y-4 animate-fadeInUp">
          <Field label="Trip Title" error={errors.title}>
            <input value={form.title} onChange={e => set('title', e.target.value)} className="input" placeholder="e.g. Golden Triangle India" />
          </Field>
          <Field label="Destination" error={errors.destination}>
            <input value={form.destination} onChange={e => set('destination', e.target.value)} className="input" placeholder="e.g. Delhi, Agra, Jaipur" />
          </Field>
          <Field label="Country" error={errors.country}>
            <input value={form.country} onChange={e => set('country', e.target.value)} className="input" placeholder="India" />
          </Field>
          <Field label="Cover Emoji">
            <div className="flex flex-wrap gap-2 mt-1">
              {EMOJIS.map(em => (
                <button
                  key={em}
                  onClick={() => set('coverEmoji', em)}
                  className={`text-xl p-1.5 rounded-lg transition-all ${form.coverEmoji === em ? 'bg-sand-100 ring-2 ring-sand-400 scale-110' : 'hover:bg-sand-50'}`}
                >{em}</button>
              ))}
            </div>
          </Field>
        </div>
      )}

      {/* Step 1: Dates & Budget */}
      {step === 1 && (
        <div className="card p-5 space-y-4 animate-fadeInUp">
          <Field label="Start Date" error={errors.startDate}>
            <input type="date" value={form.startDate} onChange={e => set('startDate', e.target.value)} className="input" />
          </Field>
          <Field label="End Date" error={errors.endDate}>
            <input type="date" value={form.endDate} onChange={e => set('endDate', e.target.value)} className="input" />
          </Field>
          <Field label="Total Budget (₹)" error={errors.budget}>
            <input type="number" value={form.budget} onChange={e => set('budget', e.target.value)} className="input" placeholder="e.g. 50000" />
          </Field>
          <Field label="Status">
            <select value={form.status} onChange={e => set('status', e.target.value)} className="input capitalize">
              {STATUS_OPTS.map(s => <option key={s} value={s} className="capitalize">{s}</option>)}
            </select>
          </Field>
        </div>
      )}

      {/* Step 2: Details */}
      {step === 2 && (
        <div className="card p-5 space-y-4 animate-fadeInUp">
          <Field label="Notes">
            <textarea
              value={form.notes}
              onChange={e => set('notes', e.target.value)}
              className="input resize-none"
              rows={4}
              placeholder="Any notes, reminders, tips..."
            />
          </Field>
          <Field label="Tags (select all that apply)">
            <div className="flex flex-wrap gap-2 mt-1">
              {TAG_OPTS.map(t => (
                <button
                  key={t}
                  onClick={() => set('tags', form.tags.includes(t) ? form.tags.filter(x => x !== t) : [...form.tags, t])}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                    form.tags.includes(t) ? 'bg-sand-500 text-white' : 'btn-secondary'
                  }`}
                >{t}</button>
              ))}
            </div>
          </Field>

          {/* Summary */}
          <div className="rounded-xl p-4 text-sm space-y-1" style={{ background: 'var(--color-bg)' }}>
            <p className="font-medium mb-2">Summary</p>
            <p>🗺️ <strong>{form.title}</strong> — {form.destination}</p>
            <p>🗓 {form.startDate} → {form.endDate}</p>
            <p>💰 Budget: ₹{Number(form.budget).toLocaleString('en-IN')}</p>
          </div>
        </div>
      )}

      {/* Navigation */}
      <div className="flex gap-3">
        {step > 0 && <button onClick={prev} className="btn-secondary flex-1">← Back</button>}
        {step < STEPS.length - 1
          ? <button onClick={next} className="btn-primary flex-1">Next →</button>
          : <button onClick={handleSubmit} className="btn-primary flex-1">✓ Create Trip</button>
        }
      </div>
    </div>
  )
}
