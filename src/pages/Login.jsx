import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import AuthShell from '../components/AuthShell'
import FormField from '../components/FormField'
import { useLanguage } from '../context/LanguageContext'

export default function Login() {
  const { login } = useAuth()
  const { t } = useLanguage()
  const nav = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function onSubmit(e) {
    e.preventDefault()
    setError('')
    setBusy(true)
    try {
      await login(email, password)
      nav('/fields')
    } catch (err) {
      setError(err?.response?.data?.message || t('login.errorFallback'))
    } finally {
      setBusy(false)
    }
  }

  return (
    <AuthShell
      badge={t('login.badge')}
      title={t('login.title')}
      subtitle={t('login.subtitle')}
      footer={
        <div className="hint">
          {t('login.noAccountPrefix')} <a className="link" href="/register">{t('login.createOne')}</a>
        </div>
      }
    >
      <form onSubmit={onSubmit} className="form">
        <FormField label={t('login.emailLabel')}>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="input"
            type="email"
            placeholder="name@example.com"
            required
          />
        </FormField>

        <FormField label={t('login.passwordLabel')}>
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="input"
            type="password"
            placeholder="••••••••"
            required
          />
        </FormField>

        {error ? <div className="error">{error}</div> : null}

        <button disabled={busy} className="btn btn-primary">
          {busy ? t('login.loadingButton') : t('login.button')}
        </button>
      </form>
    </AuthShell>
  )
}

