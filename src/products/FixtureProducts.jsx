import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import Header from '../Header';
import Footer from '../Footer/Footer';
import DetronText from '../components/DetronText';

// Crisp inline vector SVG icons — zero emojis
function FixtureSvgIcon({ name, size = 20, color = '#E30613', strokeWidth = 2, style = {} }) {
  const icons = {
    industry: (
      <>
        <path d="M2 20h20" />
        <path d="M4 20V9l5 3V9l5 3V5l6 4v11" />
      </>
    ),
    gear: (
      <>
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
      </>
    ),
    sensor: (
      <>
        <path d="M5 12.55a11 11 0 0 1 14.08 0" />
        <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
        <line x1="12" y1="20" x2="12.01" y2="20" />
        <path d="M1.42 9a16 16 0 0 1 21.16 0" />
      </>
    ),
    shield: (
      <>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <polyline points="9 12 11 14 15 10" />
      </>
    ),
    wrench: (
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
    ),
    pallet: (
      <>
        <rect x="3" y="4" width="8" height="7" rx="1" />
        <rect x="13" y="4" width="8" height="7" rx="1" />
        <rect x="3" y="13" width="8" height="7" rx="1" />
        <rect x="13" y="13" width="8" height="7" rx="1" />
      </>
    ),
    check: (
      <polyline points="20 6 9 17 4 12" />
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
    clock: (
      <>
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </>
    ),
    zoomIn: (
      <>
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
        <line x1="11" y1="8" x2="11" y2="14" />
        <line x1="8" y1="11" x2="14" y2="11" />
      </>
    ),
    chevronLeft: <polyline points="15 18 9 12 15 6" />,
    chevronRight: <polyline points="9 18 15 12 9 6" />,
    close: (
      <>
        <line x1="18" y1="6" x2="6" y2="18" />
        <line x1="6" y1="6" x2="18" y2="18" />
      </>
    ),
    arrowRight: (
      <>
        <line x1="5" y1="12" x2="19" y2="12" />
        <polyline points="12 5 19 12 12 19" />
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
}

const FIXTURE_MODELS = [
  {
    id: '01',
    img: '/images/products_fixture/fixture1.jpg',
    title: 'Multi-Face Tombstone Hydraulic Fixture',
    tag: 'HMC / 4-AXIS WORKHOLDING',
    desc: 'Rigid multi-station hydraulic workholding tower engineered for simultaneous multi-part clamping with high repeatability and minimal pallet change idle time.'
  },
  {
    id: '02',
    img: '/images/products_fixture/fixture2.jpg',
    title: 'Dual-Component Precision VMC Fixture',
    tag: 'HYDRAULIC CLAMPING',
    desc: 'Compact twin-station prismatic fixture featuring balanced hydraulic work supports, chip-shedding geometry, and hardened locators for high-volume VMC runs.'
  },
  {
    id: '03',
    img: '/images/products_fixture/fixture3.jpg',
    title: 'Rotary-Integrated Multi-Axis Fixture Assembly',
    tag: 'TURNKEY INTEGRATION',
    desc: 'Custom fixture assembly mounted directly onto a Detron CNC rotary table with integrated hydraulic rotary joint routing for cable-free 360-degree indexing.'
  },
  {
    id: '04',
    img: '/images/products_fixture/fixture4.jpg',
    title: 'Dual-Spindle 5-Axis Tilting Trunnion Setup',
    tag: 'MULTI-SPINDLE VMC',
    desc: 'Synchronized dual rotary chuck fixture mounted on a Detron tilting cradle inside a multi-spindle machining center for simultaneous 5-face finishing.'
  },
  {
    id: '05',
    img: '/images/products_fixture/fixture5.jpg',
    title: '4-Station Hydraulic Swing-Clamp Bridge Fixture',
    tag: 'BRIDGE PLATE SYSTEM',
    desc: 'Heavy-duty black-oxide bridge plate equipped with four hydraulic swing-clamp stations supported between a Detron rotary table and precision tailstock.'
  },
  {
    id: '06',
    img: '/images/products_fixture/fixture6.jpg',
    title: 'Gearbox Housing 5-Axis Trunnion Cradle',
    tag: 'AUTOMOTIVE POWERTRAIN',
    desc: 'Low-profile cradle fixture engineered for complex aluminum transmission housings, allowing full multi-face spindle clearance and zero interference.'
  },
  {
    id: '07',
    img: '/images/products_fixture/fixture7.jpg',
    title: 'Powertrain Casting Hydraulic Rotary Fixture',
    tag: 'PRESSURE-MONITORED',
    desc: 'Precision-bored sub-plate fixture with integrated hydraulic pressure gauge, multi-clamp sequencing, and datum confirmation for heavy crankcase machining.'
  }
];

const SMART_FEATURES = [
  {
    icon: 'shield',
    title: 'Part-Seating Confirmation',
    desc: 'Pneumatic air-gap and hydraulic pressure verification confirm flush datum contact before every cut.'
  },
  {
    icon: 'sensor',
    title: 'Part-Presence Sensing',
    desc: 'Integrated proximity and pressure switches provide automated cycle-start safety interlocks.'
  },
  {
    icon: 'gear',
    title: 'Datum Wash Systems',
    desc: 'Directed coolant/air-blast manifolds keep locating pins free of chips for micron repeatability.'
  },
  {
    icon: 'pallet',
    title: 'Robotic Load / Unload Ready',
    desc: 'Engineered clamp clearances and open-access profiles ready for gantry or articulated robot cells.'
  }
];

const BEST_PRACTICES = [
  { icon: 'layers', label: 'Latest Designs & FEA Clamping Validation' },
  { icon: 'cpu', label: 'Modern Smart-Sensing & PLC Interfacing' },
  { icon: 'clock', label: 'Project Delivered Strictly On-Time' },
  { icon: 'wrench', label: 'Improved Machine & Manufacturing Process' }
];

export default function FixtureProducts() {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    document.title = 'Custom Workholding Fixtures | Axis Engineering Solutions';
    if (!window.location.hash) {
      window.scrollTo(0, 0);
    }
  }, []);

  const handleNext = useCallback((e) => {
    if (e) e.stopPropagation();
    setActiveImageIndex((prev) => (prev + 1) % FIXTURE_MODELS.length);
  }, []);

  const handlePrev = useCallback((e) => {
    if (e) e.stopPropagation();
    setActiveImageIndex((prev) => (prev - 1 + FIXTURE_MODELS.length) % FIXTURE_MODELS.length);
  }, []);

  useEffect(() => {
    if (!lightboxOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      else if (e.key === 'ArrowRight') handleNext();
      else if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxOpen, handleNext, handlePrev]);

  const currentModel = FIXTURE_MODELS[activeImageIndex];

  return (
    <div style={styles.pageRoot}>
      <style>{`
        .fixture-thumb-card {
          transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.25s ease, box-shadow 0.25s ease;
        }
        .fixture-thumb-card:hover {
          transform: translateY(-4px);
          border-color: #94a3b8 !important;
          box-shadow: 0 12px 26px rgba(15, 23, 42, 0.1) !important;
        }
        .fixture-feature-card {
          transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.25s ease, box-shadow 0.25s ease;
        }
        .fixture-feature-card:hover {
          transform: translateY(-4px);
          border-color: #cbd5e1 !important;
          box-shadow: 0 14px 30px rgba(15, 23, 42, 0.08) !important;
        }
        .fixture-main-frame:hover .fixture-zoom-pill {
          opacity: 1 !important;
          transform: translateY(0) !important;
        }
        .fixture-main-frame:hover .fixture-main-img {
          transform: scale(1.03);
        }
        .fixture-cta-primary:hover {
          background-color: #b9050f !important;
          transform: translateY(-2px);
          box-shadow: 0 10px 24px rgba(227, 6, 19, 0.35) !important;
        }
      `}</style>

      <Header activePage="fixtures" />

      {/* HEADER SPACER */}
      <div style={{ height: '82px' }} />

      {/* ─── 1. HERO BANNER (MATCHING DETRON PRODUCTS / SERVICE GALLERY STYLE) ─── */}
      <section
        style={{
          ...styles.heroBanner,
          backgroundImage: 'url(/images/products_fixture/fixturecoverpic.jpg)'
        }}
      >
        <div style={styles.heroOverlay} />
        <div style={styles.heroInner}>
          <div style={styles.heroPill}>BESPOKE WORKHOLDING ENGINEERING</div>
          <h1 style={styles.heroTitle}>
            CUSTOM <span style={{ color: '#E30613' }}>WORKHOLDING FIXTURES</span>
          </h1>
          <p style={styles.heroSubtitle}>
            Hydraulic, pneumatic, and smart sensor-integrated workholding systems engineered around your exact component geometry — designed, machined, and validated in-house for real production floors.
          </p>
        </div>
      </section>

      {/* BREADCRUMB STRIP */}
      <div style={styles.breadcrumbBar}>
        <div style={styles.container}>
          <div style={styles.breadcrumbInner}>
            <div style={styles.breadcrumbLinks}>
              <Link to="/" style={styles.breadLink}>Home</Link>
              <span style={styles.breadSep}>/</span>
              <span style={styles.breadActive}>Custom Workholding Fixtures</span>
            </div>
            <span style={styles.modelCounterBadge}>
              7 CONFIGURATIONS SHOWCASED
            </span>
          </div>
        </div>
      </div>

      {/* ─── 2. INTERACTIVE 7-MODEL FIXTURE SHOWCASE & GALLERY ─── */}
      <section style={styles.showcaseSection}>
        <div style={styles.container}>
          {/* Main Featured Card */}
          <div style={styles.showcaseCard}>
            <div style={styles.showcaseGrid}>
              {/* Left: Interactive Preview Image */}
              <div style={styles.previewCol}>
                <div
                  className="fixture-main-frame"
                  style={styles.mainImageFrame}
                  onClick={() => setLightboxOpen(true)}
                  title="Click to inspect full resolution"
                >
                  <img
                    src={currentModel.img}
                    alt={currentModel.title}
                    className="fixture-main-img"
                    style={styles.mainImage}
                  />
                  <div style={styles.frameTopTag}>
                    <span style={styles.frameNumber}>#{currentModel.id}</span>
                    <span>{currentModel.tag}</span>
                  </div>
                  <div className="fixture-zoom-pill" style={styles.zoomPill}>
                    <FixtureSvgIcon name="zoomIn" size={15} color="#ffffff" />
                    <span>CLICK TO ENLARGE</span>
                  </div>
                </div>

                {/* Selected Fixture Caption Card */}
                <div style={styles.selectedCaptionBox}>
                  <h3 style={styles.selectedCaptionTitle}>{currentModel.title}</h3>
                  <p style={styles.selectedCaptionDesc}><DetronText>{currentModel.desc}</DetronText></p>
                </div>
              </div>

              {/* Right: Engineering Narrative */}
              <div style={styles.infoCol}>
                <span style={styles.eyebrow}>TURNKEY WORKHOLDING DESIGN</span>
                <h2 style={styles.sectionHeading}>
                  Precision Fixtures Engineered to Work Smarter, Not Harder
                </h2>
                <div style={styles.accentBar} />

                <p style={styles.bodyText}>
                  At <strong>Axis Engineering Solutions</strong>, we design custom fixtures and jigs for vertical and horizontal machining centers — built for continuous shop-floor production, not just theoretical CAD drawings.
                </p>
                <p style={styles.bodyText}>
                  We specialize in both hydraulic and manual workholding fixtures for complex prismatic components and automotive castings, engineered to excel across both high-volume transfer lines and agile low-volume cells.
                </p>
                <p style={styles.bodyText}>
                  Every AES fixture is designed from the ground up with smart automation hooks — part-seating confirmation, part-presence sensing, datum wash manifolds, and seamless rotary joint hydraulic interfacing with <DetronText>Detron</DetronText> 4th and 5th axis tables.
                </p>

                <div style={styles.highlightStrip}>
                  <div style={styles.highlightMetric}>
                    <span style={styles.metricValue}>±0.01 mm</span>
                    <span style={styles.metricLabel}>Locating Repeatability</span>
                  </div>
                  <div style={styles.metricDivider} />
                  <div style={styles.highlightMetric}>
                    <span style={styles.metricValue}>4th &amp; 5th Axis</span>
                    <span style={styles.metricLabel}>Rotary Sync Ready</span>
                  </div>
                  <div style={styles.metricDivider} />
                  <div style={styles.highlightMetric}>
                    <span style={styles.metricValue}>100%</span>
                    <span style={styles.metricLabel}>In-House Tested</span>
                  </div>
                </div>

                <div style={styles.actionRow}>
                  <Link to="/contact" className="fixture-cta-primary" style={styles.ctaPrimary}>
                    <span>REQUEST CUSTOM FIXTURE QUOTE</span>
                    <FixtureSvgIcon name="arrowRight" size={16} color="#ffffff" />
                  </Link>
                  <Link to="/products/detron" style={styles.ctaSecondary}>
                    VIEW COMPATIBLE ROTARY TABLES
                  </Link>
                </div>
              </div>
            </div>

            {/* 7-Model Selector Strip */}
            <div style={styles.selectorWrap}>
              <div style={styles.selectorHeader}>
                <span style={styles.selectorLabel}>SELECT A FIXTURE CONFIGURATION ({FIXTURE_MODELS.length} MODELS)</span>
                <span style={styles.selectorHint}>Click any photograph to inspect</span>
              </div>

              <div style={styles.thumbnailGrid}>
                {FIXTURE_MODELS.map((model, idx) => {
                  const isActive = activeImageIndex === idx;
                  return (
                    <button
                      type="button"
                      key={model.id}
                      onClick={() => setActiveImageIndex(idx)}
                      className="fixture-thumb-card"
                      style={{
                        ...styles.thumbCard,
                        borderColor: isActive ? '#E30613' : '#e2e8f0',
                        boxShadow: isActive ? '0 10px 24px rgba(227, 6, 19, 0.16)' : '0 2px 8px rgba(15, 23, 42, 0.04)',
                        backgroundColor: isActive ? '#fffbfb' : '#ffffff'
                      }}
                    >
                      <div style={styles.thumbImgBox}>
                        <img src={model.img} alt={model.title} style={styles.thumbImg} />
                        <span
                          style={{
                            ...styles.thumbNumBadge,
                            backgroundColor: isActive ? '#E30613' : '#0f172a'
                          }}
                        >
                          {model.id}
                        </span>
                      </div>
                      <div style={styles.thumbMeta}>
                        <span style={styles.thumbTag}>{model.tag}</span>
                        <span style={{ ...styles.thumbTitle, color: isActive ? '#E30613' : '#0f172a' }}>
                          {model.title}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 3. SMART WORKHOLDING ARCHITECTURE (4 PILLARS) ─── */}
      <section style={styles.pillarsSection}>
        <div style={styles.container}>
          <div style={styles.sectionHeaderCenter}>
            <span style={styles.eyebrow}>AUTOMATION-READY DESIGN</span>
            <h2 style={styles.sectionHeadingCenter}>Smart Workholding Architecture</h2>
            <div style={styles.accentBarCenter} />
          </div>

          <div style={styles.pillarsGrid}>
            {SMART_FEATURES.map((feat, idx) => (
              <div key={idx} className="fixture-feature-card" style={styles.pillarCard}>
                <div style={styles.pillarIconBox}>
                  <FixtureSvgIcon name={feat.icon} size={22} color="#E30613" />
                </div>
                <h3 style={styles.pillarTitle}>{feat.title}</h3>
                <p style={styles.pillarDesc}>{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 4. BENTO CAPABILITIES: TARGET INDUSTRIES & IN-HOUSE MANUFACTURING ─── */}
      <section style={styles.bentoSection}>
        <div style={styles.container}>
          <div style={styles.bentoGrid}>
            {/* Target Industries */}
            <div id="industries" className="fixture-feature-card" style={{ ...styles.bentoCard, scrollMarginTop: '120px' }}>
              <div style={styles.bentoIconWrap}>
                <FixtureSvgIcon name="industry" size={24} color="#E30613" />
              </div>
              <h3 style={styles.bentoTitle}>Target Industries</h3>
              <p style={styles.bentoText}>
                We design and manufacture heavy-duty hydraulic and pneumatic workholding fixtures for high-precision sectors across India:
              </p>
              <div style={styles.industryTagRow}>
                {['Automotive', 'Mining', 'Construction', 'Energy / Power', 'Military / Aerospace', 'Electronics'].map((ind) => (
                  <span key={ind} style={styles.industryPill}>{ind}</span>
                ))}
              </div>
            </div>

            {/* In-House Manufacturing */}
            <div id="manufacturing" className="fixture-feature-card" style={{ ...styles.bentoCard, scrollMarginTop: '120px' }}>
              <div style={styles.bentoIconWrap}>
                <FixtureSvgIcon name="gear" size={24} color="#E30613" />
              </div>
              <h3 style={styles.bentoTitle}>In-House Design &amp; Manufacturing</h3>
              <p style={styles.bentoText}>
                From large 5-axis trunnion bridge assemblies to precision locating pins and hydraulic manifolds, we conceptualize, machine, inspect, and assemble everything under one roof at our Chennai engineering facility.
              </p>
              <p style={{ ...styles.bentoText, fontWeight: '700', color: '#0f172a' }}>
                At Axis Engineering Solutions, workholding isn’t just a catalog item — it is a turnkey production solution engineered around your cycle time.
              </p>
            </div>
          </div>

          {/* Integration Quote Banner */}
          <div style={styles.integrationBanner}>
            <p style={styles.bannerLead}>
              AES Workholding helps you reduce setup downtime and clamp with repeatable confidence — because our engineers solve the same machining challenges every day.
            </p>
            <p style={styles.bannerRedNote}>
              Our workholding solutions integrate directly with your CNC machining center and <DetronText>Detron</DetronText> rotary tables.
            </p>
          </div>
        </div>
      </section>

      {/* ─── 5. BOTTOM SPLIT PANEL (CONSISTENT WITH DETRON PRODUCTS PAGE) ─── */}
      <section style={styles.splitPanelSection}>
        <div style={styles.splitLeft}>
          <img
            src="/images/products_fixture/fixture6.jpg"
            alt="Advanced Fixture Application Engineering"
            style={styles.splitBgImg}
          />
          <div style={styles.splitLeftOverlay} />
          <div style={styles.splitLeftInner}>
            <h3 style={styles.splitTitle}>
              Advanced Application<br />Technology
            </h3>
            <p style={styles.splitDesc}>
              Turnkey custom hydraulic and pneumatic fixture engineering tailored for complex automotive powertrain housings, aerospace brackets, and high-volume multi-spindle machining.
            </p>
            <div style={styles.splitChecks}>
              <div style={styles.splitCheckItem}>
                <FixtureSvgIcon name="check" size={16} color="#E30613" strokeWidth={2.5} />
                <span>Turnkey Fixture CAD &amp; FEA Cutting Force Analysis</span>
              </div>
              <div style={styles.splitCheckItem}>
                <FixtureSvgIcon name="check" size={16} color="#E30613" strokeWidth={2.5} />
                <span>Direct 4th &amp; 5th Axis <DetronText>Detron</DetronText> Rotary Table Interfacing</span>
              </div>
              <div style={styles.splitCheckItem}>
                <FixtureSvgIcon name="check" size={16} color="#E30613" strokeWidth={2.5} />
                <span>Zero-Point Clamping &amp; Cycle-Time Optimization</span>
              </div>
            </div>
          </div>
        </div>

        <div style={styles.splitRight}>
          <div style={styles.splitWatermark}>AXIS ENGINEERING</div>
          <div style={styles.splitRightInner}>
            <h3 style={styles.splitTitle}>We Follow Best Practices</h3>
            <ul style={styles.practiceList}>
              {BEST_PRACTICES.map((item) => (
                <li key={item.label} style={styles.practiceListItem}>
                  <FixtureSvgIcon name={item.icon} size={18} color="#E30613" />
                  <span>{item.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* LIGHTBOX MODAL FOR HIGH-RES FIXTURE INSPECTION */}
      {lightboxOpen && (
        <div style={styles.lightboxBackdrop} onClick={() => setLightboxOpen(false)}>
          <div style={styles.lightboxContent} onClick={(e) => e.stopPropagation()}>
            <button type="button" onClick={() => setLightboxOpen(false)} style={styles.lightboxCloseBtn} aria-label="Close">
              <FixtureSvgIcon name="close" size={18} color="#ffffff" />
            </button>
            <button type="button" onClick={handlePrev} style={styles.lightboxPrevBtn} aria-label="Previous">
              <FixtureSvgIcon name="chevronLeft" size={22} color="#ffffff" />
            </button>
            <img src={currentModel.img} alt={currentModel.title} style={styles.lightboxImg} />
            <button type="button" onClick={handleNext} style={styles.lightboxNextBtn} aria-label="Next">
              <FixtureSvgIcon name="chevronRight" size={22} color="#ffffff" />
            </button>
            <div style={styles.lightboxCaption}>
              <span style={{ color: '#E30613', fontWeight: '800', marginRight: '10px' }}>#{currentModel.id}</span>
              <strong>{currentModel.title}</strong>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}

const styles = {
  pageRoot: {
    backgroundColor: 'transparent',
    minHeight: '100vh',
    fontFamily: "var(--font-sans, 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif)",
    color: '#0f172a',
    overflowX: 'hidden'
  },
  container: {
    maxWidth: '1280px',
    margin: '0 auto',
    padding: '0 24px',
    boxSizing: 'border-box'
  },

  /* HERO */
  heroBanner: {
    position: 'relative',
    backgroundColor: '#08090c',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    padding: '72px 24px 68px 24px',
    textAlign: 'center',
    overflow: 'hidden'
  },
  heroOverlay: {
    position: 'absolute',
    inset: 0,
    backgroundImage: 'radial-gradient(ellipse 46% 62% at 73% 8%, rgba(195, 18, 32, 0.42) 0%, rgba(118, 10, 20, 0.22) 44%, transparent 76%), radial-gradient(ellipse 44% 55% at 12% 92%, rgba(155, 14, 26, 0.34) 0%, rgba(85, 8, 15, 0.16) 46%, transparent 76%), linear-gradient(180deg, rgba(8, 9, 12, 0.46) 0%, rgba(8, 9, 12, 0.62) 100%)',
    zIndex: 1
  },
  heroInner: {
    position: 'relative',
    zIndex: 2,
    maxWidth: '880px',
    margin: '0 auto'
  },
  heroPill: {
    display: 'inline-block',
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    color: '#ffffff',
    border: '1px solid rgba(255, 255, 255, 0.25)',
    fontSize: '11px',
    fontWeight: '800',
    letterSpacing: '0.12em',
    padding: '6px 16px',
    borderRadius: '20px',
    marginBottom: '16px',
    textTransform: 'uppercase',
    backdropFilter: 'blur(4px)'
  },
  heroTitle: {
    fontSize: 'clamp(30px, 4vw, 44px)',
    fontWeight: '900',
    color: '#ffffff',
    margin: '0 0 14px 0',
    letterSpacing: '-0.02em',
    lineHeight: '1.15',
    textShadow: '0 2px 10px rgba(0, 0, 0, 0.5)'
  },
  heroSubtitle: {
    fontSize: '16px',
    color: '#e2e8f0',
    maxWidth: '680px',
    margin: '0 auto',
    lineHeight: '1.65'
  },

  /* BREADCRUMB BAR */
  breadcrumbBar: {
    backgroundColor: '#ffffff',
    borderBottom: '1px solid #e2e8f0',
    padding: '12px 0'
  },
  breadcrumbInner: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '12px'
  },
  breadcrumbLinks: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '13px',
    fontWeight: '600'
  },
  breadLink: { color: '#64748b', textDecoration: 'none' },
  breadSep: { color: '#cbd5e1' },
  breadActive: { color: '#0f172a', fontWeight: '700' },
  modelCounterBadge: {
    fontSize: '11px',
    fontWeight: '800',
    letterSpacing: '0.06em',
    color: '#0f172a',
    backgroundColor: '#f1f5f9',
    border: '1px solid #e2e8f0',
    padding: '4px 12px',
    borderRadius: '20px',
    fontVariantNumeric: 'tabular-nums'
  },

  /* SHOWCASE SECTION */
  showcaseSection: {
    padding: '44px 0 36px 0'
  },
  showcaseCard: {
    backgroundColor: '#ffffff',
    border: '1.5px solid #e2e8f0',
    borderRadius: '18px',
    padding: '36px',
    boxShadow: '0 10px 30px rgba(15, 23, 42, 0.05)'
  },
  showcaseGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(420px, 1fr))',
    gap: '40px',
    alignItems: 'start'
  },
  previewCol: {
    display: 'flex',
    flexDirection: 'column',
    gap: '14px'
  },
  mainImageFrame: {
    position: 'relative',
    width: '100%',
    height: '380px',
    backgroundColor: '#0f172a',
    borderRadius: '12px',
    overflow: 'hidden',
    border: '1.5px solid #e2e8f0',
    cursor: 'pointer',
    boxShadow: '0 12px 28px rgba(15, 23, 42, 0.1)'
  },
  mainImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
    transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)'
  },
  frameTopTag: {
    position: 'absolute',
    top: '14px',
    left: '14px',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    backgroundColor: 'rgba(15, 23, 42, 0.85)',
    color: '#ffffff',
    padding: '5px 12px',
    borderRadius: '4px',
    fontSize: '10.5px',
    fontWeight: '800',
    letterSpacing: '0.07em',
    backdropFilter: 'blur(6px)'
  },
  frameNumber: {
    color: '#E30613',
    fontFamily: "var(--font-mono, 'JetBrains Mono', monospace)"
  },
  zoomPill: {
    position: 'absolute',
    bottom: '14px',
    right: '14px',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    backgroundColor: 'rgba(15, 23, 42, 0.85)',
    color: '#ffffff',
    padding: '7px 14px',
    borderRadius: '20px',
    fontSize: '11px',
    fontWeight: '700',
    letterSpacing: '0.05em',
    opacity: 0,
    transform: 'translateY(6px)',
    transition: 'opacity 0.22s ease, transform 0.22s ease'
  },
  selectedCaptionBox: {
    backgroundColor: '#f8fafc',
    border: '1px solid #e2e8f0',
    borderLeft: '4px solid #E30613',
    borderRadius: '8px',
    padding: '14px 18px',
    textAlign: 'left'
  },
  selectedCaptionTitle: {
    fontSize: '16px',
    fontWeight: '800',
    color: '#0f172a',
    margin: '0 0 4px 0'
  },
  selectedCaptionDesc: {
    fontSize: '13.5px',
    color: '#475569',
    lineHeight: '1.55',
    margin: 0
  },

  infoCol: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    textAlign: 'left'
  },
  eyebrow: {
    fontSize: '11px',
    fontWeight: '800',
    letterSpacing: '0.1em',
    color: '#E30613',
    textTransform: 'uppercase'
  },
  sectionHeading: {
    fontSize: '28px',
    fontWeight: '900',
    color: '#0f172a',
    lineHeight: '1.22',
    letterSpacing: '-0.02em',
    margin: 0
  },
  accentBar: {
    width: '54px',
    height: '3px',
    backgroundColor: '#E30613',
    borderRadius: '2px'
  },
  bodyText: {
    fontSize: '15px',
    lineHeight: '1.7',
    color: '#475569',
    margin: 0
  },
  highlightStrip: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: '14px',
    backgroundColor: '#f8fafc',
    border: '1px solid #e2e8f0',
    borderRadius: '10px',
    padding: '14px 20px',
    marginTop: '4px'
  },
  highlightMetric: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px'
  },
  metricValue: {
    fontSize: '17px',
    fontWeight: '900',
    color: '#0f172a',
    fontVariantNumeric: 'tabular-nums'
  },
  metricLabel: {
    fontSize: '11px',
    fontWeight: '600',
    color: '#64748b'
  },
  metricDivider: {
    width: '1px',
    height: '30px',
    backgroundColor: '#cbd5e1'
  },
  actionRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '12px',
    marginTop: '6px'
  },
  ctaPrimary: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    backgroundColor: '#E30613',
    color: '#ffffff',
    padding: '12px 22px',
    borderRadius: '6px',
    textDecoration: 'none',
    fontWeight: '800',
    fontSize: '12px',
    letterSpacing: '0.06em',
    boxShadow: '0 4px 14px rgba(227, 6, 19, 0.28)',
    transition: 'all 0.22s ease'
  },
  ctaSecondary: {
    display: 'inline-flex',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    color: '#0f172a',
    border: '1.5px solid #cbd5e1',
    padding: '12px 20px',
    borderRadius: '6px',
    textDecoration: 'none',
    fontWeight: '800',
    fontSize: '12px',
    letterSpacing: '0.05em'
  },

  /* 7-MODEL SELECTOR STRIP */
  selectorWrap: {
    marginTop: '36px',
    paddingTop: '28px',
    borderTop: '1px solid #e2e8f0'
  },
  selectorHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '8px',
    marginBottom: '16px'
  },
  selectorLabel: {
    fontSize: '11.5px',
    fontWeight: '800',
    letterSpacing: '0.08em',
    color: '#0f172a',
    textTransform: 'uppercase'
  },
  selectorHint: {
    fontSize: '12px',
    color: '#64748b',
    fontWeight: '500'
  },
  thumbnailGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
    gap: '14px'
  },
  thumbCard: {
    border: '2px solid #e2e8f0',
    borderRadius: '10px',
    padding: 0,
    overflow: 'hidden',
    cursor: 'pointer',
    textAlign: 'left',
    display: 'flex',
    flexDirection: 'column',
    fontFamily: 'inherit'
  },
  thumbImgBox: {
    position: 'relative',
    width: '100%',
    height: '108px',
    backgroundColor: '#0f172a',
    overflow: 'hidden'
  },
  thumbImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block'
  },
  thumbNumBadge: {
    position: 'absolute',
    top: '8px',
    left: '8px',
    color: '#ffffff',
    fontSize: '10px',
    fontWeight: '800',
    padding: '2px 7px',
    borderRadius: '4px',
    fontFamily: "var(--font-mono, 'JetBrains Mono', monospace)"
  },
  thumbMeta: {
    padding: '10px 12px',
    display: 'flex',
    flexDirection: 'column',
    gap: '3px'
  },
  thumbTag: {
    fontSize: '9.5px',
    fontWeight: '800',
    color: '#64748b',
    letterSpacing: '0.06em'
  },
  thumbTitle: {
    fontSize: '12px',
    fontWeight: '700',
    lineHeight: '1.35'
  },

  /* SMART WORKHOLDING PILLARS */
  pillarsSection: {
    padding: '20px 0 40px 0'
  },
  sectionHeaderCenter: {
    textAlign: 'center',
    marginBottom: '28px'
  },
  sectionHeadingCenter: {
    fontSize: '30px',
    fontWeight: '900',
    color: '#0f172a',
    margin: '6px 0 12px 0'
  },
  accentBarCenter: {
    width: '54px',
    height: '3px',
    backgroundColor: '#E30613',
    margin: '0 auto',
    borderRadius: '2px'
  },
  pillarsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
    gap: '20px'
  },
  pillarCard: {
    backgroundColor: '#ffffff',
    border: '1.5px solid #e2e8f0',
    borderTop: '4px solid #E30613',
    borderRadius: '12px',
    padding: '26px 22px',
    textAlign: 'left',
    boxShadow: '0 4px 16px rgba(15, 23, 42, 0.03)'
  },
  pillarIconBox: {
    width: '44px',
    height: '44px',
    borderRadius: '10px',
    backgroundColor: '#fef2f2',
    border: '1px solid #fecaca',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '14px'
  },
  pillarTitle: {
    fontSize: '16px',
    fontWeight: '800',
    color: '#0f172a',
    margin: '0 0 8px 0'
  },
  pillarDesc: {
    fontSize: '13.5px',
    color: '#475569',
    lineHeight: '1.6',
    margin: 0
  },

  /* BENTO CAPABILITIES */
  bentoSection: {
    padding: '10px 0 56px 0'
  },
  bentoGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))',
    gap: '24px'
  },
  bentoCard: {
    backgroundColor: '#ffffff',
    border: '1.5px solid #e2e8f0',
    borderRadius: '16px',
    padding: '32px',
    textAlign: 'left',
    display: 'flex',
    flexDirection: 'column',
    gap: '14px',
    boxShadow: '0 6px 24px rgba(15, 23, 42, 0.04)'
  },
  bentoIconWrap: {
    width: '48px',
    height: '48px',
    borderRadius: '10px',
    backgroundColor: '#f8fafc',
    border: '1px solid #e2e8f0',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  bentoTitle: {
    fontSize: '21px',
    fontWeight: '800',
    color: '#0f172a',
    margin: 0
  },
  bentoText: {
    fontSize: '14.5px',
    lineHeight: '1.7',
    color: '#475569',
    margin: 0
  },
  industryTagRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '10px',
    marginTop: '6px'
  },
  industryPill: {
    fontSize: '12px',
    fontWeight: '700',
    backgroundColor: '#f1f5f9',
    color: '#0f172a',
    padding: '7px 14px',
    borderRadius: '6px',
    border: '1px solid #e2e8f0'
  },
  integrationBanner: {
    marginTop: '28px',
    backgroundColor: '#ffffff',
    border: '1.5px solid #e2e8f0',
    borderLeft: '5px solid #E30613',
    borderRadius: '14px',
    padding: '30px 36px',
    textAlign: 'center',
    boxShadow: '0 6px 22px rgba(15, 23, 42, 0.04)'
  },
  bannerLead: {
    fontSize: '17px',
    fontWeight: '700',
    color: '#0f172a',
    lineHeight: '1.6',
    margin: '0 0 8px 0'
  },
  bannerRedNote: {
    fontSize: '16px',
    fontWeight: '800',
    color: '#E30613',
    margin: 0
  },

  /* BOTTOM SPLIT PANEL (MATCHING DETRON PRODUCTS) */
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
    backgroundImage: 'radial-gradient(ellipse 46% 62% at 78% 12%, rgba(195, 18, 32, 0.36) 0%, rgba(118, 10, 20, 0.18) 45%, transparent 76%), linear-gradient(90deg, rgba(8, 9, 12, 0.84) 0%, rgba(8, 9, 12, 0.45) 100%)'
  },
  splitLeftInner: {
    position: 'relative',
    zIndex: 5,
    padding: '40px 48px',
    textAlign: 'left',
    color: '#ffffff'
  },
  splitTitle: {
    fontSize: '25px',
    fontWeight: '900',
    margin: '0 0 12px 0',
    lineHeight: '1.25',
    color: '#ffffff'
  },
  splitDesc: {
    fontSize: '14px',
    color: '#cbd5e1',
    lineHeight: '1.65',
    margin: '0 0 20px 0',
    maxWidth: '480px'
  },
  splitChecks: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px'
  },
  splitCheckItem: {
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
    backgroundImage: 'radial-gradient(ellipse 50% 64% at 85% 15%, rgba(195, 18, 32, 0.34) 0%, rgba(118, 10, 20, 0.16) 45%, transparent 76%), linear-gradient(135deg, #0d0e12 0%, #07080b 65%)',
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
  practiceList: {
    listStyle: 'none',
    margin: 0,
    padding: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '14px'
  },
  practiceListItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    fontSize: '14px',
    fontWeight: '700',
    color: '#e2e8f0'
  },

  /* LIGHTBOX */
  lightboxBackdrop: {
    position: 'fixed',
    inset: 0,
    backgroundColor: 'rgba(2, 6, 23, 0.92)',
    zIndex: 20000,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '24px'
  },
  lightboxContent: {
    position: 'relative',
    maxWidth: '980px',
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '14px'
  },
  lightboxImg: {
    maxWidth: '100%',
    maxHeight: '78vh',
    borderRadius: '10px',
    boxShadow: '0 24px 60px rgba(0, 0, 0, 0.65)',
    objectFit: 'contain'
  },
  lightboxCaption: {
    color: '#f8fafc',
    fontSize: '14px',
    textAlign: 'center'
  },
  lightboxCloseBtn: {
    position: 'absolute',
    top: '-44px',
    right: 0,
    width: '36px',
    height: '36px',
    borderRadius: '50%',
    border: '1px solid rgba(255, 255, 255, 0.25)',
    backgroundColor: 'rgba(15, 23, 42, 0.8)',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  lightboxPrevBtn: {
    position: 'absolute',
    left: '-18px',
    top: '45%',
    transform: 'translateY(-50%)',
    width: '44px',
    height: '44px',
    borderRadius: '50%',
    border: '1px solid rgba(255, 255, 255, 0.25)',
    backgroundColor: 'rgba(15, 23, 42, 0.85)',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  lightboxNextBtn: {
    position: 'absolute',
    right: '-18px',
    top: '45%',
    transform: 'translateY(-50%)',
    width: '44px',
    height: '44px',
    borderRadius: '50%',
    border: '1px solid rgba(255, 255, 255, 0.25)',
    backgroundColor: 'rgba(15, 23, 42, 0.85)',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  }
};
