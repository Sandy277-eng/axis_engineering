import React, { useState } from 'react';

const ACCENT_COLOR = '#E30613';

// Exact traced India outline path calibrated from reference map
const INDIA_BORDER_PATH =
  'M98.4 16.3 L106.5 16.3 L107.3 17.7 L109.8 17.9 L118.1 27.0 L123.7 28.7 L124.0 31.4 L125.8 33.1 L131.3 34.8 L131.9 37.7 L134.4 37.7 L135.0 36.4 L137.5 36.2 L141.4 33.2 L147.9 33.2 L149.1 31.7 L154.1 31.7 L156.5 34.6 L159.0 34.8 L162.2 38.1 L162.3 43.4 L159.4 47.3 L159.2 49.8 L153.2 55.0 L153.0 57.5 L151.3 59.2 L148.8 59.4 L147.0 61.4 L147.3 65.3 L151.5 65.7 L151.6 71.0 L153.1 72.2 L153.0 77.4 L150.3 77.8 L148.2 80.7 L144.2 80.9 L143.9 83.3 L145.4 84.2 L145.5 88.2 L148.8 91.5 L151.3 91.6 L152.8 93.2 L153.4 96.1 L159.0 97.8 L161.1 100.7 L166.7 102.4 L169.9 105.7 L169.9 108.2 L165.1 112.9 L162.4 113.3 L162.3 120.1 L160.9 121.0 L160.9 123.5 L162.6 125.2 L166.4 125.3 L170.3 128.3 L172.8 128.5 L178.0 134.4 L181.7 134.5 L182.6 136.0 L186.3 136.1 L187.2 137.5 L189.7 137.7 L191.8 140.6 L195.5 140.7 L196.4 139.2 L200.2 139.1 L201.7 137.6 L202.6 139.1 L206.3 139.1 L207.2 140.6 L209.7 140.8 L214.8 146.7 L226.3 148.4 L227.4 149.9 L238.5 149.9 L239.7 151.4 L243.1 151.4 L245.3 147.4 L242.2 143.2 L242.2 136.7 L243.7 135.5 L243.6 133.3 L242.2 132.4 L242.5 130.0 L245.0 129.8 L245.8 128.4 L251.1 128.5 L254.4 131.8 L254.5 138.6 L258.1 143.8 L267.7 143.8 L268.9 142.2 L284.6 142.2 L286.6 137.9 L284.9 136.2 L282.4 136.0 L279.1 132.7 L279.1 128.7 L281.2 126.9 L282.7 128.4 L289.5 128.3 L291.2 126.6 L291.4 124.1 L297.4 120.4 L297.6 117.9 L299.3 116.2 L304.9 116.0 L306.6 114.3 L306.8 111.8 L308.1 111.2 L308.3 108.7 L311.0 108.3 L311.9 106.9 L313.1 108.3 L316.9 108.4 L317.7 109.9 L319.9 110.0 L323.9 105.5 L331.0 105.5 L332.7 107.2 L332.9 109.7 L334.2 110.3 L334.4 115.8 L337.1 116.2 L338.0 117.7 L341.7 117.7 L343.4 119.5 L343.4 125.0 L340.5 127.4 L340.6 129.6 L342.0 130.5 L341.9 135.8 L331.5 134.6 L326.7 139.4 L326.5 141.9 L322.1 145.6 L322.0 155.5 L319.0 159.7 L319.0 166.2 L317.4 167.4 L317.4 172.4 L316.0 173.2 L315.8 177.3 L312.5 180.5 L308.5 180.7 L306.7 182.7 L308.2 184.3 L308.2 187.7 L305.1 191.9 L305.1 206.1 L303.3 208.2 L299.6 208.2 L297.6 206.4 L297.5 202.7 L295.9 201.5 L295.9 195.0 L294.5 194.1 L294.4 188.9 L293.0 188.0 L292.6 185.3 L289.9 185.5 L289.2 194.4 L285.5 194.3 L282.2 191.1 L282.0 188.6 L279.0 186.2 L279.1 179.4 L282.4 176.1 L286.1 176.0 L288.2 174.2 L288.4 171.7 L291.3 167.7 L289.5 165.3 L285.8 165.3 L284.6 166.8 L264.3 166.8 L263.7 158.2 L261.9 156.1 L259.7 157.6 L255.7 154.6 L253.2 154.6 L252.0 156.0 L250.4 154.5 L248.4 156.3 L251.7 160.6 L254.2 160.7 L257.5 164.3 L257.4 168.0 L251.7 170.0 L249.9 175.4 L256.0 178.1 L256.0 187.7 L259.1 191.9 L260.6 209.2 L253.2 209.9 L252.7 211.2 L250.2 211.4 L249.6 212.8 L240.9 216.0 L239.1 218.0 L239.1 226.1 L237.7 227.0 L237.6 228.8 L231.2 235.8 L228.7 236.0 L227.8 237.4 L222.5 237.5 L216.2 243.9 L216.0 246.3 L211.6 250.0 L211.4 252.5 L209.8 254.0 L207.2 254.4 L205.0 257.3 L202.6 257.5 L200.8 259.2 L199.1 264.8 L195.8 268.0 L192.1 268.1 L190.1 270.0 L189.9 272.5 L188.4 273.3 L188.3 277.1 L185.1 280.3 L176.4 280.5 L173.2 283.8 L172.8 286.5 L170.3 286.7 L169.4 288.1 L164.0 288.4 L163.8 290.9 L162.3 291.7 L162.3 307.5 L163.8 308.3 L163.9 312.1 L165.4 313.2 L165.4 319.8 L164.0 320.6 L163.8 323.1 L162.4 323.7 L162.2 326.2 L160.9 326.8 L160.7 329.3 L157.7 333.2 L157.7 341.3 L159.3 342.4 L159.3 352.0 L150.2 354.4 L150.0 358.4 L147.0 360.8 L148.5 362.4 L148.4 366.1 L138.1 368.0 L137.7 370.7 L136.2 371.6 L136.1 375.3 L131.1 380.2 L124.2 380.1 L123.7 378.8 L118.1 377.1 L113.3 372.3 L113.1 369.8 L110.1 365.8 L110.1 360.8 L108.6 359.7 L107.0 348.3 L104.1 346.2 L104.0 342.4 L101.0 338.5 L100.8 336.0 L94.9 330.8 L93.1 325.2 L91.8 324.7 L91.7 320.9 L90.2 319.8 L90.2 313.2 L88.6 312.1 L88.6 307.1 L87.2 306.2 L87.0 302.2 L85.7 301.6 L82.4 293.0 L79.5 290.9 L79.3 288.4 L76.4 284.5 L76.3 280.7 L74.8 279.8 L74.8 270.2 L73.3 269.1 L73.3 262.6 L71.7 261.4 L71.7 256.4 L70.2 255.3 L70.2 248.7 L68.7 247.6 L68.7 241.1 L67.1 239.9 L67.1 234.9 L68.6 234.1 L68.8 230.0 L70.2 229.2 L70.2 222.6 L68.7 221.5 L68.6 211.6 L67.1 211.9 L67.1 218.4 L65.7 219.3 L65.3 222.0 L62.8 222.2 L62.0 223.6 L58.2 223.7 L57.3 225.1 L52.4 225.1 L51.2 226.7 L46.2 226.7 L45.4 225.2 L42.9 225.0 L35.0 217.2 L34.8 214.7 L25.7 206.1 L25.7 202.7 L27.5 200.7 L38.9 200.6 L40.9 197.8 L38.3 197.6 L37.4 199.0 L30.6 198.9 L25.4 193.0 L22.7 192.6 L22.5 190.1 L18.0 186.2 L18.1 180.9 L23.9 180.5 L26.3 177.5 L38.9 177.5 L39.8 179.0 L42.0 179.1 L43.1 177.5 L51.7 177.3 L51.8 172.0 L48.8 168.0 L48.6 164.0 L42.6 160.1 L42.6 155.1 L44.0 154.2 L44.0 151.7 L41.3 151.3 L40.7 150.0 L38.3 149.8 L36.5 148.1 L36.5 141.0 L47.8 129.9 L53.0 130.0 L55.4 134.5 L58.9 134.5 L62.8 131.6 L65.3 131.4 L68.6 128.1 L68.8 125.6 L70.3 124.1 L75.1 119.3 L77.8 118.9 L78.0 116.4 L80.9 114.3 L81.0 110.5 L82.4 109.7 L82.6 107.2 L86.8 106.8 L90.1 103.5 L91.8 98.0 L94.8 95.6 L94.9 85.7 L98.1 82.4 L103.9 80.5 L102.2 77.8 L98.1 77.6 L94.5 74.8 L88.9 73.0 L84.1 68.2 L84.0 52.2 L88.9 45.6 L91.6 45.2 L91.7 43.0 L85.3 36.4 L79.7 36.2 L76.4 32.6 L76.4 27.3 L81.2 22.5 L83.7 22.4 L84.6 20.9 L88.3 20.8 L89.2 19.4 L93.0 19.3 L93.8 17.8 L97.6 17.7 Z';

function projectIndiaLatLon(lat, lon) {
  const x = -734.2992 + 11.2046 * lon - 0.4925 * lat;
  const y = 495.3454 - 0.1664 * lon - 12.5861 * lat;
  return [Number(x.toFixed(1)), Number(y.toFixed(1))];
}

export const AXIS_INDIA_LOCATIONS = [
  {
    id: 'chennai',
    city: 'Chennai',
    state: 'Tamil Nadu',
    role: 'Head Office — Ayanambakkam, Chennai',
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
