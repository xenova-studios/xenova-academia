import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Container from '../components/layout/Container'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Badge from '../components/ui/Badge'
import Alert from '../components/ui/Alert'
import Input from '../components/ui/Input'
import Spinner from '../components/ui/Spinner'
import { listUniversities, saveUniversity } from '../services/firebase/universities'
import starterUniversities from '../data/starter-universities.json'
import './UniversitiesPage.css'

const TYPE_LABEL = {
  federal: 'Federal',
  state: 'State',
  private: 'Private',
}

function statusVariant(status) {
  if (status === 'verified') return 'success'
  if (status === 'cross_checked') return 'success'
  if (status === 'under_review') return 'warning'
  return 'neutral'
}

export default function UniversitiesPage() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const [search, setSearch] = useState('')
  const [typeFilter, setTypeFilter] = useState('')
  const [stateFilter, setStateFilter] = useState('')
  const [expandedId, setExpandedId] = useState(null)

  async function load() {
    setLoading(true)
    setError('')
    try {
      const list = await listUniversities()
      setItems(list)
    } catch (err) {
      console.error(err)
      setError('Could not load the university directory. Check your connection and try again.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  async function onSeed() {
    setError('')
    setBusy(true)
    try {
      for (const u of starterUniversities) {
        const { id, ...data } = u
        await saveUniversity(id, data)
      }
      await load()
    } catch (err) {
      console.error(err)
      setError('Could not seed starter universities. Confirm you are signed in as an administrator.')
    } finally {
      setBusy(false)
    }
  }

  const states = useMemo(() => {
    const s = new Set(items.map((u) => u.state).filter(Boolean))
    return [...s].sort()
  }, [items])

  const filtered = useMemo(() => {
    let out = items
    if (typeFilter) out = out.filter((u) => u.type === typeFilter)
    if (stateFilter) out = out.filter((u) => u.state === stateFilter)
    if (search.trim()) {
      const q = search.trim().toLowerCase()
      out = out.filter((u) => {
        const hay = `${u.name || ''} ${u.city || ''} ${u.state || ''}`.toLowerCase()
        return hay.includes(q)
      })
    }
    return out
  }, [items, typeFilter, stateFilter, search])

  return (
    <main className="xv-uni">
      <Container>
        <div className="xv-uni__head">
          <div>
            <h1>University Explorer</h1>
            <p className="xv-uni__sub">
              Nationwide directory of recognised Nigerian universities, with a source link on every record.
            </p>
          </div>
        </div>

        <Card padding="md" style={{ marginBottom: '1.5rem' }}>
          <p style={{ margin: 0, color: 'var(--xv-text-muted)', fontSize: 'var(--xv-text-sm)' }}>
            Coverage is tracked separately: <strong>directory coverage (M1)</strong> — institutions listed;
            {' '}<strong>programme coverage (M2)</strong> — programmes published (Phase 10);
            {' '}<strong>verified claims (M3)</strong> — admission requirements checked against official sources (Phase 10).
            This page currently covers M1 only. Nothing is invented; missing fields are shown as not yet available.
          </p>
        </Card>

        {error && (
          <div style={{ marginBottom: '1rem' }}>
            <Alert variant="danger">{error}</Alert>
          </div>
        )}

        {loading ? (
          <div style={{ display: 'grid', placeItems: 'center', padding: '2rem' }}>
            <Spinner size="lg" />
          </div>
        ) : items.length === 0 ? (
          <Card padding="lg">
            <h2>No universities in the directory yet</h2>
            <p style={{ color: 'var(--xv-text-muted)' }}>
              The institution directory has not been seeded in Firestore. For development,
              you can seed a starter set of five well-known Nigerian universities now.
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <Button onClick={onSeed} loading={busy}>
                Seed starter universities (dev)
              </Button>
              <Link to="/dashboard">
                <Button variant="secondary">Back to dashboard</Button>
              </Link>
            </div>
          </Card>
        ) : (
          <>
            <Card padding="md" style={{ marginBottom: '1.5rem' }}>
              <div className="xv-uni__filters">
                <div style={{ flex: '2 1 260px' }}>
                  <Input
                    label="Search"
                    placeholder="Search by name, city, or state"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>
                <div style={{ flex: '1 1 160px' }}>
                  <div className="xv-field">
                    <label htmlFor="uni-type" className="xv-field__label">Type</label>
                    <select
                      id="uni-type"
                      className="xv-input"
                      value={typeFilter}
                      onChange={(e) => setTypeFilter(e.target.value)}
                    >
                      <option value="">All types</option>
                      <option value="federal">Federal</option>
                      <option value="state">State</option>
                      <option value="private">Private</option>
                    </select>
                  </div>
                </div>
                <div style={{ flex: '1 1 160px' }}>
                  <div className="xv-field">
                    <label htmlFor="uni-state" className="xv-field__label">State</label>
                    <select
                      id="uni-state"
                      className="xv-input"
                      value={stateFilter}
                      onChange={(e) => setStateFilter(e.target.value)}
                    >
                      <option value="">All states</option>
                      {states.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
              <div className="xv-uni__count">
                {filtered.length} of {items.length} institutions shown
              </div>
            </Card>

            <div className="xv-uni__grid">
              {filtered.map((u) => {
                const open = expandedId === u.id
                return (
                  <Card key={u.id} padding="md" hover className="xv-uni__card">
                    <div className="xv-uni__card-top">
                      <h3 className="xv-uni__name">{u.name}</h3>
                      <Badge variant="neutral">{TYPE_LABEL[u.type] || u.type}</Badge>
                    </div>
                    <p className="xv-uni__loc">{u.city ? `${u.city}, ` : ''}{u.state}</p>

                    <div className="xv-uni__meta">
                      <Badge variant={statusVariant(u.verificationStatus)}>
                        {u.verificationStatus}
                      </Badge>
                      <span className="xv-uni__source">checked {u.dateChecked}</span>
                    </div>

                    <div className="xv-uni__links">
                      {u.website && (
                        <a href={u.website} target="_blank" rel="noreferrer">
                          Official website ↗
                        </a>
                      )}
                      {u.sourceUrl && (
                        <a href={u.sourceUrl} target="_blank" rel="noreferrer">
                          Source ↗
                        </a>
                      )}
                    </div>

                    <button
                      type="button"
                      className="xv-uni__toggle"
                      onClick={() => setExpandedId(open ? null : u.id)}
                      aria-expanded={open}
                    >
                      {open ? 'Hide details' : 'Show details'}
                    </button>

                    {open && (
                      <div className="xv-uni__details">
                        <p>
                          <strong>Source:</strong>{' '}
                          {u.sourceUrl ? (
                            <a href={u.sourceUrl} target="_blank" rel="noreferrer">{u.sourceTitle || u.sourceUrl}</a>
                          ) : (
                            'Not recorded'
                          )}
                        </p>
                        <p>
                          <strong>Date checked:</strong> {u.dateChecked || '—'}
                        </p>
                        <p>
                          <strong>Programmes:</strong> Not yet published (arrives with the Course Explorer — Phase 10).
                        </p>
                        <p style={{ marginBottom: 0, color: 'var(--xv-text-faint)', fontSize: 'var(--xv-text-xs)' }}>
                          This record covers institution directory data only. Admission requirements and fees are not shown here unless verified against an official source.
                        </p>
                      </div>
                    )}
                  </Card>
                )
              })}
            </div>

            {filtered.length === 0 && (
              <Card padding="lg">
                <p style={{ margin: 0, color: 'var(--xv-text-muted)' }}>
                  No institutions match your filters. Try clearing the search or filters.
                </p>
              </Card>
            )}
          </>
        )}
      </Container>
    </main>
  )
}