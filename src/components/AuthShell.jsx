import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'

export default function AuthShell({ title, subtitle, badge, children, footer }) {
  const { t } = useLanguage()

  return (
    <div className="page">
      <div className="container">
        <div className="card split">
          <div className="pane pane--soft">
            {badge ? <div className="badge">{badge}</div> : null}
            <h1 className="title" style={{ marginTop: badge ? 14 : 0 }}>
              {title}
            </h1>
            {subtitle ? <p className="subtitle">{subtitle}</p> : null}

            <div style={{ marginTop: 18, display: 'grid', gap: 10 }}>
              <div className="card" style={{ background: 'rgba(255,255,255,0.04)' }}>
                <div className="pane" style={{ padding: 14 }}>
                  <div style={{ color: 'rgba(255,255,255,0.92)', fontWeight: 600, marginBottom: 6 }}>
                    {t('authShell.quickTipsTitle')}
                  </div>
                  <div className="hint">{t('authShell.tipEmailUnique')}</div>
                  <div className="hint">{t('authShell.tipPasswordLen')}</div>
                  <div className="hint">{t('authShell.tipFieldOwner')}</div>
                </div>
              </div>

              <div className="hint">
                {t('authShell.goBackTo')} <Link className="link" to="/">{t('common.home')}</Link>
              </div>
            </div>
          </div>

          <div className="pane">
            {children}
            {footer ? <div style={{ marginTop: 14 }}>{footer}</div> : null}
          </div>
        </div>
      </div>
    </div>
  )
}

