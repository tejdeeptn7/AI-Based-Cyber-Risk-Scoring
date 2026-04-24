import React, { useState } from 'react'
import axios from 'axios'

function FormCard({ title, desc, endpoint, fields, onSuccess }) {
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    const fd = new FormData(e.target)
    const params = Object.fromEntries(fd.entries())

    // Cast numeric types
    Object.keys(params).forEach(k => {
      const parsed = parseFloat(params[k])
      if (!isNaN(parsed)) params[k] = parsed
    })

    try {
      await axios.post(endpoint, null, { params })
      e.target.reset()
      onSuccess && onSuccess(`${title} submitted successfully.`)
    } catch (err) {
      onSuccess && onSuccess(`Error: ${err?.response?.data?.detail || err.message}`, 'error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="card">
      <div className="ingest-card-title">{title}</div>
      <div className="ingest-card-desc">{desc}</div>
      <form className="form-group" onSubmit={handleSubmit}>
        {fields.map(f =>
          f.type === 'select' ? (
            <select key={f.name} name={f.name} className="form-input" required>
              <option value="">{f.placeholder}</option>
              {f.options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          ) : (
            <input
              key={f.name}
              className="form-input"
              name={f.name}
              type={f.type || 'text'}
              placeholder={f.placeholder}
              step={f.step}
              min={f.min}
              max={f.max}
              required
            />
          )
        )}
        <button className="btn-primary mt-2" disabled={loading} style={{ marginTop: 4 }}>
          {loading ? 'Submitting…' : fields[0] ? `Submit ${title.split(' ')[0]}` : 'Submit'}
        </button>
      </form>
    </div>
  )
}

export default function DataIngestion({ onToast }) {
  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Data Ingestion</h1>
          <p>Feed live security intelligence into the risk scoring engine</p>
        </div>
      </div>

      <div className="ingest-grid">

        <FormCard
          title="Asset Registry"
          desc="Register critical infrastructure and business unit assets."
          endpoint="/add-asset"
          onSuccess={onToast}
          fields={[
            { name: 'asset_criticality', type: 'number', placeholder: 'Asset Criticality (1-10)', min: 1, max: 10 },
            { name: 'vulnerability_severity', type: 'number', placeholder: 'Vulnerability Severity (1-10)', min: 1, max: 10 },
            { name: 'compliance_score', type: 'number', placeholder: 'Compliance Score (0-100)', min: 0, max: 100 },
            { name: 'incident_count', type: 'number', placeholder: 'Incident Count', min: 0 },
          ]}
        />

        <FormCard
          title="Vulnerability Ingestion"
          desc="Connect dynamic application security testing outputs."
          endpoint="/add-vulnerability"
          onSuccess={onToast}
          fields={[
            { name: 'asset_id', type: 'number', placeholder: 'Asset ID', min: 1 },
            {
              name: 'severity', type: 'select', placeholder: 'Select Severity',
              options: [
                { value: 8, label: 'Critical' },
                { value: 6, label: 'High' },
                { value: 4, label: 'Medium' },
                { value: 2, label: 'Low' },
              ]
            },
            { name: 'cvss_score', type: 'number', step: '0.1', min: 0, max: 10, placeholder: 'CVSS Score (0.0 – 10.0)' },
            { name: 'description', type: 'text', placeholder: 'Brief description' },
          ]}
        />

        <FormCard
          title="Compliance Audit"
          desc="Update NIST / ISO 27001 control implementation matrix."
          endpoint="/add-compliance"
          onSuccess={onToast}
          fields={[
            { name: 'organization_id', type: 'number', placeholder: 'Organization ID', min: 1 },
            { name: 'implemented', type: 'number', placeholder: 'Controls Implemented', min: 0 },
            { name: 'total', type: 'number', placeholder: 'Total Target Controls', min: 1 },
          ]}
        />

        <FormCard
          title="Incident Telemetry"
          desc="Log SOC metrics, historic incidents and recovery intel."
          endpoint="/add-incident"
          onSuccess={onToast}
          fields={[
            { name: 'organization_id', type: 'number', placeholder: 'Organization ID', min: 1 },
            { name: 'asset_id', type: 'number', placeholder: 'Asset ID', min: 1 },
            {
              name: 'severity', type: 'select', placeholder: 'Incident Severity',
              options: [
                { value: 8, label: 'High' },
                { value: 5, label: 'Medium' },
                { value: 2, label: 'Low' },
              ]
            },
            { name: 'impact_score', type: 'number', step: '0.1', placeholder: 'Impact Score (0-10)', min: 0, max: 10 },
            { name: 'recovery_time', type: 'number', placeholder: 'MTTR / Recovery Time (hours)', min: 0 },
          ]}
        />

        <FormCard
          title="Threat Exposure"
          desc="Ingest threat intelligence feeds and attack telemetry."
          endpoint="/add-threat"
          onSuccess={onToast}
          fields={[
            { name: 'organization_id', type: 'number', placeholder: 'Organization ID', min: 1 },
            { name: 'asset_id', type: 'number', placeholder: 'Asset ID', min: 1 },
            { name: 'threat_level', type: 'number', step: '0.1', placeholder: 'Threat Level (0-10)', min: 0, max: 10 },
            { name: 'attack_attempts', type: 'number', placeholder: 'Attack Attempts (last 24h)', min: 0 },
          ]}
        />
      </div>
    </div>
  )
}
