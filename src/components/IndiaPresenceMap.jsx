import React, { useState } from 'react';

const ACCENT_COLOR = '#E30613';

// Continuous geographic outline polygon of India (lon, lat)
const INDIA_BORDER_COORDS = [
  [68.2, 23.7], [69.0, 22.8], [69.0, 22.2], [70.1, 20.8], [72.1, 21.6], [72.6, 21.7], [72.8, 20.3],
  [72.8, 19.1], [73.3, 17.0], [73.8, 15.4], [74.4, 14.2], [74.9, 12.8], [75.8, 11.2], [76.2, 10.0], [76.9, 8.5], [77.55, 8.08],
  [78.2, 8.8], [79.3, 9.3], [79.8, 10.3], [79.8, 11.9], [80.3, 13.1], [80.1, 15.5], [82.2, 16.9], [83.3, 17.7], [85.0, 19.3], [86.9, 20.8], [88.8, 21.6],
  [88.8, 24.2], [88.4, 25.3], [89.8, 26.1], [90.0, 25.5], [92.4, 25.1], [91.9, 24.4], [91.2, 23.5], [91.6, 22.9], [92.6, 22.0], [93.1, 22.1],
  [93.4, 24.0], [94.6, 24.6], [95.2, 26.1], [95.7, 27.3], [97.4, 28.2], [96.2, 29.1], [94.3, 29.1], [92.2, 27.9], [91.6, 26.8], [89.0, 26.8],
  [88.9, 27.9], [88.1, 27.9], [88.0, 26.7], [86.5, 26.5], [84.2, 27.3], [81.2, 28.4], [80.3, 30.2], [79.1, 31.2], [78.6, 32.4], [79.4, 34.0],
  [77.8, 35.6], [76.2, 36.8], [74.5, 37.0], [73.7, 34.8], [74.3, 33.4], [75.0, 32.6], [74.6, 31.7], [73.8, 30.2], [72.6, 29.1], [70.5, 27.6],
  [69.5, 26.8], [70.8, 25.0], [68.9, 24.1]
];

function projectIndiaLatLon(lat, lon) {
  const x = 18 + ((lon - 67.8) / 30.0) * 324;
  const y = 14 + ((37.5 - lat) / 30.0) * 366;
  return [Number(x.toFixed(1)), Number(y.toFixed(1))];
}

const INDIA_BORDER_PATH =
  INDIA_BORDER_COORDS.map(([lon, lat], idx) => {
    const [x, y] = projectIndiaLatLon(lat, lon);
    return `${idx === 0 ? 'M' : 'L'}${x} ${y}`;
  }).join(' ') + ' Z';

