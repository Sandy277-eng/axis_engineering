import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{f as a,r,t}from"./vendor-react-Bkkq3-5u.js";import{t as i}from"./product-catalog-C9woBZvM.js";import{n,r as o,t as s}from"./index-CnObJduI.js";var c=e(a()),l=t(),u=`rcx-series`;function d(){let e=i[u],[a,t]=c.useState(`All`);c.useEffect(()=>{window.scrollTo(0,0)},[]);let d=[`All`,...e.items.map(e=>e.size.includes(`170mm`)?`170mm`:e.size.includes(`210mm`)?`210mm`:e.size.includes(`250mm`)||e.size.includes(`255mm`)?`250/255mm`:e.size.includes(`320mm`)?`320mm`:e.size.includes(`400mm`)?`400mm`:e.size.includes(`500mm`)?`500mm`:e.size)],p=e=>{t(e)},m=a===`All`?e.items:e.items.filter(e=>a===`170mm`?e.size.includes(`170mm`):a===`210mm`?e.size.includes(`210mm`):a===`250/255mm`?e.size.includes(`250mm`)||e.size.includes(`255mm`):a===`320mm`?e.size.includes(`320mm`):a===`400mm`?e.size.includes(`400mm`):a===`500mm`?e.size.includes(`500mm`):e.size.toLowerCase().includes(a.toLowerCase()));return l.jsxs(`div`,{style:f.container,children:[l.jsx(`style`,{children:`
        .rcx-filter-btn {
          background: #f8fafc;
          color: #334155;
          border: 1px solid #e2e8f0;
          padding: 10px 20px;
          font-weight: 700;
          font-size: 13px;
          cursor: pointer;
          transition: all 0.3s ease;
          border-radius: 4px;
          text-transform: uppercase;
        }
        .rcx-filter-btn.active, .rcx-filter-btn:hover {
          background: #E30613;
          color: #ffffff;
          border-color: #E30613;
          box-shadow: 0 4px 12px rgba(227, 6, 19, 0.25);
        }
        .rcx-card {
          position: relative;
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.05);
          transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
          width: 100%;
        }
        .rcx-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 16px 36px rgba(15, 23, 42, 0.12);
          border-color: #cbd5e1;
        }
        .rcx-card-img-wrapper {
          position: relative;
          height: 240px;
          background: #f8fafc;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 2;
          border-bottom: 1px solid #f1f5f9;
        }
        .rcx-card-img {
          width: auto;
          max-width: 85%;
          height: auto;
          max-height: 80%;
          object-fit: contain;
          transition: transform 0.4s ease;
          padding: 16px;
        }
        .rcx-card:hover .rcx-card-img {
          transform: scale(1.08);
        }
        .rcx-card-content {
          padding: 24px;
          display: flex;
          flex-direction: column;
          flex: 1;
          position: relative;
          z-index: 2;
        }
        .rcx-card-title {
          font-size: 20px;
          font-weight: 800;
          color: #0f172a;
          margin: 0 0 6px 0;
          transition: color 0.3s ease;
        }
        .rcx-card-badge {
          display: inline-block;
          font-size: 11px;
          font-weight: 700;
          color: #E30613;
          background: #fef2f2;
          border: 1px solid #fecaca;
          padding: 4px 10px;
          border-radius: 4px;
          margin-bottom: 12px;
          align-self: flex-start;
          transition: all 0.3s ease;
        }
        .rcx-card-desc {
          font-size: 13.5px;
          color: #64748b;
          line-height: 1.6;
          margin-bottom: 16px;
          flex-grow: 1;
          transition: color 0.3s ease;
        }
        .rcx-card-specs {
          border-top: 1px solid #f1f5f9;
          padding-top: 14px;
          margin-bottom: 20px;
          display: flex;
          flex-direction: column;
          gap: 6px;
          transition: border-color 0.3s ease;
        }
        .rcx-spec-row {
          display: flex;
          justify-content: space-between;
          font-size: 12.5px;
        }
        .rcx-spec-key {
          color: #64748b;
          font-weight: 500;
          transition: color 0.3s ease;
        }
        .rcx-spec-val {
          color: #0f172a;
          font-weight: 700;
          transition: color 0.3s ease;
        }
        .rcx-card-actions {
          display: flex;
          gap: 10px;
          margin-top: auto;
        }
        .rcx-btn-view {
          flex: 1;
          display: block;
          text-align: center;
          background: #E30613;
          color: #ffffff;
          padding: 10px 14px;
          font-size: 12px;
          font-weight: 700;
          border-radius: 4px;
          text-decoration: none;
          transition: all 0.3s ease;
          border: 1px solid #E30613;
          box-shadow: 0 2px 8px rgba(227, 6, 19, 0.25);
        }
        .rcx-btn-view:hover {
          background: #b9050f;
          border-color: #b9050f;
        }
        .rcx-btn-video {
          flex: 1;
          display: block;
          text-align: center;
          background: #ffffff;
          color: #0f172a;
          padding: 10px 14px;
          font-size: 12px;
          font-weight: 700;
          border-radius: 4px;
          text-decoration: none;
          transition: all 0.3s ease;
          border: 1px solid #cbd5e1;
        }
        .rcx-btn-video:hover {
          background: #f8fafc;
          border-color: #94a3b8;
          color: #0f172a;
        }
        .rcx-group-tag {
          font-size: 11px;
          font-weight: 800;
          color: #E30613;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: 4px;
          transition: color 0.3s ease;
        }
        .rcx-related-card {
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          text-decoration: none;
          transition: all 0.3s ease;
          box-shadow: 0 4px 12px rgba(0,0,0,0.03);
        }
        .rcx-related-card:hover {
          transform: translateY(-4px);
          border-color: #cbd5e1;
          box-shadow: 0 12px 24px rgba(15, 23, 42, 0.1);
        }
        .rcx-related-img {
          height: 140px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #f8fafc;
          padding: 12px;
        }
        .rcx-related-title {
          padding: 12px 16px;
          font-size: 14px;
          font-weight: 700;
          color: #0f172a;
          text-align: center;
          border-top: 1px solid #f1f5f9;
        }
        .rcx-related-card:hover .rcx-related-title {
          color: #0f172a;
        }
      `}),l.jsx(s,{activePage:`detron`}),l.jsx(`div`,{style:{height:`82px`}}),l.jsxs(`section`,{style:f.heroSection,children:[l.jsx(`div`,{style:f.heroOverlay}),l.jsxs(`div`,{style:f.heroContainer,children:[l.jsx(`div`,{style:f.heroBadge,children:l.jsx(o,{children:`DETRON BACKLASH 4TH AXIS SERIES`})}),l.jsx(`h1`,{style:f.heroTitle,children:`RCX Series Roller Gear Cam Rotary Tables`}),l.jsx(`p`,{style:f.heroSubtitle,children:`Backlash roller gear cam drive 4th axis rotary tables delivering ultra-fast indexing up to 83.3 RPM, high cutting rigidity, and permanent maintenance-free accuracy.`})]})]}),l.jsx(`div`,{style:f.breadcrumbBar,children:l.jsxs(`div`,{style:f.contentContainer,children:[l.jsx(r,{to:`/`,style:f.breadLink,children:`Home`}),l.jsx(`span`,{style:f.breadSep,children:`/`}),l.jsx(r,{to:`/products/detron`,style:f.breadLink,children:l.jsx(o,{children:`Detron Products`})}),l.jsx(`span`,{style:f.breadSep,children:`/`}),l.jsx(`span`,{style:f.breadCurrent,children:`RCX Series`})]})}),l.jsx(`div`,{style:{width:`100%`},children:l.jsxs(`div`,{style:f.contentContainer,children:[l.jsxs(`div`,{style:f.filterSection,children:[l.jsx(`div`,{style:f.filterTitle,children:`Filter by Size:`}),l.jsx(`div`,{style:f.filterButtonGroup,children:d.map((e,r)=>l.jsx(`button`,{className:`rcx-filter-btn ${a===e?`active`:``}`,onClick:()=>p(e),children:e},r))})]}),l.jsx(`div`,{style:f.gridContainer,children:m.map((e,a)=>l.jsx(c.Fragment,{children:e.products.map((t,i)=>l.jsxs(`div`,{className:`rcx-card`,children:[l.jsx(`div`,{className:`rcx-card-img-wrapper`,children:l.jsx(`img`,{src:t.image,alt:t.name,className:`rcx-card-img`})}),l.jsxs(`div`,{className:`rcx-card-content`,children:[l.jsx(`div`,{className:`rcx-group-tag`,children:e.size}),l.jsx(`h3`,{className:`rcx-card-title`,children:t.name}),t.badge&&l.jsx(`span`,{className:`rcx-card-badge`,children:t.badge}),l.jsx(`p`,{className:`rcx-card-desc`,children:l.jsx(o,{children:t.description})}),t.specs&&l.jsx(`div`,{className:`rcx-card-specs`,children:Object.entries(t.specs).slice(0,4).map(([e,a],r)=>l.jsxs(`div`,{className:`rcx-spec-row`,children:[l.jsxs(`span`,{className:`rcx-spec-key`,children:[e,`:`]}),l.jsx(`span`,{className:`rcx-spec-val`,children:a})]},r))}),l.jsxs(`div`,{className:`rcx-card-actions`,children:[l.jsx(r,{to:`/products/detron/rcx-series/${encodeURIComponent(t.name)}`,className:`rcx-btn-view`,children:`VIEW FULL SPECS >`}),l.jsx(r,{to:`/contact?product=${encodeURIComponent(t.name)}`,className:`rcx-btn-video`,children:`ENQUIRE NOW`})]})]})]},`${a}-${i}`))},a))}),l.jsxs(`div`,{style:f.techSection,children:[l.jsx(`div`,{style:f.techBadge,children:`ROLLER GEAR CAM TECHNOLOGY`}),l.jsx(`h2`,{style:f.techTitle,children:l.jsx(o,{children:`Why Choose Detron RCX Series Roller Gear Cam Tables?`})}),l.jsxs(`div`,{style:f.techGrid,children:[l.jsxs(`div`,{style:f.techCard,children:[l.jsx(`div`,{style:f.techIconBox,children:l.jsxs(`svg`,{width:`24`,height:`24`,viewBox:`0 0 24 24`,fill:`none`,stroke:`#E30613`,strokeWidth:`2`,children:[l.jsx(`circle`,{cx:`12`,cy:`12`,r:`10`}),l.jsx(`polyline`,{points:`12 6 12 12 16 14`})]})}),l.jsx(`h3`,{style:f.techCardTitle,children:`High Speed Indexing (Up to 83.3 RPM)`}),l.jsx(`p`,{style:f.techCardDesc,children:`Roller gear cam drive provides high transmission efficiency (>80%) enabling rapid indexing speeds up to 83.3 RPM, significantly reducing non-cut cycle times.`})]}),l.jsxs(`div`,{style:f.techCard,children:[l.jsx(`div`,{style:f.techIconBox,children:l.jsx(`svg`,{width:`24`,height:`24`,viewBox:`0 0 24 24`,fill:`none`,stroke:`#E30613`,strokeWidth:`2`,children:l.jsx(`path`,{d:`M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z`})})}),l.jsx(`h3`,{style:f.techCardTitle,children:`Backlash & Preload Adjustment`}),l.jsx(`p`,{style:f.techCardDesc,children:`Dual lead cam design with preloaded roller contact completely eliminates backlash without gear wear, maintaining ultra-high indexing precision over long service life.`})]}),l.jsxs(`div`,{style:f.techCard,children:[l.jsx(`div`,{style:f.techIconBox,children:l.jsxs(`svg`,{width:`24`,height:`24`,viewBox:`0 0 24 24`,fill:`none`,stroke:`#E30613`,strokeWidth:`2`,children:[l.jsx(`rect`,{x:`2`,y:`7`,width:`20`,height:`14`,rx:`2`,ry:`2`}),l.jsx(`path`,{d:`M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16`})]})}),l.jsx(`h3`,{style:f.techCardTitle,children:`High Clamping Torque up to 3600 N.m`}),l.jsx(`p`,{style:f.techCardDesc,children:`Consolidated large-diameter YRT bearings and hydraulic high-pressure brake rings deliver massive clamping rigidity for heavy cutting and steel component milling.`})]})]})]}),l.jsxs(`div`,{style:f.relatedSection,children:[l.jsxs(`div`,{style:f.relatedHeader,children:[l.jsx(`h2`,{style:f.relatedTitle,children:l.jsx(o,{children:`Explore Other Detron Product Categories`})}),l.jsx(r,{to:`/products/detron`,style:f.viewAllLink,children:`VIEW ALL CATEGORIES >`})]}),l.jsx(`div`,{style:f.relatedGrid,children:[{id:`4-axis`,title:`4 Axis Rotary Tables`,img:`/images/products_detron/4th_axis.jpg`},{id:`rcf-series`,title:`RCF Series (5-Axis Tilting Cam)`,img:`/images/products_detron/5th_axis.jpg`},{id:`5-axis`,title:`5 Axis Tilt Rotary Tables`,img:`/images/products_detron/5th_axis.jpg`},{id:`auto-pallet-changer`,title:`Auto Pallet Changers`,img:`/images/products_detron/Auto-Pallet-changer.jpg`},{id:`special-application`,title:`Special Applications`,img:`/images/products_detron/Special-Application.jpg`},{id:`accessories`,title:`Detron Accessories`,img:`/images/products_detron/Accessories.jpg`},{id:`intelligent-control`,title:`Intelligent Control System`,img:`/images/products_detron/Intelligent-control.jpg`}].map((e,a)=>l.jsxs(r,{to:`/products/detron/${e.id}`,className:`rcx-related-card`,children:[l.jsx(`div`,{className:`rcx-related-img`,children:l.jsx(`img`,{src:e.img,alt:e.title,style:{maxHeight:`100px`,maxWidth:`85%`,objectFit:`contain`}})}),l.jsx(`div`,{className:`rcx-related-title`,children:l.jsx(o,{children:e.title})})]},a))})]})]})}),l.jsx(n,{})]})}var f={container:{backgroundColor:`transparent`,color:`#0f172a`,minHeight:`100vh`,display:`flex`,flexDirection:`column`,fontFamily:`Inter, system-ui, -apple-system, sans-serif`},heroSection:{position:`relative`,backgroundColor:`#08090c`,backgroundImage:`url("/images/detron.jpeg")`,backgroundSize:`cover`,backgroundPosition:`center`,padding:`70px 24px 60px 24px`,textAlign:`center`,color:`#ffffff`,overflow:`hidden`,borderBottom:`1px solid rgba(255, 255, 255, 0.08)`},heroOverlay:{position:`absolute`,inset:0,backgroundImage:`radial-gradient(ellipse 46% 62% at 73% 8%, rgba(195, 18, 32, 0.42) 0%, rgba(118, 10, 20, 0.22) 44%, transparent 76%), radial-gradient(ellipse 44% 55% at 12% 92%, rgba(155, 14, 26, 0.34) 0%, rgba(85, 8, 15, 0.16) 46%, transparent 76%), linear-gradient(180deg, rgba(8, 9, 12, 0.46) 0%, rgba(8, 9, 12, 0.62) 100%)`,zIndex:1},heroContainer:{position:`relative`,zIndex:2,maxWidth:`1200px`,margin:`0 auto`},heroBadge:{display:`inline-block`,fontSize:`11px`,fontWeight:`800`,color:`#E30613`,backgroundColor:`rgba(227, 6, 19, 0.1)`,border:`1px solid rgba(227, 6, 19, 0.3)`,padding:`5px 14px`,borderRadius:`20px`,letterSpacing:`1px`,textTransform:`uppercase`,marginBottom:`16px`},heroTitle:{fontSize:`36px`,fontWeight:`900`,letterSpacing:`-0.5px`,margin:`0 0 16px 0`,color:`#ffffff`},heroSubtitle:{fontSize:`16px`,color:`#94a3b8`,maxWidth:`800px`,margin:`0 auto`,lineHeight:`1.6`},breadcrumbBar:{backgroundColor:`#ffffff`,borderBottom:`1px solid #e2e8f0`,padding:`12px 24px`},contentContainer:{maxWidth:`1280px`,margin:`0 auto`,padding:`24px`,width:`100%`,boxSizing:`border-box`},breadLink:{color:`#64748b`,textDecoration:`none`,fontSize:`13px`,fontWeight:`500`},breadSep:{margin:`0 10px`,color:`#cbd5e1`,fontSize:`13px`},breadCurrent:{color:`#0f172a`,fontSize:`13px`,fontWeight:`700`},filterSection:{display:`flex`,flexDirection:`row`,alignItems:`center`,gap:`20px`,marginBottom:`32px`,flexWrap:`wrap`},filterTitle:{fontSize:`14px`,fontWeight:`800`,color:`#0f172a`,textTransform:`uppercase`,letterSpacing:`0.5px`},filterButtonGroup:{display:`flex`,flexWrap:`wrap`,gap:`10px`},gridContainer:{display:`grid`,gridTemplateColumns:`repeat(auto-fill, minmax(340px, 1fr))`,gap:`30px`,marginBottom:`60px`},techSection:{backgroundColor:`#ffffff`,border:`1px solid #e2e8f0`,borderRadius:`12px`,padding:`40px 32px`,marginBottom:`60px`,textAlign:`center`},techBadge:{fontSize:`11px`,fontWeight:`800`,color:`#E30613`,letterSpacing:`1.5px`,textTransform:`uppercase`,marginBottom:`8px`},techTitle:{fontSize:`26px`,fontWeight:`900`,color:`#0f172a`,margin:`0 0 32px 0`},techGrid:{display:`grid`,gridTemplateColumns:`repeat(auto-fit, minmax(280px, 1fr))`,gap:`24px`,textAlign:`left`},techCard:{backgroundColor:`#f8fafc`,border:`1px solid #e2e8f0`,borderRadius:`8px`,padding:`24px`,display:`flex`,flexDirection:`column`,gap:`12px`},techIconBox:{width:`44px`,height:`44px`,borderRadius:`8px`,backgroundColor:`#fee2e2`,display:`flex`,alignItems:`center`,justifyContent:`center`},techCardTitle:{fontSize:`16px`,fontWeight:`800`,color:`#0f172a`,margin:0},techCardDesc:{fontSize:`13.5px`,color:`#475569`,lineHeight:`1.6`,margin:0},relatedSection:{borderTop:`1px solid #e2e8f0`,paddingTop:`40px`,marginBottom:`40px`},relatedHeader:{display:`flex`,justifyContent:`space-between`,alignItems:`center`,marginBottom:`24px`,flexWrap:`wrap`,gap:`12px`},relatedTitle:{fontSize:`20px`,fontWeight:`800`,color:`#0f172a`,margin:0},viewAllLink:{fontSize:`13px`,fontWeight:`700`,color:`#E30613`,textDecoration:`none`},relatedGrid:{display:`grid`,gridTemplateColumns:`repeat(auto-fill, minmax(180px, 1fr))`,gap:`20px`}};export{d as default};