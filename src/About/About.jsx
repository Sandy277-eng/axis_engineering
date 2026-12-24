import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Header from '../Header';
import Footer from '../Footer/Footer';
import IndiaPresenceMap from '../components/IndiaPresenceMap';
import FacilitySatelliteMap from '../components/FacilitySatelliteMap';
import DetronText from '../components/DetronText';

const BUILDER_PARTNER_LOGOS = [
  { name: 'HURCO', src: '/logo_axis/HURCO.png' },
  { name: 'Hision', src: '/logo_axis/hision.png' },
  { name: 'MAZAK', src: '/logo_axis/MAZAK.png' },
  { name: 'LMW', src: '/logo_axis/LMW.png' },
  { name: 'Lokesh', src: '/logo_axis/lokesh.png' },
  { name: 'STM', src: '/logo_axis/STM.png' },
  { name: 'Tsugami', src: '/logo_axis/tsugami.png' },
  { name: 'PHILLIPS', src: '/logo_axis/PHILLIPS.png' },
];

const SPECIALTIES = [
  {
    icon: 'axis',
    title: '4th & 5th Axis CNC Interfacing',
    desc: 'Complete electrical, mechanical, and PMC parameter integration for 4th-axis indexers and 5th-axis tilting trunnions on VMCs and HMCs.',
  },
  {
    icon: 'cpu',
    title: 'Fanuc, Mitsubishi, Siemens & Heidenhain Integration',
    desc: 'Seamless servo drive pairing, ladder logic commissioning, and synchronous interpolation setup across all major CNC controllers.',
  },
  {
    icon: 'bolt',
    title: 'Direct Drive (DDR) Integration',
    desc: 'High-speed backlash torque-motor rotary tables tuned for continuous 5-axis sculpting, aerospace blisks, and medical implants.',
  },
  {
    icon: 'hydraulic',
    title: 'Hydraulic Fixture & Rotary Systems',
    desc: 'Custom hydraulic power packs, rotary unions, swing-clamp manifolds, and automated pallet-changer clamping circuits.',
  },
  {
    icon: 'shield',
    title: 'Jig Control Logic & Safety Interlocks',
    desc: 'Fail-safe pressure switches, part-seating confirmation sensors, and closed-loop CNC alarm interlocks protecting operators and spindles.',
  },
  {
    icon: 'tune',
    title: 'Servo Tuning & Cable Management',
    desc: 'Dynamic gain optimization, pitch error compensation, and heavy-duty armoured drag-chain routing built for coolant-rich shop floors.',
  },
];

const ADVANTAGES = [
  {
    num: '01',
    icon: 'warehouse',
    title: 'Stock on Hand, Not on Paper',
    desc: 'Popular Detron models stay stocked at our Ayanambakkam facility in Chennai for rapid dispatch and urgent line retrofits.',
  },
  {
    num: '02',
    icon: 'wrench',
    title: 'Turnkey Integration',
    desc: 'From 3D interference checks and sub-plate fabrication to controller PMC commissioning and first-part prove-out under one accountable team.',
  },
  {
    num: '03',
    icon: 'award',
    title: 'A Decade of Proof',
    desc: 'Over 10 years of proven field performance powering automotive tier-1 suppliers, EV powertrain lines, aerospace, and precision die-mould shops.',
  },
  {
    num: '04',
    icon: 'engineer',
    title: 'Senior Engineering Attention',
    desc: 'Every quotation, fixture concept, and service visit is backed directly by seasoned mechanical, mechatronics, and electrical specialists.',
  },
];

const BEST_PRACTICES = [
  {
    icon: 'compass',
    title: 'Latest Designs',
    desc: 'CAD-validated 3D kinematics, FEA rigidity simulation, and interference studies executed before a single chip is cut.',
  },
  {
    icon: 'cpu',
    title: 'Modern Technology',
    desc: 'Dual-lead worm gear, Roller Gear Cam (backlash), and Direct Drive motor architectures matched precisely to cutting loads.',
  },
  {
    icon: 'clock',
    title: 'Projects Delivered On Time',
    desc: 'Structured milestone tracking from concept approval and precision testing to on-site installation and cycle-time sign-off.',
  },
  {
    icon: 'chart',
    title: 'Improved Machine Processes',
    desc: 'Consolidating multiple setups into single-clamping 4/5-axis cycles to slash handling time and elevate geometric repeatability.',
  },
];

const STATS = [
  { value: '2014', label: 'FOUNDED IN CHENNAI' },
  { value: '82', label: 'ROTARY TABLE MODELS' },
  { value: 'Ø125–800mm', label: 'TABLE DIAMETER RANGE' },
  { value: '10+ Years', label: 'PROVEN IN BUSINESS' },
];

