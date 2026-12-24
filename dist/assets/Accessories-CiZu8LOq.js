import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{f as a,r,t}from"./vendor-react-Bkkq3-5u.js";import{t as i}from"./product-catalog-C9woBZvM.js";import{n,r as o,t as s}from"./index-DP90zKMr.js";var c=e(a()),l=t(),u=`accessories`;function d(){let e=i[u],[a,t]=c.useState(`All`);c.useEffect(()=>{window.scrollTo(0,0)},[]);let d=[`All`,...e.items.map(e=>e.size)],p=e=>{t(e)},m=a===`All`?e.items:e.items.filter(e=>e.size===a);return l.jsxs(`div`,{style:f.container,children:[l.jsx(`style`,{children:`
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
          box-shadow: 0 4px 12px rgba(29, 78, 216, 0.25);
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
          background: #eff6ff;
          border: 1px solid #bfdbfe;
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
        .related-card-badge {
          position: absolute;
          top: 14px;
          right: 14px;
          background: #E30613;
          color: #ffffff;
          width: 32px;
          height: 32px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 900;
          box-shadow: 0 2px 6px rgba(29, 78, 216, 0.3);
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
          box-shadow: 0 12px 28px rgba(15, 23, 42, 0.15);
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
      `}),l.jsx(s,{activePage:`detron`}),l.jsx(`div`,{style:{height:`82px`}}),l.jsxs(`section`,{style:f.heroSection,children:[l.jsx(`div`,{style:f.heroOverlay}),l.jsxs(`div`,{style:f.heroContent,children:[l.jsxs(`div`,{style:f.breadcrumb,children:[l.jsx(r,{to:`/`,style:f.breadLink,children:`Home`}),` »`,l.jsxs(r,{to:`/products/detron`,style:f.breadLink,children:[` `,l.jsx(o,{children:`Detron Products`})]}),` »`,l.jsx(`span`,{style:f.breadActive,children:` Supporting Accessories`})]}),l.jsx(`h1`,{style:f.heroTitle,children:l.jsx(o,{children:e.title})}),l.jsx(`p`,{style:f.heroSub,children:l.jsx(o,{children:e.description})})]})]}),l.jsx(`div`,{style:f.brandButtonContainer,children:l.jsx(`div`,{style:f.brandButton,children:l.jsx(o,{children:`DETRON`})})}),l.jsxs(`div`,{style:f.filterSection,children:[l.jsx(`h3`,{style:f.filterHeading,children:`Filter by Accessory Type:`}),l.jsx(`div`,{style:f.filterButtonGroup,children:d.map(e=>l.jsx(`button`,{className:`aishmo-filter-btn ${a===e?`active`:``}`,onClick:()=>p(e),children:e===`All`?`All Accessories`:e},e))})]}),l.jsx(`section`,{style:f.productSection,children:l.jsx(`div`,{style:f.productWrapper,children:a===`All`?l.jsx(`div`,{style:f.cardGrid,children:e.items.flatMap(e=>e.products.map(a=>({...a,groupSize:e.size}))).map((e,a)=>l.jsxs(`div`,{className:`aishmo-card`,children:[l.jsx(r,{to:`/products/detron/${u}/${encodeURIComponent(e.name)}`,className:`aishmo-card-img-wrapper`,style:{display:`block`},children:l.jsx(`img`,{src:e.image,alt:e.name,className:`aishmo-card-img`,onError:e=>{e.target.src=`/images/detron.jpeg`}})}),l.jsxs(`div`,{className:`aishmo-card-content`,children:[l.jsx(`span`,{className:`aishmo-group-tag`,style:{color:`#E30613`,fontSize:`11px`,fontWeight:`800`,textTransform:`uppercase`,letterSpacing:`0.5px`,display:`block`,marginBottom:`6px`},children:e.groupSize}),l.jsx(`h4`,{className:`aishmo-card-title`,children:l.jsx(r,{to:`/products/detron/${u}/${encodeURIComponent(e.name)}`,style:{textDecoration:`none`,color:`inherit`},children:e.name})}),l.jsx(`span`,{className:`aishmo-card-badge`,children:e.badge}),l.jsx(`p`,{className:`aishmo-card-desc`,children:l.jsx(o,{children:e.description})}),l.jsx(`div`,{className:`aishmo-card-specs`,children:Object.entries(e.specs).slice(0,3).map(([e,a])=>l.jsxs(`div`,{className:`aishmo-spec-row`,children:[l.jsx(`span`,{className:`aishmo-spec-key`,children:e}),l.jsx(`span`,{className:`aishmo-spec-val`,children:a})]},e))}),l.jsxs(`div`,{className:`aishmo-btn-group`,children:[l.jsx(r,{to:`/products/detron/${u}/${encodeURIComponent(e.name)}`,className:`aishmo-btn-view`,children:`View Product`}),l.jsx(r,{to:`/contact?product=${encodeURIComponent(e.name)}`,className:`aishmo-btn-video`,children:`Enquire Now`})]})]})]},a))}):m.map((e,a)=>l.jsxs(`div`,{style:{marginBottom:`50px`,width:`100%`},children:[l.jsxs(`div`,{style:f.groupHeader,children:[l.jsx(`h2`,{style:f.groupHeading,children:e.size}),l.jsx(`div`,{style:f.groupLine})]}),l.jsx(`div`,{style:f.cardGrid,children:e.products.map((e,a)=>l.jsxs(`div`,{className:`aishmo-card`,children:[l.jsx(r,{to:`/products/detron/${u}/${encodeURIComponent(e.name)}`,className:`aishmo-card-img-wrapper`,style:{display:`block`},children:l.jsx(`img`,{src:e.image,alt:e.name,className:`aishmo-card-img`,onError:e=>{e.target.src=`/images/detron.jpeg`}})}),l.jsxs(`div`,{className:`aishmo-card-content`,children:[l.jsx(`h4`,{className:`aishmo-card-title`,children:l.jsx(r,{to:`/products/detron/${u}/${encodeURIComponent(e.name)}`,style:{textDecoration:`none`,color:`inherit`},children:e.name})}),l.jsx(`span`,{className:`aishmo-card-badge`,children:e.badge}),l.jsx(`p`,{className:`aishmo-card-desc`,children:l.jsx(o,{children:e.description})}),l.jsx(`div`,{className:`aishmo-card-specs`,children:Object.entries(e.specs).slice(0,3).map(([e,a])=>l.jsxs(`div`,{className:`aishmo-spec-row`,children:[l.jsx(`span`,{className:`aishmo-spec-key`,children:e}),l.jsx(`span`,{className:`aishmo-spec-val`,children:a})]},e))}),l.jsxs(`div`,{className:`aishmo-btn-group`,children:[l.jsx(r,{to:`/products/detron/${u}/${encodeURIComponent(e.name)}`,className:`aishmo-btn-view`,children:`View Product`}),l.jsx(r,{to:`/contact?product=${encodeURIComponent(e.name)}`,className:`aishmo-btn-video`,children:`Enquire Now`})]})]})]},a))})]},a))})}),l.jsx(`section`,{style:f.relatedSection,children:l.jsxs(`div`,{style:f.relatedWrapper,children:[l.jsx(`h2`,{style:f.relatedHeading,children:`Related Products`}),l.jsx(`div`,{style:f.relatedDivider}),l.jsx(`div`,{style:f.relatedGrid,children:[{id:`4-axis`,title:`4 Axis Standard Indexers`,img:`/images/products_detron/4th_axis.jpg`},{id:`rcx-series`,title:`RCX Series (Roller Cam 4th Axis)`,img:`/images/products_detron/4th_axis.jpg`},{id:`5-axis`,title:`5 Axis Tilt Rotary Tables`,img:`/images/products_detron/5th_axis.jpg`},{id:`rcf-series`,title:`RCF Series (Roller Cam 5-Axis)`,img:`/images/products_detron/5th_axis.jpg`},{id:`auto-pallet-changer`,title:`Auto Pallet Changers`,img:`/images/products_detron/Auto-Pallet-changer.jpg`},{id:`special-application`,title:`Special Applications`,img:`/images/products_detron/Special-Application.jpg`},{id:`intelligent-control`,title:`Intelligent Control System`,img:`/images/products_detron/Intelligent-control.jpg`}].map(e=>l.jsxs(r,{to:`/products/detron/${e.id}`,className:`related-card`,children:[l.jsxs(`div`,{className:`related-card-img-wrapper`,children:[l.jsx(`img`,{src:e.img,alt:e.title,className:`related-card-img`,onError:e=>{e.target.src=`/images/detron.jpeg`}}),l.jsx(`div`,{className:`related-card-badge`,children:l.jsx(`svg`,{width:`10`,height:`10`,viewBox:`0 0 12 12`,fill:`currentColor`,"aria-hidden":`true`,children:l.jsx(`polygon`,{points:`6 1 11 6 6 11 1 6`})})})]}),l.jsx(`div`,{className:`related-card-bottom`,children:l.jsx(`h4`,{className:`related-card-title`,children:l.jsx(o,{children:e.title})})})]},e.id))})]})}),l.jsx(n,{})]})}var f={container:{width:`100%`,fontFamily:`var(--font-sans, 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif)`,backgroundColor:`transparent`,color:`#0f172a`,margin:0,padding:0,minHeight:`100vh`,overflowX:`hidden`},fixedHeaderGroup:{position:`fixed`,top:0,left:0,right:0,zIndex:100,width:`100%`},topBar:{backgroundColor:`#0a0a0a`,color:`#ffffff`,padding:`8px 32px`,fontSize:`11px`,display:`flex`,justifyContent:`space-between`,alignItems:`center`,borderBottom:`1px solid #222`},topBarLeft:{display:`flex`,gap:`20px`,alignItems:`center`},topBarRight:{display:`flex`,gap:`16px`,alignItems:`center`},contactItem:{color:`#f8fafc`},topContactLink:{color:`#ffffff`,cursor:`pointer`,fontWeight:`700`,fontSize:`11px`,textDecoration:`underline`},utilityLink:{color:`#e2e8f0`,textDecoration:`none`,fontWeight:`600`},warrantyBtn:{backgroundColor:`#E30613`,color:`#ffffff`,padding:`6px 12px`,borderRadius:`2px`,textDecoration:`none`,fontWeight:`700`,fontSize:`11px`},mainHeader:{display:`flex`,justifyContent:`space-between`,alignItems:`center`,padding:`16px 32px`,backgroundColor:`rgba(255, 255, 255, 0.98)`,borderBottom:`1px solid #e2e8f0`},logoGroup:{cursor:`pointer`,display:`flex`,alignItems:`center`},logoImage:{height:`32px`,width:`auto`,display:`block`,objectFit:`contain`},logoImageDetron:{height:`28px`,width:`auto`,display:`block`,objectFit:`contain`},logoDivider:{height:`24px`,width:`1px`,backgroundColor:`#cbd5e1`,margin:`0 8px`},dualLogoGroup:{display:`flex`,alignItems:`center`,gap:`16px`},logoLink:{display:`flex`,alignItems:`center`},navMenu:{display:`flex`,alignItems:`center`,gap:`28px`},navLink:{textDecoration:`none`,color:`#0f172a`,fontWeight:`700`,fontSize:`11px`,letterSpacing:`0.3px`},navLinkActive:{textDecoration:`none`,color:`#E30613`,fontWeight:`800`,fontSize:`11px`,letterSpacing:`0.3px`},contactHeaderBtn:{backgroundColor:`#000000`,color:`#ffffff`,textDecoration:`none`,padding:`8px 16px`,borderRadius:`2px`,fontWeight:`700`,fontSize:`11px`},heroSection:{position:`relative`,height:`280px`,backgroundImage:`url("/images/detron.jpeg")`,backgroundSize:`cover`,backgroundPosition:`center`,display:`flex`,alignItems:`center`,justifyContent:`center`,color:`#ffffff`,textAlign:`center`},heroOverlay:{position:`absolute`,inset:0,backgroundImage:`radial-gradient(ellipse 46% 62% at 73% 8%, rgba(195, 18, 32, 0.40) 0%, rgba(118, 10, 20, 0.20) 44%, transparent 76%), radial-gradient(ellipse 44% 55% at 12% 92%, rgba(155, 14, 26, 0.32) 0%, rgba(85, 8, 15, 0.14) 46%, transparent 76%), linear-gradient(180deg, rgba(8, 9, 12, 0.44) 0%, rgba(8, 9, 12, 0.60) 100%)`},heroContent:{position:`relative`,zIndex:2,maxWidth:`800px`,padding:`0 20px`},breadcrumb:{fontSize:`13px`,fontWeight:`500`,color:`#cbd5e1`,marginBottom:`16px`},breadLink:{color:`#cbd5e1`,textDecoration:`none`,transition:`color 0.2s`},breadActive:{color:`#E30613`,fontWeight:`700`},heroTitle:{fontSize:`38px`,fontWeight:`900`,margin:`0 0 10px 0`,letterSpacing:`1px`},heroSub:{fontSize:`16px`,lineHeight:`1.6`,color:`#cbd5e1`,margin:0},brandButtonContainer:{display:`flex`,justifyContent:`center`,marginTop:`-24px`,position:`relative`,zIndex:10},brandButton:{backgroundColor:`#08090c`,color:`#ffffff`,border:`1.5px solid #E30613`,padding:`12px 36px`,fontWeight:`800`,fontSize:`15px`,borderRadius:`4px`,boxShadow:`0 4px 15px rgba(8, 9, 12, 0.35)`,textTransform:`uppercase`,letterSpacing:`1px`},filterSection:{maxWidth:`1200px`,margin:`50px auto 30px auto`,padding:`0 24px`,textAlign:`center`},filterHeading:{fontSize:`16px`,fontWeight:`800`,color:`#0f172a`,marginBottom:`16px`},filterButtonGroup:{display:`flex`,justifyContent:`center`,flexWrap:`wrap`,gap:`12px`},productSection:{width:`100%`,padding:`20px 0 50px 0`},productWrapper:{maxWidth:`1200px`,margin:`0 auto`,padding:`0 24px`,display:`flex`,flexDirection:`column`,alignItems:`center`},groupHeader:{width:`100%`,display:`flex`,alignItems:`center`,gap:`20px`,marginBottom:`30px`},groupHeading:{fontSize:`22px`,fontWeight:`900`,color:`#0f172a`,margin:0,whiteSpace:`nowrap`},groupLine:{flexGrow:1,height:`2px`,backgroundColor:`#e2e8f0`},cardGrid:{display:`grid`,gridTemplateColumns:`repeat(auto-fill, minmax(320px, 1fr))`,gap:`30px`,width:`100%`},relatedSection:{width:`100%`,backgroundColor:`rgba(248, 250, 252, 0.48)`,padding:`60px 0 80px 0`,borderTop:`1px solid #e2e8f0`},relatedWrapper:{maxWidth:`1200px`,margin:`0 auto`,padding:`0 24px`,textAlign:`center`},relatedHeading:{fontSize:`28px`,fontWeight:`900`,color:`#0f172a`,margin:`0 0 10px 0`},relatedDivider:{width:`60px`,height:`4px`,backgroundColor:`#E30613`,margin:`0 auto 40px auto`,borderRadius:`2px`},relatedGrid:{display:`grid`,gridTemplateColumns:`repeat(auto-fill, minmax(220px, 1fr))`,gap:`24px`,width:`100%`}};export{d as default};