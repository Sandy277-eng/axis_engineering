import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../Header';
import Footer from '../Footer/Footer';
import DetronText from '../components/DetronText';

export const IMTEX_2027_POSTER = '/images/exhibitions/2027-01-21_to_2027-01-27_IMTEX_2027.jpg';

const SvgIcon = ({ name, size = 18, color = 'currentColor', strokeWidth = 2, style = {} }) => {
  const icons = {
    calendar: (
      <>
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </>
    ),
    mapPin: (
      <>
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </>
    ),
    building: (
      <>
        <path d="M3 21h18" />
        <path d="M5 21V7l8-4v18" />
        <path d="M19 21V11l-6-4" />
        <line x1="9" y1="9" x2="9" y2="9.01" />
        <line x1="9" y1="13" x2="9" y2="13.01" />
        <line x1="9" y1="17" x2="9" y2="17.01" />
      </>
    ),
    rotary: (
      <>
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="3" />
        <line x1="12" y1="3" x2="12" y2="9" />
        <line x1="12" y1="15" x2="12" y2="21" />
      </>
    ),
    layers: (
      <>
        <polygon points="12 2 2 7 12 12 22 7 12 2" />
        <polyline points="2 12 12 17 22 12" />
        <polyline points="2 17 12 22 22 17" />
      </>
    ),
    cpu: (
      <>
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <rect x="9" y="9" width="6" height="6" />
        <line x1="9" y1="1" x2="9" y2="4" /><line x1="15" y1="1" x2="15" y2="4" />
        <line x1="9" y1="20" x2="9" y2="23" /><line x1="15" y1="20" x2="15" y2="23" />
        <line x1="20" y1="9" x2="23" y2="9" /><line x1="20" y1="14" x2="23" y2="14" />
        <line x1="1" y1="9" x2="4" y2="9" /><line x1="1" y1="14" x2="4" y2="14" />
      </>
    ),
    wrench: (
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
    ),
    mail: (
      <>
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </>
    ),
    phone: (
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    ),
    globe: (
      <>
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </>
    ),
    arrowRight: (
      <>
        <line x1="5" y1="12" x2="19" y2="12" />
        <polyline points="12 5 19 12 12 19" />
      </>
    ),
    maximize: (
      <>
        <polyline points="15 3 21 3 21 9" />
        <polyline points="9 21 3 21 3 15" />
        <line x1="21" y1="3" x2="14" y2="10" />
        <line x1="3" y1="21" x2="10" y2="14" />
      </>
    ),
    close: (
      <>
        <line x1="18" y1="6" x2="6" y2="18" />
        <line x1="6" y1="6" x2="18" y2="18" />
      </>
    )
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ display: 'inline-block', verticalAlign: 'middle', flexShrink: 0, ...style }}
    >
      {icons[name] || null}
    </svg>
  );
};

const SHOWCASE_PILLARS = [
  {
    icon: 'rotary',
    badge: '4-AXIS SOLUTIONS',
    title: '4-Axis CNC Rotary Tables',
    desc: 'High-rigidity dual-lead worm gear and hydraulic/pneumatic clamping rotary tables engineered for heavy roughing, indexing accuracy, and multi-face VMC/HMC operations.',
    link: '/products/detron/4-axis',
    linkLabel: 'Explore 4-Axis Series'
  },
  {
    icon: 'layers',
    badge: '5-AXIS PRECISION',
    title: '5-Axis Tilting Rotary Tables',
    desc: 'Simultaneous 5-axis trunnion and tilting rotary systems designed for complex aerospace, medical, defence, and die-mould geometries with tight positional repeatability.',
    link: '/products/detron/5-axis',
    linkLabel: 'Explore 5-Axis Series'
  },
  {
    icon: 'cpu',
    badge: 'HIGH THROUGHPUT',
    title: 'Multi-Spindle Rotary Solutions',
    desc: 'Synchronized multi-spindle rotary tables and zero-backlash roller cam architectures built to machine multiple workpieces per cycle in mass-production lines.',
    link: '/products/detron/special-applications',
    linkLabel: 'View Multi-Spindle Systems'
  },
  {
    icon: 'wrench',
    badge: 'TURNKEY ENGINEERING',
    title: 'Customized Machining Technologies',
    desc: 'Application-specific hydraulic and pneumatic fixtures, rotary joint manifolds, tailstocks, and full CNC interfacing across FANUC, Siemens, Mitsubishi, and Heidenhain.',
    link: '/products/fixtures',
    linkLabel: 'Explore Custom Fixtures'
  }
];