export const AXIS_INDIA_LOCATIONS = [
  {
    id: 'chennai',
    city: 'Chennai',
    state: 'Tamil Nadu',
    role: 'Head Office (Ayanambakkam) & Ambattur Industrial Estate Hub',
    lat: 13.0477,
    lon: 80.1619,
    isHQ: true,
    showLabel: true,
    labelDx: 10,
    labelDy: 4,
    anchor: 'start',
    mapUrl: 'https://maps.app.goo.gl/4hB7DMjNiiiabTDWA'
  },
  {
    id: 'coimbatore',
    city: 'Coimbatore',
    state: 'Tamil Nadu',
    role: 'Sales, Metrology & Field Service Support',
    lat: 11.0168,
    lon: 76.9558,
    showLabel: true,
    labelDx: -9,
    labelDy: 12,
    anchor: 'end',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Coimbatore,Tamil+Nadu'
  },
  {
    id: 'chittoor',
    city: 'Chittoor',
    state: 'Andhra Pradesh',
    role: 'Regional Industrial & Workholding Support',
    lat: 13.2172,
    lon: 79.1003,
    showLabel: false,
    labelDx: 0,
    labelDy: -10,
    anchor: 'middle',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Chittoor,Andhra+Pradesh'
  },
  {
    id: 'bengaluru',
    city: 'Bengaluru',
    state: 'Karnataka',
    role: 'CNC Integration & Aerospace Machining Support',
    lat: 12.9716,
    lon: 77.5946,
    showLabel: true,
    labelDx: -10,
    labelDy: -3,
    anchor: 'end',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Bengaluru,Karnataka'
  },
  {
    id: 'hyderabad',
    city: 'Hyderabad',
    state: 'Telangana',
    role: 'Deccan Manufacturing & Defence Support',
    lat: 17.385,
    lon: 78.4867,
    showLabel: true,
    labelDx: 10,
    labelDy: 4,
    anchor: 'start',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Hyderabad,Telangana'
  },
  {
    id: 'kolhapur',
    city: 'Kolhapur',
    state: 'Maharashtra',
    role: 'Foundry & Automotive Component Support',
    lat: 16.705,
    lon: 74.2433,
    showLabel: false,
    labelDx: -9,
    labelDy: 6,
    anchor: 'end',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Kolhapur,Maharashtra'
  },
  {
    id: 'pune',
    city: 'Pune',
    state: 'Maharashtra',
    role: 'West India Automotive & Rotary Integration Hub',
    lat: 18.5204,
    lon: 73.8567,
    showLabel: true,
    labelDx: 10,
    labelDy: 5,
    anchor: 'start',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Pune,Maharashtra'
  },
  {
    id: 'mumbai',
    city: 'Mumbai',
    state: 'Maharashtra',
    role: 'Precision Tooling & Regional Technical Support',
    lat: 19.076,
    lon: 72.8777,
    showLabel: true,
    labelDx: -10,
    labelDy: 3,
    anchor: 'end',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Mumbai,Maharashtra'
  },
  {
    id: 'nashik',
    city: 'Nashik',
    state: 'Maharashtra',
    role: 'Die-Mould & Machining Center Support',
    lat: 19.9975,
    lon: 73.7898,
    showLabel: false,
    labelDx: 10,
    labelDy: -2,
    anchor: 'start',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Nashik,Maharashtra'
  },
  {
    id: 'ahmedabad',
    city: 'Ahmedabad',
    state: 'Gujarat',
    role: 'Gujarat Industrial & Builder Integration Support',
    lat: 23.0225,
    lon: 72.5714,
    showLabel: true,
    labelDx: 10,
    labelDy: -1,
    anchor: 'start',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Ahmedabad,Gujarat'
  },
  {
    id: 'rajkot',
    city: 'Rajkot',
    state: 'Gujarat',
    role: 'Machine Tool & OEM Rotary Corridor',
    lat: 22.3039,
    lon: 70.8022,
    showLabel: true,
    labelDx: -9,
    labelDy: 6,
    anchor: 'end',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Rajkot,Gujarat'
  },
  {
    id: 'delhi',
    city: 'Delhi NCR',
    state: 'North India',
    role: 'North India Automotive & Industrial Support',
    lat: 28.6139,
    lon: 77.209,
    showLabel: true,
    labelDx: 10,
    labelDy: 4,
    anchor: 'start',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=New+Delhi,India'
  },
  {
    id: 'ludhiana',
    city: 'Ludhiana',
    state: 'Punjab',
    role: 'Auto Parts & High-Volume CNC Support',
    lat: 30.901,
    lon: 75.8573,
    showLabel: true,
    labelDx: -9,
    labelDy: 3,
    anchor: 'end',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Ludhiana,Punjab'
  }
];

