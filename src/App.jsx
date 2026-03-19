import { Navigate, Route, Routes } from 'react-router-dom'
import NavBar from './components/NavBar'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import Fields from './pages/Fields'
import Book from './pages/Book'
import MyBookings from './pages/MyBookings'
import { useAuth } from './context/AuthContext'
import { useLanguage } from './context/LanguageContext'

function App() {
  const { loading } = useAuth()
  const { t } = useLanguage()

  return (
    <div className="appRoot">
      <NavBar />
      {loading ? (
        <div className="loadingText">{t('app.loading')}</div>
      ) : (
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/fields" element={<Fields />} />
          <Route path="/book" element={<Book />} />
          <Route path="/me" element={<MyBookings />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      )}
    </div>
  )
}

export default App