const FOCUS_TOPICS = [
  'IMTEX 2027',
  'Axis Engineering Solutions',
  'Detron Machinery',
  'Machine Tools',
  '4-Axis Machining',
  '5-Axis Machining',
  'CNC Rotary Tables',
  'Multi-Spindle Solutions',
  'Precision Engineering',
  'Manufacturing Technology',
  'BIEC Bengaluru'
];

export default function ExhibitionsPage() {
  const [posterZoomOpen, setPosterZoomOpen] = useState(false);

  useEffect(() => {
    document.title = 'IMTEX 2027 Exhibition | Axis Engineering Solutions × Detron';
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (!posterZoomOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setPosterZoomOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [posterZoomOpen]);

  return (
    <div style={styles.page}>
      <Header activePage="gallery" />

      {/* HEADER SPACER */}
      <div style={{ height: '82px' }} />

      <style>{`
        .exh-card {
          transition: transform 0.24s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.24s ease, box-shadow 0.24s ease;
        }
        .exh-card:hover {
          transform: translateY(-4px);
          border-color: #E30613 !important;
          box-shadow: 0 16px 34px rgba(15, 23, 42, 0.08) !important;
        }
        .exh-poster-frame:hover .exh-poster-zoom-hint {
          opacity: 1;
        }
        .exh-primary-btn:hover {
          background-color: #c80510 !important;
          transform: translateY(-1px);
        }
        .exh-secondary-btn:hover {
          background-color: #f8fafc !important;
          border-color: #0f172a !important;
        }
        @media (max-width: 920px) {
          .exh-feature-split {
            grid-template-columns: 1fr !important;
          }
          .exh-meta-strip {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>

      {/* 1. HERO BANNER */}
      <section style={styles.heroSection}>
        <div style={styles.heroOverlay} />
        <div style={styles.heroContent}>
          <div style={styles.heroEyebrowPill}>
            <span style={styles.heroPulseDot} />
            <span>UPCOMING EXHIBITION &bull; 21&ndash;27 JANUARY 2027</span>
          </div>
          <h1 style={styles.heroTitle}>
            We&apos;re Heading to <span style={{ color: '#ff4d57' }}>IMTEX 2027</span>
          </h1>
          <p style={styles.heroSubtitle}>
            <strong>Axis Engineering Solutions &times; <DetronText>Detron</DetronText></strong> &mdash; Showcasing Advanced CNC Rotary Tables, Multi-Spindle Systems &amp; Precision Machining Technologies at BIEC, Bengaluru.
          </p>
        </div>
      </section>

      {/* 2. FLOATING EVENT METADATA STRIP */}
      <div style={styles.container}>
        <div className="exh-meta-strip" style={styles.metaStrip}>
          <div style={styles.metaCell}>
            <div style={styles.metaIconWrap}>
              <SvgIcon name="calendar" size={20} color="#E30613" />
            </div>
            <div>
              <span style={styles.metaLabel}>EXHIBITION DATES</span>
              <span style={styles.metaValue}>21&ndash;27 January 2027</span>
            </div>
          </div>

          <div style={styles.metaCell}>
            <div style={styles.metaIconWrap}>
              <SvgIcon name="mapPin" size={20} color="#E30613" />
            </div>
            <div>
              <span style={styles.metaLabel}>EXHIBITION VENUE</span>
              <span style={styles.metaValue}>BIEC, Bengaluru, India</span>
            </div>
          </div>

          <div style={{ ...styles.metaCell, borderRight: 'none' }}>
            <div style={styles.metaIconWrap}>
              <SvgIcon name="building" size={20} color="#E30613" />
            </div>
            <div>
              <span style={styles.metaLabel}>STALL &amp; HALL LOCATION</span>
              <span style={styles.metaValue}>Hall No. 04 &nbsp;|&nbsp; Booth No. C134</span>
            </div>
          </div>
        </div>
      </div>

      {/* 3. MAIN EVENT POSTER + ELABORATED BRIEF */}
      <section style={styles.mainSection}>
        <div style={styles.container}>
          <div className="exh-feature-split" style={styles.featureSplit}>
            {/* LEFT: OFFICIAL POSTER */}
            <div style={styles.posterColumn}>
              <div
                className="exh-poster-frame"
                style={styles.posterCard}
                onClick={() => setPosterZoomOpen(true)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setPosterZoomOpen(true);
                  }
                }}
                aria-label="Open IMTEX 2027 official invitation poster"
              >
                <img
                  src={IMTEX_2027_POSTER}
                  alt="Axis Engineering Solutions x Detron IMTEX 2027 — 21-27 January 2027, Hall No. 04, Booth C134, BIEC Bengaluru"
                  style={styles.posterImg}
                />
                <div className="exh-poster-zoom-hint" style={styles.posterZoomHint}>
                  <SvgIcon name="maximize" size={14} color="#ffffff" />
                  <span>View Full Poster</span>
                </div>
              </div>
              <div style={styles.posterCaptionRow}>
                <span>Official Invitation &bull; IMTEX 2027</span>
                <button
                  type="button"
                  onClick={() => setPosterZoomOpen(true)}
                  style={styles.posterExpandLink}
                >
                  Enlarge Poster
                </button>
              </div>
            </div>

            {/* RIGHT: DETAILED SHOWCASE COPY & DIRECT CONNECT */}
            <div style={styles.detailColumn}>
              <span style={styles.sectionEyebrow}>INTERNATIONAL MACHINE TOOL &amp; MANUFACTURING TECHNOLOGY EXHIBITION</span>
              <h2 style={styles.detailTitle}>
                Experience the Future of Precision Engineering with Axis Engineering Solutions &times; <DetronText>Detron</DetronText>
              </h2>

              <p style={styles.leadPara}>
                Axis Engineering Solutions, in partnership with <strong><DetronText>Detron</DetronText> Machinery Co., Ltd. (Taiwan)</strong>, is excited to showcase our next generation of high-rigidity CNC rotary tables and innovative precision engineering solutions at <strong>IMTEX 2027</strong> &mdash; India&apos;s flagship machine tool exhibition.
              </p>

              <p style={styles.bodyPara}>
                Visit us at <strong>Hall No. 04, Booth No. C134</strong> at the Bangalore International Exhibition Centre (BIEC) to explore our <strong>4-Axis &amp; 5-Axis CNC Rotary Tables</strong>, <strong>Multi-Spindle Solutions</strong>, and <strong>customized machining technologies</strong> engineered to elevate surface finish, indexing repeatability, and multi-face productivity.
              </p>

              <p style={styles.bodyPara}>
                Whether you are upgrading an existing VMC/HMC with a 4th or 5th axis rotary interface or planning a dedicated high-output multi-spindle fixture cell, our mechanical, electrical, and application engineers will be on hand throughout the 7-day showcase for one-on-one technical consultations.
              </p>

              {/* DIRECT CONNECT PANEL (SHARP VECTOR ICONS) */}
              <div style={styles.connectCard}>
                <div style={styles.connectHeader}>
                  <span style={styles.connectEyebrow}>LET&apos;S CONNECT AT IMTEX 2027</span>
                  <span style={styles.boothPill}>HALL 04 &bull; BOOTH C134</span>
                </div>

                <div style={styles.connectGrid}>
                  <a href="mailto:info@axisengineeringsolutions.in" style={styles.connectItem}>
                    <span style={styles.connectIconBox}>
                      <SvgIcon name="mail" size={16} color="#E30613" />
                    </span>
                    <div>
                      <span style={styles.connectLabel}>EMAIL</span>
                      <span style={styles.connectValue}>info@axisengineeringsolutions.in</span>
                    </div>
                  </a>

                  <div style={styles.connectItem}>
                    <span style={styles.connectIconBox}>
                      <SvgIcon name="phone" size={16} color="#E30613" />
                    </span>
                    <div>
                      <span style={styles.connectLabel}>DIRECT PHONE</span>
                      <span style={styles.connectValue}>
                        <a href="tel:+919884912280" style={styles.inlineTel}>+91 98849 12280</a>
                        {' / '}
                        <a href="tel:+919003224117" style={styles.inlineTel}>+91 90032 24117</a>
                      </span>
                    </div>
                  </div>

                  <a
                    href="https://axisengineeringsolutions.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={styles.connectItem}
                  >
                    <span style={styles.connectIconBox}>
                      <SvgIcon name="globe" size={16} color="#E30613" />
                    </span>
                    <div>
                      <span style={styles.connectLabel}>WEBSITE</span>
                      <span style={styles.connectValue}>https://axisengineeringsolutions.in/</span>
                    </div>
                  </a>
                </div>
              </div>

              <div style={styles.actionRow}>
                <Link
                  to="/contact?product=IMTEX%202027%20Booth%20Meeting"
                  className="exh-primary-btn"
                  style={styles.primaryBtn}
                >
                  <span>Schedule a Booth Consultation</span>
                  <SvgIcon name="arrowRight" size={16} color="#ffffff" style={{ marginLeft: '8px' }} />
                </Link>
                <Link
                  to="/products/detron"
                  className="exh-secondary-btn"
                  style={styles.secondaryBtn}
                >
                  <span>Explore <DetronText>Detron</DetronText> Product Range</span>
                </Link>
              </div>
            </div>
          </div>

          {/* 4. WHAT WE ARE SHOWCASING AT BOOTH C134 */}
          <div style={styles.showcaseSection}>
            <div style={styles.showcaseHeader}>
              <span style={styles.sectionEyebrow}>LIVE AT BOOTH NO. C134 &bull; HALL NO. 04</span>
              <h2 style={styles.showcaseHeading}>Featured Technologies on Display</h2>
              <p style={styles.showcaseSubtext}>
                Meet our technical integration team and discover new possibilities in rotary indexing, multi-spindle throughput, and turnkey workholding automation.
              </p>
            </div>

            <div style={styles.pillarGrid}>
              {SHOWCASE_PILLARS.map((item) => (
                <div key={item.title} className="exh-card" style={styles.pillarCard}>
                  <div style={styles.pillarTop}>
                    <div style={styles.pillarIconBox}>
                      <SvgIcon name={item.icon} size={22} color="#E30613" />
                    </div>
                    <span style={styles.pillarBadge}>{item.badge}</span>
                  </div>
                  <h3 style={styles.pillarTitle}>{item.title}</h3>
                  <p style={styles.pillarDesc}><DetronText>{item.desc}</DetronText></p>
                  <Link to={item.link} style={styles.pillarLink}>
                    <span>{item.linkLabel}</span>
                    <SvgIcon name="arrowRight" size={14} color="#E30613" style={{ marginLeft: '6px' }} />
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* 5. FOCUS AREAS & INVITATION BANNER */}
          <div style={styles.topicsBanner}>
            <div style={styles.topicsLeft}>
              <span style={styles.topicsEyebrow}>VISIT OUR BOOTH &amp; MEET OUR TEAM</span>
              <h3 style={styles.topicsTitle}>Discover New Possibilities in Precision Engineering</h3>
              <p style={styles.topicsDesc}>
                Pre-book a dedicated technical discussion with our engineers during 21&ndash;27 January 2027 at BIEC, Bengaluru to review workpiece drawings, cycle-time targets, and machine compatibility.
              </p>
              <div style={styles.topicTagRow}>
                {FOCUS_TOPICS.map((tag) => (
                  <span key={tag} style={styles.topicTag}>
                    <DetronText>{tag}</DetronText>
                  </span>
                ))}
              </div>
            </div>
            <div style={styles.topicsRight}>
              <Link
                to="/contact?product=IMTEX%202027%20Visitor%20Pass%20%26%20Meeting"
                className="exh-primary-btn"
                style={styles.primaryBtn}
              >
                <span>Book Booth Visit</span>
                <SvgIcon name="arrowRight" size={16} color="#ffffff" style={{ marginLeft: '8px' }} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FULLSCREEN POSTER LIGHTBOX */}
      {posterZoomOpen && (
        <div
          style={styles.lightboxBackdrop}
          onClick={() => setPosterZoomOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="IMTEX 2027 Official Poster Preview"
        >
          <div style={styles.lightboxContent} onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setPosterZoomOpen(false)}
              style={styles.lightboxCloseBtn}
              aria-label="Close poster preview"
            >
              <SvgIcon name="close" size={18} color="#ffffff" strokeWidth={2.4} />
            </button>
            <img
              src={IMTEX_2027_POSTER}
              alt="IMTEX 2027 Official Invitation Poster — Hall 04, Booth C134"
              style={styles.lightboxImg}
            />
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}

const styles = {
  page: {
    backgroundColor: 'transparent',
    color: '#0f172a',
    fontFamily: "var(--font-sans, 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif)",
    minHeight: '100vh',
    overflowX: 'hidden'
  },
  container: {
    maxWidth: '1220px',
    margin: '0 auto',
    padding: '0 24px',
    boxSizing: 'border-box'
  },
  heroSection: {
    position: 'relative',
    padding: '64px 24px 86px',
    backgroundImage: 'url("/images/detron.jpeg")',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    textAlign: 'center',
    color: '#ffffff'
  },
  heroOverlay: {
    position: 'absolute',
    inset: 0,
    backgroundImage:
      'radial-gradient(ellipse 48% 65% at 75% 12%, rgba(227, 6, 19, 0.34) 0%, rgba(118, 10, 20, 0.16) 46%, transparent 76%), linear-gradient(180deg, rgba(10, 14, 22, 0.84) 0%, rgba(15, 23, 42, 0.92) 100%)'
  },
  heroContent: {
    position: 'relative',
    zIndex: 2,
    maxWidth: '900px',
    margin: '0 auto'
  },
  heroEyebrowPill: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    backgroundColor: 'rgba(255, 255, 255, 0.09)',
    border: '1px solid rgba(255, 255, 255, 0.22)',
    borderRadius: '999px',
    padding: '6px 16px',
    fontSize: '11px',
    fontWeight: '800',
    letterSpacing: '0.12em',
    color: '#f1f5f9',
    marginBottom: '16px'
  },
  heroPulseDot: {
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    backgroundColor: '#E30613'
  },
  heroTitle: {
    fontSize: 'clamp(32px, 4.4vw, 48px)',
    fontWeight: '900',
    letterSpacing: '-0.03em',
    lineHeight: 1.12,
    margin: '0 0 14px 0',
    color: '#ffffff'
  },
  heroSubtitle: {
    fontSize: 'clamp(15px, 1.6vw, 18px)',
    lineHeight: 1.6,
    color: '#cbd5e1',
    maxWidth: '760px',
    margin: '0 auto'
  },
  metaStrip: {
    position: 'relative',
    zIndex: 5,
    marginTop: '-42px',
    backgroundColor: '#ffffff',
    border: '1px solid #e2e8f0',
    borderTop: '3px solid #E30613',
    borderRadius: '10px',
    boxShadow: '0 14px 36px rgba(15, 23, 42, 0.1)',
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)'
  },
  metaCell: {
    display: 'flex',
    alignItems: 'center',
    gap: '14px',
    padding: '18px 22px',
    borderRight: '1px solid #e2e8f0'
  },
  metaIconWrap: {
    width: '42px',
    height: '42px',
    borderRadius: '8px',
    backgroundColor: '#fef2f2',
    border: '1px solid #fecaca',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0
  },
  metaLabel: {
    display: 'block',
    fontSize: '10.5px',
    fontWeight: '800',
    letterSpacing: '0.09em',
    color: '#64748b',
    marginBottom: '2px'
  },
  metaValue: {
    display: 'block',
    fontSize: '15px',
    fontWeight: '800',
    color: '#0f172a',
    fontVariantNumeric: 'tabular-nums'
  },
  mainSection: {
    padding: '44px 0 84px'
  },
  featureSplit: {
    display: 'grid',
    gridTemplateColumns: 'minmax(300px, 430px) 1fr',
    gap: '34px',
    alignItems: 'start',
    backgroundColor: '#ffffff',
    border: '1px solid #e2e8f0',
    borderRadius: '12px',
    padding: '32px',
    boxShadow: '0 8px 28px rgba(15, 23, 42, 0.05)'
  },
  posterColumn: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px'
  },
  posterCard: {
    position: 'relative',
    borderRadius: '10px',
    overflow: 'hidden',
    border: '1px solid #cbd5e1',
    boxShadow: '0 10px 26px rgba(15, 23, 42, 0.1)',
    cursor: 'pointer',
    backgroundColor: '#0f172a'
  },
  posterImg: {
    width: '100%',
    height: 'auto',
    display: 'block'
  },
  posterZoomHint: {
    position: 'absolute',
    right: '12px',
    bottom: '12px',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    backgroundColor: 'rgba(15, 23, 42, 0.85)',
    color: '#ffffff',
    padding: '6px 12px',
    borderRadius: '6px',
    fontSize: '11.5px',
    fontWeight: '700',
    opacity: 0.92,
    transition: 'opacity 0.2s ease'
  },
  posterCaptionRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    fontSize: '12px',
    color: '#64748b',
    fontWeight: '600',
    padding: '0 2px'
  },
  posterExpandLink: {
    background: 'none',
    border: 'none',
    color: '#E30613',
    fontSize: '12px',
    fontWeight: '700',
    cursor: 'pointer',
    padding: 0,
    textDecoration: 'underline'
  },
  detailColumn: {
    display: 'flex',
    flexDirection: 'column'
  },
  sectionEyebrow: {
    fontSize: '11px',
    fontWeight: '800',
    letterSpacing: '0.11em',
    color: '#E30613',
    textTransform: 'uppercase',
    marginBottom: '8px',
    display: 'block'
  },
  detailTitle: {
    fontSize: 'clamp(22px, 2.5vw, 30px)',
    fontWeight: '900',
    letterSpacing: '-0.025em',
    lineHeight: 1.22,
    color: '#0f172a',
    margin: '0 0 16px 0'
  },
  leadPara: {
    fontSize: '15.5px',
    lineHeight: 1.7,
    color: '#1e293b',
    margin: '0 0 14px 0',
    fontWeight: '500'
  },
  bodyPara: {
    fontSize: '14.5px',
    lineHeight: 1.7,
    color: '#475569',
    margin: '0 0 14px 0'
  },
  connectCard: {
    backgroundColor: '#f8fafc',
    border: '1px solid #e2e8f0',
    borderRadius: '10px',
    padding: '18px 20px',
    marginTop: '8px',
    marginBottom: '22px'
  },
  connectHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '8px',
    paddingBottom: '12px',
    marginBottom: '14px',
    borderBottom: '1px solid #e2e8f0'
  },
  connectEyebrow: {
    fontSize: '11.5px',
    fontWeight: '800',
    letterSpacing: '0.09em',
    color: '#0f172a'
  },
  boothPill: {
    backgroundColor: '#0f172a',
    color: '#ffffff',
    fontSize: '11px',
    fontWeight: '800',
    letterSpacing: '0.07em',
    padding: '4px 10px',
    borderRadius: '4px'
  },
  connectGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '14px'
  },
  connectItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    textDecoration: 'none',
    color: '#0f172a'
  },
  connectIconBox: {
    width: '34px',
    height: '34px',
    borderRadius: '6px',
    backgroundColor: '#ffffff',
    border: '1px solid #e2e8f0',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0
  },
  connectLabel: {
    display: 'block',
    fontSize: '10px',
    fontWeight: '800',
    letterSpacing: '0.08em',
    color: '#64748b'
  },
  connectValue: {
    display: 'block',
    fontSize: '12.5px',
    fontWeight: '700',
    color: '#0f172a',
    wordBreak: 'break-word'
  },
  inlineTel: {
    color: '#0f172a',
    textDecoration: 'none',
    fontWeight: '700'
  },
  actionRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '12px',
    alignItems: 'center'
  },
  primaryBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    backgroundColor: '#E30613',
    color: '#ffffff',
    textDecoration: 'none',
    padding: '13px 24px',
    borderRadius: '6px',
    fontSize: '13.5px',
    fontWeight: '800',
    letterSpacing: '0.03em',
    boxShadow: '0 6px 16px rgba(227, 6, 19, 0.25)',
    transition: 'all 0.2s ease'
  },
  secondaryBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    color: '#0f172a',
    textDecoration: 'none',
    padding: '13px 22px',
    borderRadius: '6px',
    fontSize: '13.5px',
    fontWeight: '700',
    border: '1.5px solid #cbd5e1',
    transition: 'all 0.2s ease'
  },
  showcaseSection: {
    marginTop: '48px'
  },
  showcaseHeader: {
    textAlign: 'center',
    maxWidth: '760px',
    margin: '0 auto 30px'
  },
  showcaseHeading: {
    fontSize: 'clamp(24px, 3vw, 32px)',
    fontWeight: '900',
    color: '#0f172a',
    letterSpacing: '-0.025em',
    margin: '0 0 10px 0'
  },
  showcaseSubtext: {
    fontSize: '15px',
    lineHeight: 1.65,
    color: '#475569',
    margin: 0
  },
  pillarGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(255px, 1fr))',
    gap: '20px'
  },
  pillarCard: {
    backgroundColor: '#ffffff',
    border: '1px solid #e2e8f0',
    borderTop: '3px solid #0f172a',
    borderRadius: '10px',
    padding: '24px',
    display: 'flex',
    flexDirection: 'column',
    boxShadow: '0 4px 16px rgba(15, 23, 42, 0.04)'
  },
  pillarTop: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '16px'
  },
  pillarIconBox: {
    width: '44px',
    height: '44px',
    borderRadius: '8px',
    backgroundColor: '#fef2f2',
    border: '1px solid #fecaca',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  pillarBadge: {
    fontSize: '10px',
    fontWeight: '800',
    letterSpacing: '0.09em',
    color: '#475569',
    backgroundColor: '#f1f5f9',
    padding: '4px 9px',
    borderRadius: '4px'
  },
  pillarTitle: {
    fontSize: '17px',
    fontWeight: '800',
    color: '#0f172a',
    margin: '0 0 10px 0',
    lineHeight: 1.3
  },
  pillarDesc: {
    fontSize: '13.5px',
    lineHeight: 1.65,
    color: '#475569',
    margin: '0 0 18px 0',
    flexGrow: 1
  },
  pillarLink: {
    display: 'inline-flex',
    alignItems: 'center',
    fontSize: '13px',
    fontWeight: '800',
    color: '#E30613',
    textDecoration: 'none'
  },
  topicsBanner: {
    marginTop: '44px',
    backgroundColor: '#0f172a',
    borderRadius: '12px',
    padding: '36px 34px',
    color: '#ffffff',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '24px',
    boxShadow: '0 18px 40px rgba(15, 23, 42, 0.16)'
  },
  topicsLeft: {
    maxWidth: '780px'
  },
  topicsEyebrow: {
    display: 'block',
    fontSize: '11px',
    fontWeight: '800',
    letterSpacing: '0.12em',
    color: '#ff4d57',
    marginBottom: '6px'
  },
  topicsTitle: {
    fontSize: 'clamp(20px, 2.4vw, 26px)',
    fontWeight: '800',
    margin: '0 0 8px 0',
    color: '#ffffff'
  },
  topicsDesc: {
    fontSize: '14px',
    lineHeight: 1.65,
    color: '#cbd5e1',
    margin: '0 0 16px 0'
  },
  topicTagRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px'
  },
  topicTag: {
    fontSize: '11px',
    fontWeight: '700',
    color: '#e2e8f0',
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    border: '1px solid rgba(255, 255, 255, 0.16)',
    padding: '4px 10px',
    borderRadius: '999px'
  },
  topicsRight: {
    flexShrink: 0
  },
  lightboxBackdrop: {
    position: 'fixed',
    inset: 0,
    zIndex: 99999,
    backgroundColor: 'rgba(8, 12, 20, 0.85)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '20px'
  },
  lightboxContent: {
    position: 'relative',
    maxWidth: '740px',
    width: '100%',
    maxHeight: '90vh',
    display: 'flex',
    justifyContent: 'center'
  },
  lightboxImg: {
    maxWidth: '100%',
    maxHeight: '88vh',
    objectFit: 'contain',
    borderRadius: '8px',
    boxShadow: '0 24px 60px rgba(0, 0, 0, 0.45)'
  },
  lightboxCloseBtn: {
    position: 'absolute',
    top: '-14px',
    right: '-14px',
    width: '36px',
    height: '36px',
    borderRadius: '50%',
    border: '1px solid rgba(255, 255, 255, 0.25)',
    backgroundColor: '#E30613',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    boxShadow: '0 4px 14px rgba(0, 0, 0, 0.35)'
  }
};
