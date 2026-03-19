/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import api from '../lib/api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('token') || '')
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  const isAuthed = Boolean(token)

  useEffect(() => {
    let ignore = false

    async function loadMe() {
      try {
        if (!token) {
          if (!ignore) setUser(null)
          return
        }
        const res = await api.get('/api/auth/me')
        if (!ignore) setUser(res.data?.data || null)
      } catch {
        if (!ignore) {
          setUser(null)
          setToken('')
          localStorage.removeItem('token')
        }
      } finally {
        if (!ignore) setLoading(false)
      }
    }

    setLoading(true)
    loadMe()
    return () => {
      ignore = true
    }
  }, [token])

  async function login(email, password) {
    const res = await api.post('/api/auth/login', { email, password })
    const t = res.data?.token || ''
    setToken(t)
    localStorage.setItem('token', t)
    setUser(res.data?.user || null)
  }

  async function register(payload) {
    const res = await api.post('/api/auth/register', payload)
    const t = res.data?.token || ''
    setToken(t)
    localStorage.setItem('token', t)
    setUser(res.data?.user || null)
  }

  function logout() {
    setToken('')
    setUser(null)
    localStorage.removeItem('token')
  }

  const value = useMemo(
    () => ({ token, user, loading, isAuthed, login, register, logout }),
    [token, user, loading, isAuthed],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}

