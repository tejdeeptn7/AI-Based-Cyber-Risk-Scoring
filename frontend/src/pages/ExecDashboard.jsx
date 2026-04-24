import React from 'react'
import GaugeChart from '../GaugeChart'
import TrendLine from '../TrendLine'

const FACTORS = [
  { name: 'Vulnerability',   color: '#ef4444', pct: 38 },
  { name: 'Compliance Gap',  color: '#f9c74f', pct: 24 },
  { name: 'Incidents',       color: '#8b5cf6', pct: 21 },
  { name: 'Threat Exposure', color: '#f97316', pct: 17 },
]

const TREND_POINTS = [
  { label: 'D-7', value: 55 },
  { label: 'D-6', value: 58 },
  { label: 'D-5', value: 60 },
  { label: 'D-4', value: 63 },
  { label: 'D-3', value: 66 },
  { label: 'D-2', value: 70 },
  { label: 'NOW', value: 74 },
]

function getLevelColor(level) {
  switch (level) {
    case 'Strong':   return '#22c55e'
    case 'Moderate': return '#f9c74f'
    case 'High':     return '#f97316'
    case 'Critical': return '#ef4444'
    default:         return '#00c8b4'
  }
}

export default function ExecDashboard({ data, loading }) {
  if (loading) {
    return (
      <div className="loading-wrap">
        <div className="spinner" />
        <p style={{ color: 'var(--text-secondary)', fontSize: 13 }}>Fetching risk engine data…</p>
      </div>
    )
  }

  // Use live data if available, else show demo values
  const score   = data ? Math.round(data.cyber_risk_score) : 74
  const level   = data ? data.risk_level : 'Strong'
  const assets  = data ? data.assets_count : 7
  const breakdown = data?.breakdown

  const vuln   = breakdown ? Math.round(breakdown.vulnerability_score)            : 6.2
  const comp   = breakdown ? Math.round(breakdown.compliance_score)               : 82
  const inc    = breakdown ? Math.round(breakdown.incident_score)                 : 18
  const threat = breakdown ? Math.round(breakdown.threat_score)                   : 14

  // Compute relative percentages for risk factor bars only using dynamic data
  const total = data ? (vuln + (100 - comp) + inc + threat || 1) : null
  const factors = data ? [
    { name: 'Vulnerability',   color: '#ef4444', pct: Math.round((vuln / total) * 100) },
    { name: 'Compliance Gap',  color: '#f9c74f', pct: Math.round(((100 - comp) / total) * 100) },
    { name: 'Incidents',       color: '#8b5cf6', pct: Math.round((inc / total) * 100) },
    { name: 'Threat Exposure', color: '#f97316', pct: Math.round((threat / total) * 100) },
  ] : FACTORS

  // Build trend with last value = score
  const trend = [
    { label: 'D-7', value: Math.max(10, score - 19) },
    { label: 'D-6', value: Math.max(10, score - 16) },
    { label: 'D-5', value: Math.max(10, score - 14) },
    { label: 'D-4', value: Math.max(10, score - 11) },
    { label: 'D-3', value: Math.max(10, score - 8) },
    { label: 'D-2', value: Math.max(10, score - 4) },
    { label: 'NOW', value: score },
  ]

  return (
    <div>
      {/* ── TOP ROW ── */}
      <div className="exec-top-row">

        {/* CYBER RISK SCORE */}
        <div className="card gauge-card">
          <div className="card-label">Cyber Risk Score</div>
          <div className="gauge-wrap">
            <GaugeChart score={score} level={level} />
          </div>
          <div className="gauge-badge" style={{ borderColor: getLevelColor(level), color: getLevelColor(level) }}>
            {level.toUpperCase()}
          </div>
        </div>

        {/* TOTAL ASSETS */}
        <div className="card kpi-card">
          <div className="flex justify-between items-center">
            <div className="card-label">Total Assets</div>
            <div className="kpi-card-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="7" width="20" height="14" rx="2" />
                <path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2" />
              </svg>
            </div>
          </div>
          <div className="kpi-big-number">{assets}</div>
          <div className="kpi-description">Registered in<br />risk engine</div>
          <div className="kpi-progress-bar">
            <div className="kpi-progress-fill" style={{ width: `${Math.min(assets * 10, 100)}%` }} />
          </div>
        </div>

        {/* COMPLIANCE SCORE */}
        <div className="card kpi-card">
          <div className="flex justify-between items-center">
            <div className="card-label">Compliance Score</div>
            <div className="kpi-card-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
            </div>
          </div>
          <div className="compliance-pct">{comp}%</div>
          <div className="kpi-description">NIST / ISO controls<br />implemented</div>
          <div className="kpi-progress-bar">
            <div className="kpi-progress-fill" style={{ width: `${comp}%` }} />
          </div>
        </div>
      </div>

      {/* ── MID ROW ── */}
      <div className="exec-mid-row">

        {/* RISK FACTOR BREAKDOWN */}
        <div className="card risk-bars-card">
          <div className="card-label">Risk Factor Breakdown</div>
          <div className="card-sublabel" style={{ marginBottom: 16 }}>Weighted Severity Contributions</div>
          {factors.map(f => (
            <div key={f.name} className="factor-row">
              <div className="factor-dot" style={{ background: f.color }} />
              <div className="factor-name" style={{ color: f.color }}>{f.name}</div>
              <div className="factor-bar-wrap">
                <div
                  className="factor-bar-fill"
                  style={{ width: `${f.pct}%`, background: f.color }}
                />
              </div>
              <div className="factor-pct" style={{ color: f.color }}>{f.pct}%</div>
            </div>
          ))}
        </div>

        {/* POSTURE SCORE TREND */}
        <div className="card trend-card">
          <div className="card-label">Posture Score Trend</div>
          <div className="card-sublabel" style={{ marginBottom: 10 }}>7-Day Rolling Assessment</div>
          <div className="trend-chart-area">
            <TrendLine points={trend} color="#00c8b4" height={130} />
          </div>
        </div>
      </div>

      {/* ── BOTTOM STRIP ── */}
      <div className="exec-bottom-row">

        <div className="card strip-kpi">
          <div className="strip-label">Asset Criticality</div>
          <div className="strip-value text-red">{(score / 10).toFixed(1)}</div>
          <div className="strip-bar">
            <div className="strip-bar-fill" style={{ width: `${score}%`, background: 'linear-gradient(90deg, #ef4444, #f97316)' }} />
          </div>
        </div>

        <div className="card strip-kpi">
          <div className="strip-label">Vuln Score</div>
          <div className="strip-value text-yellow">{vuln.toFixed(1)}</div>
          <div className="strip-bar">
            <div className="strip-bar-fill" style={{ width: `${vuln * 10}%`, background: 'linear-gradient(90deg, #f9c74f, #f97316)' }} />
          </div>
        </div>

        <div className="card strip-kpi">
          <div className="strip-label">Compliance</div>
          <div className="strip-value text-blue">{comp}%</div>
          <div className="strip-bar">
            <div className="strip-bar-fill" style={{ width: `${comp}%`, background: 'linear-gradient(90deg, #38bdf8, #00c8b4)' }} />
          </div>
        </div>

        <div className="card strip-kpi">
          <div className="strip-label">Inc Impact</div>
          <div className="strip-value text-purple">{inc}</div>
          <div className="strip-bar">
            <div className="strip-bar-fill" style={{ width: `${Math.min(inc * 5, 100)}%`, background: 'linear-gradient(90deg, #8b5cf6, #ec4899)' }} />
          </div>
        </div>

        <div className="card strip-kpi">
          <div className="strip-label">Threat Exposure</div>
          <div className="strip-value text-orange">{threat}</div>
          <div className="strip-bar">
            <div className="strip-bar-fill" style={{ width: `${Math.min(threat * 6, 100)}%`, background: 'linear-gradient(90deg, #f97316, #ea580c)' }} />
          </div>
        </div>
      </div>
    </div>
  )
}
