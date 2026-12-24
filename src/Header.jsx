import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { PRODUCT_DATABASE } from './products/productData';
import DetronText from './components/DetronText';

// Crisp inline vector SVG icons — zero Unicode emojis
function HeaderSvgIcon({ name, size = 16, color = 'currentColor', strokeWidth = 1.9, style = {} }) {
  const icons = {
    phone: (
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
    ),
    globe: (
      <>
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </>
    ),
    search: (
      <>
        <circle cx="11" cy="11" r="7" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
      </>
    ),
    home: (
      <>
        <path d="M3 10.5L12 3l9 7.5" />
        <path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5" />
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
    shield: (
      <>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <polyline points="9 12 11 14 15 10" />
      </>
    ),
    award: (
      <>
        <circle cx="12" cy="8" r="6" />
        <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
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
    wrench: (
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
    ),
    grid: (
      <>
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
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
    cam: (
      <>
        <circle cx="12" cy="12" r="9" />
        <polyline points="12 7 12 12 16 14" />
      </>
    ),
    tilt: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M7 17L17 7" />
        <path d="M7 7h4v4" />
      </>
    ),
    pallet: (
      <>
        <rect x="3" y="4" width="8" height="7" rx="1" />
        <rect x="13" y="4" width="8" height="7" rx="1" />
        <rect x="3" y="13" width="8" height="7" rx="1" />
        <rect x="13" y="13" width="8" height="7" rx="1" />
      </>
    ),
    gear: (
      <>
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
      </>
    ),
    zap: (
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    ),
    image: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <polyline points="21 15 16 10 5 21" />
      </>
    ),
    presentation: (
      <>
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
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
    industry: (
      <>
        <path d="M2 20h20" />
        <path d="M4 20V9l5 3V9l5 3V5l6 4v11" />
      </>
    ),
    mail: (
      <>
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </>
    ),
    chat: (
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    ),
    mapPin: (
      <>
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </>
    ),
    download: (
      <>
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <polyline points="7 10 12 15 17 10" />
        <line x1="12" y1="15" x2="12" y2="3" />
      </>
    ),
    chevronDown: (
      <path d="M4 9l8 8 8-8" />
    ),
    chevronRight: (
      <polyline points="9 18 15 12 9 6" />
    ),
    chevronLeft: (
      <polyline points="15 18 9 12 15 6" />
    ),
    users: (
      <>
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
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

const CATEGORY_ICON_MAP = {
  all: 'grid',
  '4-axis': 'rotary',
  'rcx-series': 'cam',
  '5-axis': 'tilt',
  'rcf-series': 'tilt',
  'auto-pallet-changer': 'pallet',
  accessories: 'gear',
  'intelligent-control': 'cpu',
  'special-application': 'zap',
};

export default function Header({ activePage }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchQuery, setSearchQuery] = useState('');

  // Unified dropdown panel state: 'about' | 'gallery' | 'products' | 'fixtures' | null
  const [openMenu, setOpenMenu] = useState(null);
  const [activeSubPanel, setActiveSubPanel] = useState(null); // e.g., 'core-tech' | 'smart-sensors'

  // Cascading Product MegaMenu states
  const [activeCategory, setActiveCategory] = useState(null);
  const [activeSeriesIndex, setActiveSeriesIndex] = useState(null);
  const [col2OffsetTop, setCol2OffsetTop] = useState(0);
  const [col3OffsetTop, setCol3OffsetTop] = useState(0);
  const [subFlyoutTop, setSubFlyoutTop] = useState(0);
  const dropdownRef = useRef(null);
  const megaMenuParentRef = useRef(null);
  const megaMenuRef = useRef(null);
  const col1Ref = useRef(null);
  const [dropdownOffsetLeft, setDropdownOffsetLeft] = useState(0);
  const leaveTimeoutRef = useRef(null);

  const computeFlyoutTop = (rowEl, clearancePx = 28, bottomReservePx = 240) => {
    if (!rowEl || !col1Ref.current) return 0;
    const rowRect = rowEl.getBoundingClientRect();
    const baseRect = col1Ref.current.getBoundingClientRect();
    const rawTop = Math.max(0, rowRect.top - baseRect.top - clearancePx);
    const maxTop = Math.max(0, window.innerHeight - baseRect.top - bottomReservePx);
    return Math.round(Math.min(rawTop, maxTop));
  };

  const handleOpenPanel = (panelName) => {
    if (leaveTimeoutRef.current) {
      clearTimeout(leaveTimeoutRef.current);
      leaveTimeoutRef.current = null;
    }
    if (openMenu !== panelName) {
      setActiveSubPanel(null);
      setSubFlyoutTop(0);
      if (panelName !== 'products') {
        setActiveCategory(null);
        setActiveSeriesIndex(null);
        setCol2OffsetTop(0);
        setCol3OffsetTop(0);
      }
    }
    setOpenMenu(panelName);
  };

  const handleScheduleClose = () => {
    if (leaveTimeoutRef.current) {
      clearTimeout(leaveTimeoutRef.current);
    }
    leaveTimeoutRef.current = setTimeout(() => {
      setOpenMenu(null);
      setActiveSubPanel(null);
      setSubFlyoutTop(0);
      setActiveCategory(null);
      setActiveSeriesIndex(null);
      setCol2OffsetTop(0);
      setCol3OffsetTop(0);
    }, 240);
  };

  const handleCloseImmediately = () => {
    if (leaveTimeoutRef.current) {
      clearTimeout(leaveTimeoutRef.current);
      leaveTimeoutRef.current = null;
    }
    setOpenMenu(null);
    setActiveSubPanel(null);
    setSubFlyoutTop(0);
    setActiveCategory(null);
    setActiveSeriesIndex(null);
    setCol2OffsetTop(0);
    setCol3OffsetTop(0);
  };

  useEffect(() => {
    return () => {
      if (leaveTimeoutRef.current) {
        clearTimeout(leaveTimeoutRef.current);
      }
    };
  }, []);

  // Viewport safety clamp for 3-stage PRODUCT RANGE flyout
  useEffect(() => {
    if (openMenu === 'products' && megaMenuRef.current && megaMenuParentRef.current) {
      const parentRect = megaMenuParentRef.current.getBoundingClientRect();
      const menuWidth = megaMenuRef.current.offsetWidth;
      const viewportWidth = window.innerWidth;
      const projectedRight = parentRect.left + menuWidth;
      if (projectedRight > viewportWidth - 16) {
        setDropdownOffsetLeft(viewportWidth - 16 - projectedRight);
      } else {
        setDropdownOffsetLeft(0);
      }
    } else {
      setDropdownOffsetLeft(0);
    }
  }, [openMenu, activeCategory, activeSeriesIndex]);

  // Smooth navigation handler that handles in-page hash scrolling & route switching cleanly
  const handleDropdownNavigation = (targetPath, options = {}) => {
    handleCloseImmediately();
    if (options.triggerSplash) {
      window.dispatchEvent(new CustomEvent('showAxisSplash'));
    }
    if (options.onAction) {
      options.onAction();
      return;
    }
    if (!targetPath) return;

    if (targetPath.startsWith('http') || targetPath.startsWith('tel:') || targetPath.startsWith('mailto:')) {
      window.open(targetPath, targetPath.startsWith('http') ? '_blank' : '_self', 'noopener,noreferrer');
      return;
    }

    const [routePart, hashPart] = targetPath.split('#');
    const targetRoute = routePart || '/';
    const currentPath = window.location.pathname;

    if (hashPart && currentPath === targetRoute) {
      const el = document.getElementById(hashPart);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    navigate(targetPath);
  };

  // Flatten all products for searching
  const allProductsList = useMemo(() => {
    const list = [];
    const seenProds = new Set();
    Object.entries(PRODUCT_DATABASE).forEach(([catId, catObj]) => {
      if (catId === 'special-applications') return;
      catObj.items.forEach(sizeItem => {
        sizeItem.products.forEach(prod => {
          const uniqueKey = `${catId}_${prod.name}`;
          if (!seenProds.has(uniqueKey)) {
            seenProds.add(uniqueKey);
            list.push({
              name: prod.name,
              badge: prod.badge || '',
              description: prod.description || '',
              size: sizeItem.size || '',
              categoryId: catId,
              categoryTitle: catObj.title,
              image: prod.image
            });
          }
        });
      });
    });
    return list;
  }, []);

  const filteredSuggestions = useMemo(() => {
    const rawQuery = searchQuery.trim().toLowerCase();
    if (!rawQuery) return [];
    const cleanQuery = rawQuery.replace(/[^a-z0-9]/g, '');

    return allProductsList.filter(prod => {
      const nameLower = prod.name.toLowerCase();
      const badgeLower = prod.badge.toLowerCase();
      const descLower = prod.description.toLowerCase();
      const sizeLower = prod.size.toLowerCase();
      const catLower = prod.categoryTitle.toLowerCase();

      const cleanName = nameLower.replace(/[^a-z0-9]/g, '');
      const cleanBadge = badgeLower.replace(/[^a-z0-9]/g, '');

      return (
        nameLower.includes(rawQuery) ||
        badgeLower.includes(rawQuery) ||
        descLower.includes(rawQuery) ||
        sizeLower.includes(rawQuery) ||
        catLower.includes(rawQuery) ||
        (cleanQuery.length > 1 && cleanName.includes(cleanQuery)) ||
        (cleanQuery.length > 1 && cleanBadge.includes(cleanQuery))
      );
    }).slice(0, 10);
  }, [searchQuery, allProductsList]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setSearchQuery('');
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // ─── DATA: PRODUCT MEGA MENU ───
  const PRODUCT_MENU_CATEGORIES = [
    {
      id: 'all',
      title: 'All Products',
      link: '/products/detron/all',
      hasArrow: true,
      series: [
        {
          name: '4 Axis Rotary Tables',
          link: '/products/detron/4-axis',
          products: [
            { name: 'GXA-125S', badge: 'Pneumatic 140 N.m', image: '/images/products_detron/4th_axis.jpg', categoryId: '4-axis' },
            { name: 'GXA-170S / GXA-170H', badge: 'Pneumatic 300 / Hydraulic 450 N.m', image: '/images/products_detron/4th_axis_pics/170mm/GXA-170S.jpg', categoryId: '4-axis' },
            { name: 'GXA-210S / GXA-210H', badge: 'Pneumatic 400 / Hydraulic 600 N.m', image: '/images/products_detron/4th_axis_pics/210mm/GXA-210S.jpg', categoryId: '4-axis' },
            { name: 'GXA-255S / GXA-255H', badge: 'Pneumatic 700 / Hydraulic 1000 N.m', image: '/images/products_detron/4th_axis_pics/255mm/GXA-255S.jpg', categoryId: '4-axis' },
            { name: 'GXA-320S / GXA-320H', badge: 'Pneumatic 1100 / Hydraulic 1500 N.m', image: '/images/products_detron/4th_axis_pics/320mm/GXA-320S.jpg', categoryId: '4-axis' },
            { name: 'GXA-400H', badge: 'Hydraulic 3000 N.m (Ø180 Thru)', image: '/images/products_detron/4th_axis_pics/400-500/GXA400H.jpg', categoryId: '4-axis' }
          ]
        },
        {
          name: '5 Axis Tilt Rotary Tables',
          link: '/products/detron/5-axis',
          products: [
            { name: 'GXA-170T', badge: 'Ø170mm Tilting 5-Axis', image: '/images/products_detron/5th_axis_pics/170mm/GXA-170T.jpg', categoryId: '5-axis' },
            { name: 'GXA-210T', badge: 'Ø210mm Tilting 5-Axis', image: '/images/products_detron/5th_axis_pics/210mm/GXA-210T.jpg', categoryId: '5-axis' },
            { name: 'GTF-170', badge: 'High Rigidity 5th Axis', image: '/images/products_detron/5th_axis_pics/170mm/GTF-170.jpg', categoryId: '5-axis' },
            { name: 'GTF-210', badge: 'High Rigidity 5th Axis', image: '/images/products_detron/5th_axis_pics/210mm/GTF-210.jpg', categoryId: '5-axis' },
            { name: 'DVA-170', badge: 'Direct Drive DDR 5-Axis', image: '/images/products_detron/5th_axis_pics/170mm/DVA-170.jpg', categoryId: '5-axis' }
          ]
        },
        {
          name: 'RCF Series (Roller Gear Cam)',
          link: '/products/detron/rcf-series',
          products: [
            { name: 'RCF-170S / RCF-170H', badge: 'Backlash Roller Cam', image: '/images/products_detron/5th_axis.jpg', categoryId: 'rcf-series' },
            { name: 'RCF-210S / RCF-210H', badge: 'Roller Cam Tilt Table', image: '/images/products_detron/5th_axis.jpg', categoryId: 'rcf-series' },
            { name: 'RCF-255H', badge: 'Hydraulic 1000/1270 N.m', image: '/images/products_detron/5th_axis.jpg', categoryId: 'rcf-series' },
            { name: 'RCF-320H', badge: 'Hydraulic 1270/1600 N.m', image: '/images/products_detron/5th_axis.jpg', categoryId: 'rcf-series' }
          ]
        },
        {
          name: 'RCX Series (Roller Cam 4th Axis)',
          link: '/products/detron/rcx-series',
          products: [
            { name: 'RCX-170S / RCX-170H', badge: 'Backlash Roller Cam 83.3 RPM', image: '/images/products_detron/4th_axis.jpg', categoryId: 'rcx-series' },
            { name: 'RCX-210S / RCX-210H', badge: 'Roller Cam 400/600 N.m', image: '/images/products_detron/4th_axis.jpg', categoryId: 'rcx-series' },
            { name: 'RCX-250ES / RCX-250EH', badge: 'Enlarged Ø255mm 83.3 RPM', image: '/images/products_detron/4th_axis.jpg', categoryId: 'rcx-series' },
            { name: 'RCX-255H', badge: 'Hydraulic 1270 N.m (Ø100 Thru)', image: '/images/products_detron/4th_axis.jpg', categoryId: 'rcx-series' },
            { name: 'RCX-320H', badge: 'Hydraulic 1600 N.m (Ø140 Thru)', image: '/images/products_detron/4th_axis.jpg', categoryId: 'rcx-series' },
            { name: 'RCX-400H', badge: 'Hydraulic 3000 N.m (Ø180 Thru)', image: '/images/products_detron/4th_axis.jpg', categoryId: 'rcx-series' },
            { name: 'RCX-500H / RCX-500HL', badge: 'Hydraulic 3600 N.m (Ø220 Thru)', image: '/images/products_detron/4th_axis.jpg', categoryId: 'rcx-series' }
          ]
        },
        {
          name: 'Auto Pallet Changers (APC)',
          link: '/products/detron/auto-pallet-changer',
          products: [
            { name: 'AP-400', badge: 'Dual Pallet 400mm Table', image: '/images/products_detron/Auto-Pallet-changer.jpg', categoryId: 'auto-pallet-changer' },
            { name: 'AP-500', badge: 'Dual Pallet 500mm Table', image: '/images/products_detron/Auto-Pallet-changer.jpg', categoryId: 'auto-pallet-changer' },
            { name: 'APC-630', badge: 'Heavy Hydraulic APC 630mm', image: '/images/products_detron/Auto-Pallet-changer.jpg', categoryId: 'auto-pallet-changer' },
            { name: 'APC-800', badge: 'Heavy Hydraulic APC 800mm', image: '/images/products_detron/Auto-Pallet-changer.jpg', categoryId: 'auto-pallet-changer' }
          ]
        },
        {
          name: 'Supporting Accessories',
          link: '/products/detron/accessories',
          products: [
            { name: 'Manual Tailstock TS-125 / TS-170', badge: 'Precision Tailstock', image: '/images/products_detron/accessories/Tailstock.jpg', categoryId: 'accessories' },
            { name: 'Pneumatic Tailstock PTS-210 / PTS-255', badge: 'Pneumatic Clamping', image: '/images/products_detron/accessories/Tailstock.jpg', categoryId: 'accessories' },
            { name: 'Rotary Joints (2/4/6/8 Port)', badge: 'Hydraulic / Pneumatic', image: '/images/products_detron/accessories/Bridge-Unit.jpg', categoryId: 'accessories' },
            { name: 'Air-over-Oil Booster Unit ABR-50', badge: 'Pressure Intensifier', image: '/images/products_detron/accessories/Air-booster-Unit-ABR-50.jpg', categoryId: 'accessories' }
          ]
        },
        {
          name: 'Intelligent Control Systems',
          link: '/products/detron/intelligent-control',
          products: [
            { name: 'SAC-10 Single Axis Controller', badge: 'Standalone LCD Unit', image: '/images/products_detron/Inteligent_control/detron_sac_pro_single_axis_controller.jpg', categoryId: 'intelligent-control' },
            { name: 'MAC-200 Dual Axis Synchronizer', badge: 'Multi-Axis Sync', image: '/images/products_detron/Inteligent_control/Detron_i4.0-RT_intellegent_data_box.jpg', categoryId: 'intelligent-control' },
            { name: 'Detron i4.0-RT Data Box', badge: 'Industry 4.0 Module', image: '/images/products_detron/Inteligent_control/Detron_i4.0-RT_intellegent_data_box.jpg', categoryId: 'intelligent-control' }
          ]
        },
        {
          name: 'Special Applications & DDR',
          link: '/products/detron/special-application',
          products: [
            { name: 'Turnkey DDR Direct Drive Systems', badge: 'Backlash DDR', image: '/images/products_detron/Special-Application.jpg', categoryId: 'special-application' },
            { name: 'Multi-Spindle Custom 4-Axis', badge: 'Production Solutions', image: '/images/products_detron/Special-Application.jpg', categoryId: 'special-application' },
            { name: 'Custom Tilting Trunnion Tables', badge: 'Heavy 5-Axis Solutions', image: '/images/products_detron/Special-Application.jpg', categoryId: 'special-application' }
          ]
        }
      ]
    },
    {
      id: '4-axis',
      title: '4 Axis',
      link: '/products/detron/4-axis',
      hasArrow: true,
      series: [
        {
          name: 'GXA-S Series (Pneumatic)',
          link: '/products/detron/4-axis',
          products: [
            { name: 'GXA-125S', badge: 'Pneumatic 140 N.m', image: '/images/products_detron/4th_axis.jpg', categoryId: '4-axis' },
            { name: 'GXA-170S', badge: 'Pneumatic 300 N.m', image: '/images/products_detron/4th_axis_pics/170mm/GXA-170S.jpg', categoryId: '4-axis' },
            { name: 'GXA-210S', badge: 'Pneumatic 400 N.m', image: '/images/products_detron/4th_axis_pics/210mm/GXA-210S.jpg', categoryId: '4-axis' },
            { name: 'GXA-255S', badge: 'Pneumatic 700 N.m', image: '/images/products_detron/4th_axis_pics/255mm/GXA-255S.jpg', categoryId: '4-axis' },
            { name: 'GXA-320S', badge: 'Pneumatic 1100 N.m', image: '/images/products_detron/4th_axis_pics/320mm/GXA-320S.jpg', categoryId: '4-axis' },
            { name: 'GXA-400S', badge: 'Pneumatic 1800 N.m', image: '/images/products_detron/4th_axis_pics/400-500/GXA400H.jpg', categoryId: '4-axis' }
          ]
        },
        {
          name: 'GXA-H / GX-H (Hydraulic)',
          link: '/products/detron/4-axis',
          products: [
            { name: 'GXA-170H', badge: 'Hydraulic 450 N.m', image: '/images/products_detron/4th_axis_pics/170mm/GXA-170S.jpg', categoryId: '4-axis' },
            { name: 'GXA-210H', badge: 'Hydraulic 600 N.m', image: '/images/products_detron/4th_axis_pics/210mm/GXA-210S.jpg', categoryId: '4-axis' },
            { name: 'GXA-255H', badge: 'Hydraulic 1000 N.m', image: '/images/products_detron/4th_axis_pics/255mm/GXA-255S.jpg', categoryId: '4-axis' },
            { name: 'GXA-320H', badge: 'Hydraulic 1500 N.m', image: '/images/products_detron/4th_axis_pics/320mm/GXA-320S.jpg', categoryId: '4-axis' },
            { name: 'GXA-400H', badge: 'Hydraulic 3000 N.m', image: '/images/products_detron/4th_axis_pics/400-500/GXA400H.jpg', categoryId: '4-axis' },
            { name: 'GXA-500HII', badge: 'Hydraulic 3600 N.m', image: '/images/products_detron/4th_axis_pics/400-500/GX-500H.jpg', categoryId: '4-axis' },
            { name: 'GX-630H', badge: 'Hydraulic 6000 N.m', image: '/images/products_detron/4th_axis_pics/630-800/GX-630H.jpg', categoryId: '4-axis' },
            { name: 'GX-800H', badge: 'Hydraulic 8000 N.m', image: '/images/products_detron/4th_axis_pics/630-800/GX-800H.jpg', categoryId: '4-axis' }
          ]
        },
        {
          name: 'GXA-2W Series (Dual Spindle)',
          link: '/products/detron/4-axis',
          products: [
            { name: 'GXA-170S-2W-250', badge: 'Dual Spindle (250mm Pitch)', image: '/images/products_detron/4th_axis_pics/GXA-170S-2W-250.png', categoryId: '4-axis' },
            { name: 'GXA-210S-2W-300', badge: 'Dual Spindle (300mm Pitch)', image: '/images/products_detron/4th_axis_pics/GXA-170S-2W-250.png', categoryId: '4-axis' },
            { name: 'GXA-255S-2W-350', badge: 'Dual Spindle (350mm Pitch)', image: '/images/products_detron/4th_axis_pics/GXA-170S-2W-250.png', categoryId: '4-axis' },
            { name: 'GXA-320S-2W-400', badge: 'Dual Spindle (400mm Pitch)', image: '/images/products_detron/4th_axis_pics/GXA-170S-2W-250.png', categoryId: '4-axis' }
          ]
        },
        {
          name: 'GXA-L Series (Left Motor Mount)',
          link: '/products/detron/4-axis',
          products: [
            { name: 'GXA-170SL / GXA-170HL', badge: 'Left-Hand Motor Mount', image: '/images/products_detron/4th_axis_pics/170mm/GXA170SL.jpg', categoryId: '4-axis' },
            { name: 'GVA-210SL / GVA-210HL', badge: 'Left-Hand Motor Mount', image: '/images/products_detron/4th_axis_pics/210mm/GVA-210SL.jpg', categoryId: '4-axis' },
            { name: 'GVA-255SL / GVA-255HL', badge: 'Left-Hand Motor Mount', image: '/images/products_detron/4th_axis_pics/255mm/GVA-255SL.jpg', categoryId: '4-axis' },
            { name: 'GXA-320SL / GXA-320HL', badge: 'Left-Hand Motor Mount', image: '/images/products_detron/4th_axis_pics/320mm/GXA-320SL.jpg', categoryId: '4-axis' },
            { name: 'GXA-400HL / GXA-500HIIL', badge: 'Left-Hand Motor Mount', image: '/images/products_detron/4th_axis_pics/400-500/GXA400H.jpg', categoryId: '4-axis' }
          ]
        },
        {
          name: 'RCX Series (Rear Motor)',
          link: '/products/detron/4-axis',
          products: [
            { name: 'RCX-210S / RCX-210H', badge: 'Rear Motor Compact', image: '/images/products_detron/4th_axis_pics/210mm/GXA-210S.jpg', categoryId: '4-axis' },
            { name: 'RCX-255S / RCX-255H', badge: 'Rear Motor Compact', image: '/images/products_detron/4th_axis_pics/255mm/GXA-255S.jpg', categoryId: '4-axis' },
            { name: 'RCX-320S / RCX-320H', badge: 'Rear Motor Compact', image: '/images/products_detron/4th_axis_pics/320mm/GXA-320S.jpg', categoryId: '4-axis' }
          ]
        },
        {
          name: 'GVA-B Series (Backside Motor)',
          link: '/products/detron/4-axis',
          products: [
            { name: 'GV-170SB', badge: 'Backside Motor (250 N.m)', image: '/images/products_detron/4th_axis_pics/170mm/GV-170SB.jpg', categoryId: '4-axis' },
            { name: 'GVA-210SB', badge: 'Backside Motor (400 N.m)', image: '/images/products_detron/4th_axis_pics/210mm/GVA210SB.jpg', categoryId: '4-axis' },
            { name: 'GVA-255SB', badge: 'Backside Motor (700 N.m)', image: '/images/products_detron/4th_axis_pics/255mm/GVA-255SB.jpg', categoryId: '4-axis' },
            { name: 'GV-320SB', badge: 'Backside Motor (1100 N.m)', image: '/images/products_detron/4th_axis_pics/320mm/GVA-320SB.jpg', categoryId: '4-axis' }
          ]
        },
        {
          name: 'DV Series (Direct Drive DDR)',
          link: '/products/detron/4-axis',
          products: [
            { name: 'DV-170P', badge: 'Direct Drive (250 RPM)', image: '/images/products_detron/4th_axis_pics/170mm/Dv170p.jpg', categoryId: '4-axis' },
            { name: 'DV-210P', badge: 'Direct Drive (250 RPM)', image: '/images/products_detron/4th_axis_pics/210mm/DV-210P.jpg', categoryId: '4-axis' },
            { name: 'DV-255P', badge: 'Direct Drive (200 RPM)', image: '/images/products_detron/4th_axis_pics/255mm/DV-255P.jpg', categoryId: '4-axis' }
          ]
        }
      ]
    },
    {
      id: 'rcx-series',
      title: 'RCX Series',
      link: '/products/detron/rcx-series',
      hasArrow: true,
      series: [
        {
          name: 'RCX Series (Roller Gear Cam 4th Axis)',
          link: '/products/detron/rcx-series',
          products: [
            { name: 'RCX-170S / RCX-170H', badge: 'Backlash Roller Cam 83.3 RPM', image: '/images/products_detron/4th_axis.jpg', categoryId: 'rcx-series' },
            { name: 'RCX-210S / RCX-210H', badge: 'Roller Cam 400/600 N.m', image: '/images/products_detron/4th_axis.jpg', categoryId: 'rcx-series' },
            { name: 'RCX-250ES / RCX-250EH', badge: 'Enlarged Ø255mm 83.3 RPM', image: '/images/products_detron/4th_axis.jpg', categoryId: 'rcx-series' },
            { name: 'RCX-255H', badge: 'Hydraulic 1270 N.m (Ø100 Thru)', image: '/images/products_detron/4th_axis.jpg', categoryId: 'rcx-series' },
            { name: 'RCX-320H', badge: 'Hydraulic 1600 N.m (Ø140 Thru)', image: '/images/products_detron/4th_axis.jpg', categoryId: 'rcx-series' },
            { name: 'RCX-400H', badge: 'Hydraulic 3000 N.m (Ø180 Thru)', image: '/images/products_detron/4th_axis.jpg', categoryId: 'rcx-series' },
            { name: 'RCX-500H / RCX-500HL', badge: 'Hydraulic 3600 N.m (Ø220 Thru)', image: '/images/products_detron/4th_axis.jpg', categoryId: 'rcx-series' }
          ]
        }
      ]
    },
    {
      id: '5-axis',
      title: '5 Axis',
      link: '/products/detron/5-axis',
      hasArrow: true,
      series: [
        {
          name: 'GXA-T Series (Dual Axis Tilting)',
          link: '/products/detron/5-axis',
          products: [
            { name: 'GXA-170T', badge: 'Ø170mm Dual-Axis 5-Axis', image: '/images/products_detron/5th_axis_pics/170mm/GXA-170T.jpg', categoryId: '5-axis' },
            { name: 'GXA-210T', badge: 'Ø210mm Dual-Axis 5-Axis', image: '/images/products_detron/5th_axis_pics/210mm/GXA-210T.jpg', categoryId: '5-axis' },
            { name: 'GXA-255T', badge: 'Ø255mm Dual-Axis 5-Axis', image: '/images/products_detron/5th_axis_pics/255mm/GXA-255T.jpg', categoryId: '5-axis' },
            { name: 'GXA-320T', badge: 'Ø320mm Dual-Axis 5-Axis', image: '/images/products_detron/5th_axis_pics/320mm/GXA-320T.jpg', categoryId: '5-axis' }
          ]
        },
        {
          name: 'GTF Series (Heavy-Rigidity 5-Axis)',
          link: '/products/detron/5-axis',
          products: [
            { name: 'GTF-170', badge: 'High Rigidity 5th Axis', image: '/images/products_detron/5th_axis_pics/170mm/GTF-170.jpg', categoryId: '5-axis' },
            { name: 'GTF-210', badge: 'High Rigidity 5th Axis', image: '/images/products_detron/5th_axis_pics/210mm/GTF-210.jpg', categoryId: '5-axis' },
            { name: 'GTF-255', badge: 'High Rigidity 5th Axis', image: '/images/products_detron/5th_axis_pics/255mm/GTF-255.jpg', categoryId: '5-axis' },
            { name: 'GTF-320', badge: 'High Rigidity 5th Axis', image: '/images/products_detron/5th_axis_pics/320mm/GTF-320.jpg', categoryId: '5-axis' }
          ]
        },
        {
          name: 'GTFA Multi-Spindle Series',
          link: '/products/detron/5-axis',
          products: [
            { name: 'GTFA-170-2W', badge: '2-Spindle 5-Axis Indexer', image: '/images/products_detron/5th_axis_pics/GFA_contact_type_multispindle/GFA-170S-2W.jpg', categoryId: '5-axis' },
            { name: 'GTFA-210-2W', badge: '2-Spindle 5-Axis Indexer', image: '/images/products_detron/5th_axis_pics/GFA_contact_type_multispindle/GFA-210S-2W.jpg', categoryId: '5-axis' }
          ]
        },
        {
          name: 'DVA Series (Direct Drive 5-Axis)',
          link: '/products/detron/5-axis',
          products: [
            { name: 'DVA-170', badge: 'Direct Drive DDR 5-Axis', image: '/images/products_detron/5th_axis_pics/170mm/DVA-170.jpg', categoryId: '5-axis' },
            { name: 'DVA-210', badge: 'Direct Drive DDR 5-Axis', image: '/images/products_detron/5th_axis_pics/210mm/DVA-210.jpg', categoryId: '5-axis' }
          ]
        },
        {
          name: 'RCX-T / RCTFE Series',
          link: '/products/detron/5-axis',
          products: [
            { name: 'RCX-210T', badge: 'Rear Motor Tilting 5-Axis', image: '/images/products_detron/5th_axis_pics/210mm/RCX-210T.jpg', categoryId: '5-axis' },
            { name: 'RCX-255T', badge: 'Rear Motor Tilting 5-Axis', image: '/images/products_detron/5th_axis_pics/255mm/RCX-255T.jpg', categoryId: '5-axis' },
            { name: 'RCTFE-170', badge: 'Compact Multi-Axis Tilt', image: '/images/products_detron/5th_axis_pics/RXCFE/RCTFE-170.jpg', categoryId: '5-axis' }
          ]
        }
      ]
    },
    {
      id: 'rcf-series',
      title: 'RCF Series',
      link: '/products/detron/rcf-series',
      hasArrow: true,
      series: [
        {
          name: 'RCF Series (Roller Gear Cam)',
          link: '/products/detron/rcf-series',
          products: [
            { name: 'RCF-170S / RCF-170H', badge: 'Backlash Roller Cam', image: '/images/products_detron/5th_axis.jpg', categoryId: 'rcf-series' },
            { name: 'RCF-210S / RCF-210H', badge: 'Roller Cam Tilt Table', image: '/images/products_detron/5th_axis.jpg', categoryId: 'rcf-series' },
            { name: 'RCF-255H', badge: 'Hydraulic 1000/1270 N.m', image: '/images/products_detron/5th_axis.jpg', categoryId: 'rcf-series' },
            { name: 'RCF-320H', badge: 'Hydraulic 1270/1600 N.m', image: '/images/products_detron/5th_axis.jpg', categoryId: 'rcf-series' }
          ]
        }
      ]
    },
    {
      id: 'auto-pallet-changer',
      title: 'Auto Pallet Changer',
      link: '/products/detron/auto-pallet-changer',
      hasArrow: true,
      series: [
        {
          name: 'Dual Pallet APC Series',
          link: '/products/detron/auto-pallet-changer',
          products: [
            { name: 'AP-400', badge: 'Dual Pallet 400mm Table', image: '/images/products_detron/Auto-Pallet-changer.jpg', categoryId: 'auto-pallet-changer' },
            { name: 'AP-500', badge: 'Dual Pallet 500mm Table', image: '/images/products_detron/Auto-Pallet-changer.jpg', categoryId: 'auto-pallet-changer' }
          ]
        },
        {
          name: 'Hydraulic Turnkey APC',
          link: '/products/detron/auto-pallet-changer',
          products: [
            { name: 'APC-630', badge: 'Heavy Hydraulic APC 630mm', image: '/images/products_detron/Auto-Pallet-changer.jpg', categoryId: 'auto-pallet-changer' },
            { name: 'APC-800', badge: 'Heavy Hydraulic APC 800mm', image: '/images/products_detron/Auto-Pallet-changer.jpg', categoryId: 'auto-pallet-changer' }
          ]
        },
        {
          name: 'Fast-Cycle Pallet Changers',
          link: '/products/detron/auto-pallet-changer',
          products: [
            { name: 'Fast-Cycle 2-Pallet System', badge: 'Ultra Fast Indexing Cycle', image: '/images/products_detron/Auto-Pallet-changer.jpg', categoryId: 'auto-pallet-changer' },
            { name: 'Turnkey VMC Automation Cell', badge: 'Complete Robot / APC Setup', image: '/images/products_detron/Auto-Pallet-changer.jpg', categoryId: 'auto-pallet-changer' }
          ]
        }
      ]
    },
    {
      id: 'accessories',
      title: 'Accessories',
      link: '/products/detron/accessories',
      hasArrow: true,
      series: [
        {
          name: 'Pneumatic & Hydraulic Tailstocks',
          link: '/products/detron/accessories',
          products: [
            { name: 'Manual Tailstock TS-125 / TS-170', badge: 'Precision Manual Tailstock', image: '/images/products_detron/accessories/Tailstock.jpg', categoryId: 'accessories' },
            { name: 'Pneumatic Tailstock PTS-210 / PTS-255', badge: 'Pneumatic Clamping Tailstock', image: '/images/products_detron/accessories/Tailstock.jpg', categoryId: 'accessories' },
            { name: 'Hydraulic Tailstock HTS-320 / HTS-400', badge: 'Hydraulic Heavy Tailstock', image: '/images/products_detron/accessories/Tailstock.jpg', categoryId: 'accessories' }
          ]
        },
        {
          name: 'Rotary Joints & Distributing Rings',
          link: '/products/detron/accessories',
          products: [
            { name: '2-Port / 4-Port Rotary Joint', badge: 'High Pressure Hydraulic/Air', image: '/images/products_detron/accessories/Bridge-Unit.jpg', categoryId: 'accessories' },
            { name: '6-Port / 8-Port Distributing Ring', badge: 'Multi-Circuit Distributing', image: '/images/products_detron/accessories/Bridge-Unit.jpg', categoryId: 'accessories' }
          ]
        },
        {
          name: 'Support Tables & Center Rests',
          link: '/products/detron/accessories',
          products: [
            { name: 'Rotary Support Table ST-210 / ST-255', badge: 'Heavy Support Table', image: '/images/products_detron/accessories/Bridge-Unit.jpg', categoryId: 'accessories' },
            { name: 'Hydraulic Brake Support ST-320H', badge: 'Hydraulic Clamped Support', image: '/images/products_detron/accessories/Bridge-Unit.jpg', categoryId: 'accessories' }
          ]
        },
        {
          name: 'Booster Cylinders & Chucks',
          link: '/products/detron/accessories',
          products: [
            { name: 'Air-over-Oil Booster Unit ABR-50', badge: 'Pressure Intensifier', image: '/images/products_detron/accessories/Air-booster-Unit-ABR-50.jpg', categoryId: 'accessories' },
            { name: 'High Precision Scroll Chuck', badge: 'Manual & Hydraulic Chuck', image: '/images/products_detron/accessories/Chuck.jpg', categoryId: 'accessories' }
          ]
        }
      ]
    },
    {
      id: 'intelligent-control',
      title: 'Smart',
      link: '/products/detron/intelligent-control',
      hasArrow: true,
      series: [
        {
          name: 'SAC Single Axis Controllers',
          link: '/products/detron/intelligent-control',
          products: [
            { name: 'SAC-10 Single Axis Controller', badge: 'LCD Screen Standalone Controller', image: '/images/products_detron/Inteligent_control/detron_sac_pro_single_axis_controller.jpg', categoryId: 'intelligent-control' },
            { name: 'SAC-20 High-Speed Indexer', badge: 'Program Memory M-Code Control', image: '/images/products_detron/Inteligent_control/detron_sac_pro_single_axis_controller.jpg', categoryId: 'intelligent-control' }
          ]
        },
        {
          name: 'MAC Multi Axis Controllers',
          link: '/products/detron/intelligent-control',
          products: [
            { name: 'MAC-200 Dual Axis Synchronizer', badge: 'Simultaneous 4th/5th Axis Sync', image: '/images/products_detron/Inteligent_control/Detron_i4.0-RT_intellegent_data_box.jpg', categoryId: 'intelligent-control' },
            { name: 'Detron i4.0-RT Data Box', badge: 'Industry 4.0 Intelligent Hub', image: '/images/products_detron/Inteligent_control/Detron_i4.0-RT_intellegent_data_box.jpg', categoryId: 'intelligent-control' }
          ]
        },
        {
          name: 'Operator Pendants & Handwheels',
          link: '/products/detron/intelligent-control',
          products: [
            { name: 'Detron MPG Handwheel Pendant', badge: 'Manual Pulse Generator', image: '/images/products_detron/Inteligent_control/detron_sac_pro_single_axis_controller.jpg', categoryId: 'intelligent-control' },
            { name: 'CNC Wire Harness & Interface Kit', badge: 'Plug & Play Integration', image: '/images/products_detron/Inteligent_control/Detron_i4.0-RT_intellegent_data_box.jpg', categoryId: 'intelligent-control' }
          ]
        }
      ]
    },
    {
      id: 'special-application',
      title: 'Special Applications',
      link: '/products/detron/special-application',
      hasArrow: true,
      series: [
        {
          name: 'Turnkey DDR Integration',
          link: '/products/detron/special-application',
          products: [
            { name: 'Direct-Drive Large Turnkey Table', badge: 'Backlash DDR Solution', image: '/images/products_detron/Special-Application.jpg', categoryId: 'special-application' },
            { name: 'High-Speed DDR Indexer', badge: '500+ RPM Spindle Indexing', image: '/images/products_detron/Special-Application.jpg', categoryId: 'special-application' }
          ]
        },
        {
          name: 'Multi-Axis CNC Solutions',
          link: '/products/detron/special-application',
          products: [
            { name: 'Multi-Spindle 4-Axis Fixture System', badge: 'Production Machining Solution', image: '/images/products_detron/Special-Application.jpg', categoryId: 'special-application' },
            { name: 'Custom Tilting Trunnion Table', badge: 'Heavy 5-Axis Fixture System', image: '/images/products_detron/Special-Application.jpg', categoryId: 'special-application' }
          ]
        },
        {
          name: 'Custom Hydraulic Fixtures',
          link: '/products/detron/special-application',
          products: [
            { name: 'GFA-H BT-40/50 Fixture Interface', badge: 'BT Interface Clamping', image: '/images/products_detron/special_application/GFA-H-with-BT-4050-fixture-interface.jpg', categoryId: 'special-application' },
            { name: 'Automated Hydraulic Clamping Fixture', badge: 'Turnkey Auto Clamping', image: '/images/products_detron/Special-Application.jpg', categoryId: 'special-application' }
          ]
        }
      ]
    }
  ];

  // ─── DATA: ABOUT CASCADING MENU ───
  const ABOUT_MENU_ITEMS = [
    {
      id: 'company-profile',
      icon: 'building',
      title: 'Company Profile',
      subtitle: 'Established 2014 • Chennai & Coimbatore Hubs',
      to: '/about'
    },
    // {
    //   id: 'detron-alliance',
    //   icon: 'globe',
    //   title: 'Detron Global Alliance',
    //   subtitle: 'Sole Authorized Partner — Detron Taiwan',
    //   to: '/about'
    // },
    {
      id: 'core-tech',
      icon: 'cpu',
      title: 'Core Technology',
      subtitle: 'Rotary Indexing, DDR, Cam & CNC Interfacing',
      to: '/products/detron',
      subItems: [
        {
          icon: 'rotary',
          title: 'Dual-Lead Worm Indexing',
          subtitle: 'Backlash adjustment & rigid clamping',
          to: '/products/detron/4-axis'
        },
        {
          icon: 'cam',
          title: 'Roller Gear Cam (RCX / RCF)',
          subtitle: 'High-speed 83.3 RPM wear-free precision',
          to: '/products/detron/rcx-series'
        },
        {
          icon: 'zap',
          title: 'Direct Drive (DDR) Integration',
          subtitle: 'Ultra-fast torque motor rotary platforms',
          to: '/products/detron/special-application'
        },
        {
          icon: 'cpu',
          title: 'Multi-Controller Interfacing',
          subtitle: 'FANUC, Mitsubishi, Siemens & Heidenhain',
          to: '/products/detron/intelligent-control'
        },
        {
          icon: 'shield',
          title: 'Sub-Micron Granite Metrology',
          subtitle: 'Class-00 surface plate & laser calibration',
          to: '/gallery/service-gallery'
        }
      ]
    },
    {
      id: 'quality-policy',
      icon: 'shield',
      title: 'Quality Policy & Best Practices',
      subtitle: 'CAD Standards, On-Time Delivery & Testing',
      to: '/#home-quality'
    },
    {
      id: 'engineering-team',
      icon: 'users',
      title: 'Lifecycle Service & Support',
      subtitle: 'Overhaul, Preventive AMC & Pan-India Dispatch',
      to: '/gallery/service-gallery'
    }
  ];

  // ─── DATA: CUSTOM FIXTURES CASCADING MENU ───
  const FIXTURE_MENU_ITEMS = [
    {
      id: 'fixture-overview',
      icon: 'wrench',
      title: 'Fixture Solutions Overview',
      subtitle: 'Hydraulic & Manual Workholding Architecture',
      to: '/products/fixtures'
    },
    {
      id: 'smart-sensors',
      icon: 'sensor',
      title: 'Smart Sensor Fixturing',
      subtitle: 'Seating Verification & Robotic Readiness',
      to: '/products/fixtures',
      subItems: [
        {
          icon: 'shield',
          title: 'Part-Seating Confirmation',
          subtitle: 'Pneumatic air-gap & hydraulic pressure checks',
          to: '/products/fixtures'
        },
        {
          icon: 'sensor',
          title: 'Part-Presence Sensing',
          subtitle: 'Automated machine cycle-start safety interlocks',
          to: '/products/fixtures'
        },
        {
          icon: 'gear',
          title: 'Datum Wash Systems',
          subtitle: 'Automated chip flushing for ±0.01 mm repeatability',
          to: '/products/fixtures'
        },
        {
          icon: 'pallet',
          title: 'Robotic Load / Unload Ready',
          subtitle: 'Seamless gantry & pallet cell integration',
          to: '/products/fixtures'
        }
      ]
    },
    {
      id: 'target-industries',
      icon: 'industry',
      title: 'Target Industries',
      subtitle: 'Automotive, Aerospace, Mining, Energy & Power',
      to: '/products/fixtures#industries'
    },
    {
      id: 'in-house-mfg',
      icon: 'building',
      title: 'In-House CAD & Build',
      subtitle: 'Ayanambakkam Facility • Design, Trial & Validation',
      to: '/products/fixtures#manufacturing'
    },
    {
      id: 'request-fixture',
      icon: 'mail',
      title: 'Request Custom Fixture Quote',
      subtitle: 'Send component drawings & machining specs',
      to: '/contact'
    }
  ];

  const selectedCategoryData = activeCategory ? PRODUCT_MENU_CATEGORIES.find(c => c.id === activeCategory) : null;
  const activeSeriesList = selectedCategoryData?.series || [];
  const selectedSeriesData = (activeSeriesIndex !== null && activeSeriesList[activeSeriesIndex]) ? activeSeriesList[activeSeriesIndex] : null;
  const activeProductList = selectedSeriesData?.products || [];

  const activeAboutSub = ABOUT_MENU_ITEMS.find(item => item.id === activeSubPanel && item.subItems);
  const activeFixtureSub = FIXTURE_MENU_ITEMS.find(item => item.id === activeSubPanel && item.subItems);

  const isGalleryActive = ['services', 'gallery', 'seminar', 'exhibitions'].includes(activePage);
  const isDiscoverDetronActive = location.pathname === '/products/detron' || location.pathname === '/products/detron/';
  const isProductActive = activePage === 'detron' && !isDiscoverDetronActive;

  return (
    <div style={styles.fixedHeaderGroup} onMouseLeave={handleScheduleClose}>
      <style>{`
        @keyframes axisNavReveal {
          0% {
            opacity: 0;
            transform: translateY(10px) scale(0.985);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        @keyframes axisFlyoutRight {
          0% {
            opacity: 0;
            transform: translateX(-8px);
          }
          100% {
            opacity: 1;
            transform: translateX(0);
          }
        }
        @keyframes axisFlyoutLeft {
          0% {
            opacity: 0;
            transform: translateX(8px);
          }
          100% {
            opacity: 1;
            transform: translateX(0);
          }
        }
        @keyframes axisPhoneLeftToRight {
          0% {
            transform: translateX(-50%);
          }
          100% {
            transform: translateX(0%);
          }
        }
        .axis-phone-ticker-viewport {
          flex: 1;
          min-width: 0;
          width: 100%;
          overflow: hidden;
          display: inline-flex;
          align-items: center;
          mask-image: linear-gradient(90deg, transparent 0%, #000 3%, #000 97%, transparent 100%);
          -webkit-mask-image: linear-gradient(90deg, transparent 0%, #000 3%, #000 97%, transparent 100%);
        }
        .axis-phone-ticker-track {
          display: inline-flex;
          align-items: center;
          width: max-content;
          white-space: nowrap;
          will-change: transform;
          animation: axisPhoneLeftToRight 26s linear infinite;
        }
        .axis-phone-ticker-viewport:hover .axis-phone-ticker-track {
          animation-play-state: paused;
        }
        .axis-topbar-static-meta {
          display: inline-flex;
          align-items: center;
          gap: 16px;
          flex-shrink: 0;
          white-space: nowrap;
        }
        @media (max-width: 960px) {
          .axis-topbar-static-meta {
            display: none;
          }
        }
        .axis-panel-reveal {
          animation: axisNavReveal 0.22s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .axis-flyout-right {
          animation: axisFlyoutRight 0.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .axis-flyout-left {
          animation: axisFlyoutLeft 0.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .axis-nav-trigger {
          position: relative;
          display: inline-flex;
          align-items: center;
          gap: 5px;
          cursor: pointer;
          text-decoration: none;
          font-family: var(--font-sans, 'Inter', sans-serif);
          font-size: 13px;
          font-weight: 800;
          letter-spacing: 0.045em;
          line-height: 1.2;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
          text-rendering: geometricPrecision;
          padding: 7px 10px;
          border-radius: 5px;
          color: #0f172a;
          background: none;
          border: none;
          transition: color 0.2s ease, background-color 0.2s ease;
          white-space: nowrap;
        }
        .axis-nav-trigger::after {
          content: '';
          position: absolute;
          left: 9px;
          right: 9px;
          bottom: 2px;
          height: 2px;
          background-color: #E30613;
          border-radius: 2px;
          transform: scaleX(0);
          transform-origin: center;
          transition: transform 0.24s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .axis-nav-trigger:hover,
        .axis-nav-trigger.open,
        .axis-nav-trigger.active {
          color: #E30613 !important;
          background-color: rgba(227, 6, 19, 0.05);
        }
        .axis-nav-trigger:hover::after,
        .axis-nav-trigger.open::after,
        .axis-nav-trigger.active::after {
          transform: scaleX(1);
        }
        .axis-drop-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 10px 12px;
          border-radius: 6px;
          text-decoration: none;
          border: 1px solid transparent;
          box-sizing: border-box;
          cursor: pointer;
          transition: background-color 0.18s ease, border-color 0.18s ease, transform 0.18s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.18s ease;
        }
        .axis-drop-item:hover,
        .axis-drop-item.sub-active {
          background-color: #f8fafc;
          border-color: #e2e8f0;
          transform: translateX(3px);
          box-shadow: 0 4px 12px rgba(15, 23, 42, 0.05);
        }
        .axis-drop-item.left-dir:hover,
        .axis-drop-item.left-dir.sub-active {
          transform: translateX(-3px);
        }
        .axis-drop-item:hover .axis-drop-title,
        .axis-drop-item.sub-active .axis-drop-title {
          color: #E30613 !important;
        }
        .axis-drop-item:hover .axis-drop-icon-box,
        .axis-drop-item.sub-active .axis-drop-icon-box {
          background-color: #E30613 !important;
          color: #ffffff !important;
          border-color: #E30613 !important;
          transform: scale(1.04);
        }
        .axis-drop-item:hover .axis-drop-arrow,
        .axis-drop-item.sub-active .axis-drop-arrow {
          opacity: 1 !important;
          color: #E30613 !important;
          transform: translateX(2px);
        }
        .axis-drop-item.left-dir:hover .axis-drop-arrow,
        .axis-drop-item.left-dir.sub-active .axis-drop-arrow {
          transform: translateX(-2px);
        }
        .search-suggestion-item {
          transition: background-color 0.18s ease;
        }
        .search-suggestion-item:hover {
          background-color: #f8fafc !important;
        }
        .search-suggestion-item:hover .search-item-name {
          color: #E30613 !important;
        }
        .cascading-cat-item {
          transition: background-color 0.16s ease, color 0.16s ease, border-color 0.16s ease;
        }
        .cascading-cat-item:hover, .cascading-cat-item.active {
          background-color: #fef2f2 !important;
          color: #E30613 !important;
          border-left-color: #E30613 !important;
        }
        .cascading-cat-item:hover .cat-icon-wrap, .cascading-cat-item.active .cat-icon-wrap {
          background-color: #E30613 !important;
          color: #ffffff !important;
          border-color: #E30613 !important;
        }
        .cascading-series-item {
          transition: all 0.16s ease;
        }
        .cascading-series-item:hover, .cascading-series-item.active {
          background-color: #f8fafc !important;
          color: #E30613 !important;
          font-weight: 700 !important;
        }
        .cascading-series-item:hover .series-arrow, .cascading-series-item.active .series-arrow {
          opacity: 1 !important;
          transform: translateX(2px);
        }
        .cascading-product-card {
          transition: all 0.18s ease;
        }
        .cascading-product-card:hover {
          background-color: #f8fafc !important;
          border-color: #cbd5e1 !important;
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(15, 23, 42, 0.06);
        }
        .cascading-product-card:hover .product-card-title {
          color: #E30613 !important;
        }
        .axis-contact-cta {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background-color: #0f172a;
          color: #ffffff;
          text-decoration: none;
          border: 1px solid #0f172a;
          padding: 7px 14px;
          border-radius: 4px;
          cursor: pointer;
          font-family: var(--font-sans, 'Inter', sans-serif);
          font-weight: 800;
          font-size: 12.5px;
          letter-spacing: 0.05em;
          line-height: 1.2;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
          text-rendering: geometricPrecision;
          transition: background-color 0.2s ease, border-color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;
          white-space: nowrap;
        }
        .axis-contact-cta:hover,
        .axis-contact-cta.open {
          background-color: #1e293b;
          border-color: #E30613;
          box-shadow: 0 4px 14px rgba(15, 23, 42, 0.22);
        }
      `}</style>

      {/* ─── TOP BAR ─── */}
      <div style={styles.topBar}>
        <div style={styles.topBarLeft}>
          <div className="axis-topbar-static-meta">
            <span style={styles.topBarMetaItem}>
              <HeaderSvgIcon name="clock" size={13} color="#ffffff" strokeWidth={2} style={{ flexShrink: 0 }} />
              <span>Mon &ndash; Sat: 9:00 AM &ndash; 6:30 PM</span>
            </span>
            <span style={styles.topBarMetaItem}>
              <HeaderSvgIcon name="mapPin" size={13} color="#ffffff" strokeWidth={2} style={{ flexShrink: 0 }} />
              <span>Chennai, India</span>
            </span>
            <span style={styles.topBarDivider} aria-hidden="true" />
          </div>

          <span style={{ ...styles.contactItem, flex: 1, minWidth: 0 }}>
            <HeaderSvgIcon name="phone" size={12} color="#E30613" strokeWidth={2.2} style={{ marginRight: '8px', flexShrink: 0 }} />
            <span className="axis-phone-ticker-viewport" aria-label="+91 90032 24117, +91 98849 12280">
              <span className="axis-phone-ticker-track">
                {[
                  '+91 90032 24117',
                  '+91 98849 12280',
                  'Axis Engineering Solutions — CNC Rotary Tables India',
                  '+91 90032 24117',
                  '+91 98849 12280'
                ].map((num, idx) => (
                  <strong key={`p1-${idx}`} style={styles.phoneTickerChunk}>
                    {num}
                  </strong>
                ))}
                {[
                  '+91 90032 24117',
                  '+91 98849 12280',
                  'Axis Engineering Solutions — CNC Rotary Tables India',
                  '+91 90032 24117',
                  '+91 98849 12280'
                ].map((num, idx) => (
                  <strong key={`p2-${idx}`} style={styles.phoneTickerChunk} aria-hidden="true">
                    {num}
                  </strong>
                ))}
              </span>
            </span>
          </span>
        </div>
        <div style={styles.topBarRight}>
          <div style={{ position: 'relative' }} ref={dropdownRef}>
            <div style={styles.searchBox} onMouseEnter={handleCloseImmediately}>
              <input
                type="text"
                placeholder="Search models..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={styles.searchInput}
              />
              <button type="button" aria-label="Search products" style={styles.searchBtn}>
                <HeaderSvgIcon name="search" size={12} color="#94a3b8" strokeWidth={2.2} />
              </button>
            </div>

            {filteredSuggestions.length > 0 && (
              <div style={styles.suggestionDropdown}>
                {filteredSuggestions.map((suggestion, idx) => (
                  <div
                    key={idx}
                    onClick={() => {
                      navigate(`/products/detron/${suggestion.categoryId}/${encodeURIComponent(suggestion.name)}`);
                      setSearchQuery('');
                      handleCloseImmediately();
                    }}
                    className="search-suggestion-item"
                    style={styles.suggestionItem}
                  >
                    <img
                      src={suggestion.image}
                      alt={suggestion.name}
                      style={styles.suggestionImg}
                      onError={(e) => { e.target.src = '/images/detron.jpeg'; }}
                    />
                    <div style={styles.suggestionDetails}>
                      <span className="search-item-name" style={styles.suggestionName}><DetronText>{suggestion.name}</DetronText></span>
                      <span style={styles.suggestionCat}><DetronText>{suggestion.categoryTitle}</DetronText></span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
          <span style={{ ...styles.contactItem, flexShrink: 0 }}>
            <HeaderSvgIcon name="globe" size={12} color="#94a3b8" strokeWidth={2} style={{ marginRight: '5px' }} />
            <Link to="/contact" style={styles.topContactLink} onMouseEnter={handleCloseImmediately}>
              CONTACT US
            </Link>
          </span>
        </div>
      </div>

      {/* ─── MAIN HERO NAVBAR ─── */}
      <header style={styles.mainHeader}>
        <div style={styles.dualLogoGroup} onMouseEnter={handleCloseImmediately}>
          <Link to="/" style={styles.logoLink}>
            <span style={styles.logoCropWrap}>
              <img
                src="/logo_axis/Axis%20Engineering%20Solutions%20Logo%20no%20bg.png"
                alt="Axis Engineering Solutions Logo"
                style={styles.logoImage}
              />
            </span>
          </Link>
          <div style={styles.logoDivider} />
          <Link to="/products/detron" style={styles.logoLink}>
            <img
              src="/logo_axis/logo_detron.jpg.png"
              alt="Detron Logo"
              style={styles.logoImageDetron}
            />
          </Link>
        </div>

        <nav style={styles.navMenu}>
          {/* 1. HOME (NO DROPDOWN — Triggers Intro Splash & Top of Home Screen) */}
          <Link
            to="/"
            className={`axis-nav-trigger ${activePage === 'home' ? 'active' : ''}`}
            onMouseEnter={handleCloseImmediately}
            onClick={() => handleDropdownNavigation('/', { triggerSplash: true })}
          >
            <span>HOME</span>
          </Link>

          {/* 2. ABOUT PANEL WITH 2-STAGE CASCADING DROPDOWN */}
          <div
            style={styles.navPanelWrap}
            onMouseEnter={() => handleOpenPanel('about')}
            onMouseLeave={handleScheduleClose}
          >
            <Link
              to="/about"
              className={`axis-nav-trigger ${openMenu === 'about' ? 'open' : ''} ${activePage === 'about' ? 'active' : ''}`}
              onClick={() => handleCloseImmediately()}
            >
              <span>ABOUT</span>
              <HeaderSvgIcon
                name="chevronDown"
                size={10}
                strokeWidth={2.4}
                style={{
                  transition: 'transform 0.22s cubic-bezier(0.16, 1, 0.3, 1)',
                  transform: openMenu === 'about' ? 'rotate(180deg)' : 'rotate(0deg)'
                }}
              />
            </Link>

            {openMenu === 'about' && (
              <div style={styles.cascadingRowLeft} className="axis-panel-reveal">
                <div style={styles.dropdownCardWide}>
                  <div style={styles.dropdownEyebrow}>AXIS ENGINEERING SOLUTIONS</div>
                  {ABOUT_MENU_ITEMS.map((item) => {
                    const isSubOpen = activeSubPanel === item.id;
                    return (
                      <div
                        key={item.id}
                        className={`axis-drop-item ${isSubOpen ? 'sub-active' : ''}`}
                        onMouseEnter={(e) => {
                          if (item.subItems) {
                            setActiveSubPanel(item.id);
                            setSubFlyoutTop(Math.max(0, e.currentTarget.offsetTop - 34));
                          } else {
                            setActiveSubPanel(null);
                          }
                        }}
                        onClick={() => handleDropdownNavigation(item.to)}
                      >
                        <div className="axis-drop-icon-box" style={styles.itemIconBox}>
                          <HeaderSvgIcon name={item.icon} size={17} />
                        </div>
                        <div style={styles.itemTextWrap}>
                          <span className="axis-drop-title" style={styles.itemTitle}>{item.title}</span>
                          <span style={styles.itemSubtitle}>{item.subtitle}</span>
                        </div>
                        <span
                          className="axis-drop-arrow"
                          style={{
                            ...styles.itemArrow,
                            opacity: item.subItems ? 0.75 : 0
                          }}
                        >
                          <HeaderSvgIcon name="chevronRight" size={14} strokeWidth={2.2} />
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Stage 2 Right Flyout for Core Technology */}
                {activeAboutSub && (
                  <div
                    style={{
                      ...styles.flyoutCardRight,
                      marginTop: `${subFlyoutTop}px`,
                      transition: 'margin-top 0.16s ease'
                    }}
                    className="axis-flyout-right"
                  >
                    <div style={styles.dropdownEyebrow}>CORE ENGINEERING TECHNOLOGIES</div>
                    {activeAboutSub.subItems.map((sub, sIdx) => (
                      <div
                        key={sIdx}
                        className="axis-drop-item"
                        onClick={() => handleDropdownNavigation(sub.to)}
                      >
                        <div className="axis-drop-icon-box" style={styles.itemIconBox}>
                          <HeaderSvgIcon name={sub.icon} size={16} />
                        </div>
                        <div style={styles.itemTextWrap}>
                          <span className="axis-drop-title" style={styles.itemTitle}>{sub.title}</span>
                          <span style={styles.itemSubtitle}>{sub.subtitle}</span>
                        </div>
                        <span className="axis-drop-arrow" style={styles.itemArrow}>
                          <HeaderSvgIcon name="chevronRight" size={14} strokeWidth={2.2} />
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* 3. PRODUCT PANEL WITH 3-STAGE CASCADING DROPDOWN */}
          <div
            ref={megaMenuParentRef}
            style={styles.navPanelWrap}
            onMouseEnter={() => handleOpenPanel('products')}
            onMouseLeave={handleScheduleClose}
          >
            <Link
              to="/#home-supply"
              onClick={(e) => {
                e.preventDefault();
                handleDropdownNavigation('/#home-supply');
              }}
              className={`axis-nav-trigger ${openMenu === 'products' ? 'open' : ''} ${isProductActive ? 'active' : ''}`}
            >
              <span>PRODUCT</span>
              <HeaderSvgIcon
                name="chevronDown"
                size={10}
                strokeWidth={2.4}
                style={{
                  transition: 'transform 0.22s cubic-bezier(0.16, 1, 0.3, 1)',
                  transform: openMenu === 'products' ? 'rotate(180deg)' : 'rotate(0deg)'
                }}
              />
            </Link>

            {openMenu === 'products' && (
              <div
                ref={megaMenuRef}
                style={{
                  ...styles.cascadingDropdown,
                  left: `${dropdownOffsetLeft}px`,
                  transition: 'left 0.2s cubic-bezier(0.16, 1, 0.3, 1)'
                }}
                className="axis-panel-reveal"
              >
                {/* Stage 1: Categories */}
                <div ref={col1Ref} style={styles.dropdownCol1}>
                  <div style={styles.panelHeader}>PRODUCT CATEGORIES</div>
                  {PRODUCT_MENU_CATEGORIES.map(cat => {
                    const isActive = activeCategory === cat.id;
                    return (
                      <div
                        key={cat.id}
                        onMouseEnter={(e) => {
                          setActiveCategory(cat.id);
                          setActiveSeriesIndex(null);
                          const nextTop = computeFlyoutTop(e.currentTarget, 30, 220);
                          setCol2OffsetTop(nextTop);
                          setCol3OffsetTop(nextTop);
                        }}
                        onClick={() => handleDropdownNavigation(cat.link)}
                        className={`cascading-cat-item ${isActive ? 'active' : ''}`}
                        style={{
                          ...styles.catItem,
                          borderLeft: isActive ? '3px solid #E30613' : '3px solid transparent'
                        }}
                      >
                        <span className="cat-icon-wrap" style={styles.catIconWrap}>
                          <HeaderSvgIcon name={CATEGORY_ICON_MAP[cat.id] || 'grid'} size={14} />
                        </span>
                        <span style={{ flex: 1 }}>{cat.title}</span>
                        {cat.hasArrow && (
                          <HeaderSvgIcon
                            name="chevronRight"
                            size={13}
                            color={isActive ? '#E30613' : '#94a3b8'}
                            strokeWidth={2.2}
                          />
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Stage 2: Series / Lineup */}
                {activeCategory && activeSeriesList.length > 0 && (
                  <div
                    style={{
                      ...styles.dropdownCol2Flyout,
                      marginTop: `${col2OffsetTop}px`,
                      transition: 'margin-top 0.16s ease'
                    }}
                    className="axis-flyout-right"
                  >
                    <div style={styles.panelHeader}>SERIES / LINEUP</div>
                    <div style={styles.scrollableContent}>
                      {activeSeriesList.map((s, idx) => {
                        const isSeriesActive = activeSeriesIndex === idx;
                        return (
                          <div
                            key={idx}
                            onMouseEnter={(e) => {
                              setActiveSeriesIndex(idx);
                              setCol3OffsetTop(computeFlyoutTop(e.currentTarget, 42, 320));
                            }}
                            onClick={() => handleDropdownNavigation(s.link)}
                            className={`cascading-series-item ${isSeriesActive ? 'active' : ''}`}
                            style={{
                              ...styles.seriesItem,
                              backgroundColor: isSeriesActive ? '#f8fafc' : 'transparent',
                              color: isSeriesActive ? '#E30613' : '#1e293b',
                              fontWeight: isSeriesActive ? '700' : '500'
                            }}
                          >
                            <span style={{ flex: 1 }}>{s.name}</span>
                            <span
                              className="series-arrow"
                              style={{
                                color: '#E30613',
                                opacity: isSeriesActive ? 1 : 0,
                                transition: 'all 0.16s ease',
                                marginLeft: '10px',
                                display: 'inline-flex'
                              }}
                            >
                              <HeaderSvgIcon name="chevronRight" size={13} strokeWidth={2.3} />
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Stage 3: Specific Product Models */}
                {activeCategory && activeSeriesIndex !== null && activeProductList.length > 0 && (
                  <div
                    style={{
                      ...styles.dropdownCol3Flyout,
                      marginTop: `${col3OffsetTop}px`,
                      transition: 'margin-top 0.16s ease'
                    }}
                    className="axis-flyout-right"
                  >
                    <div style={styles.productPanelHeader}>
                      <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <span style={styles.productPanelTitle}>{selectedSeriesData?.name || 'Products'}</span>
                        <span style={{ ...styles.productPanelSubtitle, fontVariantNumeric: 'tabular-nums' }}>
                          {activeProductList.length} Models Available
                        </span>
                      </div>
                      <Link
                        to={selectedSeriesData?.link || selectedCategoryData?.link}
                        onClick={handleCloseImmediately}
                        style={styles.viewAllSeriesLink}
                      >
                        View All &rsaquo;
                      </Link>
                    </div>

                    <div style={styles.productsScrollableGrid}>
                      {activeProductList.map((prod, pIdx) => (
                        <div
                          key={pIdx}
                          onClick={() => handleDropdownNavigation(`/products/detron/${prod.categoryId}/${encodeURIComponent(prod.name)}`)}
                          className="cascading-product-card"
                          style={styles.productCard}
                        >
                          <div style={styles.productCardImgWrap}>
                            <img
                              src={prod.image}
                              alt={prod.name}
                              style={styles.productCardImg}
                              onError={(e) => { e.target.src = '/images/detron.jpeg'; }}
                            />
                          </div>
                          <div style={styles.productCardInfo}>
                            <span className="product-card-title" style={styles.productCardTitle}>{prod.name}</span>
                            {prod.badge && (
                              <span style={styles.productCardBadge}>{prod.badge}</span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* 4. DISCOVER DETRON (NO DROPDOWN — Direct route to /products/detron) */}
          <Link
            to="/products/detron"
            className={`axis-nav-trigger ${isDiscoverDetronActive ? 'active' : ''}`}
            onMouseEnter={handleCloseImmediately}
            onClick={() => handleCloseImmediately()}
          >
            <span>DISCOVER <DetronText>DETRON</DetronText></span>
          </Link>

          {/* 5. GALLERY DROPDOWN PANEL */}
          <div
            style={styles.navPanelWrap}
            onMouseEnter={() => handleOpenPanel('gallery')}
            onMouseLeave={handleScheduleClose}
          >
            <Link
              to="/gallery/service-gallery"
              className={`axis-nav-trigger ${openMenu === 'gallery' ? 'open' : ''} ${isGalleryActive ? 'active' : ''}`}
              onClick={() => handleCloseImmediately()}
            >
              <span>GALLERY</span>
              <HeaderSvgIcon
                name="chevronDown"
                size={10}
                strokeWidth={2.4}
                style={{
                  transition: 'transform 0.22s cubic-bezier(0.16, 1, 0.3, 1)',
                  transform: openMenu === 'gallery' ? 'rotate(180deg)' : 'rotate(0deg)'
                }}
              />
            </Link>

            {openMenu === 'gallery' && (
              <div style={styles.dropdownCenterAnchored} className="axis-panel-reveal">
                <div style={styles.dropdownCardWide}>
                  <div style={styles.dropdownEyebrow}>GALLERY &amp; TECHNICAL EVENTS</div>

                  <Link
                    to="/gallery/service-gallery"
                    className="axis-drop-item"
                    onClick={handleCloseImmediately}
                  >
                    <div className="axis-drop-icon-box" style={styles.itemIconBox}>
                      <HeaderSvgIcon name="image" size={17} />
                    </div>
                    <div style={styles.itemTextWrap}>
                      <span className="axis-drop-title" style={styles.itemTitle}>Service Gallery</span>
                      <span style={styles.itemSubtitle}>Workshop Overhaul &amp; Metrology Records</span>
                    </div>
                    <span className="axis-drop-arrow" style={styles.itemArrow}>
                      <HeaderSvgIcon name="chevronRight" size={14} strokeWidth={2.2} />
                    </span>
                  </Link>

                  <Link
                    to="/gallery/technical-seminar"
                    className="axis-drop-item"
                    onClick={handleCloseImmediately}
                  >
                    <div className="axis-drop-icon-box" style={styles.itemIconBox}>
                      <HeaderSvgIcon name="presentation" size={17} />
                    </div>
                    <div style={styles.itemTextWrap}>
                      <div style={styles.itemTitleRow}>
                        <span className="axis-drop-title" style={styles.itemTitle}>Technical Seminar</span>
                        <span style={styles.badgeSoon}>COMING SOON</span>
                      </div>
                      <span style={styles.itemSubtitle}>Engineering Masterclasses &amp; Integration</span>
                    </div>
                    <span className="axis-drop-arrow" style={styles.itemArrow}>
                      <HeaderSvgIcon name="chevronRight" size={14} strokeWidth={2.2} />
                    </span>
                  </Link>

                  <Link
                    to="/gallery/exhibitions"
                    className="axis-drop-item"
                    onClick={handleCloseImmediately}
                  >
                    <div className="axis-drop-icon-box" style={styles.itemIconBox}>
                      <HeaderSvgIcon name="award" size={17} />
                    </div>
                    <div style={styles.itemTextWrap}>
                      <div style={styles.itemTitleRow}>
                        <span className="axis-drop-title" style={styles.itemTitle}>Exhibitions</span>
                        <span style={styles.badgeActive}>IMTEX 2027</span>
                      </div>
                      <span style={styles.itemSubtitle}>21&ndash;27 Jan 2027 &bull; BIEC, Bengaluru</span>
                    </div>
                    <span className="axis-drop-arrow" style={styles.itemArrow}>
                      <HeaderSvgIcon name="chevronRight" size={14} strokeWidth={2.2} />
                    </span>
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* 6. CUSTOM FIXTURES PANEL WITH LEFTWARD CASCADING DROPDOWN */}
          <div
            style={styles.navPanelWrap}
            onMouseEnter={() => handleOpenPanel('fixtures')}
            onMouseLeave={handleScheduleClose}
          >
            <Link
              to="/products/fixtures"
              className={`axis-nav-trigger ${openMenu === 'fixtures' ? 'open' : ''} ${activePage === 'fixtures' ? 'active' : ''}`}
              onClick={() => handleCloseImmediately()}
            >
              <span>CUSTOM FIXTURES</span>
              <HeaderSvgIcon
                name="chevronDown"
                size={10}
                strokeWidth={2.4}
                style={{
                  transition: 'transform 0.22s cubic-bezier(0.16, 1, 0.3, 1)',
                  transform: openMenu === 'fixtures' ? 'rotate(180deg)' : 'rotate(0deg)'
                }}
              />
            </Link>

            {openMenu === 'fixtures' && (
              <div style={styles.cascadingRowRight} className="axis-panel-reveal">
                {/* Stage 2 Left Flyout for Smart Sensors */}
                {activeFixtureSub && (
                  <div
                    style={{
                      ...styles.flyoutCardLeft,
                      marginTop: `${subFlyoutTop}px`,
                      transition: 'margin-top 0.16s ease'
                    }}
                    className="axis-flyout-left"
                  >
                    <div style={styles.dropdownEyebrow}>SMART WORKHOLDING FEATURES</div>
                    {activeFixtureSub.subItems.map((sub, sIdx) => (
                      <div
                        key={sIdx}
                        className="axis-drop-item left-dir"
                        onClick={() => handleDropdownNavigation(sub.to)}
                      >
                        <div className="axis-drop-icon-box" style={styles.itemIconBox}>
                          <HeaderSvgIcon name={sub.icon} size={16} />
                        </div>
                        <div style={styles.itemTextWrap}>
                          <span className="axis-drop-title" style={styles.itemTitle}>{sub.title}</span>
                          <span style={styles.itemSubtitle}>{sub.subtitle}</span>
                        </div>
                        <span className="axis-drop-arrow" style={styles.itemArrow}>
                          <HeaderSvgIcon name="chevronRight" size={14} strokeWidth={2.2} />
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                <div style={styles.dropdownCardWide}>
                  <div style={styles.dropdownEyebrow}>WORKHOLDING &amp; FIXTURE SYSTEMS</div>
                  {FIXTURE_MENU_ITEMS.map((item) => {
                    const isSubOpen = activeSubPanel === item.id;
                    return (
                      <div
                        key={item.id}
                        className={`axis-drop-item ${item.subItems ? 'left-dir' : ''} ${isSubOpen ? 'sub-active' : ''}`}
                        onMouseEnter={(e) => {
                          if (item.subItems) {
                            setActiveSubPanel(item.id);
                            setSubFlyoutTop(Math.max(0, e.currentTarget.offsetTop - 34));
                          } else {
                            setActiveSubPanel(null);
                          }
                        }}
                        onClick={() => handleDropdownNavigation(item.to)}
                      >
                        {item.subItems && (
                          <span
                            className="axis-drop-arrow"
                            style={{ ...styles.itemArrow, opacity: 0.75, marginRight: '-2px' }}
                          >
                            <HeaderSvgIcon name="chevronLeft" size={14} strokeWidth={2.2} />
                          </span>
                        )}
                        <div className="axis-drop-icon-box" style={styles.itemIconBox}>
                          <HeaderSvgIcon name={item.icon} size={17} />
                        </div>
                        <div style={styles.itemTextWrap}>
                          <span className="axis-drop-title" style={styles.itemTitle}>{item.title}</span>
                          <span style={styles.itemSubtitle}>{item.subtitle}</span>
                        </div>
                        {!item.subItems && (
                          <span className="axis-drop-arrow" style={styles.itemArrow}>
                            <HeaderSvgIcon name="chevronRight" size={14} strokeWidth={2.2} />
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* 7. CONTACT PANEL (NO DROPDOWN — Direct link to Contact Panel) */}
          <Link
            to="/contact"
            className="axis-contact-cta"
            onMouseEnter={handleCloseImmediately}
            onClick={() => handleCloseImmediately()}
          >
            <span>CONTACT US</span>
            <HeaderSvgIcon name="chevronRight" size={12} strokeWidth={2.5} />
          </Link>
        </nav>
      </header>
    </div>
  );
}

const styles = {
  fixedHeaderGroup: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10500,
    width: '100%'
  },
  topBar: {
    backgroundColor: '#0a0a0a',
    color: '#ffffff',
    padding: '5px 28px',
    fontSize: '12px',
    fontWeight: '600',
    WebkitFontSmoothing: 'antialiased',
    textRendering: 'geometricPrecision',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '20px',
    borderBottom: '1px solid #1c1c1c',
    fontFamily: "var(--font-sans, 'Inter', sans-serif)"
  },
  topBarLeft: { display: 'flex', flex: 1, minWidth: 0, alignItems: 'center', gap: '16px' },
  topBarMetaItem: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    color: '#ffffff',
    fontWeight: '600',
    fontSize: '12px',
    letterSpacing: '0.01em'
  },
  topBarDivider: {
    width: '1px',
    height: '13px',
    backgroundColor: '#2e2e2e',
    display: 'inline-block'
  },
  topBarRight: { display: 'flex', gap: '16px', alignItems: 'center', flexShrink: 0 },
  contactItem: { color: '#f8fafc', display: 'inline-flex', alignItems: 'center', minWidth: 0 },
  phoneTickerChunk: {
    fontVariantNumeric: 'tabular-nums',
    fontWeight: '700',
    letterSpacing: '0.03em',
    paddingRight: '96px',
    display: 'inline-block',
    whiteSpace: 'nowrap'
  },
  topContactLink: { color: '#ffffff', fontWeight: '800', fontSize: '12px', textDecoration: 'underline', letterSpacing: '0.05em' },
  topAboutLink: { color: '#ffffff', textDecoration: 'none', fontWeight: '800', fontSize: '12px', letterSpacing: '0.06em', cursor: 'pointer' },
  searchBox: { display: 'flex', alignItems: 'center', backgroundColor: '#171717', padding: '4px 9px', borderRadius: '3px', border: '1px solid #333' },
  searchInput: { background: 'none', border: 'none', color: '#fff', fontSize: '12px', fontWeight: '500', outline: 'none', width: '132px', fontFamily: 'inherit' },
  searchBtn: { background: 'none', border: 'none', cursor: 'pointer', padding: '0 2px', display: 'inline-flex', alignItems: 'center' },

  mainHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '8px 24px',
    backgroundColor: 'rgba(255, 255, 255, 0.98)',
    backdropFilter: 'blur(8px)',
    boxShadow: '0 2px 12px rgba(15, 23, 42, 0.12)',
    position: 'relative',
    zIndex: 10001
  },

  dualLogoGroup: { display: 'flex', alignItems: 'center', gap: '14px', flexShrink: 0 },
  logoLink: { display: 'flex', alignItems: 'center' },
  logoCropWrap: {
    display: 'block',
    width: '227px',
    height: '28px',
    overflow: 'hidden',
    transform: 'translateY(1px)',
    flexShrink: 0
  },
  logoImage: { width: '100%', height: 'auto', display: 'block', objectFit: 'contain', transform: 'translateY(-28.0%)' },
  logoImageDetron: { height: '28px', width: 'auto', objectFit: 'contain' },
  logoDivider: { height: '24px', width: '1px', backgroundColor: '#cbd5e1' },

  navMenu: { display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'nowrap' },
  navPanelWrap: { position: 'relative', display: 'flex', alignItems: 'center' },

  /* UNIFIED DROPDOWN CONTAINERS */
  dropdownCenterAnchored: {
    position: 'absolute',
    top: '100%',
    left: '50%',
    transform: 'translateX(-50%)',
    paddingTop: '10px',
    zIndex: 12500,
    textAlign: 'left'
  },
  cascadingRowLeft: {
    position: 'absolute',
    top: '100%',
    left: 0,
    paddingTop: '10px',
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'flex-start',
    zIndex: 12500,
    textAlign: 'left'
  },
  cascadingRowRight: {
    position: 'absolute',
    top: '100%',
    right: 0,
    paddingTop: '10px',
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'flex-start',
    zIndex: 12500,
    textAlign: 'left'
  },
  dropdownCardWide: {
    width: '340px',
    backgroundColor: '#ffffff',
    border: '1px solid #e2e8f0',
    borderTop: '3px solid #E30613',
    borderRadius: '8px',
    boxShadow: '0 20px 44px -6px rgba(15, 23, 42, 0.18), 0 8px 18px -2px rgba(15, 23, 42, 0.08)',
    display: 'flex',
    flexDirection: 'column',
    padding: '8px',
    boxSizing: 'border-box'
  },
  flyoutCardRight: {
    width: '320px',
    backgroundColor: '#ffffff',
    border: '1px solid #e2e8f0',
    borderTop: '3px solid #0f172a',
    borderRadius: '8px',
    boxShadow: '0 20px 44px -6px rgba(15, 23, 42, 0.18), 0 8px 18px -2px rgba(15, 23, 42, 0.08)',
    display: 'flex',
    flexDirection: 'column',
    padding: '8px',
    marginLeft: '8px',
    boxSizing: 'border-box'
  },
  flyoutCardLeft: {
    width: '320px',
    backgroundColor: '#ffffff',
    border: '1px solid #e2e8f0',
    borderTop: '3px solid #0f172a',
    borderRadius: '8px',
    boxShadow: '0 20px 44px -6px rgba(15, 23, 42, 0.18), 0 8px 18px -2px rgba(15, 23, 42, 0.08)',
    display: 'flex',
    flexDirection: 'column',
    padding: '8px',
    marginRight: '8px',
    boxSizing: 'border-box'
  },
  dropdownEyebrow: {
    padding: '7px 12px 7px',
    fontSize: '10px',
    fontWeight: '800',
    letterSpacing: '0.09em',
    color: '#64748b',
    textTransform: 'uppercase',
    borderBottom: '1px solid #f1f5f9',
    marginBottom: '4px',
    fontFamily: "var(--font-sans, 'Inter', sans-serif)"
  },
  itemIconBox: {
    width: '36px',
    height: '36px',
    borderRadius: '6px',
    backgroundColor: '#f8fafc',
    border: '1px solid #e2e8f0',
    color: '#0f172a',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    transition: 'all 0.18s cubic-bezier(0.16, 1, 0.3, 1)'
  },
  itemTextWrap: {
    flexGrow: 1,
    minWidth: 0
  },
  itemTitleRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '8px'
  },
  itemTitle: {
    fontSize: '13.5px',
    fontWeight: '700',
    color: '#0f172a',
    lineHeight: '1.3',
    letterSpacing: '-0.01em',
    transition: 'color 0.18s ease',
    display: 'block'
  },
  itemSubtitle: {
    fontSize: '12px',
    fontWeight: '400',
    color: '#475569',
    display: 'block',
    marginTop: '2px',
    lineHeight: '1.4',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis'
  },
  itemArrow: {
    color: '#94a3b8',
    opacity: 0,
    transition: 'all 0.18s ease',
    flexShrink: 0,
    display: 'inline-flex',
    alignItems: 'center'
  },
  badgeSoon: {
    fontSize: '9px',
    fontWeight: '800',
    color: '#b45309',
    backgroundColor: '#fffbeb',
    border: '1px solid #fde68a',
    padding: '2px 7px',
    borderRadius: '12px',
    letterSpacing: '0.05em',
    flexShrink: 0
  },
  badgeActive: {
    fontSize: '9px',
    fontWeight: '800',
    color: '#b91c1c',
    backgroundColor: '#fef2f2',
    border: '1px solid #fecaca',
    padding: '2px 7px',
    borderRadius: '12px',
    letterSpacing: '0.05em',
    fontVariantNumeric: 'tabular-nums',
    flexShrink: 0
  },
  badgeGreen: {
    fontSize: '9px',
    fontWeight: '800',
    color: '#15803d',
    backgroundColor: '#f0fdf4',
    border: '1px solid #bbf7d0',
    padding: '2px 7px',
    borderRadius: '12px',
    letterSpacing: '0.05em',
    flexShrink: 0
  },

  /* SEARCH AUTOCOMPLETE */
  suggestionDropdown: {
    position: 'absolute',
    top: '100%',
    right: 0,
    marginTop: '6px',
    width: '290px',
    backgroundColor: '#ffffff',
    border: '1px solid #e2e8f0',
    borderTop: '3px solid #E30613',
    borderRadius: '6px',
    boxShadow: '0 16px 36px rgba(15, 23, 42, 0.2)',
    zIndex: 11000,
    maxHeight: '340px',
    overflowY: 'auto'
  },
  suggestionItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '10px 14px',
    borderBottom: '1px solid #f1f5f9',
    cursor: 'pointer',
    textAlign: 'left',
    backgroundColor: '#ffffff'
  },
  suggestionImg: {
    width: '36px',
    height: '36px',
    objectFit: 'contain',
    backgroundColor: '#f8fafc',
    border: '1px solid #e2e8f0',
    borderRadius: '4px',
    padding: '2px'
  },
  suggestionDetails: {
    display: 'flex',
    flexDirection: 'column',
    textAlign: 'left'
  },
  suggestionName: {
    fontSize: '12.5px',
    fontWeight: '700',
    color: '#0f172a',
    transition: 'color 0.16s ease'
  },
  suggestionCat: {
    fontSize: '10.5px',
    color: '#E30613',
    fontWeight: '600',
    margin: '2px 0 0 0'
  },

  /* CASCADING 3-STAGE PRODUCT DROPDOWN */
  cascadingDropdown: {
    position: 'absolute',
    top: '100%',
    left: 0,
    paddingTop: '10px',
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'flex-start',
    zIndex: 12000,
    textAlign: 'left'
  },
  panelHeader: {
    padding: '10px 16px 8px',
    fontSize: '10px',
    fontWeight: '800',
    letterSpacing: '0.09em',
    color: '#64748b',
    textTransform: 'uppercase',
    borderBottom: '1px solid #f1f5f9'
  },
  dropdownCol1: {
    width: '225px',
    backgroundColor: '#ffffff',
    border: '1px solid #e2e8f0',
    borderTop: '3px solid #E30613',
    borderRadius: '8px',
    boxShadow: '0 20px 44px -6px rgba(15, 23, 42, 0.18)',
    display: 'flex',
    flexDirection: 'column',
    overflowY: 'auto',
    maxHeight: '460px',
    order: 1
  },
  catItem: {
    padding: '9px 14px',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    fontSize: '13px',
    fontWeight: '600',
    borderBottom: '1px solid #f8fafc',
    cursor: 'pointer',
    userSelect: 'none'
  },
  catIconWrap: {
    width: '26px',
    height: '26px',
    borderRadius: '5px',
    backgroundColor: '#f8fafc',
    border: '1px solid #e2e8f0',
    color: '#0f172a',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    transition: 'all 0.16s ease'
  },
  dropdownCol2Flyout: {
    width: '250px',
    backgroundColor: '#ffffff',
    border: '1px solid #e2e8f0',
    borderTop: '3px solid #0f172a',
    borderRadius: '8px',
    boxShadow: '0 20px 44px -6px rgba(15, 23, 42, 0.18)',
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
    maxHeight: '460px',
    marginLeft: '8px',
    order: 2
  },
  scrollableContent: {
    flex: 1,
    overflowY: 'auto'
  },
  seriesItem: {
    padding: '11px 16px',
    fontSize: '12.5px',
    borderBottom: '1px solid #f8fafc',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    cursor: 'pointer',
    userSelect: 'none'
  },
  dropdownCol3Flyout: {
    width: '360px',
    backgroundColor: '#ffffff',
    border: '1px solid #e2e8f0',
    borderTop: '3px solid #E30613',
    borderRadius: '8px',
    boxShadow: '0 20px 44px -6px rgba(15, 23, 42, 0.18)',
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
    maxHeight: '460px',
    marginLeft: '8px',
    order: 3
  },
  productPanelHeader: {
    padding: '11px 16px',
    borderBottom: '1px solid #f1f5f9',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#f8fafc'
  },
  productPanelTitle: {
    fontSize: '13px',
    fontWeight: '700',
    color: '#0f172a'
  },
  productPanelSubtitle: {
    fontSize: '11px',
    color: '#475569',
    marginTop: '1px'
  },
  viewAllSeriesLink: {
    fontSize: '11.5px',
    fontWeight: '700',
    color: '#E30613',
    textDecoration: 'none',
    cursor: 'pointer'
  },
  productsScrollableGrid: {
    flex: 1,
    padding: '12px',
    overflowY: 'auto',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px'
  },
  productCard: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '8px 12px',
    backgroundColor: '#ffffff',
    border: '1px solid #e2e8f0',
    borderRadius: '6px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.03)',
    cursor: 'pointer'
  },
  productCardImgWrap: {
    width: '46px',
    height: '46px',
    borderRadius: '4px',
    backgroundColor: '#f8fafc',
    border: '1px solid #f1f5f9',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '3px',
    flexShrink: 0
  },
  productCardImg: {
    width: '100%',
    height: '100%',
    objectFit: 'contain'
  },
  productCardInfo: {
    display: 'flex',
    flexDirection: 'column',
    gap: '3px',
    flex: 1,
    minWidth: 0
  },
  productCardTitle: {
    fontSize: '12.5px',
    fontWeight: '700',
    color: '#0f172a',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis'
  },
  productCardBadge: {
    fontSize: '10px',
    fontWeight: '600',
    color: '#b91c1c',
    backgroundColor: '#fef2f2',
    padding: '2px 8px',
    borderRadius: '4px',
    alignSelf: 'flex-start',
    whiteSpace: 'nowrap',
    maxWidth: '100%',
    overflow: 'hidden',
    textOverflow: 'ellipsis'
  }
};
