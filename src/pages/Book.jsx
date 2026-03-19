import { useEffect, useState } from 'react'
import api from '../lib/api'
import { useAuth } from '../context/AuthContext'
import { useLanguage } from '../context/LanguageContext'

export default function Book() {
  const { isAuthed } = useAuth()
  const { t } = useLanguage()
  const [fields, setFields] = useState([])
  const [fieldId, setFieldId] = useState('')
  const [date, setDate] = useState('')
  const [startTime, setStartTime] = useState('18:00')
  const [endTime, setEndTime] = useState('19:00')
  const [notes, setNotes] = useState('')
  const [msg, setMsg] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    async function loadFields() {
      const res = await api.get('/api/fields')
      const list = res.data?.data || []
      setFields(list)
      if (!fieldId && list[0]?._id) setFieldId(list[0]._id)
    }
    loadFields().catch(() => {})
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  async function onSubmit(e) {
    e.preventDefault()
    setError('')
    setMsg('')
    setBusy(true)
    try {
      const res = await api.post('/api/bookings', { fieldId, date, startTime, endTime, notes: notes || undefined })
      setMsg(t('book.successMsg', { id: res.data?.data?._id || '' }))
    } catch (err) {
      setError(err?.response?.data?.message || t('book.errorFallback'))
    } finally {
      setBusy(false)
    }
  }

  if (!isAuthed) {
    return (
      <div className="contentNarrow">
        <h2 style={{ margin: 0, fontSize: 24, fontWeight: 800, letterSpacing: '-0.3px' }}>{t('book.unauthTitle')}</h2>
        <p style={{ margin: '10px 0 0', color: 'var(--muted)' }}>{t('book.unauthMsg')}</p>
      </div>
    )
  }

  return (
    <div className="contentNarrow">
      <h2 style={{ margin: 0, fontSize: 24, fontWeight: 800, letterSpacing: '-0.3px' }}>{t('book.titleCreate')}</h2>
      <form onSubmit={onSubmit} className="stack" style={{ marginTop: 18 }}>
        <div className="field">
          <label>{t('book.fieldLabel')}</label>
          <select value={fieldId} onChange={(e) => setFieldId(e.target.value)} className="select">
            {fields.map((f) => (
              <option key={f._id} value={f._id}>
                {f.name}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label>{t('book.dateLabel')}</label>
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="input" required />
        </div>

        <div className="formGrid2">
          <div className="field">
            <label>{t('book.startLabel')}</label>
            <input type="time" value={startTime} onChange={(e) => setStartTime(e.target.value)} className="input" required />
          </div>
          <div className="field">
            <label>{t('book.endLabel')}</label>
            <input type="time" value={endTime} onChange={(e) => setEndTime(e.target.value)} className="input" required />
          </div>
        </div>

        <div className="field">
          <label>{t('book.notesLabel')}</label>
          <textarea value={notes} onChange={(e) => setNotes(e.target.value)} className="textarea" rows={3} />
        </div>

        {error ? (
          <div className="error" role="alert">
            {error}
          </div>
        ) : null}
        {msg ? <div className="hint" style={{ color: 'rgba(16, 185, 129, 0.95)' }}>{msg}</div> : null}

        <button disabled={busy} className="btn btn-primary" style={{ width: '100%' }}>
          {busy ? t('book.buttonBusy') : t('book.button')}
        </button>
      </form>
    </div>
  )
}

