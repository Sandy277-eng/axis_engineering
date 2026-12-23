import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { PRODUCT_DATABASE } from './productData';
import { getSpecificationUnit } from '../utils/specUnits';
import Footer from '../Footer/Footer';
import Header from '../Header';
import DetronText from '../components/DetronText';
import { sendInquiryEmail } from '../utils/sendInquiryEmail';

export default function DetronModelDetailPage() {
  const { productId, modelName } = useParams();
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: `Hi, I am interested in the Detron ${modelName}. Please send details and pricing.`
  });

  useEffect(() => {
    window.scrollTo(0, 0);
    setSubmitted(false);
    setSubmitError('');
  }, [productId, modelName]);

  // Normalize decoded model name
  const rawModelName = modelName ? decodeURIComponent(modelName).trim() : '';

  // Exact matching helper
  const isExactMatch = (pName, target) => {
    if (!pName || !target) return false;
    const cleanP = pName.trim().toLowerCase();
    const cleanTarget = target.trim().toLowerCase();
    if (cleanP === cleanTarget) return true;
    if (encodeURIComponent(pName).toLowerCase() === cleanTarget) return true;
    // Check multi-model slash names, e.g. "GFA-170SII / GFA-170HII"
    const subModels = cleanP.split('/').map(s => s.trim());
    if (subModels.includes(cleanTarget)) return true;
    return false;
  };

  const isFuzzyMatch = (pName, target) => {
    if (!pName || !target) return false;
    const cleanP = pName.trim().toLowerCase();
    const cleanTarget = target.trim().toLowerCase();
    return cleanP.includes(cleanTarget) || cleanTarget.includes(cleanP);
  };

  // Find the product in our database
  let categoryData = PRODUCT_DATABASE[productId];
  let product = null;
  let sizeGroup = null;

  // 1. Check exact match in current category
  if (categoryData) {
    for (const item of categoryData.items) {
      const found = item.products.find(p => isExactMatch(p.name, rawModelName));
      if (found) {
        product = found;
        sizeGroup = item.size;
        break;
      }
    }
  }

  // 2. Check exact match across all categories
  if (!product) {
    for (const catVal of Object.values(PRODUCT_DATABASE)) {
      for (const item of catVal.items) {
        const found = item.products.find(p => isExactMatch(p.name, rawModelName));
        if (found) {
          product = found;
          sizeGroup = item.size;
          categoryData = catVal;
          break;
        }
      }
      if (product) break;
    }
  }

  // 3. Fallback to fuzzy match in current category if exact match was not found
  if (!product && categoryData) {
    for (const item of categoryData.items) {
      const found = item.products.find(p => isFuzzyMatch(p.name, rawModelName));
      if (found) {
        product = found;
        sizeGroup = item.size;
        break;
      }
    }
  }

  // 4. Fallback to fuzzy match across all categories
  if (!product) {
    for (const catVal of Object.values(PRODUCT_DATABASE)) {
      for (const item of catVal.items) {
        const found = item.products.find(p => isFuzzyMatch(p.name, rawModelName));
        if (found) {
          product = found;
          sizeGroup = item.size;
          categoryData = catVal;
          break;
        }
      }
      if (product) break;
    }
  }

  if (!product) {
    if (categoryData && categoryData.items.length > 0 && categoryData.items[0].products.length > 0) {
      product = categoryData.items[0].products[0];
      sizeGroup = categoryData.items[0].size;
    } else {
      return (
        <div style={styles.errorContainer}>
          <h2>Product Not Found</h2>
          <Link to="/products/detron" style={styles.errorBtn}>Back to Products</Link>
        </div>
      );
    }
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    setSubmitError('');

    try {
      const result = await sendInquiryEmail({
        name: form.name,
        email: form.email,
        phone: form.phone,
        company: form.company,
        productInterest: `Detron ${product.name}`,
        message: form.message,
        sourcePage: `Detron Model Page — ${product.name}`
      });

      if (result?.disabled) {
        setSubmitError(
          'Automated email enquiry is currently paused. Please email info@axisengineeringsolutions.in or call +91 90032 24117 directly.'
        );
        return;
      }

      setSubmitted(true);
    } catch (err) {
      setSubmitError(
        `Could not send enquiry (${err.message || 'network error'}). Please try again or email info@axisengineeringsolutions.in.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const relatedModels = [];
  for (const item of categoryData.items) {
    for (const p of item.products) {
      if (p.name !== product.name && relatedModels.length < 4) {
        relatedModels.push({
          name: p.name,
          badge: p.badge,
          image: p.image,
          specs: p.specs
        });
      }
    }
  }

  return (
    <div style={styles.container}>
      <style>{`
        .specs-table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 24px;
          box-shadow: 0 4px 20px rgba(0,0,0,0.06);
          border-radius: 8px;
          overflow: hidden;
          background-color: #ffffff;
          border: 1px solid #e2e8f0;
        }
        .specs-table th {
          color: #ffffff;
          padding: 14px 22px;
          font-weight: 700;
          font-size: 13.5px;
          letter-spacing: 0.5px;
        }
        .specs-table th.param-col {
          background-color: #2c2d30;
          text-align: left;
          width: 44%;
          border-right: 1px solid rgba(255, 255, 255, 0.08);
        }
        .specs-table th.unit-col {
          background-color: #4c5056;
          text-align: left;
          width: 20%;
          border-right: 1px solid rgba(255, 255, 255, 0.08);
        }
        .specs-table th.val-col {
          background-color: #6c717a;
          text-align: left;
          width: 36%;
        }
        .specs-table td {
          padding: 13px 22px;
          border-bottom: 1px solid #f1f5f9;
          font-size: 13px;
        }
        .specs-table td.param-cell {
          font-weight: 600;
          color: #1e293b;
          text-align: left;
        }
        .specs-table td.unit-cell {
          color: #64748b;
          font-weight: 500;
          text-align: left;
        }
        .specs-table td.val-cell {
          font-weight: 700;
          color: #0f172a;
          text-align: left;
        }
        .specs-table tr:nth-of-type(even) {
          background-color: #fafbfc;
        }
        .specs-table tr:hover {
          background-color: #f1f5f9;
        }
        .enquiry-form-input {
          width: 100%;
          border: 1px solid #cbd5e1;
          background-color: #ffffff;
          color: #0f172a;
          padding: 12px;
          font-size: 13px;
          border-radius: 4px;
          outline: none;
          box-sizing: border-box;
          transition: border-color 0.2s, box-shadow 0.2s;
        }
        .enquiry-form-input:focus {
          border-color: #E30613;
          box-shadow: 0 0 0 3px rgba(227, 6, 19, 0.1);
        }
        
        /* MAIN PRODUCT IMAGE CARD STYLES */
        .main-product-image-card {
          position: relative;
          background-color: #ffffff;
          border: 2px solid #e2e8f0 !important;
          border-radius: 12px;
          height: 405px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 10px 30px rgba(15, 23, 42, 0.08) !important;
          overflow: hidden;
          transition: border-color 0.4s cubic-bezier(0.16, 1, 0.3, 1), 
                      box-shadow 0.4s cubic-bezier(0.16, 1, 0.3, 1), 
                      transform 0.4s cubic-bezier(0.16, 1, 0.3, 1) !important;
          cursor: zoom-in;
        }
        .main-product-image-card:hover {
          border-color: #0f172a !important;
          box-shadow: 0 20px 45px rgba(15, 23, 42, 0.18) !important;
          transform: translateY(-4px);
        }
        .main-product-image {
          width: auto;
          max-width: 85%;
          height: auto;
          max-height: 85%;
          object-fit: contain;
          transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .main-product-image-card:hover .main-product-image {
          transform: scale(1.14);
        }

        /* RELATED PRODUCT CARDS */
        .related-card {
          position: relative;
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.05);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          text-decoration: none;
        }
        .related-card-img-wrapper {
          position: relative;
          height: 180px;
          background: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .related-card-img {
          width: auto;
          max-width: 80%;
          height: auto;
          max-height: 80%;
          object-fit: contain;
          transition: transform 0.3s ease;
        }
        .related-card-bottom {
          background: #f8fafc;
          padding: 16px;
          text-align: center;
          border-top: 1px solid #f1f5f9;
          transition: background-color 0.3s ease, color 0.3s ease;
        }
        .related-card-title {
          font-size: 14px;
          font-weight: 800;
          color: #0f172a;
          margin: 0;
          transition: color 0.3s ease;
          text-transform: uppercase;
        }
        .related-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 12px 28px rgba(0, 0, 0, 0.1);
        }
        .related-card:hover .related-card-img {
          transform: scale(1.07);
        }
        .related-card:hover .related-card-bottom {
          background: #f1f5f9;
        }
        .related-card:hover .related-card-title {
          color: #0f172a;
        }
      `}</style>

      <Header activePage="detron" />

      {/* HEADER SPACER */}
      <div style={{ height: '82px' }} />

      {/* BREADCRUMBS */}
      <div style={styles.breadcrumbWrapper}>
        <div style={styles.breadcrumb}>
          <Link to="/" style={styles.breadLink}>Home</Link> &raquo; 
          <Link to="/products/detron" style={styles.breadLink}> <DetronText>Detron Products</DetronText></Link> &raquo; 
          <Link to={`/products/detron/${productId}`} style={styles.breadLink}> <DetronText>{categoryData.title}</DetronText></Link> &raquo; 
          <span style={styles.breadActive}> <DetronText>{product.name}</DetronText> Details</span>
        </div>
      </div>

      {/* PRODUCT DISPLAY & ENQUIRY GRID */}
      <section style={styles.mainSection}>
        <div style={styles.gridWrapper}>
          
          {/* LEFT SIDE: PRODUCT IMAGE */}
          <div style={styles.leftCol}>
            <div style={styles.mainImageCard} className="main-product-image-card">
              <img 
                src={product.image} 
                alt={product.name} 
                style={styles.mainImage}
                className="main-product-image"
                onError={(e) => { e.target.src = '/images/detron.jpeg'; }}
              />
            </div>
            <div style={styles.referenceText}>
              ◈ TECHNICAL REFERENCE DESIGN - 100% SPEC COMPLIANT
            </div>
            <div style={styles.trustBanner}>
              <p style={styles.trustBannerText}>
                Engineered for ultra-high rigidity, continuous precision, and maximum machining uptime. Backed by Axis Engineering’s expert technical team and nationwide service support.
              </p>
            </div>
          </div>

          {/* RIGHT SIDE: INFO & ENQUIRY */}
          <div style={styles.rightCol}>
            <span style={styles.productBadge}><DetronText>{product.badge}</DetronText></span>
            <h1 style={styles.productTitle}><DetronText>{product.name}</DetronText></h1>
            <h4 style={styles.sizeGroupLabel}>Category Group: {sizeGroup}</h4>
            <p style={styles.productDescription}><DetronText>{product.description}</DetronText></p>

            {/* ENQUIRY CARD */}
            <div style={styles.enquiryCard}>
              <h3 style={styles.enquiryHeading}>Request Quote / Technical Specs</h3>
              {submitted ? (
                <div style={styles.successBox}>
                  <h4>Thank You!</h4>
                  <p>Your enquiry for {product.name} has been sent. Our team will get back to you shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={styles.formGroup}>
                  <div style={styles.formRow}>
                    <input 
                      type="text" 
                      name="name" 
                      placeholder="Your Name *" 
                      required 
                      className="enquiry-form-input" 
                      value={form.name} 
                      onChange={handleInputChange} 
                    />
                    <input 
                      type="email" 
                      name="email" 
                      placeholder="Email Address *" 
                      required 
                      className="enquiry-form-input" 
                      value={form.email} 
                      onChange={handleInputChange} 
                    />
                  </div>
                  <div style={styles.formRow}>
                    <input 
                      type="text" 
                      name="phone" 
                      placeholder="Phone Number" 
                      className="enquiry-form-input" 
                      value={form.phone} 
                      onChange={handleInputChange} 
                    />
                    <input 
                      type="text" 
                      name="company" 
                      placeholder="Company Name" 
                      className="enquiry-form-input" 
                      value={form.company} 
                      onChange={handleInputChange} 
                    />
                  </div>
                  <textarea 
                    name="message" 
                    rows="3" 
                    placeholder="Enquiry Details" 
                    className="enquiry-form-input" 
                    style={{ resize: 'none' }}
                    value={form.message} 
                    onChange={handleInputChange} 
                  />
                  {submitError && (
                    <div role="alert" style={styles.errorAlert}>
                      {submitError}
                    </div>
                  )}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    style={{
                      ...styles.submitBtn,
                      opacity: isSubmitting ? 0.72 : 1,
                      cursor: isSubmitting ? 'not-allowed' : 'pointer'
                    }}
                  >
                    {isSubmitting ? 'SENDING ENQUIRY...' : 'SUBMIT ENQUIRY'}
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>
      </section>

      {/* TECHNICAL DATA SHEET (SPECIFICATIONS) */}
      <section style={styles.specsSection}>
        <div style={styles.specsWrapper}>
          <h2 style={styles.specsHeading}>Technical Configurations & Dimensions</h2>
          <div style={styles.specsDivider} />
          
          <table className="specs-table">
            <thead>
              <tr>
                <th className="param-col">MODEL</th>
                <th className="unit-col">Unit</th>
                <th className="val-col">{product.name}</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(product.specs).map(([key, val]) => (
                <tr key={key}>
                  <td className="param-cell">{key}</td>
                  <td className="unit-cell">{getSpecificationUnit(key, val)}</td>
                  <td className="val-cell">{val}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* RELATED MODELS */}
      {relatedModels.length > 0 && (
        <section style={styles.relatedSection}>
          <div style={styles.relatedWrapper}>
            <h2 style={styles.relatedHeading}>Other Models in this Category</h2>
            <div style={styles.relatedDivider} />
            
            <div style={styles.relatedGrid}>
              {relatedModels.map(rel => (
                <Link 
                  key={rel.name} 
                  to={`/products/detron/${productId}/${encodeURIComponent(rel.name)}`} 
                  className="related-card"
                >
                  <div className="related-card-img-wrapper">
                    <img 
                      src={rel.image} 
                      alt={rel.name} 
                      className="related-card-img" 
                      onError={(e) => { e.target.src = '/images/detron.jpeg'; }} 
                    />
                  </div>
                  <div className="related-card-bottom">
                    <h4 className="related-card-title">{rel.name}</h4>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FOOTER */}
      <Footer />
    </div>
  );
}

const styles = {
  container: {
    width: '100%',
    fontFamily: "var(--font-sans, 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif)",
    backgroundColor: 'transparent',
    color: '#0f172a',
    margin: 0,
    padding: 0,
    minHeight: '100vh',
    overflowX: 'hidden'
  },
  fixedHeaderGroup: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 100,
    width: '100%'
  },
  topBar: {
    backgroundColor: '#0a0a0a',
    color: '#ffffff',
    padding: '8px 32px',
    fontSize: '11px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottom: '1px solid #222'
  },
  topBarLeft: { display: 'flex', gap: '20px', alignItems: 'center' },
  topBarRight: { display: 'flex', gap: '16px', alignItems: 'center' },
  contactItem: { color: '#f8fafc' },
  topContactLink: {
    color: '#ffffff',
    cursor: 'pointer',
    fontWeight: '700',
    fontSize: '11px',
    textDecoration: 'underline'
  },
  utilityLink: { color: '#e2e8f0', textDecoration: 'none', fontWeight: '600' },
  warrantyBtn: {
    backgroundColor: '#E30613',
    color: '#ffffff',
    padding: '6px 12px',
    borderRadius: '2px',
    textDecoration: 'none',
    fontWeight: '700',
    fontSize: '11px'
  },
  mainHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '16px 32px',
    backgroundColor: 'rgba(255, 255, 255, 0.98)',
    borderBottom: '1px solid #e2e8f0'
  },
  logoGroup: { cursor: 'pointer', display: 'flex', alignItems: 'center' },
  logoImage: { height: '32px', width: 'auto', display: 'block', objectFit: 'contain' },
  logoImageDetron: { height: '28px', width: 'auto', display: 'block', objectFit: 'contain' },
  logoDivider: { height: '24px', width: '1px', backgroundColor: '#cbd5e1', margin: '0 8px' },
  dualLogoGroup: { display: 'flex', alignItems: 'center', gap: '16px' },
  logoLink: { display: 'flex', alignItems: 'center' },
  navMenu: { display: 'flex', alignItems: 'center', gap: '28px' },
  navLink: {
    textDecoration: 'none',
    color: '#0f172a',
    fontWeight: '700',
    fontSize: '11px',
    letterSpacing: '0.3px'
  },
  navLinkActive: {
    textDecoration: 'none',
    color: '#E30613',
    fontWeight: '800',
    fontSize: '11px',
    letterSpacing: '0.3px'
  },
  contactHeaderBtn: {
    backgroundColor: '#000000',
    color: '#ffffff',
    textDecoration: 'none',
    padding: '8px 16px',
    borderRadius: '2px',
    fontWeight: '700',
    fontSize: '11px'
  },
  breadcrumbWrapper: {
    maxWidth: '1200px',
    margin: '30px auto 10px auto',
    padding: '0 24px'
  },
  breadcrumb: {
    fontSize: '13px',
    fontWeight: '500',
    color: '#64748b'
  },
  breadLink: {
    color: '#64748b',
    textDecoration: 'none',
    transition: 'color 0.2s'
  },
  breadActive: {
    color: '#E30613',
    fontWeight: '700'
  },
  mainSection: {
    width: '100%',
    padding: '20px 0 50px 0'
  },
  gridWrapper: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 24px',
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))',
    gap: '40px'
  },
  leftCol: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px'
  },
  mainImageCard: {
    backgroundColor: '#f8fafc',
    border: '1px solid #e2e8f0',
    borderRadius: '12px',
    height: '405px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 8px 24px rgba(0,0,0,0.05)'
  },
  mainImage: {
    width: 'auto',
    maxWidth: '85%',
    height: 'auto',
    maxHeight: '85%',
    objectFit: 'contain'
  },
  referenceText: {
    fontSize: '11px',
    color: '#64748b',
    fontWeight: '800',
    letterSpacing: '1px',
    textAlign: 'center'
  },
  trustBanner: {
    backgroundColor: '#f8fafc',
    border: '1px solid #e2e8f0',
    borderLeft: '4px solid #E30613',
    borderRadius: '8px',
    padding: '12px 16px',
    marginTop: '4px',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.03)',
    boxSizing: 'border-box'
  },
  trustBannerText: {
    margin: 0,
    fontSize: '12px',
    lineHeight: '1.5',
    color: '#334155',
    fontWeight: '600',
    textAlign: 'center'
  },
  rightCol: {
    display: 'flex',
    flexDirection: 'column',
    textAlign: 'left'
  },
  productBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#f1f5f9',
    color: '#0f172a',
    border: '1px solid #cbd5e1',
    padding: '6px 14px',
    borderRadius: '30px',
    fontSize: '12px',
    fontWeight: '700',
    letterSpacing: '0.5px',
    marginBottom: '16px'
  },
  productTitle: {
    fontSize: '36px',
    fontWeight: '900',
    margin: '0 0 6px 0',
    color: '#0f172a'
  },
  sizeGroupLabel: {
    fontSize: '14px',
    fontWeight: '600',
    color: '#64748b',
    margin: '0 0 16px 0'
  },
  productDescription: {
    fontSize: '15px',
    lineHeight: '1.6',
    color: '#475569',
    margin: '0 0 24px 0'
  },
  enquiryCard: {
    backgroundColor: '#ffffff',
    border: '1px solid #e2e8f0',
    borderRadius: '12px',
    padding: '24px',
    boxShadow: '0 8px 24px rgba(0,0,0,0.05)'
  },
  enquiryHeading: {
    fontSize: '16px',
    fontWeight: '800',
    color: '#0f172a',
    margin: '0 0 20px 0',
    borderBottom: '1px solid #e2e8f0',
    paddingBottom: '10px'
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px'
  },
  formRow: {
    display: 'flex',
    gap: '16px'
  },
  submitBtn: {
    backgroundColor: '#0f172a',
    color: '#ffffff',
    border: 'none',
    padding: '12px',
    fontWeight: '800',
    fontSize: '13px',
    borderRadius: '4px',
    cursor: 'pointer',
    letterSpacing: '1px',
    transition: 'background-color 0.2s',
    boxShadow: '0 4px 12px rgba(29,78,216,0.25)'
  },
  successBox: {
    backgroundColor: '#ecfdf5',
    border: '1px solid #a7f3d0',
    color: '#065f46',
    padding: '20px',
    borderRadius: '8px',
    textAlign: 'center'
  },
  errorAlert: {
    backgroundColor: '#fef2f2',
    border: '1px solid #fecaca',
    color: '#b91c1c',
    padding: '10px 12px',
    borderRadius: '6px',
    fontSize: '12.5px',
    fontWeight: '600',
    lineHeight: '1.4'
  },
  specsSection: {
    width: '100%',
    padding: '40px 0 60px 0',
    backgroundColor: 'rgba(248, 250, 252, 0.52)',
    borderTop: '1px solid #e2e8f0',
    borderBottom: '1px solid #e2e8f0'
  },
  specsWrapper: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 24px'
  },
  specsHeading: {
    fontSize: '24px',
    fontWeight: '900',
    color: '#0f172a',
    margin: '0 0 10px 0',
    textAlign: 'left'
  },
  specsDivider: {
    width: '60px',
    height: '4px',
    backgroundColor: '#E30613',
    borderRadius: '2px',
    marginBottom: '20px'
  },
  relatedSection: {
    width: '100%',
    backgroundColor: 'rgba(255, 255, 255, 0.58)',
    padding: '60px 0 80px 0',
    borderTop: '1px solid #e2e8f0'
  },
  relatedWrapper: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 24px',
    textAlign: 'center'
  },
  relatedHeading: {
    fontSize: '24px',
    fontWeight: '900',
    color: '#0f172a',
    margin: '0 0 10px 0'
  },
  relatedDivider: {
    width: '60px',
    height: '4px',
    backgroundColor: '#E30613',
    margin: '0 auto 40px auto',
    borderRadius: '2px'
  },
  relatedGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
    gap: '24px',
    width: '100%'
  },
  errorContainer: {
    padding: '100px 20px',
    textAlign: 'center'
  },
  errorBtn: {
    backgroundColor: '#E30613',
    color: 'white',
    padding: '12px 24px',
    borderRadius: '4px',
    textDecoration: 'none',
    fontWeight: '700',
    display: 'inline-block',
    marginTop: '20px'
  }
};
