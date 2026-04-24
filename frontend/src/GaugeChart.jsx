import React, { useEffect, useRef } from 'react'

/**
 * Semi-circle gauge using Canvas.
 * score: 0-100
 * level: "Strong" | "Moderate" | "High" | "Critical"
 */
export default function GaugeChart({ score = 74, level = 'Strong' }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const W = canvas.width
    const H = canvas.height
    const cx = W / 2
    const cy = H - 10
    const r = H - 20

    ctx.clearRect(0, 0, W, H)

    // Background arc segments
    const segments = [
      { from: Math.PI,       to: Math.PI * 1.25, color: '#ef4444' },
      { from: Math.PI * 1.25, to: Math.PI * 1.5,  color: '#f97316' },
      { from: Math.PI * 1.5,  to: Math.PI * 1.75, color: '#f9c74f' },
      { from: Math.PI * 1.75, to: Math.PI * 2,    color: '#22c55e' },
    ]

    segments.forEach(seg => {
      ctx.beginPath()
      ctx.arc(cx, cy, r, seg.from, seg.to)
      ctx.strokeStyle = seg.color
      ctx.lineWidth = 14
      ctx.lineCap = 'butt'
      ctx.globalAlpha = 0.3
      ctx.stroke()
    })

    ctx.globalAlpha = 1

    // Active portion (0-100 mapped to π → 2π)
    const fraction = Math.min(Math.max(score / 100, 0), 1)
    const endAngle = Math.PI + fraction * Math.PI

    const activeGrad = ctx.createLinearGradient(cx - r, cy, cx + r, cy)
    activeGrad.addColorStop(0, '#ef4444')
    activeGrad.addColorStop(0.4, '#f9c74f')
    activeGrad.addColorStop(1, '#22c55e')

    ctx.beginPath()
    ctx.arc(cx, cy, r, Math.PI, endAngle)
    ctx.strokeStyle = activeGrad
    ctx.lineWidth = 14
    ctx.lineCap = 'round'
    ctx.shadowColor = '#00c8b4'
    ctx.shadowBlur = 12
    ctx.stroke()
    ctx.shadowBlur = 0

    // Needle tip dot
    const needleAngle = Math.PI + fraction * Math.PI
    const nx = cx + r * Math.cos(needleAngle)
    const ny = cy + r * Math.sin(needleAngle)
    ctx.beginPath()
    ctx.arc(nx, ny, 5, 0, Math.PI * 2)
    ctx.fillStyle = '#00c8b4'
    ctx.shadowColor = '#00c8b4'
    ctx.shadowBlur = 14
    ctx.fill()
    ctx.shadowBlur = 0
  }, [score])

  return (
    <div className="gauge-canvas-wrap">
      <canvas ref={canvasRef} width={170} height={100} />
      <div className="gauge-value-overlay">
        <div className="gauge-number">{score}</div>
        <div className="gauge-out-of">/100</div>
      </div>
    </div>
  )
}
