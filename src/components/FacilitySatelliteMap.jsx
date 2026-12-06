import React from 'react';

const FACILITY_MAP_EMBED_SRC =
  'https://maps.google.com/maps?q=13.047686087274474,80.16193407507767&t=h&z=18&ie=UTF8&iwloc=&output=embed';
const FACILITY_MAPS_URL = 'https://maps.app.goo.gl/4hB7DMjNiiiabTDWA';
const FACILITY_DIRECTIONS_URL =
  'https://www.google.com/maps/dir/?api=1&destination=13.047686087274474,80.16193407507767';

export default function FacilitySatelliteMap({
  title = 'Axis Engineering Solutions Chennai Facility Location',
  height = 300,
  flexGrow = false,
}) {
  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: `${height}px`,
        ...(flexGrow ? { flexGrow: 1, minHeight: `${height}px` } : {}),
        backgroundColor: '#e2e8f0',
        overflow: 'hidden',
      }}
    >
      <iframe
        title={title}
        src={FACILITY_MAP_EMBED_SRC}
        width="100%"
        height="100%"
        style={{
          border: 0,
          width: '100%',
          height: '100%',
          display: 'block',
        }}
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />

      {/* Clean Google-style Facility Place Card without the "No reviews" line */}
      <div
        style={{
          position: 'absolute',
          top: '10px',
          left: '10px',
          zIndex: 5,
          width: '286px',
          maxWidth: 'calc(100% - 20px)',
          backgroundColor: '#ffffff',
          borderRadius: '8px',
          padding: '12px 14px',
          boxShadow: '0 2px 10px rgba(0, 0, 0, 0.22)',
          textAlign: 'left',
          fontFamily: "'Roboto', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
          boxSizing: 'border-box',
        }}
      >
        <div
          style={{
            fontSize: '14px',
            fontWeight: '600',
            color: '#202124',
            lineHeight: '1.3',
            marginBottom: '3px',
          }}
        >
          Axis Engineering Solutions
        </div>
        <div
          style={{
            fontSize: '11.5px',
            color: '#5f6368',
            lineHeight: '1.35',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            marginBottom: '10px',
          }}
        >
          Geason Housing Colony, No. 78-B, Ayanambakkam, Chennai
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <a
            href={FACILITY_MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              backgroundColor: '#1a73e8',
              color: '#ffffff',
              fontSize: '12px',
              fontWeight: '600',
              textDecoration: 'none',
              padding: '6px 14px',
              borderRadius: '18px',
              boxShadow: '0 1px 3px rgba(26, 115, 232, 0.35)',
            }}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              <polyline points="15 3 21 3 21 9" />
              <line x1="10" y1="14" x2="21" y2="3" />
            </svg>
            <span>Open in Maps</span>
          </a>

          <a
            href={FACILITY_DIRECTIONS_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Get Directions to Axis Engineering Solutions"
            title="Directions"
            style={{
              width: '30px',
              height: '30px',
              borderRadius: '50%',
              backgroundColor: '#f1f3f4',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              textDecoration: 'none',
              flexShrink: 0,
            }}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="#1a73e8">
              <path d="M21.71 11.29l-9-9a1 1 0 0 0-1.42 0l-9 9a1 1 0 0 0 0 1.42l9 9a1 1 0 0 0 1.42 0l9-9a1 1 0 0 0 0-1.42zM14 14.5V12h-4v3H8v-4a1 1 0 0 1 1-1h5V7.5l3.5 3.5-3.5 3.5z" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
}
