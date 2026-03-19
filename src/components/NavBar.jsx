import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import ConfirmDialog from './ConfirmDialog'
import { useLanguage } from '../context/LanguageContext'

const linkClass = ({ isActive }) =>
  `navLink ${isActive ? 'navLink--active' : ''}`

export default function NavBar() {
  const { isAuthed, user, logout } = useAuth()
  const { lang, setLang, t } = useLanguage()
  const [logoutConfirmOpen, setLogoutConfirmOpen] = useState(false)

  const roleLabel = (() => {
    switch (user?.role) {
      case 'customer':
        return t('roles.customer')
      case 'field_owner':
        return t('roles.field_owner')
      case 'admin':
        return t('roles.admin')
      default:
        return t('roles.user')
    }
  })()

  return (
    <header className="topbar">
      <div className="container topbarInner">
        <Link to="/" style={{ fontWeight: 800, letterSpacing: '-0.3px' }}>
          {t('navbar.title')}
        </Link>
        <nav className="navGroup">
          <NavLink to="/fields" className={linkClass}>
            {t('navbar.fields')}
          </NavLink>
          <NavLink to="/book" className={linkClass}>
            {t('navbar.book')}
          </NavLink>
          {isAuthed ? (
            <>
              <NavLink to="/me" className={linkClass}>
                {t('navbar.myBookings')}
              </NavLink>
              <span className="userRole">({roleLabel})</span>
              <button
                onClick={() => setLogoutConfirmOpen(true)}
                className="btn btn-primary"
              >
                {t('navbar.logout')}
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className={linkClass}>
                {t('navbar.login')}
              </NavLink>
              <NavLink to="/register" className={linkClass}>
                {t('navbar.register')}
              </NavLink>
            </>
          )}

          <select
            className="select"
            value={lang}
            onChange={(e) => setLang(e.target.value)}
            style={{ width: 150, padding: '8px 12px', background: 'rgba(255, 255, 255, 0.03)' }}
          >
            <option value="ar">{t('language.ar')}</option>
            <option value="en">{t('language.en')}</option>
          </select>
        </nav>
      </div>

      <ConfirmDialog
        open={logoutConfirmOpen}
        title={t('confirmDialog.logoutTitle')}
        description={t('confirmDialog.logoutDescription')}
        confirmText={t('confirmDialog.confirmLogout')}
        cancelText={t('confirmDialog.cancel')}
        onCancel={() => setLogoutConfirmOpen(false)}
        onConfirm={() => {
          setLogoutConfirmOpen(false)
          logout()
        }}
      />
    </header>
  )
}

