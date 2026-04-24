import React, { useState, useEffect, useCallback } from 'react'
import './index.css'
import axios from 'axios'

import ExecDashboard from './pages/ExecDashboard'
import DataIngestion from './pages/DataIngestion'

axios.defaults.baseURL = 'http://127.0.0.1:8000'

// ═══════════════════════════════════════════════
// SVG Icons (inline, no extra dep)
// ═══════════════════════════════════════════════
const icons = {
  dashboard: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <polyline points="9 12 11 14 15 10" />
    </svg>
  ),
  ingest: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  ),
  refresh: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
      <polyline points="23 4 23 10 17 10" />
      <path d="M20.49 15a9 9 0 11-2.12-9.36L23 10" />
    </svg>
  ),
}

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Executive Dashboard' },
  { id: 'ingest',    label: 'Data Ingestion' },
]

const PAGE_TITLES = {
  dashboard: 'Executive Dashboard',
  ingest:    'Data Ingestion',
}

// ═══════════════════════════════════════════════
// Clock
// ═══════════════════════════════════════════════
function LiveClock() {
  const [t, setT] = useState(new Date())
  useEffect(() => {
    const id = setInterval(() => setT(new Date()), 1000)
    return () => clearInterval(id)
  }, [])
  return (
    <span className="topbar-time">
      {t.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
      &nbsp;&nbsp;
      {t.toLocaleTimeString('en-GB', { hour12: false })} UTC
    </span>
  )
}

// ═══════════════════════════════════════════════
// Toast
// ═══════════════════════════════════════════════
function Toast({ message, type = 'success', onDone }) {
  useEffect(() => {
    const id = setTimeout(onDone, 3200)
    return () => clearTimeout(id)
  }, [onDone])
  return (
    <div className={`toast toast-${type}`}>
      {type === 'success' ? '✓ ' : type === 'error' ? '✗ ' : 'ℹ '}{message}
    </div>
  )
}

// ═══════════════════════════════════════════════
// APP
// ═══════════════════════════════════════════════
export default function App() {
  const [activePage, setActivePage] = useState('dashboard')
  const [dashData, setDashData]     = useState(null)
  const [loading, setLoading]       = useState(false)
  const [toasts, setToasts]         = useState([])

  const addToast = useCallback((msg, type = 'success') => {
    const id = Date.now()
    setToasts(ts => [...ts, { id, msg, type }])
  }, [])

  const removeToast = useCallback((id) => {
    setToasts(ts => ts.filter(t => t.id !== id))
  }, [])

  const fetchDashboard = useCallback(async () => {
    setLoading(true)
    try {
      const res = await axios.get('/dashboard')
      setDashData(res.data)
      addToast('Dashboard refreshed from risk engine.', 'info')
    } catch (err) {
      addToast('Could not reach backend — showing demo data.', 'error')
    } finally {
      setLoading(false)
    }
  }, [addToast])

  // Fetch on mount
  useEffect(() => {
    fetchDashboard()
  }, [])

  const handleNav = (id) => {
    setActivePage(id)
    // Auto-refresh dashboard data when navigating back
    if (id === 'dashboard') fetchDashboard()
  }

  const renderPage = () => {
    switch (activePage) {
      case 'dashboard': return <ExecDashboard data={dashData} loading={loading} />
      case 'ingest':    return <DataIngestion onToast={addToast} />
      default:          return null
    }
  }

  return (
    <div className="shell">
      {/* ── SIDEBAR ── */}
      <aside className="sidebar">
        <div className="sidebar-logo">
          <div className="sidebar-logo-badge">TB</div>
          <h2>TB Intelligence</h2>
          <p>Risk Command</p>
        </div>

        <nav className="sidebar-nav" role="navigation" aria-label="Main navigation">
          {NAV_ITEMS.map(item => (
            <button
              key={item.id}
              id={`nav-${item.id}`}
              className={`nav-item${activePage === item.id ? ' active' : ''}`}
              onClick={() => handleNav(item.id)}
              aria-current={activePage === item.id ? 'page' : undefined}
            >
              {icons[item.id]}
              {item.label}
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          v2.4.0 · AI Risk Engine
        </div>
      </aside>

      {/* ── MAIN ── */}
      <div className="main-area">
        {/* TOPBAR */}
        <header className="topbar">
          <div className="topbar-left">
            <span className="topbar-brand">TB</span>
            <span className="topbar-divider">›</span>
            <span className="topbar-title">{PAGE_TITLES[activePage]}</span>
          </div>
          <div className="topbar-right">
            <LiveClock />
            <button id="btn-refresh-dashboard" className="btn-refresh" onClick={fetchDashboard}>
              {icons.refresh}
              Refresh
            </button>
          </div>
        </header>

        {/* PAGE CONTENT */}
        <main className="page-content">
          {renderPage()}
        </main>
      </div>

      {/* TOASTS */}
      <div className="toast-wrap">
        {toasts.map(t => (
          <Toast
            key={t.id}
            message={t.msg}
            type={t.type}
            onDone={() => removeToast(t.id)}
          />
        ))}
      </div>
    </div>
  )
}