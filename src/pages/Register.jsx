import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import AuthShell from '../components/AuthShell'
import FormField from '../components/FormField'
import { useLanguage } from '../context/LanguageContext'

function getPasswordStrength(password) {
  // Score: 0..4 based on common complexity checks.
  let score = 0
  if (password.length >= 8) score += 1
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score += 1
  if (/\d/.test(password)) score += 1
  if (/[^A-Za-z0-9]/.test(password)) score += 1
  return score
}

function strengthMeta(score, t) {
  if (score <= 1) return { label: t('register.strength.weak'), color: 'rgba(76, 175, 80, 0.45)' }
  if (score === 2) return { label: t('register.strength.good'), color: 'rgba(76, 175, 80, 0.65)' }
  if (score === 3) return { label: t('register.strength.strong'), color: 'rgba(76, 175, 80, 0.85)' }
  return { label: t('register.strength.veryStrong'), color: 'rgba(76, 175, 80, 0.98)' }
}

export default function Register() {
  const { register } = useAuth()
  const nav = useNavigate()
  const { t } = useLanguage()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [role, setRole] = useState('customer')
  const [password, setPassword] = useState('')
  const [passwordConfirm, setPasswordConfirm] = useState('')
  const [termsAccepted, setTermsAccepted] = useState(false)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function onSubmit(e) {
    e.preventDefault()
    setError('')

    if (!termsAccepted) {
      setError(t('register.errorTermsNotAccepted'))
      return
    }

    if (password !== passwordConfirm) {
      setError(t('register.errorPasswordsMismatch'))
      return
    }

    const strengthScore = getPasswordStrength(password)
    if (strengthScore < 2) {
      setError(t('register.errorPasswordTooWeak'))
      return
    }

    setBusy(true)
    try {
      await register({ name, email, phone: phone || undefined, role, password, passwordConfirm })
      nav('/fields')
    } catch (err) {
      setError(err?.response?.data?.message || t('register.errorFallback'))
    } finally {
      setBusy(false)
    }
  }

  return (
    <AuthShell
      badge={t('register.badge')}
      title={t('register.title')}
      subtitle={t('register.subtitle')}
      footer={
        <div className="hint">
          {t('register.alreadyHavePrefix')} <a className="link" href="/login">{t('register.loginLink')}</a>
        </div>
      }
    >
      <form onSubmit={onSubmit} className="form">
        <div className="row2">
          <FormField label={t('register.nameLabel')}>
            <input value={name} onChange={(e) => setName(e.target.value)} className="input" placeholder={t('register.nameLabel')} required />
          </FormField>
          <FormField label={t('register.roleLabel')} hint={t('register.roleHint')}>
            <select value={role} onChange={(e) => setRole(e.target.value)} className="select">
              <option value="customer">{t('register.role_customer')}</option>
              <option value="field_owner">{t('register.role_field_owner')}</option>
            </select>
          </FormField>
        </div>

        <FormField label={t('register.emailLabel')}>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="input" placeholder="name@example.com" required />
        </FormField>

        <FormField label={t('register.phoneLabel')}>
          <input value={phone} onChange={(e) => setPhone(e.target.value)} className="input" placeholder="+20..." />
        </FormField>

        <div className="row2">
          <FormField label={t('register.passwordLabel')}>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="input"
              placeholder="••••••••"
              required
            />

            {(() => {
              const score = getPasswordStrength(password)
              const pct = Math.round((score / 4) * 100)
              const meta = strengthMeta(score, t)

              return (
                <div className="strength">
                  <div className="strength-bar">
                    <div className="strength-fill" style={{ width: `${pct}%`, background: meta.color }} />
                  </div>
                  <div className="strength-label">
                    {t('register.strength.label')}: <strong>{meta.label}</strong>
                  </div>
                </div>
              )
            })()}
          </FormField>
          <FormField label={t('register.passwordConfirmLabel')}>
            <input
              type="password"
              value={passwordConfirm}
              onChange={(e) => setPasswordConfirm(e.target.value)}
              className="input"
              placeholder="••••••••"
              required
            />
          </FormField>
        </div>

        <div className="terms">
          <label>
            <input
              type="checkbox"
              checked={termsAccepted}
              onChange={(e) => setTermsAccepted(e.target.checked)}
            />
            <span>
              {t('register.termsPrefix')}{' '}
              <a className="link" href="/terms" onClick={(e) => e.preventDefault()}>
                {t('register.termsLinkText')}
              </a>
            </span>
          </label>
        </div>

        {error ? <div className="error">{error}</div> : null}

        <button disabled={busy} className="btn btn-primary">
          {busy ? t('register.loadingButton') : t('register.button')}
        </button>
      </form>
    </AuthShell>
  )
}

