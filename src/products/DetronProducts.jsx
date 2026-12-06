import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Footer from '../Footer/Footer';
import Header from '../Header';
import DetronText from '../components/DetronText';

const PRODUCT_BOXES = [
  {
    num: '01',
    id: '4-axis',
    title: '4 Axis Rotary Tables',
    spec: 'Ø125–Ø800mm · Dual-Lead & DDR',
    img: '/images/products_detron/4th_axis.png'
  },
  {
    num: '02',
    id: '5-axis',
    title: '5 Axis Tilting Tables',
    spec: 'Simultaneous 5-Face · High Torque',
    img: '/images/products_detron/5th_axis.png'
  },
  {
    num: '03',
    id: 'rcf-series',
    title: 'RCF Series',
    spec: 'Backlash Roller Cam · Rear Motor',
    img: '/images/products_detron/5th_axis.png'
  },
  {
    num: '04',
    id: 'rcx-series',
    title: 'RCX Series',
    spec: '83.3 RPM Rapid Cam Indexer',
    img: '/images/products_detron/4th_axis.png'
  },
  {
    num: '05',
    id: 'auto-pallet-changer',
    title: 'Auto Pallet Changer',
    spec: '3.5s Dual-Pallet Exchange (APC)',
    img: '/images/products_detron/Auto-Pallet-changer.png'
  },
  {
    num: '06',
    id: 'accessories',
    title: 'Accessories',
    spec: 'Tailstocks, Chucks & Boosters',
    img: '/images/products_detron/Accessories.png'
  },
  {
    num: '07',
    id: 'intelligent-control',
    title: 'Smart Controls',
    spec: 'SAC/MAC Drives & I4.0 Monitoring',
    img: '/images/products_detron/Intelligent-control.png'
  },
  {
    num: '08',
    id: 'special-application',
    title: 'Special Applications',
    spec: 'Custom Multi-Axis & DDR Cells',
    img: '/images/products_detron/Special-Application.png'
  }
];

const CORE_PILLARS = [
  {
    icon: 'target',
    title: 'Precision First',
    desc: 'Engineered under strict ISO 230-2 metrology standards for repeatable positioning down to ±6 arc-seconds under load.'
  },
  {
    icon: 'layers',
    title: 'Practical Engineering',
    desc: 'Compact castings with flexible left, rear, backside, and bottom motor layouts maximizing VMC and HMC envelope clearances.'
  },
  {
    icon: 'award',
    title: 'Patented Innovation',
    desc: 'Proprietary backlash roller-gear cam drives, dual-lead worm geometry, and high-torque hydraulic clamping mechanisms.'
  },
  {
    icon: 'wrench',
    title: 'India Turnkey Support (Axis)',
    desc: 'Backed nationwide by Axis Engineering Solutions with ready stock, custom fixtures, and CNC controller integration.'
  }
];

const QUALITY_STANDARDS = [
  {
    num: '01',
    icon: 'cpu',
    title: 'Integrated ERP Production',
    desc: 'Every component batch is digitally tracked from raw Meehanite casting and precision grinding through assembly and final QA.'
  },
  {
    num: '02',
    icon: 'compass',
    title: 'CMM & Laser Metrology',
    desc: 'Verified using Zeiss coordinate measuring machines and Renishaw / Heidenhain laser interferometers prior to factory dispatch.'
  },
  {
    num: '03',
    icon: 'bolt',
    title: 'Wear-Free Drive Options',
    desc: 'Choose between heavy-cutting dual-lead worms, >80% efficiency roller gear cams, or ultra-fast Direct Drive Motors (DDM).'
  },
  {
    num: '04',
    icon: 'shield',
    title: 'Full Lifecycle Care in India',
    desc: 'Genuine Detron spares, preventive backlash tuning, granite plate calibration, and field commissioning from our Chennai hub.'
  }
];

const BEST_PRACTICES = [
  { icon: 'compass', label: 'Latest Designs' },
  { icon: 'cpu', label: 'Modern Technology' },
  { icon: 'check', label: 'Project On-Time' },
  { icon: 'wrench', label: 'Improved Machine & Manufacturing Process' }
];

const DETRON_STATS = [
  { value: '82+', label: 'ROTARY TABLE MODELS' },
  { value: 'Ø100–800mm', label: 'FACEPLATE DIAMETER RANGE' },
  { value: '83.3 RPM', label: 'CAM INDEXING SPEED' },
  { value: '±6″ ISO 230-2', label: 'CERTIFIED REPEATABILITY' }
];