export default function IndiaPresenceMap({
  svgHeight = 235,
  compact = false,
  showBorder = true
}) {
  const [selectedHubId, setSelectedHubId] = useState('chennai');
  const activeHub = AXIS_INDIA_LOCATIONS.find((loc) => loc.id === selectedHubId) || AXIS_INDIA_LOCATIONS[0];
  const [hqX, hqY] = projectIndiaLatLon(AXIS_INDIA_LOCATIONS[0].lat, AXIS_INDIA_LOCATIONS[0].lon);

  return (
    <div
      style={{
        ...styles.container,
        ...(showBorder
          ? {
              borderRadius: '10px',
              border: '1px solid #cbd5e1',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.06)'
            }
          : {
              borderBottom: '1.5px solid #e2e8f0'
            })
      }}
    >
      <div style={styles.header}>
        <span style={styles.title}>INDIA PRESENCE (13 HUBS)</span>
      </div>

      <div style={styles.svgBox}>
        <svg
          viewBox="0 0 360 395"
          style={{ width: '100%', height: `${svgHeight}px`, display: 'block' }}
          aria-label="Axis Engineering Solutions India Network Map"
        >
          <path
            d={INDIA_BORDER_PATH}
            fill="#e6eef6"
            stroke="#475569"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />

          {/* Radiating Service Lines from Chennai HQ */}
          {AXIS_INDIA_LOCATIONS.filter((loc) => !loc.isHQ).map((loc) => {
            const [cx, cy] = projectIndiaLatLon(loc.lat, loc.lon);
            const isSelected = loc.id === activeHub.id;
            return (
              <line
                key={`line-${loc.id}`}
                x1={hqX}
                y1={hqY}
                x2={cx}
                y2={cy}
                stroke={isSelected ? ACCENT_COLOR : 'rgba(227, 6, 19, 0.28)'}
                strokeWidth={isSelected ? '1.8' : '1.05'}
                strokeDasharray="3 3"
              />
            );
          })}

          {/* City Pins & High-Contrast Labels */}
          {AXIS_INDIA_LOCATIONS.map((loc) => {
            const [cx, cy] = projectIndiaLatLon(loc.lat, loc.lon);
            const isSelected = loc.id === activeHub.id;
            const highlight = loc.isHQ || isSelected;
            return (
              <g
                key={loc.id}
                style={{ cursor: 'pointer' }}
                onMouseEnter={() => setSelectedHubId(loc.id)}
                onClick={() => setSelectedHubId(loc.id)}
              >
                {highlight && (
                  <circle
                    cx={cx}
                    cy={cy}
                    r={loc.isHQ ? 11.5 : 9.5}
                    fill="rgba(227, 6, 19, 0.22)"
                  />
                )}
                <circle
                  cx={cx}
                  cy={cy}
                  r={loc.isHQ ? 5.6 : isSelected ? 5.2 : 4}
                  fill={highlight ? ACCENT_COLOR : '#0f172a'}
                  stroke="#ffffff"
                  strokeWidth="1.6"
                />
                {(loc.showLabel || isSelected) && (
                  <text
                    x={cx + (loc.labelDx ?? 9)}
                    y={cy + (loc.labelDy ?? 4)}
                    textAnchor={loc.anchor || 'start'}
                    fontSize={highlight ? '12.5' : '11'}
                    fontWeight={highlight ? '900' : '800'}
                    fill={highlight ? '#b91c1c' : '#0f172a'}
                    paintOrder="stroke"
                    stroke="#ffffff"
                    strokeWidth={highlight ? '4.5' : '4'}
                    strokeLinejoin="round"
                    style={{ pointerEvents: 'none', userSelect: 'none' }}
                  >
                    {loc.isHQ ? 'Chennai (HQ)' : loc.city}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      {/* Active Hub Summary + Selectable City Pills */}
      <div style={{ ...styles.hubTray, padding: compact ? '10px 12px 12px' : '12px 18px 16px' }}>
        <div style={styles.hubActiveRow}>
          <span style={styles.hubDot} />
          <div style={{ minWidth: 0 }}>
            <div style={styles.hubTitle}>
              {activeHub.city}, {activeHub.state}
            </div>
            <div style={styles.hubRole}>{activeHub.role}</div>
          </div>
        </div>
        <div style={styles.cityPills}>
          {AXIS_INDIA_LOCATIONS.map((loc) => {
            const active = loc.id === activeHub.id;
            return (
              <button
                key={loc.id}
                type="button"
                onClick={() => setSelectedHubId(loc.id)}
                style={{
                  ...styles.cityPill,
                  backgroundColor: active ? ACCENT_COLOR : '#ffffff',
                  color: active ? '#ffffff' : '#0f172a',
                  borderColor: active ? ACCENT_COLOR : '#cbd5e1'
                }}
              >
                {loc.city}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    overflow: 'hidden',
    backgroundColor: '#ffffff',
    display: 'flex',
    flexDirection: 'column',
    width: '100%'
  },
  header: {
    padding: '10px 14px',
    backgroundColor: '#0f172a',
    color: '#ffffff',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '8px'
  },
  title: {
    fontSize: '11px',
    fontWeight: '800',
    letterSpacing: '0.8px',
    color: '#ffffff'
  },
  svgBox: {
    padding: '10px 10px 6px',
    background: 'linear-gradient(180deg, #f8fafc 0%, #ffffff 100%)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center'
  },
  hubTray: {
    backgroundColor: '#f8fafc',
    borderTop: '1px solid #e2e8f0',
    display: 'flex',
    flexDirection: 'column',
    gap: '9px',
    marginTop: 'auto'
  },
  hubActiveRow: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '8px'
  },
  hubDot: {
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    backgroundColor: ACCENT_COLOR,
    marginTop: '4px',
    flexShrink: 0
  },
  hubTitle: {
    fontSize: '12.5px',
    fontWeight: '800',
    color: '#0f172a',
    lineHeight: '1.25'
  },
  hubRole: {
    fontSize: '11px',
    color: '#475569',
    lineHeight: '1.4'
  },
  cityPills: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '5px'
  },
  cityPill: {
    fontSize: '10.5px',
    fontWeight: '700',
    padding: '3px 8px',
    borderRadius: '999px',
    border: '1px solid #cbd5e1',
    cursor: 'pointer',
    lineHeight: '1.25',
    transition: 'all 0.15s ease'
  }
};