function AboutSvgIcon({ name, size = 20, color = 'currentColor' }) {
  const props = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: color,
    strokeWidth: '1.8',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    style: { flexShrink: 0, display: 'inline-block' },
  };

  switch (name) {
    case 'axis':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="8" />
          <circle cx="12" cy="12" r="3" />
          <path d="M12 2v2M12 20v2M2 12h2M20 12h2" />
        </svg>
      );
    case 'cpu':
      return (
        <svg {...props}>
          <rect x="6" y="6" width="12" height="12" rx="2" />
          <path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 15h3M1 9h3M1 15h3" />
        </svg>
      );
    case 'bolt':
      return (
        <svg {...props}>
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </svg>
      );
    case 'hydraulic':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
          <path d="M8 16h8" />
        </svg>
      );
    case 'shield':
      return (
        <svg {...props}>
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="M9 12l2 2 4-4" />
        </svg>
      );
    case 'tune':
      return (
        <svg {...props}>
          <line x1="4" y1="21" x2="4" y2="14" />
          <line x1="4" y1="10" x2="4" y2="3" />
          <line x1="12" y1="21" x2="12" y2="12" />
          <line x1="12" y1="8" x2="12" y2="3" />
          <line x1="20" y1="21" x2="20" y2="16" />
          <line x1="20" y1="12" x2="20" y2="3" />
          <line x1="1" y1="14" x2="7" y2="14" />
          <line x1="9" y1="8" x2="15" y2="8" />
          <line x1="17" y1="16" x2="23" y2="16" />
        </svg>
      );
    case 'warehouse':
      return (
        <svg {...props}>
          <path d="M3 21V9l9-6 9 6v12" />
          <path d="M9 21v-6h6v6" />
        </svg>
      );
    case 'wrench':
      return (
        <svg {...props}>
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
        </svg>
      );
    case 'award':
      return (
        <svg {...props}>
          <circle cx="12" cy="8" r="6" />
          <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" />
        </svg>
      );
    case 'engineer':
      return (
        <svg {...props}>
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </svg>
      );
    case 'compass':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="10" />
          <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
        </svg>
      );
    case 'clock':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
      );
    case 'chart':
      return (
        <svg {...props}>
          <line x1="18" y1="20" x2="18" y2="10" />
          <line x1="12" y1="20" x2="12" y2="4" />
          <line x1="6" y1="20" x2="6" y2="14" />
        </svg>
      );
    case 'mapPin':
      return (
        <svg {...props}>
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      );
    case 'phone':
      return (
        <svg {...props}>
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
      );
    case 'mail':
      return (
        <svg {...props}>
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <path d="M22 7l-10 7L2 7" />
        </svg>
      );
    case 'whatsapp':
      return (
        <svg {...props}>
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        </svg>
      );
    case 'arrowRight':
      return (
        <svg {...props}>
          <line x1="5" y1="12" x2="19" y2="12" />
          <polyline points="12 5 19 12 12 19" />
        </svg>
      );
    case 'external':
      return (
        <svg {...props}>
          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
          <polyline points="15 3 21 3 21 9" />
          <line x1="10" y1="14" x2="21" y2="3" />
        </svg>
      );
    case 'globe':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="10" />
          <line x1="2" y1="12" x2="22" y2="12" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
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

