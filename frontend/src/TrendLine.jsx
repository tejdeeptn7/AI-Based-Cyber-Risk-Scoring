import React, { useEffect, useRef } from 'react'

/**
 * Simple SVG line chart for trend data.
 * points: [{ label, value }]
 */
export default function TrendLine({ points = [], color = '#00c8b4', height = 120 }) {
  if (!points || points.length === 0) return null

  const width  = 100 // viewBox units (percentage)
  const padX   = 4
  const padY   = 12

  const values  = points.map(p => p.value)
  const minVal  = Math.min(...values) - 5
  const maxVal  = Math.max(...values) + 5
  const range   = maxVal - minVal || 1

  const mapX = (i) => padX + (i / (points.length - 1)) * (width - padX * 2)
  const mapY = (v) => padY + (1 - (v - minVal) / range) * (height - padY * 2)

  const linePath = points
    .map((p, i) => `${i === 0 ? 'M' : 'L'}${mapX(i).toFixed(1)},${mapY(p.value).toFixed(1)}`)
    .join(' ')

  const areaPath =
    linePath +
    ` L${mapX(points.length - 1).toFixed(1)},${height} L${mapX(0).toFixed(1)},${height} Z`

  const lastPt = { x: mapX(points.length - 1), y: mapY(values[values.length - 1]) }

  return (
    <div style={{ width: '100%', position: 'relative' }}>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="none"
        style={{ width: '100%', height: `${height}px`, overflow: 'visible' }}
      >
        <defs>
          <linearGradient id="trendGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%"   stopColor={color} stopOpacity="0.18" />
            <stop offset="100%" stopColor={color} stopOpacity="0.0" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="1.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Area fill */}
        <path d={areaPath} fill="url(#trendGrad)" />

        {/* Line */}
        <path
          d={linePath}
          fill="none"
          stroke={color}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#glow)"
        />

        {/* Data points */}
        {points.map((p, i) => {
          const isLast = i === points.length - 1
          return (
            <circle
              key={i}
              cx={mapX(i)}
              cy={mapY(p.value)}
              r={isLast ? "3.5" : "2.5"}
              fill={isLast ? color : "transparent"}
              stroke={isLast ? "none" : color}
              strokeWidth="1.5"
              opacity="1"
            />
          )
        })}

        {/* Last value label */}
        <text
          x={lastPt.x - 1}
          y={lastPt.y - 6}
          fontSize="6"
          fill={color}
          textAnchor="end"
          fontFamily="Rajdhani, sans-serif"
          fontWeight="700"
        >
          {values[values.length - 1]}
        </text>

        {/* X-axis labels */}
        {points.map((p, i) => (
          <text
            key={i}
            x={mapX(i)}
            y={height + 2}
            fontSize="5.5"
            fill="#4a5a72"
            textAnchor="middle"
            fontFamily="Inter, sans-serif"
          >
            {p.label}
          </text>
        ))}
      </svg>
    </div>
  )
}
