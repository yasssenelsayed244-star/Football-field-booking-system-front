import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'

export default function Home() {
  const { t } = useLanguage()

  return (
    <div className="container page">
      <h1 className="heroTitle">{t('home.heroTitle')}</h1>
      <p className="heroLead">{t('home.heroLead')}</p>
      <div className="heroActions">
        <Link className="btn btn-primary" to="/fields">
          {t('home.browseFields')}
        </Link>
        <Link className="btn" to="/register">
          {t('home.createAccount')}
        </Link>
      </div>
    </div>
  )
}

