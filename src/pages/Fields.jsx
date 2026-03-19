import { useEffect, useState } from 'react'
import api from '../lib/api'
import { useLanguage } from '../context/LanguageContext'

export default function Fields() {
  const { t } = useLanguage()
  const [fields, setFields] = useState([])
  const [q, setQ] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  async function load() {
    setError('')
    setLoading(true)
    try {
      const res = await api.get('/api/fields', { params: q ? { q } : {} })
      setFields(res.data?.data || [])
    } catch (err) {
      setError(err?.response?.data?.message || t('fields.errorFallback'))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div className="container page">
      <div className="fieldsHeader">
        <h2 style={{ margin: 0, fontSize: 24, fontWeight: 800, letterSpacing: '-0.3px' }}>{t('fields.title')}</h2>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={t('fields.searchPlaceholder')}
            className="input"
          />
          <button onClick={load} className="btn btn-primary">
            {t('fields.searchButton')}
          </button>
        </div>
      </div>

      {loading ? <p className="loadingText">{t('fields.loading')}</p> : null}
      {error ? <div className="error" style={{ marginTop: 16 }} role="alert">{error}</div> : null}

      <div className="fieldsGrid">
        {fields.map((f) => (
          <div key={f._id} className="fieldCard">
            <h3 style={{ margin: 0, fontSize: 16, fontWeight: 800 }}>{f.name}</h3>
            <p style={{ margin: '8px 0 0', color: 'var(--muted)', fontSize: 13 }}>{f.address}</p>
            <p style={{ margin: '10px 0 0', fontSize: 14 }}>
              <span style={{ fontWeight: 800 }}>{f.pricePerHour}</span> {f.currency} {t('fields.perHour')}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