function DetronSvgIcon({ name, size = 18, color = 'currentColor' }) {
  const props = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: color,
    strokeWidth: '1.9',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    style: { flexShrink: 0, display: 'inline-block' }
  };

  switch (name) {
    case 'target':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="12" cy="12" r="1" />
        </svg>
      );
    case 'layers':
      return (
        <svg {...props}>
          <polygon points="12 2 2 7 12 12 22 7 12 2" />
          <polyline points="2 12 12 17 22 12" />
          <polyline points="2 17 12 22 22 17" />
        </svg>
      );
    case 'award':
      return (
        <svg {...props}>
          <circle cx="12" cy="8" r="6" />
          <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" />
        </svg>
      );
    case 'wrench':
      return (
        <svg {...props}>
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
        </svg>
      );
    case 'cpu':
      return (
        <svg {...props}>
          <rect x="6" y="6" width="12" height="12" rx="2" />
          <path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 15h3M1 9h3M1 15h3" />
        </svg>
      );
    case 'compass':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="10" />
          <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
        </svg>
      );
    case 'bolt':
      return (
        <svg {...props}>
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </svg>
      );
    case 'shield':
      return (
        <svg {...props}>
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );
    case 'arrowRight':
      return (
        <svg {...props}>
          <line x1="5" y1="12" x2="19" y2="12" />
          <polyline points="12 5 19 12 12 19" />
        </svg>
      );
    default:
      return (
        <svg {...props}>
          <polyline points="20 6 9 17 4 12" />
        </svg>
      );
  }
}

/**
 * Vector illustration of a connected wireframe globe and foreground network of engineers/partners.
 */
function GlobalNetworkIllustration() {
  const people = [
    { x: 34, y: 242, s: 0.65 },
    { x: 76, y: 222, s: 0.78 },
    { x: 118, y: 256, s: 1.0 },
    { x: 162, y: 228, s: 0.68 },
    { x: 204, y: 258, s: 0.96 },
    { x: 258, y: 230, s: 0.76 },
    { x: 316, y: 256, s: 0.92 },
    { x: 372, y: 224, s: 0.72 },
    { x: 422, y: 248, s: 0.88 }
  ];

  return (
    <svg
      viewBox="0 0 460 320"
      style={{ width: '100%', height: 'auto', display: 'block' }}
      aria-label="Global connected manufacturing network and engineering support illustration"
    >
      <defs>
        <radialGradient id="detronGlobeGlow" cx="50%" cy="46%" r="50%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="68%" stopColor="#e2e8f0" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#cbd5e1" stopOpacity="0.15" />
        </radialGradient>
        <filter id="personSoftShadow" x="-30%" y="-20%" width="160%" height="150%">
          <feDropShadow dx="0" dy="5" stdDeviation="3.5" floodColor="#0f172a" floodOpacity="0.24" />
        </filter>
      </defs>

      {/* Wireframe Connected Globe */}
      <g transform="translate(278, 134)">
        <circle cx="0" cy="0" r="106" fill="url(#detronGlobeGlow)" stroke="#94a3b8" strokeWidth="1.2" />
        <ellipse cx="0" cy="0" rx="106" ry="34" fill="none" stroke="#94a3b8" strokeWidth="1" opacity="0.7" />
        <ellipse cx="0" cy="0" rx="106" ry="70" fill="none" stroke="#94a3b8" strokeWidth="0.9" opacity="0.55" />
        <ellipse cx="0" cy="0" rx="38" ry="106" fill="none" stroke="#94a3b8" strokeWidth="1" opacity="0.7" />
        <ellipse cx="0" cy="0" rx="74" ry="106" fill="none" stroke="#94a3b8" strokeWidth="0.9" opacity="0.55" />
        <ellipse cx="0" cy="0" rx="96" ry="42" transform="rotate(-24)" fill="none" stroke="#64748b" strokeWidth="0.85" opacity="0.45" />
        <ellipse cx="0" cy="0" rx="96" ry="42" transform="rotate(28)" fill="none" stroke="#64748b" strokeWidth="0.85" opacity="0.45" />

        {/* Orbital / Network Mesh Chords */}
        <line x1="-88" y1="-44" x2="72" y2="-66" stroke="#64748b" strokeWidth="0.9" opacity="0.55" />
        <line x1="-96" y1="22" x2="86" y2="-28" stroke="#64748b" strokeWidth="0.9" opacity="0.5" />
        <line x1="-68" y1="-74" x2="64" y2="76" stroke="#64748b" strokeWidth="0.9" opacity="0.5" />
        <line x1="-76" y1="62" x2="78" y2="-56" stroke="#94a3b8" strokeWidth="0.9" opacity="0.6" />
        <line x1="-24" y1="-102" x2="96" y2="18" stroke="#94a3b8" strokeWidth="0.9" opacity="0.55" />
        <line x1="-42" y1="94" x2="36" y2="-98" stroke="#64748b" strokeWidth="0.9" opacity="0.45" />

        {/* Network Node Points */}
        {[
          [-68, -74], [36, -98], [72, -66], [-88, -44], [86, -28],
          [-20, -14], [18, 22], [-96, 22], [96, 18], [-76, 62], [64, 76]
        ].map(([nx, ny], i) => (
          <circle
            key={i}
            cx={nx}
            cy={ny}
            r={i % 3 === 0 ? 3.2 : 2.3}
            fill={i % 3 === 0 ? '#E30613' : '#475569'}
          />
        ))}
      </g>

      {/* Horizon Connecting Lines Between People */}
      <polyline
        points={people.map((p) => `${p.x},${p.y + 34 * p.s}`).join(' ')}
        fill="none"
        stroke="#cbd5e1"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <line x1="76" y1={222 + 26} x2="204" y2={258 + 32} stroke="#e2e8f0" strokeWidth="1.4" />
      <line x1="204" y1={258 + 32} x2="372" y2={224 + 24} stroke="#e2e8f0" strokeWidth="1.4" />

      {/* Ground Nodes */}
      {people.map((p, idx) => (
        <circle
          key={`node-${idx}`}
          cx={p.x}
          cy={p.y + 34 * p.s}
          r={idx % 2 === 0 ? 3.5 : 2.5}
          fill={idx === 2 || idx === 4 || idx === 6 ? '#E30613' : '#64748b'}
        />
      ))}

      {/* Connected Engineer & Partner Silhouettes */}
      {people.map((p, idx) => (
        <g
          key={`person-${idx}`}
          transform={`translate(${p.x}, ${p.y}) scale(${p.s})`}
          filter="url(#personSoftShadow)"
        >
          {/* Head */}
          <circle cx="0" cy="-16" r="4.6" fill="#27272a" />
          {/* Torso / Suit */}
          <path
            d="M-7.5 -9 C-7.5 -10.5 -5.5 -11 0 -11 C5.5 -11 7.5 -10.5 7.5 -9 L8.2 7.5 C8.2 9 7 9.8 5.6 9.8 L4.4 9.8 L3.6 31 L-3.6 31 L-4.4 9.8 L-5.6 9.8 C-7 9.8 -8.2 9 -8.2 7.5 Z"
            fill="#27272a"
          />
          {/* Subtle Tie Accent on Foreground Engineers */}
          <polygon points="-1,-9 1,-9 1.3,-1 0,1.5 -1.3,-1" fill="#ffffff" opacity="0.88" />
        </g>
      ))}
    </svg>
  );
}

