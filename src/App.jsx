import React, { Suspense, lazy, useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation, useNavigationType } from 'react-router-dom';

import './App.css';

import HomePage from './Home/HomePage';
import IntroSplash from './IntroSplash';
import AxisChatbot from './Chatbot/AxisChatbot';
import ExhibitionPopup from './components/ExhibitionPopup';

// Import error handling, transition, and fallback components
import ErrorBoundary from './components/ErrorBoundary';
import OfflineNotifier from './components/OfflineNotifier';
import PageTransition from './components/PageTransition';
import ServerErrorPage from './pages/ServerErrorPage';

// Route-level code splitting for faster initial page load
const ContactPage = lazy(() => import('./Contact/Contact'));
const DetronProducts = lazy(() => import('./products/DetronProducts'));
const AllDetronProducts = lazy(() => import('./products/AllDetronProducts'));
const FixtureProducts = lazy(() => import('./products/FixtureProducts'));
const DetronProductDetailPage = lazy(() => import('./products/DetronProductDetailPage'));
const AboutPage = lazy(() => import('./About/About'));

const FourAxis = lazy(() => import('./products/FourAxis'));
const FiveAxis = lazy(() => import('./products/FiveAxis'));
const RcfSeries = lazy(() => import('./products/RcfSeries'));
const RcxSeries = lazy(() => import('./products/RcxSeries'));
const AutoPalletChanger = lazy(() => import('./products/AutoPalletChanger'));
const SpecialApplications = lazy(() => import('./products/SpecialApplications'));
const Accessories = lazy(() => import('./products/Accessories'));
const IntelligentControl = lazy(() => import('./products/IntelligentControl'));
const DetronModelDetailPage = lazy(() => import('./products/DetronModelDetailPage'));
const ServiceGallery = lazy(() => import('./services/ServiceGallery'));
const GalleryComingSoon = lazy(() => import('./services/GalleryComingSoon'));
const ExhibitionsPage = lazy(() => import('./services/ExhibitionsPage'));

const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));
const TimeoutPage = lazy(() => import('./pages/TimeoutPage'));

function scrollPageToTop() {
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
}

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  const navType = useNavigationType();

  useEffect(() => {
    if (hash) {
      const targetId = hash.slice(1);
      const tryScroll = () => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return true;
        }
        return false;
      };
      if (!tryScroll()) {
        const t = setTimeout(tryScroll, 260);
        return () => clearTimeout(t);
      }
      return undefined;
    }

    if (navType !== 'POP') {
      scrollPageToTop();
    }
  }, [pathname, hash, navType]);

  return null;
}

function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [splashKey, setSplashKey] = useState(0);

  const handleSplashComplete = () => {
    setShowSplash(false);
    scrollPageToTop();
    requestAnimationFrame(() => {
      scrollPageToTop();
    });
  };

  useEffect(() => {
    const handleShowSplash = () => {
      scrollPageToTop();
      setSplashKey((prev) => prev + 1);
      setShowSplash(true);
    };
    window.addEventListener('showAxisSplash', handleShowSplash);
    return () => window.removeEventListener('showAxisSplash', handleShowSplash);
  }, []);

  return (
    <ErrorBoundary>
      <BrowserRouter>
        {showSplash && <IntroSplash key={splashKey} onComplete={handleSplashComplete} />}
        <ExhibitionPopup active={!showSplash} />
        <ScrollToTop />
        <OfflineNotifier />
        <AxisChatbot />
        <div className="App">
          <div className="detron-global-backdrop" aria-hidden="true">
            <div
              className="detron-global-backdrop-img"
              style={{ backgroundImage: 'url(/images/detron.jpeg)' }}
            />
          </div>
          <PageTransition>
            <Suspense fallback={<div style={{ minHeight: '60vh' }} />}>
              <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/services" element={<ServiceGallery />} />
              <Route path="/gallery" element={<ServiceGallery />} />
              <Route path="/service" element={<ServiceGallery />} />
              <Route path="/gallery/service-gallery-2026" element={<ServiceGallery />} />
              <Route path="/gallery/service-gallery" element={<ServiceGallery />} />
              <Route path="/services/service-gallery-2026" element={<ServiceGallery />} />
              <Route path="/gallery/technical-seminar" element={<GalleryComingSoon type="seminar" />} />
              <Route path="/services/technical-seminar" element={<GalleryComingSoon type="seminar" />} />
              <Route path="/gallery/exhibitions" element={<ExhibitionsPage />} />
              <Route path="/services/exhibitions" element={<ExhibitionsPage />} />
              <Route path="/exhibitions" element={<ExhibitionsPage />} />
              
              {/* Discover Detron company profile & range overview */}
              <Route path="/products/detron" element={<DetronProducts />} />
              {/* Full All Products catalog */}
              <Route path="/products/detron/all" element={<AllDetronProducts />} />
              <Route path="/products/all" element={<AllDetronProducts />} />
              
              {/* Specific product category routes */}
              <Route path="/products/detron/4-axis" element={<FourAxis />} />
              <Route path="/products/detron/5-axis" element={<FiveAxis />} />
              <Route path="/products/detron/rcf-series" element={<RcfSeries />} />
              <Route path="/products/detron/rcf" element={<RcfSeries />} />
              <Route path="/products/detron/rcx-series" element={<RcxSeries />} />
              <Route path="/products/detron/rcx" element={<RcxSeries />} />
              <Route path="/products/detron/rcs" element={<RcxSeries />} />
              <Route path="/products/detron/auto-pallet-changer" element={<AutoPalletChanger />} />
              <Route path="/products/detron/special-application" element={<SpecialApplications />} />
              <Route path="/products/detron/special-applications" element={<SpecialApplications />} />
              <Route path="/products/detron/accessories" element={<Accessories />} />
              <Route path="/products/detron/intelligent-control" element={<IntelligentControl />} />
              
              {/* Specific model details route */}
              <Route path="/products/detron/:productId/:modelName" element={<DetronModelDetailPage />} />
              <Route path="/products/detron/:productId/:modelName/*" element={<DetronModelDetailPage />} />
              
              {/* Fallback details route */}
              <Route path="/products/detron/:productId" element={<DetronProductDetailPage />} />
              
              <Route path="/products/fixtures" element={<FixtureProducts />} />

              {/* Explicit Fallback & Testing Routes */}
              <Route path="/404" element={<NotFoundPage />} />
              <Route path="/500" element={<ServerErrorPage error={new Error("Simulated 500 API failure for demonstration")} />} />
              <Route path="/timeout" element={<TimeoutPage />} />
              
              {/* Catch-all 404 Route */}
              <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </Suspense>
          </PageTransition>
        </div>
      </BrowserRouter>
    </ErrorBoundary>
  );
}

export default App;