export default function About() {
  const navigate = useNavigate();
  const [detronZoom, setDetronZoom] = useState(false);
  const [fixtureZoom, setFixtureZoom] = useState(false);

  useEffect(() => {
    document.title = 'About Us | Axis Engineering Solutions — CNC Rotary Tables & Workholding';
    if (!window.location.hash) {
      window.scrollTo(0, 0);
    }
  }, []);

  return (
    <div style={styles.root}>
      <style>{`
        .about-card-lift {
          transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1),
                      box-shadow 0.24s cubic-bezier(0.22, 1, 0.36, 1),
                      border-color 0.24s ease;
        }
        .about-card-lift:hover {
          transform: translateY(-4px);
          box-shadow: 0 16px 36px rgba(15, 23, 42, 0.08);
          border-color: #cbd5e1 !important;
        }
        @keyframes aboutPartnerMarquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .about-marquee-track {
          display: flex;
          align-items: center;
          width: max-content;
          animation: aboutPartnerMarquee 28s linear infinite;
        }
        .about-marquee-track:hover {
          animation-play-state: paused;
        }
        @media (max-width: 960px) {
          .about-grid-2 {
            grid-template-columns: 1fr !important;
          }
          .about-grid-3 {
            grid-template-columns: repeat(2, 1fr) !important;
          }
          .about-grid-4 {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 640px) {
          .about-grid-3,
          .about-grid-4 {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>

      <Header activePage="about" />
      <div style={{ height: '82px' }} />

      {/* HERO BANNER */}
      <section style={styles.hero}>
        <div
          style={{
            ...styles.heroBackdrop,
            backgroundImage: 'url(/images/detron.jpeg)',
          }}
        />
        <div style={styles.heroScrim} />
        <div style={styles.heroInner}>
          <div style={styles.heroPill}>ESTABLISHED 2014 &middot; CHENNAI, INDIA</div>
          <h1 style={styles.heroLogoTitle}>
            <span style={styles.heroLogoCropWrap}>
              <img
                src="/logo_axis/Axis%20Engineering%20Solutions%20Logo%20no%20bg.png"
                alt="Axis Engineering Solutions"
                style={styles.heroLogoImg}
              />
            </span>
          </h1>
          <p style={styles.heroSubtitle}>
            Pioneering 4th &amp; 5th axis CNC rotary table integration, custom hydraulic workholding fixtures,
            and turnkey automation engineering across India.
          </p>
          <div style={styles.heroQuickMetrics}>
            <div style={styles.heroQuickItem}>
              <span style={styles.heroQuickLabel}>DEALERSHIP</span>
              <span style={styles.heroQuickVal}><DetronText>Authorized Detron Dealer</DetronText> (Taiwan)</span>
            </div>
            <div style={styles.heroQuickDivider} />
            <div style={styles.heroQuickItem}>
              <span style={styles.heroQuickLabel}>HEADQUARTERS</span>
              <span style={styles.heroQuickVal}>Ayanambakkam, Chennai</span>
            </div>
            <div style={styles.heroQuickDivider} />
            <div style={styles.heroQuickItem}>
              <span style={styles.heroQuickLabel}>CAPABILITY</span>
              <span style={styles.heroQuickVal}>Concept CAD to CNC Prove-Out</span>
            </div>
          </div>
        </div>
      </section>

      {/* BREADCRUMB BAR */}
      <div style={styles.breadcrumbBar}>
        <div style={styles.breadcrumbInner}>
          <div style={styles.breadcrumbLinks}>
            <Link to="/" style={styles.breadcrumbLink}>Home</Link>
            <span style={styles.breadcrumbSep}>/</span>
            <span style={styles.breadcrumbCurrent}>About Us</span>
          </div>
          <span style={styles.breadcrumbRightTag}>CNC ROTARY TABLES &amp; WORKHOLDING SPECIALISTS</span>
        </div>
      </div>

      {/* SECTION 1: COMPANY PROFILE & MISSION (from HomePage) */}
      <section style={styles.sectionWhite}>
        <div style={styles.container}>
          <div className="about-grid-2" style={styles.profileSplit}>
            <div style={styles.profileMediaWrap}>
              <img
                src="/logo_axis/axis_industry image.jpg"
                alt="Axis Engineering Solutions CNC Workholding & Rotary Integration"
                loading="lazy"
                decoding="async"
                style={styles.profileImage}
              />
              <div style={styles.profileFloatBadge}>
                <span style={styles.profileFloatYear}>10+ YEARS</span>
                <span style={styles.profileFloatText}>Industrial CNC Expertise</span>
              </div>
            </div>

            <div style={styles.profileContent}>
              <div style={styles.eyebrow}>OUR FOUNDATION &middot; COMPANY PROFILE</div>
              <h2 style={styles.sectionTitle}>Welcome to Axis Engineering Solutions</h2>
              <p style={styles.leadPara}>
                Axis Engineering Solutions specializes in turnkey mechanical engineering, CNC multi-axis
                integration, and precision workholding solutions tailored for modern high-volume and
                high-accuracy manufacturing lines across India.
              </p>
              <p style={styles.bodyPara}>
                Founded in 2014 and headquartered in Chennai&apos;s industrial corridor, our multidisciplinary
                team supports Tier-1 automotive manufacturers, EV drivetrain producers, aerospace sub-tier
                suppliers, and precision general engineering toolrooms from early feasibility study to
                final cycle-time prove-out.
              </p>

              <div style={styles.missionBox}>
                <div style={styles.missionLabel}>OUR MISSION</div>
                <p style={styles.missionText}>
                  &ldquo;Our mission has stayed simple since day one: deliver cutting-edge technology at a fair
                  price, backed by world-class service, ready spares inventory, and dependable engineering
                  accountability.&rdquo;
                </p>
              </div>

              <div style={styles.profileActionRow}>
                <Link to="/contact" style={styles.primaryCtaBtn}>
                  <span>SCHEDULE AN ENGINEERING CONSULTATION</span>
                  <AboutSvgIcon name="arrowRight" size={16} color="#ffffff" />
                </Link>
                <Link to="/products/detron" style={styles.secondaryCtaBtn}>
                  <DetronText>EXPLORE DETRON RANGE</DetronText>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: CAPABILITY SHOWCASE + FACILITY SATELLITE VIEW (from Contact left side) */}
      <section style={styles.sectionLight}>
        <div style={styles.container}>
          <div style={styles.sectionHeaderCenter}>
            <div style={styles.eyebrow}>FACILITY, DOMAIN DEPTH &amp; LOCATION</div>
            <h2 style={styles.sectionTitleCenter}>Built for End-to-End Industrial Execution</h2>
            <p style={styles.sectionSubCenter}>
              Combining Electrical, Mechatronics, and Mechanical domain expertise with direct OEM alignment
              and our Ayanambakkam, Chennai headquarters.
            </p>
          </div>

          <div className="about-grid-2" style={styles.contactMirrorGrid}>
            {/* Left Column: Pan-India Network Map + Domain Expertise + Highlight Cards */}
            <div style={styles.showcaseCard}>
              <IndiaPresenceMap svgHeight={285} showBorder={false} />

              <div style={styles.showcaseBody}>
                <div style={styles.dealerBadgePill}>
                  <AboutSvgIcon name="shield" size={14} color="#dc2626" />
                  <span><DetronText>AUTHORIZED DETRON DEALER</DetronText></span>
                </div>
                <h3 style={styles.showcaseLogoHeading}>
                  <span style={styles.showcaseLogoCropWrap}>
                    <img
                      src="/logo_axis/Axis%20Engineering%20Solutions%20Logo%20no%20bg.png"
                      alt="Axis Engineering Solutions"
                      style={styles.showcaseLogoImg}
                    />
                  </span>
                </h3>
                <p style={styles.showcaseSubheading}>
                  Pioneering Precision Engineering &amp; Industrial Workholding Solutions
                </p>
                <p style={styles.bodyPara}>
                  Backed by seasoned expertise across <strong>Electrical, Mechatronics, and Mechanical Engineering</strong>,
                  we take projects from conceptualization and 3D CAD validation through hydraulic fixture fabrication,
                  CNC electrical interfacing, and turnkey manufacturing commissioning.
                </p>
                <p style={styles.bodyPara}>
                  As the authorized <DetronText>Detron</DetronText> dealer and distributor for <strong><DetronText>Detron</DetronText> Machinery Co., Ltd.</strong> in
                  India, we pair Taiwan&apos;s premier rotary table architectures with responsive local service, ready
                  spares, and rapid technical support.
                </p>

                <div className="about-grid-2" style={styles.highlightMiniGrid}>
                  <div style={styles.highlightMiniCard}>
                    <div style={styles.highlightIconBox}>
                      <AboutSvgIcon name="wrench" size={20} color="#dc2626" />
                    </div>
                    <div>
                      <div style={styles.highlightTitle}>Turnkey Engineering</div>
                      <div style={styles.highlightDesc}>Concept to Commissioning</div>
                    </div>
                  </div>
                  <div style={styles.highlightMiniCard}>
                    <div style={styles.highlightIconBox}>
                      <AboutSvgIcon name="shield" size={20} color="#0f172a" />
                    </div>
                    <div>
                      <div style={styles.highlightTitle}>Precision Testing</div>
                      <div style={styles.highlightDesc}>Strict In-House Standards</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Facility Satellite View Google Map + HQ Direct Contacts */}
            <div style={styles.mapPanelCard}>
              <div style={styles.mapHeaderRow}>
                <div>
                  <div style={styles.eyebrow}>FACILITY SATELLITE VIEW</div>
                  <h3 style={styles.mapCardTitle}>Chennai Headquarters &amp; Service Center</h3>
                </div>
                <a
                  href="https://maps.app.goo.gl/4hB7DMjNiiiabTDWA"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={styles.openMapsBtn}
                >
                  <span>Open in Maps</span>
                  <AboutSvgIcon name="external" size={14} color="#0f172a" />
                </a>
              </div>

              <div style={styles.mapFrameWrap}>
                <FacilitySatelliteMap
                  title="Axis Engineering Solutions Chennai Facility Location"
                  height={315}
                />
              </div>

              <div style={styles.hqDetailsGrid}>
                <div style={styles.hqDetailBlock}>
                  <div style={styles.hqDetailHead}>
                    <AboutSvgIcon name="mapPin" size={16} color="#dc2626" />
                    <span style={styles.hqDetailLabel}>HEADQUARTERS ADDRESS</span>
                  </div>
                  <p style={styles.hqDetailText}>
                    No. 78-B, 1st Floor, Geason Housing Colony, 1st Main Road, Ayanambakkam,
                    Chennai - 600095, Tamil Nadu, India
                  </p>
                </div>

                <div style={styles.hqDetailBlock}>
                  <div style={styles.hqDetailHead}>
                    <AboutSvgIcon name="phone" size={16} color="#0f172a" />
                    <span style={styles.hqDetailLabel}>DIRECT TELEPHONE &amp; LANDLINE</span>
                  </div>
                  <p style={styles.hqDetailText}>
                    <strong>Mobile:</strong> +91 90032 24117 &middot; +91 98849 12280 &middot; +91 98946 96637
                    <br />
                    <strong>Landline:</strong> 044 - 4746 8749
                  </p>
                </div>

                <div style={styles.hqDetailBlock}>
                  <div style={styles.hqDetailHead}>
                    <AboutSvgIcon name="mail" size={16} color="#0f172a" />
                    <span style={styles.hqDetailLabel}>EMAIL &amp; BUSINESS HOURS</span>
                  </div>
                  <p style={styles.hqDetailText}>
                    <strong>Email:</strong>{' '}
                    <a href="mailto:info@axisengineeringsolutions.in" style={styles.inlineLink}>
                      info@axisengineeringsolutions.in
                    </a>
                    <br />
                    <strong>Hours:</strong> Mon - Sat (9:00 AM - 6:00 PM)
                  </p>
                </div>

                <div style={styles.whatsappDetailBlock}>
                  <div style={styles.hqDetailHead}>
                    <AboutSvgIcon name="whatsapp" size={16} color="#16a34a" />
                    <span style={{ ...styles.hqDetailLabel, color: '#15803d' }}>WHATSAPP DIRECT SUPPORT</span>
                  </div>
                  <p style={styles.hqDetailText}>
                    <strong>WhatsApp:</strong>{' '}
                    <a
                      href="https://wa.me/919003224117"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={styles.whatsappLink}
                    >
                      +91 90032 24117
                    </a>
                    <br />
                    Rapid technical quotations, rotary sizing &amp; on-site service coordination
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: GLOBAL ALLIANCE & INFRASTRUCTURE */}
      <section style={styles.sectionWhite}>
        <div style={styles.container}>
          <div style={styles.sectionHeaderCenter}>
            <div style={styles.eyebrow}>STRATEGIC ALLIANCE &amp; INFRASTRUCTURE</div>
            <h2 style={styles.sectionTitleCenter}>Global Engineering Standard. Local Speed.</h2>
          </div>

          <div className="about-grid-2" style={styles.twoColGrid}>
            <div className="about-card-lift" style={styles.allianceCard}>
              <div style={styles.cardBadgeRow}>
                <AboutSvgIcon name="globe" size={18} color="#dc2626" />
                <span style={styles.cardBadgeText}>GLOBAL OEM ALLIANCE</span>
              </div>
              <h3 style={styles.cardTitle}><DetronText>Detron Machinery Co., Ltd. (Taiwan)</DetronText></h3>
              <p style={styles.bodyPara}>
                <DetronText>Authorized Detron dealer</DetronText> for Taiwan&apos;s flagship rotary table manufacturer—bringing
                world-class dual-lead worm gear, Roller Gear Cam (RCF/RCX), Direct Drive (DDR), and
                5-axis tilting trunnion tables to Indian CNC builders and end users.
              </p>
              <div style={styles.specChipRow}>
                <span style={styles.specChip}>82 Rotary Models</span>
                <span style={styles.specChip}>100% Genuine Spares</span>
                <span style={styles.specChip}>JIS / ISO Accuracy</span>
              </div>
            </div>

            <div className="about-card-lift" style={styles.allianceCard}>
              <div style={styles.cardBadgeRow}>
                <AboutSvgIcon name="warehouse" size={18} color="#0f172a" />
                <span style={styles.cardBadgeText}>INDIAN INFRASTRUCTURE HUB</span>
              </div>
              <h3 style={styles.cardTitle}>Ready Stock, Fixture Bay &amp; Field Service</h3>
              <p style={styles.bodyPara}>
                Our Chennai facilities combine a stocked rotary-table warehouse, hydraulic fixture assembly
                and pressure-testing bay, laser/ballbar inspection readiness, and rapid field engineers
                deploying across Tamil Nadu, Karnataka, Maharashtra, Gujarat, and NCR.
              </p>
              <div style={styles.specChipRow}>
                <span style={styles.specChip}>Ayanambakkam, Chennai</span>
                <span style={styles.specChip}>Custom Fixture Prove-Out</span>
                <span style={styles.specChip}>Pan-India Support</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: ENGINEERING SPECIALTIES (6 items from HomePage) */}
      <section style={styles.sectionLight}>
        <div style={styles.container}>
          <div style={styles.sectionHeaderCenter}>
            <div style={styles.eyebrow}>TECHNICAL CAPABILITIES</div>
            <h2 style={styles.sectionTitleCenter}>What We Bring to Every Project</h2>
            <p style={styles.sectionSubCenter}>
              Full-stack CNC rotary integration and hydraulic workholding engineering designed for continuous
              industrial duty cycles.
            </p>
          </div>

          <div className="about-grid-3" style={styles.threeColGrid}>
            {SPECIALTIES.map((item) => (
              <div key={item.title} className="about-card-lift" style={styles.featureCard}>
                <div style={styles.featureIconCircle}>
                  <AboutSvgIcon name={item.icon} size={20} color="#0f172a" />
                </div>
                <h3 style={styles.featureCardTitle}>{item.title}</h3>
                <p style={styles.featureCardDesc}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: WHY MANUFACTURERS CHOOSE AXIS + BEST PRACTICES (from HomePage) */}
      <section style={styles.sectionWhite}>
        <div style={styles.container}>
          <div style={styles.sectionHeaderCenter}>
            <div style={styles.eyebrow}>OUR COMPETITIVE EDGE</div>
            <h2 style={styles.sectionTitleCenter}>Why Manufacturers Choose Axis</h2>
          </div>

          <div className="about-grid-4" style={styles.fourColGrid}>
            {ADVANTAGES.map((item) => (
              <div key={item.num} className="about-card-lift" style={styles.advantageCard}>
                <div style={styles.advTopRow}>
                  <span style={styles.advNumber}>{item.num}</span>
                  <div style={styles.advIconBox}>
                    <AboutSvgIcon name={item.icon} size={18} color="#dc2626" />
                  </div>
                </div>
                <h3 style={styles.advantageTitle}>{item.title}</h3>
                <p style={styles.featureCardDesc}><DetronText>{item.desc}</DetronText></p>
              </div>
            ))}
          </div>

          {/* Best Practices Split Banner */}
          <div style={styles.bestPracticesBand}>
            <div style={styles.bpHeader}>
              <div style={styles.eyebrowDark}>QUALITY STANDARDS</div>
              <h3 style={styles.bpHeading}>We Follow Best Practices</h3>
            </div>
            <div className="about-grid-4" style={styles.fourColGrid}>
              {BEST_PRACTICES.map((bp) => (
                <div key={bp.title} style={styles.bpCard}>
                  <div style={styles.bpIconRow}>
                    <AboutSvgIcon name={bp.icon} size={18} color="#f87171" />
                    <span style={styles.bpTitle}>{bp.title}</span>
                  </div>
                  <p style={styles.bpDesc}>{bp.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: TRUSTED BUILDERS MARQUEE + STATS BAR (from HomePage) */}
      <section style={styles.sectionLight}>
        <div style={styles.container}>
          <div style={styles.marqueeHeader}>
            <div style={styles.eyebrow}>OEM &amp; BUILDER ECOSYSTEM</div>
            <h2 style={styles.sectionTitleCenter}>Trusted by India&apos;s Leading Machine Tool Builders</h2>
          </div>

          <div style={styles.marqueeViewport}>
            <div className="about-marquee-track">
              {[...BUILDER_PARTNER_LOGOS, ...BUILDER_PARTNER_LOGOS].map((logo, idx) => (
                <div key={`${logo.name}-${idx}`} style={styles.marqueeLogoBox}>
                  <img src={logo.src} alt={logo.name} style={styles.marqueeLogoImg} />
                </div>
              ))}
            </div>
          </div>

          <div className="about-grid-4" style={styles.statsBar}>
            {STATS.map((st, idx) => (
              <div
                key={st.label}
                style={{
                  ...styles.statCell,
                  borderRight: idx < STATS.length - 1 ? '1px solid rgba(255,255,255,0.12)' : 'none',
                }}
              >
                <div style={styles.statVal}>{st.value}</div>
                <div style={styles.statLabel}>{st.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: INTERACTIVE PORTFOLIO EXPLORER (preserved & elevated) */}
      <section style={styles.sectionWhite}>
        <div style={styles.container}>
          <div style={styles.sectionHeaderCenter}>
            <div style={styles.eyebrow}>COMPONENT &amp; WORKHOLDING PORTFOLIO</div>
            <h2 style={styles.sectionTitleCenter}>Explore Our Core Product Divisions</h2>
          </div>

          <div className="about-grid-2" style={styles.twoColGrid}>
            <div
              className="about-card-lift"
              style={styles.portfolioCard}
              onMouseEnter={() => setDetronZoom(true)}
              onMouseLeave={() => setDetronZoom(false)}
              onClick={() => navigate('/products/detron')}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') navigate('/products/detron');
              }}
            >
              <div style={styles.portfolioImgWrap}>
                <img
                  src="/images/detron.jpeg"
                  alt="Detron NC Rotary Tables"
                  style={{
                    ...styles.portfolioImg,
                    transform: detronZoom ? 'scale(1.06)' : 'scale(1)',
                  }}
                />
                <span style={styles.portfolioTag}>82 MODELS &middot; 4TH &amp; 5TH AXIS</span>
              </div>
              <div style={styles.portfolioBody}>
                <h3 style={styles.portfolioTitle}><DetronText>DETRON NC ROTARY TABLES</DetronText></h3>
                <p style={styles.featureCardDesc}>
                  Direct-drive, roller gear cam, and dual-lead worm gear rotary tables built for high-speed
                  indexing and simultaneous 5-axis machining.
                </p>
                <span style={styles.portfolioLink}>
                  <span>View Rotary Table Catalogue</span>
                  <AboutSvgIcon name="arrowRight" size={16} color="#dc2626" />
                </span>
              </div>
            </div>

            <div
              className="about-card-lift"
              style={styles.portfolioCard}
              onMouseEnter={() => setFixtureZoom(true)}
              onMouseLeave={() => setFixtureZoom(false)}
              onClick={() => navigate('/products/fixtures')}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') navigate('/products/fixtures');
              }}
            >
              <div style={styles.portfolioImgWrap}>
                <img
                  src="/images/products_fixture/fixturecoverpic.jpg"
                  alt="Custom Hydraulic Workholding Fixtures"
                  style={{
                    ...styles.portfolioImg,
                    transform: fixtureZoom ? 'scale(1.06)' : 'scale(1)',
                  }}
                />
                <span style={styles.portfolioTag}>TURNKEY DESIGN &amp; BUILD</span>
              </div>
              <div style={styles.portfolioBody}>
                <h3 style={styles.portfolioTitle}>CUSTOM WORKHOLDING FIXTURES</h3>
                <p style={styles.featureCardDesc}>
                  Bespoke hydraulic and pneumatic fixtures, trunnion bridges, and HMC tombstones designed,
                  fabricated, and proven out in Chennai.
                </p>
                <span style={styles.portfolioLink}>
                  <span>Explore Custom Fixtures</span>
                  <AboutSvgIcon name="arrowRight" size={16} color="#dc2626" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

const styles = {
  root: {
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    color: '#0f172a',
    backgroundColor: 'transparent',
    minHeight: '100vh',
    overflowX: 'hidden',
  },
  hero: {
    position: 'relative',
    backgroundColor: '#08090c',
    color: '#ffffff',
    padding: '56px 24px 54px',
    overflow: 'hidden',
  },
  heroBackdrop: {
    position: 'absolute',
    inset: 0,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    opacity: 0.62,
  },
  heroScrim: {
    position: 'absolute',
    inset: 0,
    backgroundImage:
      'radial-gradient(ellipse 46% 62% at 73% 8%, rgba(195, 18, 32, 0.42) 0%, rgba(118, 10, 20, 0.22) 44%, transparent 76%), radial-gradient(ellipse 44% 55% at 12% 92%, rgba(155, 14, 26, 0.34) 0%, rgba(85, 8, 15, 0.16) 46%, transparent 76%), linear-gradient(180deg, rgba(8, 9, 12, 0.52) 0%, rgba(8, 9, 12, 0.68) 100%)',
  },
  heroInner: {
    position: 'relative',
    zIndex: 2,
    maxWidth: '1220px',
    margin: '0 auto',
    textAlign: 'center',
  },
  heroPill: {
    display: 'inline-block',
    padding: '7px 16px',
    borderRadius: '999px',
    backgroundColor: 'rgba(8, 9, 12, 0.58)',
    border: '1px solid rgba(255,255,255,0.22)',
    fontSize: '12px',
    fontWeight: '700',
    letterSpacing: '0.1em',
    color: '#f8fafc',
    marginBottom: '16px',
  },
  heroLogoTitle: {
    margin: '0 0 18px',
    display: 'flex',
    justifyContent: 'center',
  },
  heroLogoCropWrap: {
    display: 'inline-block',
    width: 'min(540px, 92vw)',
    aspectRatio: '2172 / 268',
    overflow: 'hidden',
  },
  heroLogoImg: {
    width: '100%',
    height: 'auto',
    objectFit: 'contain',
    display: 'block',
    transform: 'translateY(-28.0%)',
    filter: 'brightness(1.55) contrast(1.12) drop-shadow(0 2px 14px rgba(0, 0, 0, 0.65))',
  },
  heroSubtitle: {
    maxWidth: '780px',
    margin: '0 auto 26px',
    fontSize: '16px',
    lineHeight: 1.65,
    color: '#e2e8f0',
  },
  heroQuickMetrics: {
    display: 'inline-flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '20px',
    padding: '14px 24px',
    borderRadius: '14px',
    backgroundColor: 'rgba(8, 9, 12, 0.62)',
    border: '1px solid rgba(255,255,255,0.16)',
  },
  heroQuickItem: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    textAlign: 'left',
  },
  heroQuickLabel: {
    fontSize: '10px',
    fontWeight: '700',
    letterSpacing: '0.1em',
    color: '#f87171',
    marginBottom: '2px',
  },
  heroQuickVal: {
    fontSize: '13.5px',
    fontWeight: '600',
    color: '#f1f5f9',
  },
  heroQuickDivider: {
    width: '1px',
    height: '28px',
    backgroundColor: 'rgba(255,255,255,0.16)',
  },
  breadcrumbBar: {
    backgroundColor: '#ffffff',
    borderBottom: '1px solid #e2e8f0',
    padding: '14px 24px',
  },
  breadcrumbInner: {
    maxWidth: '1240px',
    margin: '0 auto',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '12px',
  },
  breadcrumbLinks: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '13.5px',
  },
  breadcrumbLink: {
    color: '#64748b',
    textDecoration: 'none',
    fontWeight: '500',
  },
  breadcrumbSep: {
    color: '#cbd5e1',
  },
  breadcrumbCurrent: {
    color: '#0f172a',
    fontWeight: '700',
  },
  breadcrumbRightTag: {
    fontSize: '11.5px',
    fontWeight: '700',
    letterSpacing: '0.08em',
    color: '#475569',
  },
  sectionWhite: {
    backgroundColor: 'rgba(255, 255, 255, 0.56)',
    padding: '72px 24px',
    borderBottom: '1px solid #e2e8f0',
  },
  sectionLight: {
    backgroundColor: 'rgba(248, 250, 252, 0.48)',
    padding: '72px 24px',
    borderBottom: '1px solid #e2e8f0',
  },
  container: {
    maxWidth: '1240px',
    margin: '0 auto',
  },
  eyebrow: {
    fontSize: '12px',
    fontWeight: '700',
    letterSpacing: '0.1em',
    color: '#dc2626',
    marginBottom: '10px',
  },
  eyebrowDark: {
    fontSize: '12px',
    fontWeight: '700',
    letterSpacing: '0.1em',
    color: '#f87171',
    marginBottom: '8px',
  },
  sectionTitle: {
    fontSize: 'clamp(26px, 3.2vw, 36px)',
    fontWeight: '800',
    letterSpacing: '-0.02em',
    lineHeight: 1.2,
    color: '#0f172a',
    margin: '0 0 18px',
  },
  sectionHeaderCenter: {
    textAlign: 'center',
    maxWidth: '720px',
    margin: '0 auto 44px',
  },
  sectionTitleCenter: {
    fontSize: 'clamp(26px, 3.2vw, 34px)',
    fontWeight: '800',
    letterSpacing: '-0.02em',
    lineHeight: 1.2,
    color: '#0f172a',
    margin: '0 0 12px',
  },
  sectionSubCenter: {
    fontSize: '15.5px',
    lineHeight: 1.65,
    color: '#475569',
    margin: 0,
  },
  profileSplit: {
    display: 'grid',
    gridTemplateColumns: '1fr 1.12fr',
    gap: '48px',
    alignItems: 'center',
  },
  profileMediaWrap: {
    position: 'relative',
    borderRadius: '18px',
    overflow: 'hidden',
    border: '1.5px solid #e2e8f0',
    boxShadow: '0 18px 40px rgba(15, 23, 42, 0.08)',
    backgroundColor: '#0f172a',
  },
  profileImage: {
    width: '100%',
    height: '440px',
    objectFit: 'cover',
    display: 'block',
  },
  profileFloatBadge: {
    position: 'absolute',
    left: '20px',
    bottom: '20px',
    backgroundColor: 'rgba(15, 23, 42, 0.92)',
    border: '1px solid rgba(255,255,255,0.18)',
    borderRadius: '12px',
    padding: '12px 18px',
    display: 'flex',
    flexDirection: 'column',
  },
  profileFloatYear: {
    fontSize: '20px',
    fontWeight: '800',
    color: '#ffffff',
    fontVariantNumeric: 'tabular-nums',
  },
  profileFloatText: {
    fontSize: '12px',
    color: '#cbd5e1',
    fontWeight: '600',
  },
  profileContent: {
    display: 'flex',
    flexDirection: 'column',
  },
  leadPara: {
    fontSize: '16px',
    lineHeight: 1.65,
    color: '#1e293b',
    fontWeight: '500',
    margin: '0 0 14px',
  },
  bodyPara: {
    fontSize: '15px',
    lineHeight: 1.7,
    color: '#475569',
    margin: '0 0 16px',
  },
  missionBox: {
    margin: '8px 0 24px',
    padding: '18px 20px',
    backgroundColor: '#f8fafc',
    borderLeft: '4px solid #dc2626',
    borderRadius: '0 12px 12px 0',
    borderTop: '1px solid #e2e8f0',
    borderRight: '1px solid #e2e8f0',
    borderBottom: '1px solid #e2e8f0',
  },
  missionLabel: {
    fontSize: '11px',
    fontWeight: '800',
    letterSpacing: '0.1em',
    color: '#dc2626',
    marginBottom: '6px',
  },
  missionText: {
    fontSize: '14.5px',
    lineHeight: 1.65,
    color: '#1e293b',
    fontStyle: 'italic',
    margin: 0,
  },
  profileActionRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '12px',
    alignItems: 'center',
  },
  primaryCtaBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '10px',
    backgroundColor: '#0f172a',
    color: '#ffffff',
    textDecoration: 'none',
    fontSize: '13px',
    fontWeight: '700',
    letterSpacing: '0.06em',
    padding: '14px 24px',
    borderRadius: '10px',
  },
  secondaryCtaBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    color: '#0f172a',
    border: '1.5px solid #cbd5e1',
    textDecoration: 'none',
    fontSize: '13px',
    fontWeight: '700',
    letterSpacing: '0.06em',
    padding: '13px 22px',
    borderRadius: '10px',
  },
  contactMirrorGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '28px',
    alignItems: 'stretch',
  },
  showcaseCard: {
    backgroundColor: '#ffffff',
    border: '1.5px solid #e2e8f0',
    borderRadius: '18px',
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
    boxShadow: '0 8px 24px rgba(15, 23, 42, 0.04)',
  },
  dealerBadgePill: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '7px',
    alignSelf: 'flex-start',
    backgroundColor: '#fef2f2',
    border: '1px solid #fecaca',
    color: '#991b1b',
    fontSize: '11px',
    fontWeight: '800',
    letterSpacing: '0.08em',
    padding: '6px 12px',
    borderRadius: '999px',
    marginBottom: '14px',
  },
  showcaseBody: {
    padding: '28px',
    display: 'flex',
    flexDirection: 'column',
    flex: 1,
  },
  showcaseLogoHeading: {
    margin: '0 0 10px',
  },
  showcaseLogoCropWrap: {
    display: 'block',
    width: 'min(340px, 100%)',
    aspectRatio: '2172 / 268',
    overflow: 'hidden',
  },
  showcaseLogoImg: {
    width: '100%',
    height: 'auto',
    objectFit: 'contain',
    display: 'block',
    transform: 'translateY(-28.0%)',
  },
  showcaseSubheading: {
    fontSize: '14.5px',
    fontWeight: '600',
    color: '#dc2626',
    margin: '0 0 14px',
  },
  highlightMiniGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '14px',
    marginTop: 'auto',
    paddingTop: '10px',
  },
  highlightMiniCard: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '14px',
    backgroundColor: '#f8fafc',
    border: '1px solid #e2e8f0',
    borderRadius: '12px',
  },
  highlightIconBox: {
    width: '40px',
    height: '40px',
    borderRadius: '10px',
    backgroundColor: '#ffffff',
    border: '1px solid #e2e8f0',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  highlightTitle: {
    fontSize: '14px',
    fontWeight: '700',
    color: '#0f172a',
  },
  highlightDesc: {
    fontSize: '12.5px',
    color: '#64748b',
  },
  mapPanelCard: {
    backgroundColor: '#ffffff',
    border: '1.5px solid #e2e8f0',
    borderRadius: '18px',
    padding: '28px',
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
    boxShadow: '0 8px 24px rgba(15, 23, 42, 0.04)',
  },
  mapHeaderRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: '12px',
    flexWrap: 'wrap',
  },
  mapCardTitle: {
    fontSize: '20px',
    fontWeight: '800',
    color: '#0f172a',
    margin: 0,
  },
  openMapsBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '12.5px',
    fontWeight: '700',
    color: '#0f172a',
    textDecoration: 'none',
    padding: '8px 14px',
    borderRadius: '8px',
    border: '1.5px solid #cbd5e1',
    backgroundColor: '#f8fafc',
  },
  mapFrameWrap: {
    borderRadius: '14px',
    overflow: 'hidden',
    border: '1.5px solid #e2e8f0',
    backgroundColor: '#e2e8f0',
  },
  hqDetailsGrid: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    flex: 1,
    justifyContent: 'space-between',
  },
  hqDetailBlock: {
    padding: '12px 14px',
    backgroundColor: '#f8fafc',
    borderRadius: '10px',
    border: '1px solid #e2e8f0',
  },
  whatsappDetailBlock: {
    padding: '12px 14px',
    backgroundColor: '#f0fdf4',
    borderRadius: '10px',
    border: '1px solid #bbf7d0',
  },
  whatsappLink: {
    color: '#15803d',
    fontWeight: '700',
    textDecoration: 'none',
  },
  hqDetailHead: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginBottom: '4px',
  },
  hqDetailLabel: {
    fontSize: '11px',
    fontWeight: '700',
    letterSpacing: '0.08em',
    color: '#475569',
  },
  hqDetailText: {
    fontSize: '13.5px',
    lineHeight: 1.6,
    color: '#1e293b',
    margin: 0,
    fontVariantNumeric: 'tabular-nums',
  },
  inlineLink: {
    color: '#dc2626',
    fontWeight: '600',
    textDecoration: 'none',
  },
  twoColGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '24px',
  },
  threeColGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '22px',
  },
  fourColGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: '20px',
  },
  allianceCard: {
    backgroundColor: '#f8fafc',
    border: '1.5px solid #e2e8f0',
    borderRadius: '16px',
    padding: '28px',
  },
  cardBadgeRow: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    marginBottom: '12px',
  },
  cardBadgeText: {
    fontSize: '11.5px',
    fontWeight: '800',
    letterSpacing: '0.09em',
    color: '#475569',
  },
  cardTitle: {
    fontSize: '21px',
    fontWeight: '800',
    color: '#0f172a',
    margin: '0 0 12px',
  },
  specChipRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px',
    marginTop: '8px',
  },
  specChip: {
    padding: '6px 12px',
    borderRadius: '999px',
    backgroundColor: '#ffffff',
    border: '1px solid #cbd5e1',
    fontSize: '12px',
    fontWeight: '600',
    color: '#0f172a',
  },
  featureCard: {
    backgroundColor: '#ffffff',
    border: '1.5px solid #e2e8f0',
    borderRadius: '16px',
    padding: '24px',
  },
  featureIconCircle: {
    width: '44px',
    height: '44px',
    borderRadius: '12px',
    backgroundColor: '#f1f5f9',
    border: '1px solid #e2e8f0',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '16px',
  },
  featureCardTitle: {
    fontSize: '17px',
    fontWeight: '700',
    color: '#0f172a',
    margin: '0 0 8px',
    lineHeight: 1.35,
  },
  featureCardDesc: {
    fontSize: '14.5px',
    lineHeight: 1.65,
    color: '#475569',
    margin: 0,
  },
  advantageCard: {
    backgroundColor: '#f8fafc',
    border: '1.5px solid #e2e8f0',
    borderRadius: '16px',
    padding: '24px',
  },
  advTopRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '14px',
  },
  advNumber: {
    fontSize: '26px',
    fontWeight: '800',
    color: '#cbd5e1',
    fontVariantNumeric: 'tabular-nums',
  },
  advIconBox: {
    width: '38px',
    height: '38px',
    borderRadius: '10px',
    backgroundColor: '#ffffff',
    border: '1px solid #e2e8f0',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  advantageTitle: {
    fontSize: '17px',
    fontWeight: '700',
    color: '#0f172a',
    margin: '0 0 8px',
  },
  bestPracticesBand: {
    marginTop: '44px',
    backgroundColor: '#0f172a',
    color: '#ffffff',
    borderRadius: '20px',
    padding: '36px 28px',
  },
  bpHeader: {
    marginBottom: '24px',
  },
  bpHeading: {
    fontSize: '24px',
    fontWeight: '800',
    color: '#ffffff',
    margin: 0,
  },
  bpCard: {
    backgroundColor: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.12)',
    borderRadius: '14px',
    padding: '20px',
  },
  bpIconRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    marginBottom: '10px',
  },
  bpTitle: {
    fontSize: '15.5px',
    fontWeight: '700',
    color: '#f8fafc',
  },
  bpDesc: {
    fontSize: '14px',
    lineHeight: 1.6,
    color: '#cbd5e1',
    margin: 0,
  },
  marqueeHeader: {
    textAlign: 'center',
    marginBottom: '28px',
  },
  marqueeViewport: {
    overflow: 'hidden',
    backgroundColor: '#ffffff',
    border: '1.5px solid #e2e8f0',
    borderRadius: '16px',
    padding: '24px 0',
    marginBottom: '28px',
  },
  marqueeLogoBox: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '170px',
    height: '64px',
    margin: '0 22px',
    flexShrink: 0,
  },
  marqueeLogoImg: {
    maxWidth: '140px',
    maxHeight: '50px',
    objectFit: 'contain',
    filter: 'grayscale(15%) contrast(1.05)',
  },
  statsBar: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    backgroundColor: '#0f172a',
    borderRadius: '16px',
    overflow: 'hidden',
  },
  statCell: {
    padding: '28px 20px',
    textAlign: 'center',
  },
  statVal: {
    fontSize: 'clamp(22px, 2.5vw, 30px)',
    fontWeight: '800',
    color: '#ffffff',
    fontVariantNumeric: 'tabular-nums',
    marginBottom: '6px',
  },
  statLabel: {
    fontSize: '11.5px',
    fontWeight: '700',
    letterSpacing: '0.09em',
    color: '#94a3b8',
  },
  portfolioCard: {
    backgroundColor: '#ffffff',
    border: '1.5px solid #e2e8f0',
    borderRadius: '18px',
    overflow: 'hidden',
    cursor: 'pointer',
    display: 'flex',
    flexDirection: 'column',
  },
  portfolioImgWrap: {
    position: 'relative',
    height: '250px',
    backgroundColor: '#0f172a',
    overflow: 'hidden',
  },
  portfolioImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
    transition: 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
  },
  portfolioTag: {
    position: 'absolute',
    top: '16px',
    left: '16px',
    backgroundColor: 'rgba(15, 23, 42, 0.9)',
    border: '1px solid rgba(255,255,255,0.18)',
    color: '#ffffff',
    fontSize: '11px',
    fontWeight: '700',
    letterSpacing: '0.08em',
    padding: '6px 12px',
    borderRadius: '999px',
  },
  portfolioBody: {
    padding: '26px',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    flex: 1,
  },
  portfolioTitle: {
    fontSize: '20px',
    fontWeight: '800',
    color: '#0f172a',
    margin: 0,
  },
  portfolioLink: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    color: '#dc2626',
    fontSize: '14px',
    fontWeight: '700',
    marginTop: 'auto',
    paddingTop: '8px',
  },
};