export default function DetronProducts() {
  const navigate = useNavigate();

  useEffect(() => {
    document.title = 'Discover Detron | Axis Engineering Solutions — Authorized Detron Dealer';
    window.scrollTo(0, 0);
  }, []);

  return (
    <div style={styles.root}>
      <style>{`
        .detron-card-hover {
          transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1),
                      box-shadow 0.24s cubic-bezier(0.22, 1, 0.36, 1),
                      border-color 0.24s ease;
        }
        .detron-card-hover:hover {
          transform: translateY(-4px);
          box-shadow: 0 14px 32px rgba(15, 23, 42, 0.08) !important;
          border-color: #cbd5e1 !important;
        }
        .detron-product-box {
          transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1),
                      box-shadow 0.22s cubic-bezier(0.22, 1, 0.36, 1),
                      border-color 0.22s ease;
        }
        .detron-product-box:hover {
          transform: translateY(-4px);
          border-color: #E30613 !important;
          box-shadow: 0 14px 28px rgba(227, 6, 19, 0.1) !important;
        }
        .detron-product-box:hover .detron-box-img {
          transform: scale(1.06);
        }
        @media (max-width: 960px) {
          .detron-split-2 {
            grid-template-columns: 1fr !important;
          }
          .detron-grid-4 {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 600px) {
          .detron-grid-4 {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>

      <Header activePage="detron" />
      <div style={{ height: '82px' }} />

      {/* ─── 1. HERO BANNER ─── */}
      <section style={styles.heroBanner}>
        <div
          style={{
            ...styles.heroBackdrop,
            backgroundImage: 'url(/images/detron.jpeg)'
          }}
        />
        <div style={styles.heroScrim} />

        <div style={styles.heroInner}>
          <div style={styles.heroPill}><DetronText>AXIS ENGINEERING — AUTHORIZED DETRON DEALER</DetronText></div>

          <div style={styles.heroTitleRow}>
            <h1 style={styles.heroTitle}>
              DISCOVER <DetronText>DETRON</DetronText>
            </h1>
          </div>

          <p style={styles.heroSubtitle}>
            World-class CNC rotary indexing and multi-axis tilting technology engineered by{' '}
            <DetronText>Detron</DetronText> Machine Co., Ltd. — supplied, integrated, and supported nationwide across India
            by Axis Engineering Solutions.
          </p>

          <div style={styles.heroMetricsStrip}>
            <div style={styles.heroMetricItem}>
              <span style={styles.heroMetricLabel}>PHILOSOPHY</span>
              <span style={styles.heroMetricVal}>Precision · Practicality · Innovation</span>
            </div>
            <div style={styles.heroMetricDiv} />
            <div style={styles.heroMetricItem}>
              <span style={styles.heroMetricLabel}>QUALITY SYSTEM</span>
              <span style={styles.heroMetricVal}>ERP-Tracked &amp; ISO 230-2 Laser Verified</span>
            </div>
            <div style={styles.heroMetricDiv} />
            <div style={styles.heroMetricItem}>
              <span style={styles.heroMetricLabel}>INDIA PARTNER HUB</span>
              <span style={styles.heroMetricVal}>Chennai Stock &amp; Turnkey Integration</span>
            </div>
          </div>
        </div>
      </section>

      {/* BREADCRUMB STRIP */}
      <div style={styles.breadcrumbBar}>
        <div style={styles.container}>
          <div style={styles.breadcrumbInner}>
            <div style={styles.breadcrumbLinks}>
              <Link to="/" style={styles.breadLink}>Home</Link>
              <span style={styles.breadSep}>/</span>
              <span style={styles.breadActive}><DetronText>Discover Detron</DetronText></span>
            </div>
            <span style={styles.breadRightTag}><DetronText>DETRON MACHINE CO., LTD.</DetronText> &times; AXIS ENGINEERING</span>
          </div>
        </div>
      </div>

      {/* ─── 2. DETRON COMPANY PROFILE ("BEYOND EXPECTATION") ─── */}
      <section style={styles.sectionWhite}>
        <div style={styles.container}>
          <div className="detron-split-2" style={styles.profileSplit}>
            <div style={styles.profileLeftCol}>
              <div style={styles.eyebrow}>COMPANY PROFILE &middot; BEYOND EXPECTATION</div>
              <h2 style={styles.sectionTitle}>
                <DetronText>Who Is Detron</DetronText> &mdash; Built for Continuous Machining Precision
              </h2>
              <p style={styles.leadPara}>
                Founded on the core principles of <strong>Precision, Practicality, and Innovation</strong>,{' '}
                <DetronText>Detron</DetronText> Machine Co., Ltd. has established itself as one of the world&apos;s foremost specialist
                manufacturers of CNC rotary tables, 5-axis tilting rotary systems, Direct Drive Motor (DDM)
                tables, and automatic pallet changers.
              </p>
              <p style={styles.bodyPara}>
                Operating out of Taichung&apos;s renowned precision machine tool cluster, <DetronText>Detron</DetronText> brings together
                an international R&amp;D team dedicated solely to holding micron-level accuracy and dynamic torque
                rigidity across vertical machining centers, horizontal mills, and multi-tasking CNC cells.
              </p>
              <p style={styles.bodyPara}>
                In India, <strong>Axis Engineering Solutions</strong> serves as the <DetronText>Authorized Detron Dealer</DetronText>—connecting{' '}
                <DetronText>Detron</DetronText>&apos;s proprietary rotary hardware directly with Indian Tier-1 automotive, aerospace, medical,
                die-mould, and industrial OEM builders alongside ready stock, fixture integration, and local service.
              </p>

              <div style={styles.brandQuoteBox}>
                <img
                  src="/logo_axis/logo_detron.jpg.png"
                  alt="Detron Logo"
                  style={styles.brandQuoteLogo}
                />
                <div style={styles.brandQuoteText}>
                  <strong>&ldquo;Beyond Expectation&rdquo;</strong> &mdash; Delivering rotary accuracy and
                  service life that outlast conventional indexing heads across 24/7 factory shifts.
                </div>
              </div>
            </div>

            <div style={styles.pillarsCol}>
              {CORE_PILLARS.map((pillar) => (
                <div key={pillar.title} className="detron-card-hover" style={styles.pillarCard}>
                  <div style={styles.pillarIconWrap}>
                    <DetronSvgIcon name={pillar.icon} size={20} color="#E30613" />
                  </div>
                  <div>
                    <h3 style={styles.pillarTitle}>{pillar.title}</h3>
                    <p style={styles.pillarDesc}>{pillar.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── 3. GLOBAL QUALITY & NETWORKED TRUST (GLOBE + ENGINEERS VECTOR SECTION) ─── */}
      <section style={styles.globeSection}>
        <div style={styles.container}>
          <div className="detron-split-2" style={styles.globeGrid}>
            {/* Left Rounded/Layered Narrative Panel */}
            <div style={styles.globeTextCard}>
              <div style={styles.eyebrow}>MANUFACTURING &amp; QUALITY SYSTEM</div>
              <h2 style={styles.globeTitle}>
                <span style={{ color: '#E30613' }}>Engineered for Excellence</span>
                <br />
                Trusted Worldwide
              </h2>
              <p style={styles.globePara}>
                Every <DetronText>Detron</DetronText> rotary table is designed and precision-manufactured in Taichung under strict
                vertical process ownership.
              </p>
              <p style={styles.globePara}>
                To safeguard consistency at scale, production runs under a <strong>fully integrated ERP
                management system</strong> standardizing every operation&mdash;from raw material planning and
                precision CNC machining to clean assembly, metrology inspection, and pre-dispatch testing.
              </p>
              <p style={styles.globePara}>
                Every finished table undergoes rigorous <strong>Zeiss CMM dimensional audits</strong> and
                <strong> Renishaw / Heidenhain laser calibration</strong> before shipment, delivering the
                structural rigidity and repeatability demanded by leading global and Indian OEM machine tool builders.
              </p>
              <div style={styles.globeSectorTags}>
                {['Automotive', 'Aerospace', 'Medical', 'Semiconductor', '3C & Die-Mould'].map((sector) => (
                  <span key={sector} style={styles.globeSectorPill}>{sector}</span>
                ))}
              </div>
            </div>

            {/* Right Clean Connected Globe & Engineers SVG Scene */}
            <div style={styles.globeIllustrationWrap}>
              <GlobalNetworkIllustration />
            </div>
          </div>
        </div>
      </section>

      {/* ─── 4. ENGINEERING CAPABILITIES & STATS BAND ─── */}
      <section style={styles.sectionWhite}>
        <div style={styles.container}>
          <div style={styles.sectionHeaderCenter}>
            <div style={styles.eyebrow}>R&amp;D, PATENTS &amp; METROLOGY</div>
            <h2 style={styles.sectionTitleCenter}><DetronText>Why Detron Stands Apart on the Shop Floor</DetronText></h2>
            <p style={styles.sectionSubCenter}>
              Exclusive mechanical patents paired with strict quality verification and Axis Engineering&apos;s
              pan-India installation expertise.
            </p>
          </div>

          <div className="detron-grid-4" style={styles.fourColGrid}>
            {QUALITY_STANDARDS.map((item) => (
              <div key={item.num} className="detron-card-hover" style={styles.qualityCard}>
                <div style={styles.qualityTopRow}>
                  <span style={styles.qualityNum}>{item.num}</span>
                  <div style={styles.qualityIconBox}>
                    <DetronSvgIcon name={item.icon} size={18} color="#E30613" />
                  </div>
                </div>
                <h3 style={styles.qualityTitle}>{item.title}</h3>
                <p style={styles.pillarDesc}><DetronText>{item.desc}</DetronText></p>
              </div>
            ))}
          </div>

          <div className="detron-grid-4" style={styles.statsBand}>
            {DETRON_STATS.map((st, idx) => (
              <div
                key={st.label}
                style={{
                  ...styles.statCell,
                  borderRight: idx < DETRON_STATS.length - 1 ? '1px solid rgba(255,255,255,0.12)' : 'none'
                }}
              >
                <div style={styles.statVal}>{st.value}</div>
                <div style={styles.statLabel}>{st.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 5. COMPACT BOTTOM PRODUCT SERIES BOXES ─── */}
      <section style={styles.productBoxesSection}>
        <div style={styles.container}>
          <div style={styles.sectionHeaderCenter}>
            <div style={styles.eyebrow}><DetronText>DETRON PRODUCT LINEUP</DetronText></div>
            <h2 style={styles.sectionTitleCenter}><DetronText>Explore Detron Series by Category</DetronText></h2>
            <p style={styles.sectionSubCenter}>
              Select any <DetronText>Detron</DetronText> product family below to inspect full dimensions, drive specs, and CNC models.
            </p>
          </div>

          <div style={styles.compactGrid}>
            {PRODUCT_BOXES.map((box) => (
              <div
                key={box.id}
                onClick={() => navigate(`/products/detron/${box.id}`)}
                className="detron-product-box"
                style={styles.compactCard}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') navigate(`/products/detron/${box.id}`);
                }}
              >
                <div style={styles.compactTopBar}>
                  <span style={styles.compactNumBadge}>{box.num}</span>
                  <span style={styles.compactArrowHint}>
                    <DetronSvgIcon name="arrowRight" size={14} color="#64748b" />
                  </span>
                </div>

                <div style={styles.compactImgWrap}>
                  <img
                    src={box.img}
                    alt={box.title}
                    className="detron-box-img"
                    style={styles.compactImg}
                    loading="lazy"
                    onError={(e) => { e.target.src = '/images/detron.jpeg'; }}
                  />
                </div>

                <div style={styles.compactBody}>
                  <h3 style={styles.compactTitle}>{box.title}</h3>
                  <p style={styles.compactSpec}>{box.spec}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 6. BOTTOM SPLIT PANEL ─── */}
      <section style={styles.splitPanelSection}>
        <div style={styles.splitLeft}>
          <img
            src="/images/detron.jpeg"
            alt="Advanced Application Technology"
            style={styles.splitBgImg}
          />
          <div style={styles.splitLeftOverlay} />
          <div style={styles.splitLeftInner}>
            <h3 style={styles.splitLeftTitle}>
              Advanced Application<br />Technology
            </h3>
            <p style={styles.splitLeftDesc}>
              State-of-the-art 4th &amp; 5th axis rotary table integration engineered for precision aerospace,
              automotive, medical, and die-mould machining across India.
            </p>
            <div style={styles.splitChecklist}>
              {[
                'Dual-Lead Worm & Backlash Roller Cam Drives',
                'Full FANUC, Mitsubishi, Siemens & Heidenhain Support',
                'High Clamping Torque & Sub-Second Indexing Speeds'
              ].map((line) => (
                <div key={line} style={styles.splitCheckRow}>
                  <DetronSvgIcon name="check" size={16} color="#E30613" />
                  <span>{line}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={styles.splitRight}>
          <div style={styles.splitWatermark}>AXIS ENGINEERING</div>
          <div style={styles.splitRightInner}>
            <h3 style={styles.splitRightTitle}>We Follow Best Practices</h3>
            <ul style={styles.bpList}>
              {BEST_PRACTICES.map((item) => (
                <li key={item.label} style={styles.bpRow}>
                  <DetronSvgIcon name={item.icon} size={17} color="#E30613" />
                  <span>{item.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

const styles = {
  root: {
    backgroundColor: 'transparent',
    minHeight: '100vh',
    fontFamily: "var(--font-sans, 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif)",
    color: '#0f172a',
    overflowX: 'hidden'
  },
  container: {
    maxWidth: '1240px',
    margin: '0 auto',
    padding: '0 24px',
    boxSizing: 'border-box'
  },
  heroBanner: {
    position: 'relative',
    backgroundColor: '#08090c',
    padding: '62px 24px 58px',
    textAlign: 'center',
    overflow: 'hidden',
    color: '#ffffff'
  },
  heroBackdrop: {
    position: 'absolute',
    inset: 0,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    opacity: 0.62
  },
  heroScrim: {
    position: 'absolute',
    inset: 0,
    backgroundImage:
      'radial-gradient(ellipse 46% 62% at 73% 8%, rgba(195, 18, 32, 0.42) 0%, rgba(118, 10, 20, 0.22) 44%, transparent 76%), radial-gradient(ellipse 44% 55% at 12% 92%, rgba(155, 14, 26, 0.34) 0%, rgba(85, 8, 15, 0.16) 46%, transparent 76%), linear-gradient(180deg, rgba(8, 9, 12, 0.48) 0%, rgba(8, 9, 12, 0.66) 100%)',
    zIndex: 1
  },
  heroInner: {
    position: 'relative',
    zIndex: 2,
    maxWidth: '1080px',
    margin: '0 auto'
  },
  heroPill: {
    display: 'inline-block',
    backgroundColor: 'rgba(8, 9, 12, 0.6)',
    color: '#ffffff',
    border: '1px solid rgba(255, 255, 255, 0.22)',
    fontSize: '11px',
    fontWeight: '800',
    letterSpacing: '1.5px',
    padding: '6px 16px',
    borderRadius: '999px',
    marginBottom: '16px',
    textTransform: 'uppercase'
  },
  heroTitleRow: {
    marginBottom: '14px'
  },
  heroTitle: {
    fontSize: 'clamp(32px, 4.6vw, 48px)',
    fontWeight: '900',
    color: '#ffffff',
    margin: 0,
    letterSpacing: '-0.02em',
    textShadow: '0 2px 10px rgba(0,0,0,0.5)'
  },
  heroSubtitle: {
    fontSize: '16px',
    color: '#e2e8f0',
    maxWidth: '760px',
    margin: '0 auto 28px',
    lineHeight: '1.65'
  },
  heroMetricsStrip: {
    display: 'inline-flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '20px',
    padding: '14px 24px',
    borderRadius: '14px',
    backgroundColor: 'rgba(8, 9, 12, 0.64)',
    border: '1px solid rgba(255, 255, 255, 0.16)'
  },
  heroMetricItem: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    textAlign: 'left'
  },
  heroMetricLabel: {
    fontSize: '10px',
    fontWeight: '800',
    letterSpacing: '0.1em',
    color: '#f87171',
    marginBottom: '2px'
  },
  heroMetricVal: {
    fontSize: '13.5px',
    fontWeight: '600',
    color: '#f8fafc'
  },
  heroMetricDiv: {
    width: '1px',
    height: '28px',
    backgroundColor: 'rgba(255,255,255,0.16)'
  },
  breadcrumbBar: {
    backgroundColor: '#ffffff',
    borderBottom: '1px solid #e2e8f0',
    padding: '13px 0'
  },
  breadcrumbInner: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '10px'
  },
  breadcrumbLinks: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '13.5px'
  },
  breadLink: {
    color: '#64748b',
    textDecoration: 'none',
    fontWeight: '500'
  },
  breadSep: {
    color: '#cbd5e1'
  },
  breadActive: {
    color: '#0f172a',
    fontWeight: '700'
  },
  breadRightTag: {
    fontSize: '11px',
    fontWeight: '800',
    letterSpacing: '0.09em',
    color: '#475569'
  },
  sectionWhite: {
    backgroundColor: 'rgba(255, 255, 255, 0.56)',
    padding: '64px 0',
    borderBottom: '1px solid #e2e8f0'
  },
  eyebrow: {
    fontSize: '11.5px',
    fontWeight: '800',
    letterSpacing: '0.11em',
    color: '#E30613',
    marginBottom: '8px',
    textTransform: 'uppercase'
  },
  profileSplit: {
    display: 'grid',
    gridTemplateColumns: '1.1fr 0.9fr',
    gap: '40px',
    alignItems: 'start'
  },
  profileLeftCol: {
    display: 'flex',
    flexDirection: 'column',
    textAlign: 'left'
  },
  sectionTitle: {
    fontSize: 'clamp(24px, 3vw, 34px)',
    fontWeight: '800',
    color: '#0f172a',
    margin: '0 0 16px',
    lineHeight: 1.2,
    letterSpacing: '-0.02em'
  },
  leadPara: {
    fontSize: '16px',
    lineHeight: 1.65,
    color: '#1e293b',
    fontWeight: '500',
    margin: '0 0 14px'
  },
  bodyPara: {
    fontSize: '14.5px',
    lineHeight: 1.7,
    color: '#475569',
    margin: '0 0 14px'
  },
  brandQuoteBox: {
    marginTop: '10px',
    padding: '16px 20px',
    backgroundColor: '#f8fafc',
    border: '1px solid #e2e8f0',
    borderLeft: '4px solid #E30613',
    borderRadius: '0 12px 12px 0',
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    flexWrap: 'wrap'
  },
  brandQuoteLogo: {
    height: '26px',
    width: 'auto',
    objectFit: 'contain'
  },
  brandQuoteText: {
    fontSize: '13.5px',
    lineHeight: 1.55,
    color: '#334155',
    flex: '1 1 220px'
  },
  pillarsCol: {
    display: 'flex',
    flexDirection: 'column',
    gap: '14px'
  },
  pillarCard: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '14px',
    padding: '18px 20px',
    backgroundColor: '#f8fafc',
    border: '1.5px solid #e2e8f0',
    borderRadius: '14px',
    textAlign: 'left'
  },
  pillarIconWrap: {
    width: '40px',
    height: '40px',
    borderRadius: '10px',
    backgroundColor: '#ffffff',
    border: '1px solid #e2e8f0',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0
  },
  pillarTitle: {
    fontSize: '16px',
    fontWeight: '700',
    color: '#0f172a',
    margin: '0 0 4px'
  },
  pillarDesc: {
    fontSize: '13.5px',
    lineHeight: 1.6,
    color: '#475569',
    margin: 0
  },

  /* SECTION 3: GLOBE + ENGINEERS TRUST SECTION */
  globeSection: {
    background: 'rgba(248, 250, 252, 0.48)',
    padding: '64px 0',
    borderBottom: '1px solid #e2e8f0'
  },
  globeGrid: {
    display: 'grid',
    gridTemplateColumns: '1.05fr 0.95fr',
    gap: '36px',
    alignItems: 'center'
  },
  globeTextCard: {
    backgroundColor: '#ffffff',
    border: '1.5px solid #e2e8f0',
    borderRadius: '20px',
    padding: '32px',
    textAlign: 'left',
    boxShadow: '0 10px 28px rgba(15, 23, 42, 0.04)'
  },
  globeTitle: {
    fontSize: 'clamp(24px, 3vw, 32px)',
    fontWeight: '800',
    color: '#0f172a',
    margin: '0 0 16px',
    lineHeight: 1.2
  },
  globePara: {
    fontSize: '14.5px',
    lineHeight: 1.68,
    color: '#475569',
    margin: '0 0 12px'
  },
  globeSectorTags: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px',
    marginTop: '18px'
  },
  globeSectorPill: {
    padding: '5px 12px',
    borderRadius: '999px',
    backgroundColor: '#f8fafc',
    border: '1px solid #cbd5e1',
    fontSize: '12px',
    fontWeight: '700',
    color: '#0f172a'
  },
  globeIllustrationWrap: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '8px'
  },

  /* SECTION 4: QUALITY STANDARDS & STATS */
  sectionHeaderCenter: {
    textAlign: 'center',
    maxWidth: '700px',
    margin: '0 auto 38px'
  },
  sectionTitleCenter: {
    fontSize: 'clamp(24px, 3vw, 32px)',
    fontWeight: '800',
    color: '#0f172a',
    margin: '0 0 10px',
    letterSpacing: '-0.02em'
  },
  sectionSubCenter: {
    fontSize: '15px',
    lineHeight: 1.6,
    color: '#475569',
    margin: 0
  },
  fourColGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: '18px'
  },
  qualityCard: {
    backgroundColor: '#f8fafc',
    border: '1.5px solid #e2e8f0',
    borderRadius: '14px',
    padding: '22px',
    textAlign: 'left'
  },
  qualityTopRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '12px'
  },
  qualityNum: {
    fontSize: '22px',
    fontWeight: '800',
    color: '#cbd5e1',
    fontVariantNumeric: 'tabular-nums'
  },
  qualityIconBox: {
    width: '36px',
    height: '36px',
    borderRadius: '9px',
    backgroundColor: '#ffffff',
    border: '1px solid #e2e8f0',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  qualityTitle: {
    fontSize: '16px',
    fontWeight: '700',
    color: '#0f172a',
    margin: '0 0 8px'
  },
  statsBand: {
    marginTop: '28px',
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    backgroundColor: '#08090c',
    backgroundImage:
      'radial-gradient(ellipse 46% 80% at 85% 20%, rgba(195, 18, 32, 0.32) 0%, transparent 70%)',
    borderRadius: '16px',
    overflow: 'hidden'
  },
  statCell: {
    padding: '24px 18px',
    textAlign: 'center'
  },
  statVal: {
    fontSize: 'clamp(20px, 2.2vw, 28px)',
    fontWeight: '800',
    color: '#ffffff',
    fontVariantNumeric: 'tabular-nums',
    marginBottom: '4px'
  },
  statLabel: {
    fontSize: '11px',
    fontWeight: '700',
    letterSpacing: '0.09em',
    color: '#cbd5e1'
  },

  /* SECTION 5: COMPACT PRODUCT SERIES BOXES AT BOTTOM */
  productBoxesSection: {
    backgroundColor: 'rgba(248, 250, 252, 0.46)',
    padding: '64px 0 72px',
    borderBottom: '1px solid #e2e8f0'
  },
  compactGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '18px'
  },
  compactCard: {
    backgroundColor: '#ffffff',
    border: '1.5px solid #e2e8f0',
    borderRadius: '14px',
    padding: '16px',
    cursor: 'pointer',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    textAlign: 'left',
    boxShadow: '0 4px 14px rgba(15, 23, 42, 0.04)'
  },
  compactTopBar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  compactNumBadge: {
    fontSize: '11px',
    fontWeight: '800',
    color: '#E30613',
    backgroundColor: '#fef2f2',
    border: '1px solid #fecaca',
    padding: '3px 8px',
    borderRadius: '999px',
    fontVariantNumeric: 'tabular-nums'
  },
  compactArrowHint: {
    display: 'inline-flex',
    alignItems: 'center'
  },
  compactImgWrap: {
    height: '116px',
    backgroundColor: '#f8fafc',
    border: '1px solid #f1f5f9',
    borderRadius: '10px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '10px',
    overflow: 'hidden'
  },
  compactImg: {
    maxWidth: '100%',
    maxHeight: '96px',
    objectFit: 'contain',
    transition: 'transform 0.25s ease'
  },
  compactBody: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px'
  },
  compactTitle: {
    fontSize: '15.5px',
    fontWeight: '800',
    color: '#0f172a',
    margin: 0
  },
  compactSpec: {
    fontSize: '12.5px',
    color: '#64748b',
    margin: 0,
    fontVariantNumeric: 'tabular-nums'
  },

  /* SECTION 6: BOTTOM SPLIT PANEL */
  splitPanelSection: {
    display: 'flex',
    flexWrap: 'wrap',
    width: '100%',
    minHeight: '280px',
    borderTop: '1px solid #e2e8f0'
  },
  splitLeft: {
    position: 'relative',
    flex: '1 1 500px',
    minHeight: '280px',
    overflow: 'hidden',
    backgroundColor: '#08090c'
  },
  splitBgImg: {
    position: 'absolute',
    inset: 0,
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    opacity: 0.62
  },
  splitLeftOverlay: {
    position: 'absolute',
    inset: 0,
    backgroundImage:
      'radial-gradient(ellipse 46% 62% at 78% 12%, rgba(195, 18, 32, 0.36) 0%, rgba(118, 10, 20, 0.18) 45%, transparent 76%), linear-gradient(90deg, rgba(8, 9, 12, 0.84) 0%, rgba(8, 9, 12, 0.45) 100%)'
  },
  splitLeftInner: {
    position: 'relative',
    zIndex: 5,
    padding: '40px 48px',
    textAlign: 'left',
    color: '#ffffff'
  },
  splitLeftTitle: {
    fontSize: '26px',
    fontWeight: '900',
    margin: '0 0 12px 0',
    lineHeight: 1.25,
    textShadow: '0 2px 8px rgba(0,0,0,0.8)'
  },
  splitLeftDesc: {
    fontSize: '14px',
    color: '#cbd5e1',
    lineHeight: 1.6,
    margin: '0 0 20px 0',
    maxWidth: '480px'
  },
  splitChecklist: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px'
  },
  splitCheckRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    fontSize: '13px',
    fontWeight: '700',
    color: '#ffffff'
  },
  splitRight: {
    position: 'relative',
    flex: '1 1 450px',
    minHeight: '280px',
    backgroundColor: '#08090c',
    backgroundImage:
      'radial-gradient(ellipse 50% 64% at 85% 15%, rgba(195, 18, 32, 0.34) 0%, rgba(118, 10, 20, 0.16) 45%, transparent 76%), linear-gradient(135deg, #0d0e12 0%, #07080b 65%)',
    display: 'flex',
    alignItems: 'center',
    overflow: 'hidden',
    padding: '40px 48px',
    borderLeft: '1px solid rgba(255,255,255,0.08)'
  },
  splitWatermark: {
    position: 'absolute',
    right: '-20px',
    top: '50%',
    transform: 'translateY(-50%)',
    fontSize: '72px',
    fontWeight: '900',
    color: 'rgba(255,255,255,0.06)',
    whiteSpace: 'nowrap',
    letterSpacing: '2px',
    pointerEvents: 'none'
  },
  splitRightInner: {
    position: 'relative',
    zIndex: 5,
    textAlign: 'left',
    color: '#ffffff'
  },
  splitRightTitle: {
    fontSize: '24px',
    fontWeight: '900',
    margin: '0 0 20px 0',
    letterSpacing: '0.5px'
  },
  bpList: {
    listStyle: 'none',
    margin: 0,
    padding: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '14px'
  },
  bpRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    fontSize: '14px',
    fontWeight: '700',
    color: '#e2e8f0'
  }
};
