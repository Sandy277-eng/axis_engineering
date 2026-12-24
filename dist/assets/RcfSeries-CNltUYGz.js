import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{f as a,r,t}from"./vendor-react-Bkkq3-5u.js";import{t as i}from"./product-catalog-C9woBZvM.js";import{n,r as o,t as s}from"./index-mkBkawLF.js";var c=e(a()),l=t(),u=`rcf-series`;function d(){let e=i[u],[a,t]=c.useState(`All`);c.useEffect(()=>{window.scrollTo(0,0)},[]);let d=[`All`,...e.items.map(e=>e.size.includes(`170mm`)?`170mm`:e.size.includes(`210mm`)?`210mm`:e.size.includes(`255mm`)?`255mm`:e.size.includes(`320mm`)?`320mm`:e.size)],p=e=>{t(e)},m=a===`All`?e.items:e.items.filter(e=>a===`170mm`?e.size.includes(`170mm`):a===`210mm`?e.size.includes(`210mm`):a===`255mm`?e.size.includes(`255mm`):a===`320mm`?e.size.includes(`320mm`):e.size.toLowerCase().includes(a.toLowerCase()));return l.jsxs(`div`,{style:f.container,children:[l.jsx(`style`,{children:`
        .aishmo-filter-btn {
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
        .aishmo-filter-btn.active, .aishmo-filter-btn:hover {
          background: #E30613;
          color: #ffffff;
          border-color: #E30613;
          box-shadow: 0 4px 12px rgba(227, 6, 19, 0.25);
        }
        .aishmo-card {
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
        .aishmo-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 16px 36px rgba(15, 23, 42, 0.12);
          border-color: #cbd5e1;
        }
        .aishmo-card-img-wrapper {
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
        .aishmo-card-img {
          width: auto;
          max-width: 85%;
          height: auto;
          max-height: 80%;
          object-fit: contain;
          transition: transform 0.4s ease;
          padding: 16px;
        }
        .aishmo-card:hover .aishmo-card-img {
          transform: scale(1.07);
        }
        .aishmo-card-content {
          position: relative;
          z-index: 3;
          padding: 24px;
          display: flex;
          flex-direction: column;
          flex-grow: 1;
          text-align: left;
        }
        .aishmo-card-title {
          font-size: 20px;
          font-weight: 800;
          color: #0f172a;
          margin: 0 0 6px 0;
          transition: color 0.3s ease;
        }
        .aishmo-card-badge {
          display: inline-block;
          font-size: 11px;
          font-weight: 700;
          color: #E30613;
          background: #fef2f2;
          border: 1px solid #fecaca;
          padding: 4px 10px;
          border-radius: 20px;
          margin-bottom: 14px;
          align-self: flex-start;
          transition: all 0.3s ease;
        }
        .aishmo-card-desc {
          font-size: 13px;
          line-height: 1.6;
          color: #475569;
          margin: 0 0 16px 0;
          transition: color 0.3s ease;
          flex-grow: 1;
        }
        .aishmo-card-specs {
          border-top: 1px solid #f1f5f9;
          padding-top: 12px;
          margin-bottom: 20px;
          transition: border-color 0.3s ease;
        }
        .aishmo-spec-row {
          display: flex;
          justify-content: space-between;
          font-size: 12px;
          margin-bottom: 6px;
        }
        .aishmo-spec-key {
          color: #64748b;
          transition: color 0.3s ease;
        }
        .aishmo-spec-val {
          font-weight: 700;
          color: #0f172a;
          transition: color 0.3s ease;
        }
        .aishmo-btn-group {
          display: flex;
          gap: 12px;
          margin-top: auto;
        }
        .aishmo-btn-view {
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
        .aishmo-btn-view:hover {
          background: #b9050f;
          border-color: #b9050f;
        }
        .aishmo-btn-video {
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
        .aishmo-btn-video:hover {
          background: #f8fafc;
          border-color: #94a3b8;
          color: #0f172a;
        }
        .aishmo-group-tag {
          font-size: 11px;
          font-weight: 800;
          color: #E30613;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: 4px;
          transition: color 0.3s ease;
        }
        .aishmo-related-card {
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
        .aishmo-related-card:hover {
          transform: translateY(-4px);
          border-color: #cbd5e1;
          box-shadow: 0 12px 24px rgba(15, 23, 42, 0.1);
        }
        .aishmo-related-img {
          height: 140px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #f8fafc;
          padding: 12px;
        }
        .aishmo-related-title {
          padding: 12px 16px;
          font-size: 14px;
          font-weight: 700;
          color: #0f172a;
          text-align: center;
          border-top: 1px solid #f1f5f9;
        }
        .aishmo-related-card:hover .aishmo-related-title {
          color: #0f172a;
        }
      `}),l.jsx(s,{activePage:`detron`}),l.jsx(`div`,{style:{height:`82px`}}),l.jsxs(`section`,{style:f.heroSection,children:[l.jsx(`div`,{style:f.heroOverlay}),l.jsxs(`div`,{style:f.heroContainer,children:[l.jsx(`div`,{style:f.heroBadge,children:l.jsx(o,{children:`DETRON BACKLASH SERIES`})}),l.jsx(`h1`,{style:f.heroTitle,children:`RCF / RFX Series Rotary Tables`}),l.jsx(`p`,{style:f.heroSubtitle,children:`Backlash roller gear cam drive tilting rotary tables engineered for high-precision 5-face indexing, ultra-rigid machining, and compact machine envelopes.`})]})]}),l.jsx(`div`,{style:f.breadcrumbBar,children:l.jsxs(`div`,{style:f.contentContainer,children:[l.jsx(r,{to:`/`,style:f.breadLink,children:`Home`}),l.jsx(`span`,{style:f.breadSep,children:`/`}),l.jsx(r,{to:`/products/detron`,style:f.breadLink,children:l.jsx(o,{children:`Detron Products`})}),l.jsx(`span`,{style:f.breadSep,children:`/`}),l.jsx(`span`,{style:f.breadCurrent,children:`RCF Series`})]})}),l.jsx(`div`,{style:{width:`100%`},children:l.jsxs(`div`,{style:f.contentContainer,children:[l.jsxs(`div`,{style:f.filterSection,children:[l.jsx(`div`,{style:f.filterTitle,children:`Filter by Size:`}),l.jsx(`div`,{style:f.filterButtonGroup,children:d.map((e,r)=>l.jsx(`button`,{className:`aishmo-filter-btn ${a===e?`active`:``}`,onClick:()=>p(e),children:e},r))})]}),l.jsx(`div`,{style:f.gridContainer,children:m.map((e,a)=>l.jsx(c.Fragment,{children:e.products.map((t,i)=>l.jsxs(`div`,{className:`aishmo-card`,children:[l.jsx(`div`,{className:`aishmo-card-img-wrapper`,children:l.jsx(`img`,{src:t.image,alt:t.name,className:`aishmo-card-img`})}),l.jsxs(`div`,{className:`aishmo-card-content`,children:[l.jsx(`div`,{className:`aishmo-group-tag`,children:e.size}),l.jsx(`h3`,{className:`aishmo-card-title`,children:t.name}),t.badge&&l.jsx(`span`,{className:`aishmo-card-badge`,children:t.badge}),l.jsx(`p`,{className:`aishmo-card-desc`,children:l.jsx(o,{children:t.description})}),t.specs&&l.jsx(`div`,{className:`aishmo-card-specs`,children:Object.entries(t.specs).slice(0,4).map(([e,a],r)=>l.jsxs(`div`,{className:`aishmo-spec-row`,children:[l.jsxs(`span`,{className:`aishmo-spec-key`,children:[e,`:`]}),l.jsx(`span`,{className:`aishmo-spec-val`,children:a})]},r))}),l.jsxs(`div`,{className:`aishmo-btn-group`,children:[l.jsx(r,{to:`/products/detron/${u}/${encodeURIComponent(t.name)}`,className:`aishmo-btn-view`,children:`Model Details & Inquiry`}),l.jsx(r,{to:`/products/detron/${u}`,className:`aishmo-btn-video`,children:`Explore Series`})]})]})]},`${a}-${i}`))},a))}),l.jsxs(`div`,{style:f.overviewSection,children:[l.jsx(`div`,{style:f.overviewBadge,children:`TECHNOLOGY EXCELLENCE`}),l.jsx(`h2`,{style:f.overviewTitle,children:`Roller Gear Cam Advantage for Modern CNC Machining`}),l.jsxs(`div`,{style:f.overviewText,children:[l.jsxs(`p`,{children:[`The `,l.jsxs(`strong`,{children:[l.jsx(o,{children:`Detron`}),` RCF / RFX Series`]}),` integrates patented backlash roller gear cam drive mechanisms with high-torque hydraulic or pneumatic clamping. Designed specifically for modern machine tools with compact envelopes, the rear-motor and flanged layout maximizes machining clearances while delivering unmatched structural rigidity.`]}),l.jsx(`p`,{children:`With indexing accuracy within 20 arc-seconds, smooth continuous positioning, and high allowable tilt cutting torques up to 1600 N.m, the RCF series provides aerospace, medical, automotive, and high-precision mold manufacturers with unyielding repeatability and spindle throughput.`})]})]}),l.jsxs(`div`,{style:f.relatedSection,children:[l.jsx(`h3`,{style:f.relatedHeading,children:l.jsx(o,{children:`Explore Other Detron Product Categories`})}),l.jsx(`div`,{style:f.relatedGrid,children:[{id:`4-axis`,title:`4 Axis Rotary Tables`,img:`/images/products_detron/4th_axis.jpg`},{id:`rcx-series`,title:`RCX Series (Roller Cam 4th Axis)`,img:`/images/products_detron/4th_axis.jpg`},{id:`5-axis`,title:`5 Axis Tilt Rotary Tables`,img:`/images/products_detron/5th_axis.jpg`},{id:`auto-pallet-changer`,title:`Auto Pallet Changers`,img:`/images/products_detron/Auto-Pallet-changer.jpg`},{id:`special-application`,title:`Special Applications`,img:`/images/products_detron/Special-Application.jpg`},{id:`accessories`,title:`Detron Accessories`,img:`/images/products_detron/Accessories.jpg`},{id:`intelligent-control`,title:`Intelligent Control System`,img:`/images/products_detron/Intelligent-control.jpg`}].map((e,a)=>l.jsxs(r,{to:`/products/detron/${e.id}`,className:`aishmo-related-card`,children:[l.jsx(`div`,{className:`aishmo-related-img`,children:l.jsx(`img`,{src:e.img,alt:e.title,style:{maxHeight:`100px`,maxWidth:`80%`,objectFit:`contain`}})}),l.jsx(`div`,{className:`aishmo-related-title`,children:l.jsx(o,{children:e.title})})]},a))})]})]})}),l.jsx(n,{})]})}var f={container:{backgroundColor:`transparent`,color:`#0f172a`,minHeight:`100vh`,display:`flex`,flexDirection:`column`,fontFamily:`Inter, system-ui, -apple-system, sans-serif`},heroSection:{position:`relative`,backgroundColor:`#08090c`,backgroundImage:`url("/images/detron.jpeg")`,backgroundSize:`cover`,backgroundPosition:`center`,padding:`70px 24px 60px 24px`,textAlign:`center`,color:`#ffffff`,overflow:`hidden`,borderBottom:`1px solid rgba(255, 255, 255, 0.08)`},heroOverlay:{position:`absolute`,inset:0,backgroundImage:`radial-gradient(ellipse 46% 62% at 73% 8%, rgba(195, 18, 32, 0.42) 0%, rgba(118, 10, 20, 0.22) 44%, transparent 76%), radial-gradient(ellipse 44% 55% at 12% 92%, rgba(155, 14, 26, 0.34) 0%, rgba(85, 8, 15, 0.16) 46%, transparent 76%), linear-gradient(180deg, rgba(8, 9, 12, 0.46) 0%, rgba(8, 9, 12, 0.62) 100%)`,zIndex:1},heroContainer:{position:`relative`,zIndex:2,maxWidth:`1200px`,margin:`0 auto`},heroBadge:{display:`inline-block`,fontSize:`11px`,fontWeight:`800`,color:`#E30613`,backgroundColor:`rgba(227, 6, 19, 0.1)`,border:`1px solid rgba(227, 6, 19, 0.3)`,padding:`5px 14px`,borderRadius:`20px`,letterSpacing:`1px`,textTransform:`uppercase`,marginBottom:`16px`},heroTitle:{fontSize:`36px`,fontWeight:`900`,letterSpacing:`-0.5px`,margin:`0 0 16px 0`,color:`#ffffff`},heroSubtitle:{fontSize:`16px`,color:`#94a3b8`,maxWidth:`800px`,margin:`0 auto`,lineHeight:`1.6`},breadcrumbBar:{backgroundColor:`#ffffff`,borderBottom:`1px solid #e2e8f0`,padding:`12px 24px`},contentContainer:{maxWidth:`1280px`,margin:`0 auto`,padding:`24px`,width:`100%`,boxSizing:`border-box`},breadLink:{color:`#64748b`,textDecoration:`none`,fontSize:`13px`,fontWeight:`500`},breadSep:{margin:`0 10px`,color:`#cbd5e1`,fontSize:`13px`},breadCurrent:{color:`#0f172a`,fontSize:`13px`,fontWeight:`700`},filterSection:{display:`flex`,flexDirection:`row`,alignItems:`center`,gap:`16px`,margin:`20px 0 32px 0`,flexWrap:`wrap`},filterTitle:{fontSize:`14px`,fontWeight:`800`,color:`#0f172a`,textTransform:`uppercase`},filterButtonGroup:{display:`flex`,gap:`8px`,flexWrap:`wrap`},gridContainer:{display:`grid`,gridTemplateColumns:`repeat(auto-fill, minmax(340px, 1fr))`,gap:`28px`,marginBottom:`60px`},overviewSection:{backgroundColor:`#ffffff`,borderRadius:`12px`,padding:`40px`,border:`1px solid #e2e8f0`,boxShadow:`0 4px 20px rgba(0,0,0,0.03)`,marginBottom:`60px`,textAlign:`left`},overviewBadge:{fontSize:`11px`,fontWeight:`800`,color:`#E30613`,letterSpacing:`1px`,textTransform:`uppercase`,marginBottom:`8px`},overviewTitle:{fontSize:`24px`,fontWeight:`800`,color:`#0f172a`,margin:`0 0 16px 0`},overviewText:{fontSize:`14.5px`,color:`#475569`,lineHeight:`1.8`},relatedSection:{marginBottom:`60px`,textAlign:`left`},relatedHeading:{fontSize:`20px`,fontWeight:`800`,color:`#0f172a`,marginBottom:`20px`},relatedGrid:{display:`grid`,gridTemplateColumns:`repeat(auto-fill, minmax(180px, 1fr))`,gap:`16px`}};export{d as default};