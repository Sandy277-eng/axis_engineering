import React, { useCallback, useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const POSTER_SRC = '/images/exhibitions/2027-01-21_to_2027-01-27_IMTEX_2027.jpg';
const SESSION_KEY = 'axis_imtex_2027_popup_seen';

export default function ExhibitionPopup({ active }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [visible, setVisible] = useState(false);

  // Preload & decode the 181 KB poster while intro is active so popup appears with zero lag
  useEffect(() => {
    const img = new Image();
    img.src = POSTER_SRC;
    if (typeof img.decode === 'function') {
      img.decode().catch(() => {});
    }
  }, []);

  useEffect(() => {
    if (!active) return undefined;

    const alreadyOnExhibition = location.pathname.includes('exhibitions');
    if (alreadyOnExhibition) {
      try {
        window.sessionStorage.setItem(SESSION_KEY, '1');
      } catch {}
      return undefined;
    }

    let seen = false;
    try {
      seen = window.sessionStorage.getItem(SESSION_KEY) === '1';
    } catch {}
    if (seen) return undefined;

    // Slight frame alignment so mount + CSS transform animate cleanly on GPU
    const raf = window.requestAnimationFrame(() => {
      setVisible(true);
    });
    return () => window.cancelAnimationFrame(raf);
  }, [active, location.pathname]);

  const dismiss = useCallback(() => {
    setVisible(false);
    try {
      window.sessionStorage.setItem(SESSION_KEY, '1');
    } catch {}
  }, []);

  const handleGoToExhibitions = useCallback(() => {
    dismiss();
    navigate('/gallery/exhibitions');
  }, [dismiss, navigate]);

  useEffect(() => {
    if (!visible) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') dismiss();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [visible, dismiss]);

  if (!visible) return null;

  return (
    <div
      style={styles.backdrop}
      onClick={dismiss}
      role="dialog"
      aria-modal="true"
      aria-label="IMTEX 2027 Upcoming Exhibition Invitation"
    >
      <style>{`
        @keyframes imtexPopIn {
          0% {
            opacity: 0;
            transform: translate3d(0, 12px, 0) scale(0.97);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
          }
        }
        .imtex-popup-card {
          animation: imtexPopIn 0.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          will-change: transform, opacity;
        }
        .imtex-popup-cta:hover {
          background-color: #c80510 !important;
        }
        .imtex-popup-close:hover {
          background-color: #E30613 !important;
          border-color: #E30613 !important;
        }
      `}</style>

      <div
        className="imtex-popup-card"
        style={styles.card}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="imtex-popup-close"
          onClick={dismiss}
          aria-label="Close IMTEX 2027 popup"
          style={styles.closeBtn}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        <div
          style={styles.posterClickableArea}
          onClick={handleGoToExhibitions}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleGoToExhibitions();
            }
          }}
        >
          <img
            src={POSTER_SRC}
            alt="IMTEX 2027 — Axis Engineering Solutions x Detron, Hall No. 04, Booth C134, 21-27 Jan 2027"
            decoding="async"
            style={styles.posterImg}
          />
        </div>

        <div style={styles.footerBar}>
          <div style={styles.footerMeta}>
            <span style={styles.footerTitle}>IMTEX 2027 &bull; BIEC, BENGALURU</span>
            <span style={styles.footerSub}>21&ndash;27 Jan 2027 &nbsp;|&nbsp; Hall No. 04 &bull; Booth C134</span>
          </div>
          <button
            type="button"
            className="imtex-popup-cta"
            onClick={handleGoToExhibitions}
            style={styles.ctaBtn}
          >
            <span>Explore Event Details</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  backdrop: {
    position: 'fixed',
    inset: 0,
    zIndex: 99000,
    backgroundColor: 'rgba(8, 12, 20, 0.74)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '16px'
  },
  card: {
    position: 'relative',
    width: 'min(480px, 94vw)',
    backgroundColor: '#0f172a',
    borderRadius: '12px',
    overflow: 'hidden',
    border: '1px solid rgba(255, 255, 255, 0.14)',
    boxShadow: '0 24px 60px rgba(0, 0, 0, 0.55)',
    display: 'flex',
    flexDirection: 'column'
  },
  closeBtn: {
    position: 'absolute',
    top: '10px',
    right: '10px',
    zIndex: 5,
    width: '32px',
    height: '32px',
    borderRadius: '50%',
    backgroundColor: 'rgba(15, 23, 42, 0.88)',
    border: '1px solid rgba(255, 255, 255, 0.25)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    transition: 'background-color 0.15s ease, border-color 0.15s ease'
  },
  posterClickableArea: {
    cursor: 'pointer',
    backgroundColor: '#ffffff',
    lineHeight: 0
  },
  posterImg: {
    width: '100%',
    maxHeight: '72vh',
    objectFit: 'contain',
    display: 'block'
  },
  footerBar: {
    padding: '12px 16px',
    backgroundColor: '#0f172a',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '12px',
    flexWrap: 'wrap',
    fontFamily: "var(--font-sans, 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif)"
  },
  footerMeta: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px'
  },
  footerTitle: {
    fontSize: '12px',
    fontWeight: '800',
    letterSpacing: '0.06em',
    color: '#ffffff'
  },
  footerSub: {
    fontSize: '11.5px',
    fontWeight: '600',
    color: '#cbd5e1'
  },
  ctaBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    backgroundColor: '#E30613',
    color: '#ffffff',
    border: 'none',
    borderRadius: '6px',
    padding: '9px 14px',
    fontSize: '12px',
    fontWeight: '800',
    letterSpacing: '0.03em',
    cursor: 'pointer',
    transition: 'background-color 0.15s ease',
    whiteSpace: 'nowrap'
  }
};
