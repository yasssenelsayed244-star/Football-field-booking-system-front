import { useEffect, useState } from 'react'
import api from '../lib/api'
import { useAuth } from '../context/AuthContext'
import { useLanguage } from '../context/LanguageContext'

export default function MyBookings() {
  const { isAuthed } = useAuth()
  const { t } = useLanguage()
  const [items, setItems] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  function statusToLabel(status) {
    const map = {
      pending: t('status.pending'),
      confirmed: t('status.confirmed'),
      cancelled: t('status.cancelled'),
      completed: t('status.completed'),
    }
    return map[status] || status || ''
  }

  useEffect(() => {
    async function load() {
      setError('')
      setLoading(true)
      try {
        const res = await api.get('/api/bookings/me')
        setItems(res.data?.data || [])
      } catch (err) {
        setError(err?.response?.data?.message || t('myBookings.errorFallback'))
      } finally {
        setLoading(false)
      }
    }
    if (isAuthed) load()
    else setLoading(false)
  }, [isAuthed])

  if (!isAuthed) {
    return (
      <div className="contentNarrow">
        <h2 style={{ margin: 0, fontSize: 24, fontWeight: 800, letterSpacing: '-0.3px' }}>{t('myBookings.title')}</h2>
        <p style={{ margin: '10px 0 0', color: 'var(--muted)' }}>{t('myBookings.unauthMsg')}</p>
      </div>
    )
  }

  return (
    <div className="container page">
      <h2 style={{ margin: 0, fontSize: 24, fontWeight: 800, letterSpacing: '-0.3px' }}>{t('myBookings.title')}</h2>
      {loading ? <p className="loadingText">{t('myBookings.loading')}</p> : null}
      {error ? <div className="error" style={{ marginTop: 16 }} role="alert">{error}</div> : null}

      <div className="fieldsGrid">
        {items.map((b) => (
          <div key={b._id} className="fieldCard">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
              <div style={{ fontWeight: 800 }}>{b.fieldId?.name || t('myBookings.fieldFallback')}</div>
              <div style={{ color: 'var(--muted)', fontSize: 13 }}>{statusToLabel(b.status)}</div>
            </div>
            <div style={{ marginTop: 10, fontSize: 14, color: 'rgba(255, 255, 255, 0.92)' }}>
              {b.date} • {b.startTime} - {b.endTime}
            </div>
            <div style={{ marginTop: 10, fontSize: 14 }}>
              <span style={{ fontWeight: 800 }}>{b.totalPrice}</span> {b.currency}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

