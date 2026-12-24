const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/Contact-aQqs1YIJ.js","assets/rolldown-runtime-BLXQ4ufn.js","assets/vendor-react-Bkkq3-5u.js","assets/vendor-CuaHa4h3.js","assets/vendor-gsap-WATCifU5.js","assets/FacilitySatelliteMap-CMFfIqO5.js","assets/sendInquiryEmail-CsKhtqGz.js","assets/DetronProducts-BnI2TuWE.js","assets/AllDetronProducts-DuCHJ997.js","assets/FixtureProducts-C-VUFv27.js","assets/DetronProductDetailPage-9xpL4Zk8.js","assets/product-catalog-C9woBZvM.js","assets/About-DGdJ_tPK.js","assets/FourAxis-DpeXUQJv.js","assets/FiveAxis-CE585yFb.js","assets/RcfSeries-LvX8V18E.js","assets/RcxSeries-D7HtdpL6.js","assets/AutoPalletChanger-BuZg6l2x.js","assets/SpecialApplications-BSR4ssPH.js","assets/Accessories-CiZu8LOq.js","assets/IntelligentControl-CY8acaaA.js","assets/DetronModelDetailPage-CXRykEMt.js","assets/ServiceGallery-I5BhKm7H.js","assets/GalleryComingSoon-SyjWn58M.js","assets/ExhibitionsPage-2_m3VwyZ.js","assets/NotFoundPage-DHR10tqZ.js","assets/TimeoutPage-D4nE9J_j.js"])))=>i.map(i=>d[i]);
import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{a as d,c as i,d as t,f as n,i as a,n as o,o as l,r as c,s,t as r,u}from"./vendor-react-Bkkq3-5u.js";import{t as f}from"./product-catalog-C9woBZvM.js";import{n as p,t as m}from"./vendor-gsap-WATCifU5.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var h=e(n()),g=e(u()),_={"worktable diameter":`mm / inch`,"table diameter":`mm / inch`,"center bore diameter":`mm / inch`,"through-bore diameter":`mm / inch`,"through bore diameter":`mm / inch`,"thru-bore diameter":`mm / inch`,"pitch of rotary axis":`mm / inch`,"height of table (horizontal)":`mm / inch`,"height of center (vertical)":`mm / inch`,"center height (vertical)":`mm / inch`,"center height":`mm / inch`,"width of t-slot":`mm / inch`,"width of guide block":`mm / inch`,"clamping method / pressure":`MPa / psi`,"clamping method & pressure":`MPa / psi`,"clamping pressure":`MPa / psi`,"clamping torque":`N.m / ft. lbs.`,"servo motor spec":`-`,"transmission ratio":`-`,"gear ratio":`-`,"max. table speed / at specified servo motor speed":`min⁻¹`,"max table speed":`min⁻¹`,"max. table speed":`min⁻¹`,"standard loading inertia":`kg.m²`,"standard loading inertia*":`kg.m²`,"maximum loading inertia":`kg.m²`,"maximum loading inertia*":`kg.m²`,"allowable loading inertia":`kg.m²`,resolution:`deg.`,"indexing accuracy":`sec.`,repeatability:`sec.`,"repeatability (iso 230-2 / jis b6192)":`sec.`,"repeatability (iso 230-2/jis b6192)":`sec.`,"repeatability (jis b6330)":`sec.`,"net weight (servo motor excluded)":`kg / lb`,"net weight":`kg / lb`,"allowable load (vert / horiz / tailstock)":`kg / lb`,"allowable load (vert / tailstock)":`kg / lb`,"allowable load (vertical)":`kg / lb`,"allowable load (horizontal)":`kg / lb`,"allowable load (tailstock)":`kg / lb`,"allowable loading capacity":`kg / lb`,"allowable loading capacity (vertical)":`kg / lb`,"allowable loading capacity (horizontal)":`kg / lb`,"allowable loading capacity (rotary tailstock applied)":`kg / lb`,"allowable cutting force f":`N / lbs`,"allowable cutting force":`N / lbs`,"allowable cutting torque fxl (cylindrical / radial)":`N.m / ft. lbs.`,"allowable cutting torque fxl (cylindrical)":`N.m / ft. lbs.`,"allowable cutting torque fxl (radial)":`N.m / ft. lbs.`,"allowable cutting torque fxl":`N.m / ft. lbs.`,"allowable cutting torque":`N.m / ft. lbs.`,"drive torque":`N.m / ft. lbs.`,"allowable max rotary joint":`Port`,"rotary joint":`Port`,"tilting range":`deg.`,"tilt angle":`deg.`,"pallet size":`mm / inch`,"pallet dimensions":`mm / inch`,"maximum load":`kg / lb`,"pallet change time":`sec.`,"number of spindles":`Qty`,"cooling system":`-`,"operating temperature":`°C`,"power supply":`V`};function v(e,t=``){if(!e)return`-`;let n=e.trim().toLowerCase();if(_[n])return _[n];if(n.includes(`diameter`)||n.includes(`width`)||n.includes(`height`)||n.includes(`pitch`)||n.includes(`stroke`)||n.includes(`travel`)||n.includes(`dimensions`))return`mm / inch`;if(n.includes(`clamping method`)||n.includes(`pressure`))return`MPa / psi`;if(n.includes(`torque`)||n.includes(`fxl`))return`N.m / ft. lbs.`;if(n.includes(`speed`)||n.includes(`rpm`)||n.includes(`min-1`)||n.includes(`min⁻¹`))return`min⁻¹`;if(n.includes(`inertia`)||n.includes(`w.d`))return`kg.m²`;if(n.includes(`accuracy`)||n.includes(`repeatability`))return`sec.`;if(n.includes(`resolution`)||n.includes(`tilt`)||n.includes(`angle`))return`deg.`;if(n.includes(`weight`)||n.includes(`load`)||n.includes(`mass`)||n.includes(`capacity`))return`kg / lb`;if(n.includes(`force`))return`N / lbs`;if(n.includes(`time`))return`sec.`;if(n.includes(`joint`)||n.includes(`port`))return`Port`;if(n.includes(`ratio`)||n.includes(`motor`)||n.includes(`cooling`))return`-`;if(typeof t==`string`){let e=t.toLowerCase();if(e.includes(`n.m`)||e.includes(`ft.lbs`)||e.includes(`ft. lbs`))return`N.m / ft. lbs.`;if(e.includes(`mpa`)||e.includes(`psi`))return`MPa / psi`;if(e.includes(`kg.m²`)||e.includes(`kg.m2`))return`kg.m²`;if(e.includes(`min⁻¹`)||e.includes(`rpm`))return`min⁻¹`;if(e.includes(`sec`))return`sec.`;if(e.includes(`deg`)||e.includes(`°`))return`deg.`;if(e.includes(`kg`)||e.includes(`lbs`)||e.includes(`lb`))return`kg / lb`;if(e.includes(`mm`)||e.includes(`inch`)||e.includes(`"`))return`mm / inch`;if(e.includes(`n `)||e.includes(`kn`))return`N / lbs`}return`-`}var y=r(),b=`#E30613`;function x(e,t=b){return typeof e!=`string`||!/detron/i.test(e)?e:e.split(/(\bdetron\b)/gi).map((e,n)=>{let r=e.match(/^([dD])([eE])([tT][rR][oO][nN])$/);if(!r)return e;let[,i,a,o]=r;return y.jsxs(h.Fragment,{children:[i,y.jsx(`span`,{style:{color:t},children:a}),o]},n)})}function S({children:e,text:t,color:n=b}){let r=t===void 0?e:t;return typeof r==`string`?y.jsx(y.Fragment,{children:x(r,n)}):Array.isArray(r)?y.jsx(y.Fragment,{children:r.map((e,t)=>typeof e==`string`?y.jsx(h.Fragment,{children:x(e,n)},t):e)}):y.jsx(y.Fragment,{children:r})}function C(e,t=b){return typeof e==`string`?e.split(/(<[^>]+>)/g).map(e=>e.startsWith(`<`)?e:e.replace(/\b([dD])([eE])([tT][rR][oO][nN])\b/g,(e,n,r,i)=>`${n}<span style="color:${t};">${r}</span>${i}`)).join(``):e}function w({style:e={},borderTop:t}={}){let n=y.jsx(`div`,{style:{width:`32px`,height:`2px`,backgroundColor:`#E30613`,margin:`10px 0 20px 0`,borderRadius:`1px`}}),r={fontSize:`12.5px`,fontWeight:`900`,color:`#ffffff`,letterSpacing:`1px`,textTransform:`uppercase`,margin:0,lineHeight:`1.2`};return y.jsxs(`footer`,{style:{position:`relative`,zIndex:10,backgroundColor:`#08090c`,backgroundImage:`radial-gradient(ellipse 46% 62% at 73% 4%, rgba(195, 18, 32, 0.36) 0%, rgba(118, 10, 20, 0.18) 42%, transparent 74%), radial-gradient(ellipse 44% 55% at 12% 94%, rgba(155, 14, 26, 0.28) 0%, rgba(85, 8, 15, 0.12) 45%, transparent 75%), linear-gradient(135deg, #0d0e12 0%, #07080b 55%, #0b0c10 100%)`,color:`#e2e8f0`,fontFamily:`var(--font-sans, 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif)`,width:`100%`,boxSizing:`border-box`,borderTop:t===void 0?`1px solid rgba(255, 255, 255, 0.08)`:t,...e},children:[y.jsx(`div`,{style:{maxWidth:`1360px`,margin:`0 auto`,padding:`54px 32px 40px 32px`},children:y.jsxs(`div`,{style:{display:`grid`,gridTemplateColumns:`1.3fr 0.95fr 1.15fr 1.15fr`,gap:`36px`,alignItems:`start`},children:[y.jsxs(`div`,{style:{display:`flex`,flexDirection:`column`,textAlign:`left`},children:[y.jsx(`style`,{children:`
              @keyframes grayToWhiteTransition {
                0%, 100% {
                  color: #737373;
                }
                50% {
                  color: #ffffff;
                  text-shadow: 0 0 10px rgba(255, 255, 255, 0.45);
                }
              }
              .footer-brand-shine {
                animation: grayToWhiteTransition 3s ease-in-out infinite;
                transition: color 0.3s ease;
              }
            `}),y.jsx(`div`,{style:{display:`flex`,alignItems:`center`,margin:`0 0 6px 0`},children:y.jsxs(c,{to:`/`,onClick:()=>window.scrollTo(0,0),style:{display:`inline-flex`,alignItems:`center`,gap:`10px`,textDecoration:`none`,cursor:`pointer`,flexWrap:`nowrap`},children:[y.jsx(`img`,{src:`/logo_axis/axis%20logo%20no%20background.png`,alt:`Axis Logo`,style:{height:`32px`,width:`auto`,objectFit:`contain`,display:`block`,flexShrink:0}}),y.jsx(`span`,{className:`footer-brand-shine`,style:{fontFamily:`"Times New Roman", Times, Georgia, serif`,fontWeight:`900`,fontSize:`18px`,letterSpacing:`0.2px`,whiteSpace:`nowrap`,lineHeight:`1`},children:`AXIS ENGINEERING SOLUTIONS`})]})}),y.jsx(`div`,{style:{width:`36px`,height:`2px`,backgroundColor:`#E30613`,borderRadius:`1px`,margin:`10px 0 16px 0`}}),y.jsxs(`p`,{style:{fontSize:`12.5px`,color:`#cbd5e1`,lineHeight:`1.6`,margin:`0 0 10px 0`},children:[`Proudly associated with `,y.jsxs(`strong`,{style:{color:`#ffffff`},children:[y.jsx(S,{children:`Detron`}),` Machinery Co. Ltd., Taiwan`]}),`— the world's largest professional Rotary Table Manufacturer.`]}),y.jsxs(`p`,{style:{fontSize:`12.5px`,color:`#94a3b8`,lineHeight:`1.6`,margin:`0 0 16px 0`},children:[`Established in 2014, `,y.jsx(`strong`,{style:{color:`#ffffff`},children:`Axis Engineering Solutions`}),` delivers total turnkey integration, 4th & 5th axis interfacing, DDR integration, and custom hydraulic/jig control systems.`]}),y.jsxs(`div`,{style:{display:`inline-flex`,alignItems:`center`,gap:`8px`,backgroundColor:`rgba(15, 17, 23, 0.78)`,border:`1px solid rgba(255, 255, 255, 0.12)`,padding:`7px 12px`,borderRadius:`6px`,marginBottom:`16px`,fontSize:`11.5px`,fontWeight:`700`,color:`#ffffff`,alignSelf:`flex-start`},children:[y.jsx(`div`,{style:{width:`7px`,height:`7px`,borderRadius:`50%`,backgroundColor:`#E30613`,boxShadow:`0 0 6px #E30613`}}),y.jsx(`span`,{children:y.jsx(S,{children:`Authorized Detron Dealer`})})]}),y.jsxs(`div`,{style:{backgroundColor:`rgba(10, 11, 15, 0.76)`,border:`1px solid rgba(255, 255, 255, 0.1)`,borderRadius:`8px`,padding:`10px 18px`,display:`flex`,justifyContent:`space-around`,alignItems:`center`,gap:`12px`,fontSize:`11px`,color:`#94a3b8`},children:[y.jsxs(`div`,{style:{display:`flex`,alignItems:`center`,gap:`8px`},children:[y.jsxs(`svg`,{width:`14`,height:`14`,viewBox:`0 0 24 24`,fill:`none`,stroke:`#94a3b8`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[y.jsx(`path`,{d:`M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2`}),y.jsx(`rect`,{x:`8`,y:`2`,width:`8`,height:`4`,rx:`1`,ry:`1`})]}),y.jsxs(`div`,{children:[y.jsx(`div`,{style:{fontSize:`8.5px`,color:`#64748b`,textTransform:`uppercase`,fontWeight:`700`},children:`Industry`}),y.jsx(`div`,{style:{fontWeight:`700`,color:`#e2e8f0`,fontSize:`10.5px`},children:`Automation Machinery`})]})]}),y.jsxs(`div`,{style:{display:`flex`,alignItems:`center`,gap:`8px`},children:[y.jsxs(`svg`,{width:`14`,height:`14`,viewBox:`0 0 24 24`,fill:`none`,stroke:`#94a3b8`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[y.jsx(`circle`,{cx:`12`,cy:`12`,r:`10`}),y.jsx(`polyline`,{points:`12 6 12 12 16 14`})]}),y.jsxs(`div`,{children:[y.jsx(`div`,{style:{fontSize:`8.5px`,color:`#64748b`,textTransform:`uppercase`,fontWeight:`700`},children:`Founded`}),y.jsx(`div`,{style:{fontWeight:`700`,color:`#e2e8f0`,fontSize:`10.5px`},children:`2014`})]})]})]})]}),y.jsxs(`div`,{style:{display:`flex`,flexDirection:`column`,textAlign:`left`,marginTop:`16px`},children:[y.jsx(`h4`,{style:r,children:`QUICK NAVIGATION`}),n,y.jsx(`div`,{style:{display:`flex`,flexDirection:`column`},children:[{label:`Home`,path:`/`},{label:`Service & Gallery`,path:`/services`},{label:`Detron Rotary Tables`,path:`/products/detron`},{label:`Custom Fixtures`,path:`/products/fixtures`},{label:`About Axis Engineering`,path:`/about`},{label:`Contact Us`,path:`/contact`,borderNone:!0}].map((e,t)=>y.jsxs(c,{to:e.path,onClick:()=>{e.path===`/`&&window.dispatchEvent(new CustomEvent(`showAxisSplash`))},style:{display:`flex`,alignItems:`center`,justifyContent:`space-between`,padding:`9.5px 0`,color:`#cbd5e1`,textDecoration:`none`,fontSize:`12.5px`,fontWeight:`500`,borderBottom:e.borderNone?`none`:`1px solid #1e293b`,transition:`color 0.2s ease`},onMouseEnter:e=>e.currentTarget.style.color=`#ffffff`,onMouseLeave:e=>e.currentTarget.style.color=`#cbd5e1`,children:[y.jsx(`span`,{children:e.label}),y.jsx(`span`,{style:{color:`#64748b`,fontSize:`13px`},children:`›`})]},t))}),y.jsxs(`button`,{onClick:e=>{e.preventDefault(),function(){let e=`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <title>Axis Engineering Solutions - Official Product Catalog & Technical Data</title>
      <style>
        @page {
          size: A4;
          margin: 15mm;
        }
        body {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          color: #0f172a;
          background-color: #ffffff;
          line-height: 1.5;
          margin: 0;
          padding: 24px;
        }
        .header-banner {
          background-color: #05070a;
          color: #ffffff;
          padding: 28px 32px;
          border-radius: 8px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-left: 6px solid #E30613;
          margin-bottom: 24px;
        }
        .company-title {
          font-size: 24px;
          font-weight: 900;
          color: #E30613;
          letter-spacing: 1px;
          margin: 0;
        }
        .company-sub {
          font-size: 11px;
          font-weight: 800;
          color: #ffffff;
          letterSpacing: 2px;
          margin-top: 2px;
        }
        .contact-info-head {
          text-align: right;
          font-size: 12px;
          color: #cbd5e1;
          line-height: 1.6;
        }
        .contact-info-head strong {
          color: #ffffff;
        }
        .partnership-badge {
          background-color: #f1f5f9;
          border: 1px solid #cbd5e1;
          border-radius: 6px;
          padding: 12px 18px;
          font-size: 13px;
          margin-bottom: 28px;
        }
        .section-title {
          font-size: 20px;
          font-weight: 900;
          color: #0f172a;
          border-bottom: 3px solid #E30613;
          padding-bottom: 6px;
          margin-top: 36px;
          margin-bottom: 16px;
          text-transform: uppercase;
        }
        .category-desc {
          font-size: 13px;
          color: #475569;
          margin-bottom: 20px;
        }
        .size-header {
          font-size: 14px;
          font-weight: 800;
          color: #E30613;
          background-color: #f8fafc;
          border: 1px solid #e2e8f0;
          padding: 8px 14px;
          border-radius: 4px;
          margin-top: 20px;
          margin-bottom: 12px;
        }
        .product-card {
          border: 1px solid #cbd5e1;
          border-radius: 8px;
          padding: 18px;
          margin-bottom: 20px;
          page-break-inside: avoid;
        }
        .product-name {
          font-size: 16px;
          font-weight: 900;
          color: #0f172a;
          margin: 0 0 6px 0;
        }
        .product-badge {
          display: inline-block;
          background-color: #f1f5f9;
          color: #0f172a;
          border: 1px solid #94a3b8;
          font-size: 11px;
          font-weight: 700;
          padding: 3px 8px;
          border-radius: 4px;
          margin-bottom: 10px;
        }
        .product-desc {
          font-size: 12.5px;
          color: #334155;
          margin-bottom: 12px;
        }
        table.specs-table {
          width: 100%;
          border-collapse: collapse;
          font-size: 11.5px;
          margin-top: 10px;
        }
        table.specs-table th {
          color: #ffffff;
          padding: 7px 10px;
          text-align: left;
          font-weight: 700;
        }
        table.specs-table th.th-param { width: 44%; background-color: #2c2d30; border-right: 1px solid rgba(255, 255, 255, 0.08); }
        table.specs-table th.th-unit { width: 20%; background-color: #4c5056; border-right: 1px solid rgba(255, 255, 255, 0.08); }
        table.specs-table th.th-val { width: 36%; background-color: #6c717a; }
        table.specs-table td {
          padding: 6px 10px;
          border-bottom: 1px solid #e2e8f0;
        }
        table.specs-table tr:nth-child(even) {
          background-color: #f8fafc;
        }
        table.specs-table td.spec-key {
          font-weight: 600;
          color: #1e293b;
        }
        table.specs-table td.spec-unit {
          color: #64748b;
          font-weight: 500;
        }
        table.specs-table td.spec-val {
          font-weight: 700;
          color: #0f172a;
        }
        .no-print {
          position: fixed;
          top: 16px;
          right: 16px;
          z-index: 9999;
          background-color: #E30613;
          color: #ffffff;
          border: none;
          padding: 10px 18px;
          font-weight: 700;
          font-size: 13px;
          border-radius: 4px;
          cursor: pointer;
          box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        }
        @media print {
          .no-print { display: none; }
          body { padding: 0; }
          .product-card { break-inside: avoid; }
        }
      </style>
    </head>
    <body>
      <button class="no-print" onclick="window.print()">🖨️ Print / Save as PDF</button>

      <div class="header-banner">
        <div class="brand-title">AXIS ENGINEERING SOLUTIONS</div>
        <div class="brand-sub">${C(`Exclusive Detron Rotary Tables & Advanced Automation Solutions`)}</div>
      </div>

      <div class="doc-header">
        <h1 class="doc-title">${C(`Detron High-Precision Machine Tool Accessories & CNC Rotary Tables`)}</h1>
        <div class="doc-meta">Comprehensive Product Lineup, Engineering Specifications, and Technical Dimensions</div>
      </div>
  `;Object.entries(f).forEach(([t,n])=>{t!==`special-applications`&&(e+=`
      <div class="section-title">${C(n.title)}</div>
      <div class="category-desc">${C(n.description)}</div>
    `,n.items.forEach(t=>{e+=`<div class="size-header">${t.size}</div>`,t.products.forEach(t=>{e+=`
          <div class="product-card">
            <div class="product-name">${C(t.name)}</div>
            ${t.badge?`<div class="product-badge">${t.badge}</div>`:``}
            <div class="product-desc">${C(t.description)}</div>
        `,t.specs&&Object.keys(t.specs).length>0&&(e+=`
            <table class="specs-table">
              <thead>
                <tr>
                  <th class="th-param">MODEL</th>
                  <th class="th-unit">Unit</th>
                  <th class="th-val">${t.name}</th>
                </tr>
              </thead>
              <tbody>
          `,Object.entries(t.specs).forEach(([t,n])=>{e+=`
              <tr>
                <td class="spec-key">${t}</td>
                <td class="spec-unit">${v(t,n)}</td>
                <td class="spec-val">${n}</td>
              </tr>
            `}),e+=`
              </tbody>
            </table>
          `),e+=`</div>`})}))}),e+=`
      <div style="margin-top: 40px; padding: 20px; background-color: #0f172a; color: #ffffff; border-radius: 8px; font-size: 12px; line-height: 1.6;">
        <strong style="font-size: 14px; color: #E30613;">Axis Engineering Solutions — Technical & Sales Headquarters</strong><br>
        78-B, First Floor, Geason Housing Colony, 1st Main Road, Ayanambakkam, Chennai, Tamil Nadu 600095, India<br>
        Contact Numbers: +91 90032 24117 / +91 98849 12280<br>
        Email: info@axisengineeringsolutions.in | Website: www.axisengineeringsolutions.in<br>
        <em>© ${new Date().getFullYear()} Axis Engineering Solutions. All Rights Reserved.</em>
      </div>
    </body>
    </html>
  `;let t=window.open(``,`_blank`);t&&(t.document.write(e),t.document.close())}()},style:{marginTop:`20px`,display:`inline-flex`,alignItems:`center`,justifyContent:`center`,gap:`8px`,backgroundColor:`transparent`,color:`#ffffff`,border:`1px solid #334155`,padding:`10px 16px`,borderRadius:`6px`,fontSize:`12px`,fontWeight:`700`,cursor:`pointer`,transition:`all 0.2s ease`},onMouseEnter:e=>{e.currentTarget.style.borderColor=`#ffffff`,e.currentTarget.style.backgroundColor=`rgba(255,255,255,0.05)`},onMouseLeave:e=>{e.currentTarget.style.borderColor=`#334155`,e.currentTarget.style.backgroundColor=`transparent`},children:[y.jsxs(`svg`,{width:`14`,height:`14`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[y.jsx(`path`,{d:`M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4`}),y.jsx(`polyline`,{points:`7 10 12 15 17 10`}),y.jsx(`line`,{x1:`12`,y1:`15`,x2:`12`,y2:`3`})]}),y.jsx(`span`,{children:`Download Brochure`})]})]}),y.jsxs(`div`,{style:{display:`flex`,flexDirection:`column`,textAlign:`left`,marginTop:`16px`},children:[y.jsx(`h4`,{style:r,children:`ENGINEERING SPECIALTIES`}),n,y.jsxs(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`14px`},children:[y.jsxs(`div`,{style:{display:`flex`,alignItems:`flex-start`,gap:`11px`,fontSize:`12.5px`,color:`#cbd5e1`,lineHeight:`1.4`},children:[y.jsx(`svg`,{width:`16`,height:`16`,viewBox:`0 0 24 24`,fill:`none`,stroke:`#94a3b8`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,style:{flexShrink:0,marginTop:`2px`},children:y.jsx(`path`,{d:`M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z`})}),y.jsx(`span`,{children:`4th & 5th Axis CNC Interfacing`})]}),y.jsxs(`div`,{style:{display:`flex`,alignItems:`flex-start`,gap:`11px`,fontSize:`12.5px`,color:`#cbd5e1`,lineHeight:`1.4`},children:[y.jsxs(`svg`,{width:`16`,height:`16`,viewBox:`0 0 24 24`,fill:`none`,stroke:`#94a3b8`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,style:{flexShrink:0,marginTop:`2px`},children:[y.jsx(`rect`,{x:`2`,y:`2`,width:`20`,height:`20`,rx:`5`,ry:`5`}),y.jsx(`path`,{d:`M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z`})]}),y.jsx(`span`,{children:`Fanuc, Mitsubishi, Siemens, Heidenhain Controls`})]}),y.jsxs(`div`,{style:{display:`flex`,alignItems:`flex-start`,gap:`11px`,fontSize:`12.5px`,color:`#cbd5e1`,lineHeight:`1.4`},children:[y.jsxs(`svg`,{width:`16`,height:`16`,viewBox:`0 0 24 24`,fill:`none`,stroke:`#94a3b8`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,style:{flexShrink:0,marginTop:`2px`},children:[y.jsx(`rect`,{x:`4`,y:`4`,width:`16`,height:`16`,rx:`2`}),y.jsx(`rect`,{x:`9`,y:`9`,width:`6`,height:`6`}),y.jsx(`line`,{x1:`9`,y1:`1`,x2:`9`,y2:`4`}),y.jsx(`line`,{x1:`15`,y1:`1`,x2:`15`,y2:`4`}),y.jsx(`line`,{x1:`9`,y1:`20`,x2:`9`,y2:`23`}),y.jsx(`line`,{x1:`15`,y1:`20`,x2:`15`,y2:`23`}),y.jsx(`line`,{x1:`20`,y1:`9`,x2:`23`,y2:`9`}),y.jsx(`line`,{x1:`20`,y1:`15`,x2:`23`,y2:`15`}),y.jsx(`line`,{x1:`1`,y1:`9`,x2:`4`,y2:`9`}),y.jsx(`line`,{x1:`1`,y1:`15`,x2:`4`,y2:`15`})]}),y.jsx(`span`,{children:`Direct Drive (DDR) Integration`})]}),y.jsxs(`div`,{style:{display:`flex`,alignItems:`flex-start`,gap:`11px`,fontSize:`12.5px`,color:`#cbd5e1`,lineHeight:`1.4`},children:[y.jsx(`svg`,{width:`16`,height:`16`,viewBox:`0 0 24 24`,fill:`none`,stroke:`#94a3b8`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,style:{flexShrink:0,marginTop:`2px`},children:y.jsx(`path`,{d:`M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z`})}),y.jsx(`span`,{children:`Hydraulic Fixture & Rotary Systems`})]}),y.jsxs(`div`,{style:{display:`flex`,alignItems:`flex-start`,gap:`11px`,fontSize:`12.5px`,color:`#cbd5e1`,lineHeight:`1.4`},children:[y.jsxs(`svg`,{width:`16`,height:`16`,viewBox:`0 0 24 24`,fill:`none`,stroke:`#94a3b8`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,style:{flexShrink:0,marginTop:`2px`},children:[y.jsx(`rect`,{x:`3`,y:`11`,width:`18`,height:`11`,rx:`2`,ry:`2`}),y.jsx(`path`,{d:`M7 11V7a5 5 0 0 1 10 0v4`})]}),y.jsx(`span`,{children:`Jig Control Logic & Safety Interlocks`})]}),y.jsxs(`div`,{style:{display:`flex`,alignItems:`flex-start`,gap:`11px`,fontSize:`12.5px`,color:`#cbd5e1`,lineHeight:`1.4`},children:[y.jsxs(`svg`,{width:`16`,height:`16`,viewBox:`0 0 24 24`,fill:`none`,stroke:`#94a3b8`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,style:{flexShrink:0,marginTop:`2px`},children:[y.jsx(`circle`,{cx:`12`,cy:`12`,r:`3`}),y.jsx(`path`,{d:`M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z`})]}),y.jsx(`span`,{children:`Servo Tuning & Cable Management`})]})]})]}),y.jsxs(`div`,{style:{display:`flex`,flexDirection:`column`,textAlign:`left`,marginTop:`16px`},children:[y.jsx(`h4`,{style:r,children:`CONTACT & HEADQUARTERS`}),n,y.jsxs(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`15px`},children:[y.jsxs(`div`,{style:{display:`flex`,gap:`10px`,alignItems:`flex-start`,fontSize:`12.5px`,color:`#cbd5e1`,lineHeight:`1.5`},children:[y.jsxs(`svg`,{width:`16`,height:`16`,viewBox:`0 0 24 24`,fill:`none`,stroke:`#94a3b8`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,style:{flexShrink:0,marginTop:`2px`},children:[y.jsx(`path`,{d:`M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z`}),y.jsx(`circle`,{cx:`12`,cy:`10`,r:`3`})]}),y.jsxs(`div`,{children:[y.jsx(`strong`,{style:{color:`#ffffff`,fontSize:`13px`},children:`Axis Engineering Solutions`}),y.jsx(`br`,{}),`78-B, First Floor, Geason Housing Colony,`,y.jsx(`br`,{}),`1st Main Road, Ayanambakkam,`,y.jsx(`br`,{}),`Chennai, Tamil Nadu 600095, India`]})]}),y.jsxs(`div`,{style:{display:`flex`,gap:`10px`,alignItems:`flex-start`,fontSize:`12.5px`,color:`#cbd5e1`,lineHeight:`1.5`},children:[y.jsx(`svg`,{width:`16`,height:`16`,viewBox:`0 0 24 24`,fill:`none`,stroke:`#94a3b8`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,style:{flexShrink:0,marginTop:`2px`},children:y.jsx(`path`,{d:`M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z`})}),y.jsx(`div`,{children:`+91 90032 24117 / +91 98849 12280`})]}),y.jsxs(`div`,{style:{display:`flex`,gap:`10px`,alignItems:`center`,fontSize:`12.5px`,color:`#cbd5e1`,lineHeight:`1.5`},children:[y.jsx(`span`,{style:{fontSize:`15px`,color:`#94a3b8`,width:`16px`,height:`16px`,display:`inline-flex`,alignItems:`center`,justifyContent:`center`,flexShrink:0,fontFamily:`"Segoe UI Symbol", "Apple Color Emoji", sans-serif`},children:`🕿`}),y.jsx(`div`,{children:`044 - 4746 8749`})]}),y.jsxs(`div`,{style:{display:`flex`,gap:`10px`,alignItems:`center`,fontSize:`12.5px`},children:[y.jsx(`svg`,{width:`16`,height:`16`,viewBox:`0 0 24 24`,fill:`#25D366`,style:{flexShrink:0},children:y.jsx(`path`,{d:`M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z`})}),y.jsx(`a`,{href:`https://wa.me/919003224117`,target:`_blank`,rel:`noopener noreferrer`,style:{color:`#22c55e`,fontWeight:`800`,textDecoration:`none`},children:`Contact Us: +91 90032 24117`})]}),y.jsxs(`div`,{style:{display:`flex`,gap:`10px`,alignItems:`center`,fontSize:`12.5px`},children:[y.jsxs(`svg`,{width:`16`,height:`16`,viewBox:`0 0 24 24`,fill:`none`,stroke:`#94a3b8`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,style:{flexShrink:0},children:[y.jsx(`path`,{d:`M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z`}),y.jsx(`polyline`,{points:`22,6 12,13 2,6`})]}),y.jsx(`a`,{href:`mailto:info@axisengineeringsolutions.in`,style:{color:`#cbd5e1`,textDecoration:`none`,fontWeight:`600`},children:`info@axisengineeringsolutions.in`})]}),y.jsxs(`div`,{style:{display:`flex`,gap:`10px`,alignItems:`center`,fontSize:`12.5px`},children:[y.jsxs(`svg`,{width:`16`,height:`16`,viewBox:`0 0 24 24`,fill:`none`,stroke:`#94a3b8`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,style:{flexShrink:0},children:[y.jsx(`circle`,{cx:`12`,cy:`12`,r:`10`}),y.jsx(`line`,{x1:`2`,y1:`12`,x2:`22`,y2:`12`}),y.jsx(`path`,{d:`M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z`})]}),y.jsx(`a`,{href:`http://www.axisengineeringsolutions.in`,target:`_blank`,rel:`noopener noreferrer`,style:{color:`#E30613`,fontWeight:`800`,textDecoration:`none`},children:`www.axisengineeringsolutions.in`})]})]})]})]})}),y.jsx(`div`,{style:{backgroundColor:`rgba(4, 5, 8, 0.58)`,borderTop:`1px solid rgba(255, 255, 255, 0.08)`,padding:`16px 28px`},children:y.jsxs(`div`,{style:{maxWidth:`1360px`,margin:`0 auto`,display:`flex`,justifyContent:`space-between`,alignItems:`center`,flexWrap:`wrap`,gap:`12px`,fontSize:`12px`,color:`#64748b`},children:[y.jsxs(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`4px`},children:[y.jsxs(`p`,{style:{margin:0},children:[`© `,new Date().getFullYear(),` `,y.jsx(`strong`,{style:{color:`#94a3b8`},children:`Axis Engineering Solutions`}),`. All Rights Reserved.`]}),y.jsxs(`p`,{style:{margin:0,fontSize:`11.5px`,color:`#64748b`},children:[`Powered by`,` `,y.jsx(`a`,{href:`https://sanascriptofficial.com`,target:`_blank`,rel:`noopener noreferrer`,style:{color:`#94a3b8`,fontWeight:`700`,textDecoration:`none`},children:`Sanascript`})]})]}),y.jsxs(`div`,{style:{display:`flex`,gap:`14px`,alignItems:`center`},children:[y.jsx(`a`,{href:`https://maps.app.goo.gl/4hB7DMjNiiiabTDWA`,target:`_blank`,rel:`noopener noreferrer`,style:{color:`#94a3b8`,textDecoration:`none`},children:`Get Directions`}),y.jsx(`span`,{children:`|`}),y.jsx(`a`,{href:`#privacy`,style:{color:`#94a3b8`,textDecoration:`none`},children:`Privacy Policy`}),y.jsx(`span`,{children:`|`}),y.jsx(`a`,{href:`#terms`,style:{color:`#94a3b8`,textDecoration:`none`},children:`Terms of Service`})]})]})})]})}function T({name:e,size:t=16,color:n=`currentColor`,strokeWidth:r=1.9,style:i={}}){let a={phone:y.jsx(`path`,{d:`M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z`}),globe:y.jsxs(y.Fragment,{children:[y.jsx(`circle`,{cx:`12`,cy:`12`,r:`10`}),y.jsx(`line`,{x1:`2`,y1:`12`,x2:`22`,y2:`12`}),y.jsx(`path`,{d:`M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z`})]}),search:y.jsxs(y.Fragment,{children:[y.jsx(`circle`,{cx:`11`,cy:`11`,r:`7`}),y.jsx(`line`,{x1:`21`,y1:`21`,x2:`16.65`,y2:`16.65`})]}),home:y.jsxs(y.Fragment,{children:[y.jsx(`path`,{d:`M3 10.5L12 3l9 7.5`}),y.jsx(`path`,{d:`M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5`})]}),layers:y.jsxs(y.Fragment,{children:[y.jsx(`polygon`,{points:`12 2 2 7 12 12 22 7 12 2`}),y.jsx(`polyline`,{points:`2 12 12 17 22 12`}),y.jsx(`polyline`,{points:`2 17 12 22 22 17`})]}),cpu:y.jsxs(y.Fragment,{children:[y.jsx(`rect`,{x:`4`,y:`4`,width:`16`,height:`16`,rx:`2`}),y.jsx(`rect`,{x:`9`,y:`9`,width:`6`,height:`6`}),y.jsx(`line`,{x1:`9`,y1:`1`,x2:`9`,y2:`4`}),y.jsx(`line`,{x1:`15`,y1:`1`,x2:`15`,y2:`4`}),y.jsx(`line`,{x1:`9`,y1:`20`,x2:`9`,y2:`23`}),y.jsx(`line`,{x1:`15`,y1:`20`,x2:`15`,y2:`23`}),y.jsx(`line`,{x1:`20`,y1:`9`,x2:`23`,y2:`9`}),y.jsx(`line`,{x1:`20`,y1:`14`,x2:`23`,y2:`14`}),y.jsx(`line`,{x1:`1`,y1:`9`,x2:`4`,y2:`9`}),y.jsx(`line`,{x1:`1`,y1:`14`,x2:`4`,y2:`14`})]}),shield:y.jsxs(y.Fragment,{children:[y.jsx(`path`,{d:`M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z`}),y.jsx(`polyline`,{points:`9 12 11 14 15 10`})]}),award:y.jsxs(y.Fragment,{children:[y.jsx(`circle`,{cx:`12`,cy:`8`,r:`6`}),y.jsx(`polyline`,{points:`8.21 13.89 7 23 12 20 17 23 15.79 13.88`})]}),building:y.jsxs(y.Fragment,{children:[y.jsx(`path`,{d:`M3 21h18`}),y.jsx(`path`,{d:`M5 21V7l8-4v18`}),y.jsx(`path`,{d:`M19 21V11l-6-4`}),y.jsx(`line`,{x1:`9`,y1:`9`,x2:`9`,y2:`9.01`}),y.jsx(`line`,{x1:`9`,y1:`13`,x2:`9`,y2:`13.01`}),y.jsx(`line`,{x1:`9`,y1:`17`,x2:`9`,y2:`17.01`})]}),wrench:y.jsx(`path`,{d:`M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z`}),grid:y.jsxs(y.Fragment,{children:[y.jsx(`rect`,{x:`3`,y:`3`,width:`7`,height:`7`,rx:`1`}),y.jsx(`rect`,{x:`14`,y:`3`,width:`7`,height:`7`,rx:`1`}),y.jsx(`rect`,{x:`14`,y:`14`,width:`7`,height:`7`,rx:`1`}),y.jsx(`rect`,{x:`3`,y:`14`,width:`7`,height:`7`,rx:`1`})]}),rotary:y.jsxs(y.Fragment,{children:[y.jsx(`circle`,{cx:`12`,cy:`12`,r:`9`}),y.jsx(`circle`,{cx:`12`,cy:`12`,r:`3`}),y.jsx(`line`,{x1:`12`,y1:`3`,x2:`12`,y2:`9`}),y.jsx(`line`,{x1:`12`,y1:`15`,x2:`12`,y2:`21`})]}),cam:y.jsxs(y.Fragment,{children:[y.jsx(`circle`,{cx:`12`,cy:`12`,r:`9`}),y.jsx(`polyline`,{points:`12 7 12 12 16 14`})]}),tilt:y.jsxs(y.Fragment,{children:[y.jsx(`circle`,{cx:`12`,cy:`12`,r:`9`}),y.jsx(`path`,{d:`M7 17L17 7`}),y.jsx(`path`,{d:`M7 7h4v4`})]}),pallet:y.jsxs(y.Fragment,{children:[y.jsx(`rect`,{x:`3`,y:`4`,width:`8`,height:`7`,rx:`1`}),y.jsx(`rect`,{x:`13`,y:`4`,width:`8`,height:`7`,rx:`1`}),y.jsx(`rect`,{x:`3`,y:`13`,width:`8`,height:`7`,rx:`1`}),y.jsx(`rect`,{x:`13`,y:`13`,width:`8`,height:`7`,rx:`1`})]}),gear:y.jsxs(y.Fragment,{children:[y.jsx(`circle`,{cx:`12`,cy:`12`,r:`3`}),y.jsx(`path`,{d:`M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z`})]}),zap:y.jsx(`polygon`,{points:`13 2 3 14 12 14 11 22 21 10 12 10 13 2`}),image:y.jsxs(y.Fragment,{children:[y.jsx(`rect`,{x:`3`,y:`3`,width:`18`,height:`18`,rx:`2`,ry:`2`}),y.jsx(`circle`,{cx:`8.5`,cy:`8.5`,r:`1.5`}),y.jsx(`polyline`,{points:`21 15 16 10 5 21`})]}),presentation:y.jsxs(y.Fragment,{children:[y.jsx(`rect`,{x:`2`,y:`3`,width:`20`,height:`14`,rx:`2`}),y.jsx(`line`,{x1:`8`,y1:`21`,x2:`16`,y2:`21`}),y.jsx(`line`,{x1:`12`,y1:`17`,x2:`12`,y2:`21`})]}),sensor:y.jsxs(y.Fragment,{children:[y.jsx(`path`,{d:`M5 12.55a11 11 0 0 1 14.08 0`}),y.jsx(`path`,{d:`M8.53 16.11a6 6 0 0 1 6.95 0`}),y.jsx(`line`,{x1:`12`,y1:`20`,x2:`12.01`,y2:`20`}),y.jsx(`path`,{d:`M1.42 9a16 16 0 0 1 21.16 0`})]}),industry:y.jsxs(y.Fragment,{children:[y.jsx(`path`,{d:`M2 20h20`}),y.jsx(`path`,{d:`M4 20V9l5 3V9l5 3V5l6 4v11`})]}),mail:y.jsxs(y.Fragment,{children:[y.jsx(`path`,{d:`M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z`}),y.jsx(`polyline`,{points:`22,6 12,13 2,6`})]}),chat:y.jsx(`path`,{d:`M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z`}),mapPin:y.jsxs(y.Fragment,{children:[y.jsx(`path`,{d:`M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z`}),y.jsx(`circle`,{cx:`12`,cy:`10`,r:`3`})]}),clock:y.jsxs(y.Fragment,{children:[y.jsx(`circle`,{cx:`12`,cy:`12`,r:`10`}),y.jsx(`polyline`,{points:`12 6 12 12 16 14`})]}),download:y.jsxs(y.Fragment,{children:[y.jsx(`path`,{d:`M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4`}),y.jsx(`polyline`,{points:`7 10 12 15 17 10`}),y.jsx(`line`,{x1:`12`,y1:`15`,x2:`12`,y2:`3`})]}),chevronDown:y.jsx(`path`,{d:`M4 9l8 8 8-8`}),chevronRight:y.jsx(`polyline`,{points:`9 18 15 12 9 6`}),chevronLeft:y.jsx(`polyline`,{points:`15 18 9 12 15 6`}),users:y.jsxs(y.Fragment,{children:[y.jsx(`path`,{d:`M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2`}),y.jsx(`circle`,{cx:`9`,cy:`7`,r:`4`}),y.jsx(`path`,{d:`M23 21v-2a4 4 0 0 0-3-3.87`}),y.jsx(`path`,{d:`M16 3.13a4 4 0 0 1 0 7.75`})]})};return y.jsx(`svg`,{width:t,height:t,viewBox:`0 0 24 24`,fill:`none`,stroke:n,strokeWidth:r,strokeLinecap:`round`,strokeLinejoin:`round`,style:{display:`inline-block`,verticalAlign:`middle`,flexShrink:0,...i},children:a[e]||null})}var ee={all:`grid`,"4-axis":`rotary`,"rcx-series":`cam`,"5-axis":`tilt`,"rcf-series":`tilt`,"auto-pallet-changer":`pallet`,accessories:`gear`,"intelligent-control":`cpu`,"special-application":`zap`};function E({activePage:e}){let t=s(),n=l(),[r,i]=h.useState(``),[a,o]=h.useState(null),[d,u]=h.useState(null),[p,m]=h.useState(null),[g,_]=h.useState(null),[v,b]=h.useState(0),[x,C]=h.useState(0),[w,E]=h.useState(0),O=h.useRef(null),k=h.useRef(null),A=h.useRef(null),j=h.useRef(null),[te,M]=h.useState(0),N=h.useRef(null),P=(e,t=28,n=240)=>{if(!e||!j.current)return 0;let r=e.getBoundingClientRect(),i=j.current.getBoundingClientRect(),a=Math.max(0,r.top-i.top-t),o=Math.max(0,window.innerHeight-i.top-n);return Math.round(Math.min(a,o))},F=e=>{N.current&&=(clearTimeout(N.current),null),a!==e&&(u(null),E(0),e!==`products`&&(m(null),_(null),b(0),C(0))),o(e)},I=()=>{N.current&&clearTimeout(N.current),N.current=setTimeout(()=>{o(null),u(null),E(0),m(null),_(null),b(0),C(0)},240)},L=()=>{N.current&&=(clearTimeout(N.current),null),o(null),u(null),E(0),m(null),_(null),b(0),C(0)};h.useEffect(()=>()=>{N.current&&clearTimeout(N.current)},[]),h.useEffect(()=>{if(a===`products`&&A.current&&k.current){let e=k.current.getBoundingClientRect(),t=A.current.offsetWidth,n=window.innerWidth,r=e.left+t;r>n-16?M(n-16-r):M(0)}else M(0)},[a,p,g]);let R=(e,n={})=>{if(L(),n.triggerSplash&&window.dispatchEvent(new CustomEvent(`showAxisSplash`)),n.onAction){n.onAction();return}if(!e)return;if(e.startsWith(`http`)||e.startsWith(`tel:`)||e.startsWith(`mailto:`)){window.open(e,e.startsWith(`http`)?`_blank`:`_self`,`noopener,noreferrer`);return}let[r,i]=e.split(`#`),a=r||`/`,o=window.location.pathname;if(i&&o===a){let e=document.getElementById(i);if(e){e.scrollIntoView({behavior:`smooth`,block:`start`});return}}t(e)},z=h.useMemo(()=>{let e=[],t=new Set;return Object.entries(f).forEach(([n,r])=>{n!==`special-applications`&&r.items.forEach(i=>{i.products.forEach(a=>{let o=`${n}_${a.name}`;t.has(o)||(t.add(o),e.push({name:a.name,badge:a.badge||``,description:a.description||``,size:i.size||``,categoryId:n,categoryTitle:r.title,image:a.image}))})})}),e},[]),B=h.useMemo(()=>{let e=r.trim().toLowerCase();if(!e)return[];let t=e.replace(/[^a-z0-9]/g,``);return z.filter(n=>{let r=n.name.toLowerCase(),i=n.badge.toLowerCase(),a=n.description.toLowerCase(),o=n.size.toLowerCase(),l=n.categoryTitle.toLowerCase(),c=r.replace(/[^a-z0-9]/g,``),s=i.replace(/[^a-z0-9]/g,``);return r.includes(e)||i.includes(e)||a.includes(e)||o.includes(e)||l.includes(e)||t.length>1&&c.includes(t)||t.length>1&&s.includes(t)}).slice(0,10)},[r,z]);h.useEffect(()=>{function e(e){O.current&&!O.current.contains(e.target)&&i(``)}return document.addEventListener(`mousedown`,e),()=>{document.removeEventListener(`mousedown`,e)}},[]);let V=[{id:`all`,title:`All Products`,link:`/products/detron/all`,hasArrow:!0,series:[{name:`4 Axis Rotary Tables`,link:`/products/detron/4-axis`,products:[{name:`GXA-125S`,badge:`Pneumatic 140 N.m`,image:`/images/products_detron/4th_axis.jpg`,categoryId:`4-axis`},{name:`GXA-170S / GXA-170H`,badge:`Pneumatic 300 / Hydraulic 450 N.m`,image:`/images/products_detron/4th_axis_pics/170mm/GXA-170S.jpg`,categoryId:`4-axis`},{name:`GXA-210S / GXA-210H`,badge:`Pneumatic 400 / Hydraulic 600 N.m`,image:`/images/products_detron/4th_axis_pics/210mm/GXA-210S.jpg`,categoryId:`4-axis`},{name:`GXA-255S / GXA-255H`,badge:`Pneumatic 700 / Hydraulic 1000 N.m`,image:`/images/products_detron/4th_axis_pics/255mm/GXA-255S.jpg`,categoryId:`4-axis`},{name:`GXA-320S / GXA-320H`,badge:`Pneumatic 1100 / Hydraulic 1500 N.m`,image:`/images/products_detron/4th_axis_pics/320mm/GXA-320S.jpg`,categoryId:`4-axis`},{name:`GXA-400H`,badge:`Hydraulic 3000 N.m (Ø180 Thru)`,image:`/images/products_detron/4th_axis_pics/400-500/GXA400H.jpg`,categoryId:`4-axis`}]},{name:`5 Axis Tilt Rotary Tables`,link:`/products/detron/5-axis`,products:[{name:`GXA-170T`,badge:`Ø170mm Tilting 5-Axis`,image:`/images/products_detron/5th_axis_pics/170mm/GXA-170T.jpg`,categoryId:`5-axis`},{name:`GXA-210T`,badge:`Ø210mm Tilting 5-Axis`,image:`/images/products_detron/5th_axis_pics/210mm/GXA-210T.jpg`,categoryId:`5-axis`},{name:`GTF-170`,badge:`High Rigidity 5th Axis`,image:`/images/products_detron/5th_axis_pics/170mm/GTF-170.jpg`,categoryId:`5-axis`},{name:`GTF-210`,badge:`High Rigidity 5th Axis`,image:`/images/products_detron/5th_axis_pics/210mm/GTF-210.jpg`,categoryId:`5-axis`},{name:`DVA-170`,badge:`Direct Drive DDR 5-Axis`,image:`/images/products_detron/5th_axis_pics/170mm/DVA-170.jpg`,categoryId:`5-axis`}]},{name:`RCF Series (Roller Gear Cam)`,link:`/products/detron/rcf-series`,products:[{name:`RCF-170S / RCF-170H`,badge:`Backlash Roller Cam`,image:`/images/products_detron/5th_axis.jpg`,categoryId:`rcf-series`},{name:`RCF-210S / RCF-210H`,badge:`Roller Cam Tilt Table`,image:`/images/products_detron/5th_axis.jpg`,categoryId:`rcf-series`},{name:`RCF-255H`,badge:`Hydraulic 1000/1270 N.m`,image:`/images/products_detron/5th_axis.jpg`,categoryId:`rcf-series`},{name:`RCF-320H`,badge:`Hydraulic 1270/1600 N.m`,image:`/images/products_detron/5th_axis.jpg`,categoryId:`rcf-series`}]},{name:`RCX Series (Roller Cam 4th Axis)`,link:`/products/detron/rcx-series`,products:[{name:`RCX-170S / RCX-170H`,badge:`Backlash Roller Cam 83.3 RPM`,image:`/images/products_detron/4th_axis.jpg`,categoryId:`rcx-series`},{name:`RCX-210S / RCX-210H`,badge:`Roller Cam 400/600 N.m`,image:`/images/products_detron/4th_axis.jpg`,categoryId:`rcx-series`},{name:`RCX-250ES / RCX-250EH`,badge:`Enlarged Ø255mm 83.3 RPM`,image:`/images/products_detron/4th_axis.jpg`,categoryId:`rcx-series`},{name:`RCX-255H`,badge:`Hydraulic 1270 N.m (Ø100 Thru)`,image:`/images/products_detron/4th_axis.jpg`,categoryId:`rcx-series`},{name:`RCX-320H`,badge:`Hydraulic 1600 N.m (Ø140 Thru)`,image:`/images/products_detron/4th_axis.jpg`,categoryId:`rcx-series`},{name:`RCX-400H`,badge:`Hydraulic 3000 N.m (Ø180 Thru)`,image:`/images/products_detron/4th_axis.jpg`,categoryId:`rcx-series`},{name:`RCX-500H / RCX-500HL`,badge:`Hydraulic 3600 N.m (Ø220 Thru)`,image:`/images/products_detron/4th_axis.jpg`,categoryId:`rcx-series`}]},{name:`Auto Pallet Changers (APC)`,link:`/products/detron/auto-pallet-changer`,products:[{name:`AP-400`,badge:`Dual Pallet 400mm Table`,image:`/images/products_detron/Auto-Pallet-changer.jpg`,categoryId:`auto-pallet-changer`},{name:`AP-500`,badge:`Dual Pallet 500mm Table`,image:`/images/products_detron/Auto-Pallet-changer.jpg`,categoryId:`auto-pallet-changer`},{name:`APC-630`,badge:`Heavy Hydraulic APC 630mm`,image:`/images/products_detron/Auto-Pallet-changer.jpg`,categoryId:`auto-pallet-changer`},{name:`APC-800`,badge:`Heavy Hydraulic APC 800mm`,image:`/images/products_detron/Auto-Pallet-changer.jpg`,categoryId:`auto-pallet-changer`}]},{name:`Supporting Accessories`,link:`/products/detron/accessories`,products:[{name:`Manual Tailstock TS-125 / TS-170`,badge:`Precision Tailstock`,image:`/images/products_detron/accessories/Tailstock.jpg`,categoryId:`accessories`},{name:`Pneumatic Tailstock PTS-210 / PTS-255`,badge:`Pneumatic Clamping`,image:`/images/products_detron/accessories/Tailstock.jpg`,categoryId:`accessories`},{name:`Rotary Joints (2/4/6/8 Port)`,badge:`Hydraulic / Pneumatic`,image:`/images/products_detron/accessories/Bridge-Unit.jpg`,categoryId:`accessories`},{name:`Air-over-Oil Booster Unit ABR-50`,badge:`Pressure Intensifier`,image:`/images/products_detron/accessories/Air-booster-Unit-ABR-50.jpg`,categoryId:`accessories`}]},{name:`Intelligent Control Systems`,link:`/products/detron/intelligent-control`,products:[{name:`SAC-10 Single Axis Controller`,badge:`Standalone LCD Unit`,image:`/images/products_detron/Inteligent_control/detron_sac_pro_single_axis_controller.jpg`,categoryId:`intelligent-control`},{name:`MAC-200 Dual Axis Synchronizer`,badge:`Multi-Axis Sync`,image:`/images/products_detron/Inteligent_control/Detron_i4.0-RT_intellegent_data_box.jpg`,categoryId:`intelligent-control`},{name:`Detron i4.0-RT Data Box`,badge:`Industry 4.0 Module`,image:`/images/products_detron/Inteligent_control/Detron_i4.0-RT_intellegent_data_box.jpg`,categoryId:`intelligent-control`}]},{name:`Special Applications & DDR`,link:`/products/detron/special-application`,products:[{name:`Turnkey DDR Direct Drive Systems`,badge:`Backlash DDR`,image:`/images/products_detron/Special-Application.jpg`,categoryId:`special-application`},{name:`Multi-Spindle Custom 4-Axis`,badge:`Production Solutions`,image:`/images/products_detron/Special-Application.jpg`,categoryId:`special-application`},{name:`Custom Tilting Trunnion Tables`,badge:`Heavy 5-Axis Solutions`,image:`/images/products_detron/Special-Application.jpg`,categoryId:`special-application`}]}]},{id:`4-axis`,title:`4 Axis`,link:`/products/detron/4-axis`,hasArrow:!0,series:[{name:`GXA-S Series (Pneumatic)`,link:`/products/detron/4-axis`,products:[{name:`GXA-125S`,badge:`Pneumatic 140 N.m`,image:`/images/products_detron/4th_axis.jpg`,categoryId:`4-axis`},{name:`GXA-170S`,badge:`Pneumatic 300 N.m`,image:`/images/products_detron/4th_axis_pics/170mm/GXA-170S.jpg`,categoryId:`4-axis`},{name:`GXA-210S`,badge:`Pneumatic 400 N.m`,image:`/images/products_detron/4th_axis_pics/210mm/GXA-210S.jpg`,categoryId:`4-axis`},{name:`GXA-255S`,badge:`Pneumatic 700 N.m`,image:`/images/products_detron/4th_axis_pics/255mm/GXA-255S.jpg`,categoryId:`4-axis`},{name:`GXA-320S`,badge:`Pneumatic 1100 N.m`,image:`/images/products_detron/4th_axis_pics/320mm/GXA-320S.jpg`,categoryId:`4-axis`},{name:`GXA-400S`,badge:`Pneumatic 1800 N.m`,image:`/images/products_detron/4th_axis_pics/400-500/GXA400H.jpg`,categoryId:`4-axis`}]},{name:`GXA-H / GX-H (Hydraulic)`,link:`/products/detron/4-axis`,products:[{name:`GXA-170H`,badge:`Hydraulic 450 N.m`,image:`/images/products_detron/4th_axis_pics/170mm/GXA-170S.jpg`,categoryId:`4-axis`},{name:`GXA-210H`,badge:`Hydraulic 600 N.m`,image:`/images/products_detron/4th_axis_pics/210mm/GXA-210S.jpg`,categoryId:`4-axis`},{name:`GXA-255H`,badge:`Hydraulic 1000 N.m`,image:`/images/products_detron/4th_axis_pics/255mm/GXA-255S.jpg`,categoryId:`4-axis`},{name:`GXA-320H`,badge:`Hydraulic 1500 N.m`,image:`/images/products_detron/4th_axis_pics/320mm/GXA-320S.jpg`,categoryId:`4-axis`},{name:`GXA-400H`,badge:`Hydraulic 3000 N.m`,image:`/images/products_detron/4th_axis_pics/400-500/GXA400H.jpg`,categoryId:`4-axis`},{name:`GXA-500HII`,badge:`Hydraulic 3600 N.m`,image:`/images/products_detron/4th_axis_pics/400-500/GX-500H.jpg`,categoryId:`4-axis`},{name:`GX-630H`,badge:`Hydraulic 6000 N.m`,image:`/images/products_detron/4th_axis_pics/630-800/GX-630H.jpg`,categoryId:`4-axis`},{name:`GX-800H`,badge:`Hydraulic 8000 N.m`,image:`/images/products_detron/4th_axis_pics/630-800/GX-800H.jpg`,categoryId:`4-axis`}]},{name:`GXA-2W Series (Dual Spindle)`,link:`/products/detron/4-axis`,products:[{name:`GXA-170S-2W-250`,badge:`Dual Spindle (250mm Pitch)`,image:`/images/products_detron/4th_axis_pics/GXA-170S-2W-250.png`,categoryId:`4-axis`},{name:`GXA-210S-2W-300`,badge:`Dual Spindle (300mm Pitch)`,image:`/images/products_detron/4th_axis_pics/GXA-170S-2W-250.png`,categoryId:`4-axis`},{name:`GXA-255S-2W-350`,badge:`Dual Spindle (350mm Pitch)`,image:`/images/products_detron/4th_axis_pics/GXA-170S-2W-250.png`,categoryId:`4-axis`},{name:`GXA-320S-2W-400`,badge:`Dual Spindle (400mm Pitch)`,image:`/images/products_detron/4th_axis_pics/GXA-170S-2W-250.png`,categoryId:`4-axis`}]},{name:`GXA-L Series (Left Motor Mount)`,link:`/products/detron/4-axis`,products:[{name:`GXA-170SL / GXA-170HL`,badge:`Left-Hand Motor Mount`,image:`/images/products_detron/4th_axis_pics/170mm/GXA170SL.jpg`,categoryId:`4-axis`},{name:`GVA-210SL / GVA-210HL`,badge:`Left-Hand Motor Mount`,image:`/images/products_detron/4th_axis_pics/210mm/GVA-210SL.jpg`,categoryId:`4-axis`},{name:`GVA-255SL / GVA-255HL`,badge:`Left-Hand Motor Mount`,image:`/images/products_detron/4th_axis_pics/255mm/GVA-255SL.jpg`,categoryId:`4-axis`},{name:`GXA-320SL / GXA-320HL`,badge:`Left-Hand Motor Mount`,image:`/images/products_detron/4th_axis_pics/320mm/GXA-320SL.jpg`,categoryId:`4-axis`},{name:`GXA-400HL / GXA-500HIIL`,badge:`Left-Hand Motor Mount`,image:`/images/products_detron/4th_axis_pics/400-500/GXA400H.jpg`,categoryId:`4-axis`}]},{name:`RCX Series (Rear Motor)`,link:`/products/detron/4-axis`,products:[{name:`RCX-210S / RCX-210H`,badge:`Rear Motor Compact`,image:`/images/products_detron/4th_axis_pics/210mm/GXA-210S.jpg`,categoryId:`4-axis`},{name:`RCX-255S / RCX-255H`,badge:`Rear Motor Compact`,image:`/images/products_detron/4th_axis_pics/255mm/GXA-255S.jpg`,categoryId:`4-axis`},{name:`RCX-320S / RCX-320H`,badge:`Rear Motor Compact`,image:`/images/products_detron/4th_axis_pics/320mm/GXA-320S.jpg`,categoryId:`4-axis`}]},{name:`GVA-B Series (Backside Motor)`,link:`/products/detron/4-axis`,products:[{name:`GV-170SB`,badge:`Backside Motor (250 N.m)`,image:`/images/products_detron/4th_axis_pics/170mm/GV-170SB.jpg`,categoryId:`4-axis`},{name:`GVA-210SB`,badge:`Backside Motor (400 N.m)`,image:`/images/products_detron/4th_axis_pics/210mm/GVA210SB.jpg`,categoryId:`4-axis`},{name:`GVA-255SB`,badge:`Backside Motor (700 N.m)`,image:`/images/products_detron/4th_axis_pics/255mm/GVA-255SB.jpg`,categoryId:`4-axis`},{name:`GV-320SB`,badge:`Backside Motor (1100 N.m)`,image:`/images/products_detron/4th_axis_pics/320mm/GVA-320SB.jpg`,categoryId:`4-axis`}]},{name:`DV Series (Direct Drive DDR)`,link:`/products/detron/4-axis`,products:[{name:`DV-170P`,badge:`Direct Drive (250 RPM)`,image:`/images/products_detron/4th_axis_pics/170mm/Dv170p.jpg`,categoryId:`4-axis`},{name:`DV-210P`,badge:`Direct Drive (250 RPM)`,image:`/images/products_detron/4th_axis_pics/210mm/DV-210P.jpg`,categoryId:`4-axis`},{name:`DV-255P`,badge:`Direct Drive (200 RPM)`,image:`/images/products_detron/4th_axis_pics/255mm/DV-255P.jpg`,categoryId:`4-axis`}]}]},{id:`rcx-series`,title:`RCX Series`,link:`/products/detron/rcx-series`,hasArrow:!0,series:[{name:`RCX Series (Roller Gear Cam 4th Axis)`,link:`/products/detron/rcx-series`,products:[{name:`RCX-170S / RCX-170H`,badge:`Backlash Roller Cam 83.3 RPM`,image:`/images/products_detron/4th_axis.jpg`,categoryId:`rcx-series`},{name:`RCX-210S / RCX-210H`,badge:`Roller Cam 400/600 N.m`,image:`/images/products_detron/4th_axis.jpg`,categoryId:`rcx-series`},{name:`RCX-250ES / RCX-250EH`,badge:`Enlarged Ø255mm 83.3 RPM`,image:`/images/products_detron/4th_axis.jpg`,categoryId:`rcx-series`},{name:`RCX-255H`,badge:`Hydraulic 1270 N.m (Ø100 Thru)`,image:`/images/products_detron/4th_axis.jpg`,categoryId:`rcx-series`},{name:`RCX-320H`,badge:`Hydraulic 1600 N.m (Ø140 Thru)`,image:`/images/products_detron/4th_axis.jpg`,categoryId:`rcx-series`},{name:`RCX-400H`,badge:`Hydraulic 3000 N.m (Ø180 Thru)`,image:`/images/products_detron/4th_axis.jpg`,categoryId:`rcx-series`},{name:`RCX-500H / RCX-500HL`,badge:`Hydraulic 3600 N.m (Ø220 Thru)`,image:`/images/products_detron/4th_axis.jpg`,categoryId:`rcx-series`}]}]},{id:`5-axis`,title:`5 Axis`,link:`/products/detron/5-axis`,hasArrow:!0,series:[{name:`GXA-T Series (Dual Axis Tilting)`,link:`/products/detron/5-axis`,products:[{name:`GXA-170T`,badge:`Ø170mm Dual-Axis 5-Axis`,image:`/images/products_detron/5th_axis_pics/170mm/GXA-170T.jpg`,categoryId:`5-axis`},{name:`GXA-210T`,badge:`Ø210mm Dual-Axis 5-Axis`,image:`/images/products_detron/5th_axis_pics/210mm/GXA-210T.jpg`,categoryId:`5-axis`},{name:`GXA-255T`,badge:`Ø255mm Dual-Axis 5-Axis`,image:`/images/products_detron/5th_axis_pics/255mm/GXA-255T.jpg`,categoryId:`5-axis`},{name:`GXA-320T`,badge:`Ø320mm Dual-Axis 5-Axis`,image:`/images/products_detron/5th_axis_pics/320mm/GXA-320T.jpg`,categoryId:`5-axis`}]},{name:`GTF Series (Heavy-Rigidity 5-Axis)`,link:`/products/detron/5-axis`,products:[{name:`GTF-170`,badge:`High Rigidity 5th Axis`,image:`/images/products_detron/5th_axis_pics/170mm/GTF-170.jpg`,categoryId:`5-axis`},{name:`GTF-210`,badge:`High Rigidity 5th Axis`,image:`/images/products_detron/5th_axis_pics/210mm/GTF-210.jpg`,categoryId:`5-axis`},{name:`GTF-255`,badge:`High Rigidity 5th Axis`,image:`/images/products_detron/5th_axis_pics/255mm/GTF-255.jpg`,categoryId:`5-axis`},{name:`GTF-320`,badge:`High Rigidity 5th Axis`,image:`/images/products_detron/5th_axis_pics/320mm/GTF-320.jpg`,categoryId:`5-axis`}]},{name:`GTFA Multi-Spindle Series`,link:`/products/detron/5-axis`,products:[{name:`GTFA-170-2W`,badge:`2-Spindle 5-Axis Indexer`,image:`/images/products_detron/5th_axis_pics/GFA_contact_type_multispindle/GFA-170S-2W.jpg`,categoryId:`5-axis`},{name:`GTFA-210-2W`,badge:`2-Spindle 5-Axis Indexer`,image:`/images/products_detron/5th_axis_pics/GFA_contact_type_multispindle/GFA-210S-2W.jpg`,categoryId:`5-axis`}]},{name:`DVA Series (Direct Drive 5-Axis)`,link:`/products/detron/5-axis`,products:[{name:`DVA-170`,badge:`Direct Drive DDR 5-Axis`,image:`/images/products_detron/5th_axis_pics/170mm/DVA-170.jpg`,categoryId:`5-axis`},{name:`DVA-210`,badge:`Direct Drive DDR 5-Axis`,image:`/images/products_detron/5th_axis_pics/210mm/DVA-210.jpg`,categoryId:`5-axis`}]},{name:`RCX-T / RCTFE Series`,link:`/products/detron/5-axis`,products:[{name:`RCX-210T`,badge:`Rear Motor Tilting 5-Axis`,image:`/images/products_detron/5th_axis_pics/210mm/RCX-210T.jpg`,categoryId:`5-axis`},{name:`RCX-255T`,badge:`Rear Motor Tilting 5-Axis`,image:`/images/products_detron/5th_axis_pics/255mm/RCX-255T.jpg`,categoryId:`5-axis`},{name:`RCTFE-170`,badge:`Compact Multi-Axis Tilt`,image:`/images/products_detron/5th_axis_pics/RXCFE/RCTFE-170.jpg`,categoryId:`5-axis`}]}]},{id:`rcf-series`,title:`RCF Series`,link:`/products/detron/rcf-series`,hasArrow:!0,series:[{name:`RCF Series (Roller Gear Cam)`,link:`/products/detron/rcf-series`,products:[{name:`RCF-170S / RCF-170H`,badge:`Backlash Roller Cam`,image:`/images/products_detron/5th_axis.jpg`,categoryId:`rcf-series`},{name:`RCF-210S / RCF-210H`,badge:`Roller Cam Tilt Table`,image:`/images/products_detron/5th_axis.jpg`,categoryId:`rcf-series`},{name:`RCF-255H`,badge:`Hydraulic 1000/1270 N.m`,image:`/images/products_detron/5th_axis.jpg`,categoryId:`rcf-series`},{name:`RCF-320H`,badge:`Hydraulic 1270/1600 N.m`,image:`/images/products_detron/5th_axis.jpg`,categoryId:`rcf-series`}]}]},{id:`auto-pallet-changer`,title:`Auto Pallet Changer`,link:`/products/detron/auto-pallet-changer`,hasArrow:!0,series:[{name:`Dual Pallet APC Series`,link:`/products/detron/auto-pallet-changer`,products:[{name:`AP-400`,badge:`Dual Pallet 400mm Table`,image:`/images/products_detron/Auto-Pallet-changer.jpg`,categoryId:`auto-pallet-changer`},{name:`AP-500`,badge:`Dual Pallet 500mm Table`,image:`/images/products_detron/Auto-Pallet-changer.jpg`,categoryId:`auto-pallet-changer`}]},{name:`Hydraulic Turnkey APC`,link:`/products/detron/auto-pallet-changer`,products:[{name:`APC-630`,badge:`Heavy Hydraulic APC 630mm`,image:`/images/products_detron/Auto-Pallet-changer.jpg`,categoryId:`auto-pallet-changer`},{name:`APC-800`,badge:`Heavy Hydraulic APC 800mm`,image:`/images/products_detron/Auto-Pallet-changer.jpg`,categoryId:`auto-pallet-changer`}]},{name:`Fast-Cycle Pallet Changers`,link:`/products/detron/auto-pallet-changer`,products:[{name:`Fast-Cycle 2-Pallet System`,badge:`Ultra Fast Indexing Cycle`,image:`/images/products_detron/Auto-Pallet-changer.jpg`,categoryId:`auto-pallet-changer`},{name:`Turnkey VMC Automation Cell`,badge:`Complete Robot / APC Setup`,image:`/images/products_detron/Auto-Pallet-changer.jpg`,categoryId:`auto-pallet-changer`}]}]},{id:`accessories`,title:`Accessories`,link:`/products/detron/accessories`,hasArrow:!0,series:[{name:`Pneumatic & Hydraulic Tailstocks`,link:`/products/detron/accessories`,products:[{name:`Manual Tailstock TS-125 / TS-170`,badge:`Precision Manual Tailstock`,image:`/images/products_detron/accessories/Tailstock.jpg`,categoryId:`accessories`},{name:`Pneumatic Tailstock PTS-210 / PTS-255`,badge:`Pneumatic Clamping Tailstock`,image:`/images/products_detron/accessories/Tailstock.jpg`,categoryId:`accessories`},{name:`Hydraulic Tailstock HTS-320 / HTS-400`,badge:`Hydraulic Heavy Tailstock`,image:`/images/products_detron/accessories/Tailstock.jpg`,categoryId:`accessories`}]},{name:`Rotary Joints & Distributing Rings`,link:`/products/detron/accessories`,products:[{name:`2-Port / 4-Port Rotary Joint`,badge:`High Pressure Hydraulic/Air`,image:`/images/products_detron/accessories/Bridge-Unit.jpg`,categoryId:`accessories`},{name:`6-Port / 8-Port Distributing Ring`,badge:`Multi-Circuit Distributing`,image:`/images/products_detron/accessories/Bridge-Unit.jpg`,categoryId:`accessories`}]},{name:`Support Tables & Center Rests`,link:`/products/detron/accessories`,products:[{name:`Rotary Support Table ST-210 / ST-255`,badge:`Heavy Support Table`,image:`/images/products_detron/accessories/Bridge-Unit.jpg`,categoryId:`accessories`},{name:`Hydraulic Brake Support ST-320H`,badge:`Hydraulic Clamped Support`,image:`/images/products_detron/accessories/Bridge-Unit.jpg`,categoryId:`accessories`}]},{name:`Booster Cylinders & Chucks`,link:`/products/detron/accessories`,products:[{name:`Air-over-Oil Booster Unit ABR-50`,badge:`Pressure Intensifier`,image:`/images/products_detron/accessories/Air-booster-Unit-ABR-50.jpg`,categoryId:`accessories`},{name:`High Precision Scroll Chuck`,badge:`Manual & Hydraulic Chuck`,image:`/images/products_detron/accessories/Chuck.jpg`,categoryId:`accessories`}]}]},{id:`intelligent-control`,title:`Smart`,link:`/products/detron/intelligent-control`,hasArrow:!0,series:[{name:`SAC Single Axis Controllers`,link:`/products/detron/intelligent-control`,products:[{name:`SAC-10 Single Axis Controller`,badge:`LCD Screen Standalone Controller`,image:`/images/products_detron/Inteligent_control/detron_sac_pro_single_axis_controller.jpg`,categoryId:`intelligent-control`},{name:`SAC-20 High-Speed Indexer`,badge:`Program Memory M-Code Control`,image:`/images/products_detron/Inteligent_control/detron_sac_pro_single_axis_controller.jpg`,categoryId:`intelligent-control`}]},{name:`MAC Multi Axis Controllers`,link:`/products/detron/intelligent-control`,products:[{name:`MAC-200 Dual Axis Synchronizer`,badge:`Simultaneous 4th/5th Axis Sync`,image:`/images/products_detron/Inteligent_control/Detron_i4.0-RT_intellegent_data_box.jpg`,categoryId:`intelligent-control`},{name:`Detron i4.0-RT Data Box`,badge:`Industry 4.0 Intelligent Hub`,image:`/images/products_detron/Inteligent_control/Detron_i4.0-RT_intellegent_data_box.jpg`,categoryId:`intelligent-control`}]},{name:`Operator Pendants & Handwheels`,link:`/products/detron/intelligent-control`,products:[{name:`Detron MPG Handwheel Pendant`,badge:`Manual Pulse Generator`,image:`/images/products_detron/Inteligent_control/detron_sac_pro_single_axis_controller.jpg`,categoryId:`intelligent-control`},{name:`CNC Wire Harness & Interface Kit`,badge:`Plug & Play Integration`,image:`/images/products_detron/Inteligent_control/Detron_i4.0-RT_intellegent_data_box.jpg`,categoryId:`intelligent-control`}]}]},{id:`special-application`,title:`Special Applications`,link:`/products/detron/special-application`,hasArrow:!0,series:[{name:`Turnkey DDR Integration`,link:`/products/detron/special-application`,products:[{name:`Direct-Drive Large Turnkey Table`,badge:`Backlash DDR Solution`,image:`/images/products_detron/Special-Application.jpg`,categoryId:`special-application`},{name:`High-Speed DDR Indexer`,badge:`500+ RPM Spindle Indexing`,image:`/images/products_detron/Special-Application.jpg`,categoryId:`special-application`}]},{name:`Multi-Axis CNC Solutions`,link:`/products/detron/special-application`,products:[{name:`Multi-Spindle 4-Axis Fixture System`,badge:`Production Machining Solution`,image:`/images/products_detron/Special-Application.jpg`,categoryId:`special-application`},{name:`Custom Tilting Trunnion Table`,badge:`Heavy 5-Axis Fixture System`,image:`/images/products_detron/Special-Application.jpg`,categoryId:`special-application`}]},{name:`Custom Hydraulic Fixtures`,link:`/products/detron/special-application`,products:[{name:`GFA-H BT-40/50 Fixture Interface`,badge:`BT Interface Clamping`,image:`/images/products_detron/special_application/GFA-H-with-BT-4050-fixture-interface.jpg`,categoryId:`special-application`},{name:`Automated Hydraulic Clamping Fixture`,badge:`Turnkey Auto Clamping`,image:`/images/products_detron/Special-Application.jpg`,categoryId:`special-application`}]}]}],H=[{id:`company-profile`,icon:`building`,title:`Company Profile`,subtitle:`Established 2014 • Chennai & Coimbatore Hubs`,to:`/about`},{id:`core-tech`,icon:`cpu`,title:`Core Technology`,subtitle:`Rotary Indexing, DDR, Cam & CNC Interfacing`,to:`/products/detron`,subItems:[{icon:`rotary`,title:`Dual-Lead Worm Indexing`,subtitle:`Backlash adjustment & rigid clamping`,to:`/products/detron/4-axis`},{icon:`cam`,title:`Roller Gear Cam (RCX / RCF)`,subtitle:`High-speed 83.3 RPM wear-free precision`,to:`/products/detron/rcx-series`},{icon:`zap`,title:`Direct Drive (DDR) Integration`,subtitle:`Ultra-fast torque motor rotary platforms`,to:`/products/detron/special-application`},{icon:`cpu`,title:`Multi-Controller Interfacing`,subtitle:`FANUC, Mitsubishi, Siemens & Heidenhain`,to:`/products/detron/intelligent-control`},{icon:`shield`,title:`Sub-Micron Granite Metrology`,subtitle:`Class-00 surface plate & laser calibration`,to:`/gallery/service-gallery`}]},{id:`quality-policy`,icon:`shield`,title:`Quality Policy & Best Practices`,subtitle:`CAD Standards, On-Time Delivery & Testing`,to:`/#home-quality`},{id:`engineering-team`,icon:`users`,title:`Lifecycle Service & Support`,subtitle:`Overhaul, Preventive AMC & Pan-India Dispatch`,to:`/gallery/service-gallery`}],U=[{id:`fixture-overview`,icon:`wrench`,title:`Fixture Solutions Overview`,subtitle:`Hydraulic & Manual Workholding Architecture`,to:`/products/fixtures`},{id:`smart-sensors`,icon:`sensor`,title:`Smart Sensor Fixturing`,subtitle:`Seating Verification & Robotic Readiness`,to:`/products/fixtures`,subItems:[{icon:`shield`,title:`Part-Seating Confirmation`,subtitle:`Pneumatic air-gap & hydraulic pressure checks`,to:`/products/fixtures`},{icon:`sensor`,title:`Part-Presence Sensing`,subtitle:`Automated machine cycle-start safety interlocks`,to:`/products/fixtures`},{icon:`gear`,title:`Datum Wash Systems`,subtitle:`Automated chip flushing for ±0.01 mm repeatability`,to:`/products/fixtures`},{icon:`pallet`,title:`Robotic Load / Unload Ready`,subtitle:`Seamless gantry & pallet cell integration`,to:`/products/fixtures`}]},{id:`target-industries`,icon:`industry`,title:`Target Industries`,subtitle:`Automotive, Aerospace, Mining, Energy & Power`,to:`/products/fixtures#industries`},{id:`in-house-mfg`,icon:`building`,title:`In-House CAD & Build`,subtitle:`Ayanambakkam Facility • Design, Trial & Validation`,to:`/products/fixtures#manufacturing`},{id:`request-fixture`,icon:`mail`,title:`Request Custom Fixture Quote`,subtitle:`Send component drawings & machining specs`,to:`/contact`}],ne=p?V.find(e=>e.id===p):null,W=ne?.series||[],G=g!==null&&W[g]?W[g]:null,K=G?.products||[],q=H.find(e=>e.id===d&&e.subItems),J=U.find(e=>e.id===d&&e.subItems),re=[`services`,`gallery`,`seminar`,`exhibitions`].includes(e),Y=n.pathname===`/products/detron`||n.pathname===`/products/detron/`,X=e===`detron`&&!Y;return y.jsxs(`div`,{style:D.fixedHeaderGroup,onMouseLeave:I,children:[y.jsx(`style`,{children:`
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
      `}),y.jsxs(`div`,{style:D.topBar,children:[y.jsxs(`div`,{style:D.topBarLeft,children:[y.jsxs(`div`,{className:`axis-topbar-static-meta`,children:[y.jsxs(`span`,{style:D.topBarMetaItem,children:[y.jsx(T,{name:`clock`,size:13,color:`#ffffff`,strokeWidth:2,style:{flexShrink:0}}),y.jsx(`span`,{children:`Mon – Sat: 9:00 AM – 6:30 PM`})]}),y.jsxs(`span`,{style:D.topBarMetaItem,children:[y.jsx(T,{name:`mapPin`,size:13,color:`#ffffff`,strokeWidth:2,style:{flexShrink:0}}),y.jsx(`span`,{children:`Chennai, India`})]}),y.jsx(`span`,{style:D.topBarDivider,"aria-hidden":`true`})]}),y.jsxs(`span`,{style:{...D.contactItem,flex:1,minWidth:0},children:[y.jsx(T,{name:`phone`,size:12,color:`#E30613`,strokeWidth:2.2,style:{marginRight:`8px`,flexShrink:0}}),y.jsx(`span`,{className:`axis-phone-ticker-viewport`,"aria-label":`+91 90032 24117, +91 98849 12280`,children:y.jsxs(`span`,{className:`axis-phone-ticker-track`,children:[[`+91 90032 24117`,`+91 98849 12280`,`Axis Engineering Solutions — CNC Rotary Tables India`,`+91 90032 24117`,`+91 98849 12280`].map((e,t)=>y.jsx(`strong`,{style:D.phoneTickerChunk,children:e},`p1-${t}`)),[`+91 90032 24117`,`+91 98849 12280`,`Axis Engineering Solutions — CNC Rotary Tables India`,`+91 90032 24117`,`+91 98849 12280`].map((e,t)=>y.jsx(`strong`,{style:D.phoneTickerChunk,"aria-hidden":`true`,children:e},`p2-${t}`))]})})]})]}),y.jsxs(`div`,{style:D.topBarRight,children:[y.jsxs(`div`,{style:{position:`relative`},ref:O,children:[y.jsxs(`div`,{style:D.searchBox,onMouseEnter:L,children:[y.jsx(`input`,{type:`text`,placeholder:`Search models...`,value:r,onChange:e=>i(e.target.value),style:D.searchInput}),y.jsx(`button`,{type:`button`,"aria-label":`Search products`,style:D.searchBtn,children:y.jsx(T,{name:`search`,size:12,color:`#94a3b8`,strokeWidth:2.2})})]}),B.length>0&&y.jsx(`div`,{style:D.suggestionDropdown,children:B.map((e,n)=>y.jsxs(`div`,{onClick:()=>{t(`/products/detron/${e.categoryId}/${encodeURIComponent(e.name)}`),i(``),L()},className:`search-suggestion-item`,style:D.suggestionItem,children:[y.jsx(`img`,{src:e.image,alt:e.name,style:D.suggestionImg,onError:e=>{e.target.src=`/images/detron.jpeg`}}),y.jsxs(`div`,{style:D.suggestionDetails,children:[y.jsx(`span`,{className:`search-item-name`,style:D.suggestionName,children:y.jsx(S,{children:e.name})}),y.jsx(`span`,{style:D.suggestionCat,children:y.jsx(S,{children:e.categoryTitle})})]})]},n))})]}),y.jsxs(`span`,{style:{...D.contactItem,flexShrink:0},children:[y.jsx(T,{name:`globe`,size:12,color:`#94a3b8`,strokeWidth:2,style:{marginRight:`5px`}}),y.jsx(c,{to:`/contact`,style:D.topContactLink,onMouseEnter:L,children:`CONTACT US`})]})]})]}),y.jsxs(`header`,{style:D.mainHeader,children:[y.jsxs(`div`,{style:D.dualLogoGroup,onMouseEnter:L,children:[y.jsx(c,{to:`/`,style:D.logoLink,children:y.jsx(`span`,{style:D.logoCropWrap,children:y.jsx(`img`,{src:`/logo_axis/Axis%20Engineering%20Solutions%20Logo%20no%20bg.png`,alt:`Axis Engineering Solutions Logo`,style:D.logoImage})})}),y.jsx(`div`,{style:D.logoDivider}),y.jsx(c,{to:`/products/detron`,style:D.logoLink,children:y.jsx(`img`,{src:`/logo_axis/logo_detron.jpg.png`,alt:`Detron Logo`,style:D.logoImageDetron})})]}),y.jsxs(`nav`,{style:D.navMenu,children:[y.jsx(c,{to:`/`,className:`axis-nav-trigger ${e===`home`?`active`:``}`,onMouseEnter:L,onClick:()=>R(`/`,{triggerSplash:!0}),children:y.jsx(`span`,{children:`HOME`})}),y.jsxs(`div`,{style:D.navPanelWrap,onMouseEnter:()=>F(`about`),onMouseLeave:I,children:[y.jsxs(c,{to:`/about`,className:`axis-nav-trigger ${a===`about`?`open`:``} ${e===`about`?`active`:``}`,onClick:()=>L(),children:[y.jsx(`span`,{children:`ABOUT`}),y.jsx(T,{name:`chevronDown`,size:10,strokeWidth:2.4,style:{transition:`transform 0.22s cubic-bezier(0.16, 1, 0.3, 1)`,transform:a===`about`?`rotate(180deg)`:`rotate(0deg)`}})]}),a===`about`&&y.jsxs(`div`,{style:D.cascadingRowLeft,className:`axis-panel-reveal`,children:[y.jsxs(`div`,{style:D.dropdownCardWide,children:[y.jsx(`div`,{style:D.dropdownEyebrow,children:`AXIS ENGINEERING SOLUTIONS`}),H.map(e=>{let t=d===e.id;return y.jsxs(`div`,{className:`axis-drop-item ${t?`sub-active`:``}`,onMouseEnter:t=>{e.subItems?(u(e.id),E(Math.max(0,t.currentTarget.offsetTop-34))):u(null)},onClick:()=>R(e.to),children:[y.jsx(`div`,{className:`axis-drop-icon-box`,style:D.itemIconBox,children:y.jsx(T,{name:e.icon,size:17})}),y.jsxs(`div`,{style:D.itemTextWrap,children:[y.jsx(`span`,{className:`axis-drop-title`,style:D.itemTitle,children:e.title}),y.jsx(`span`,{style:D.itemSubtitle,children:e.subtitle})]}),y.jsx(`span`,{className:`axis-drop-arrow`,style:{...D.itemArrow,opacity:e.subItems?.75:0},children:y.jsx(T,{name:`chevronRight`,size:14,strokeWidth:2.2})})]},e.id)})]}),q&&y.jsxs(`div`,{style:{...D.flyoutCardRight,marginTop:`${w}px`,transition:`margin-top 0.16s ease`},className:`axis-flyout-right`,children:[y.jsx(`div`,{style:D.dropdownEyebrow,children:`CORE ENGINEERING TECHNOLOGIES`}),q.subItems.map((e,t)=>y.jsxs(`div`,{className:`axis-drop-item`,onClick:()=>R(e.to),children:[y.jsx(`div`,{className:`axis-drop-icon-box`,style:D.itemIconBox,children:y.jsx(T,{name:e.icon,size:16})}),y.jsxs(`div`,{style:D.itemTextWrap,children:[y.jsx(`span`,{className:`axis-drop-title`,style:D.itemTitle,children:e.title}),y.jsx(`span`,{style:D.itemSubtitle,children:e.subtitle})]}),y.jsx(`span`,{className:`axis-drop-arrow`,style:D.itemArrow,children:y.jsx(T,{name:`chevronRight`,size:14,strokeWidth:2.2})})]},t))]})]})]}),y.jsxs(`div`,{ref:k,style:D.navPanelWrap,onMouseEnter:()=>F(`products`),onMouseLeave:I,children:[y.jsxs(c,{to:`/#home-supply`,onClick:e=>{e.preventDefault(),R(`/#home-supply`)},className:`axis-nav-trigger ${a===`products`?`open`:``} ${X?`active`:``}`,children:[y.jsx(`span`,{children:`PRODUCT`}),y.jsx(T,{name:`chevronDown`,size:10,strokeWidth:2.4,style:{transition:`transform 0.22s cubic-bezier(0.16, 1, 0.3, 1)`,transform:a===`products`?`rotate(180deg)`:`rotate(0deg)`}})]}),a===`products`&&y.jsxs(`div`,{ref:A,style:{...D.cascadingDropdown,left:`${te}px`,transition:`left 0.2s cubic-bezier(0.16, 1, 0.3, 1)`},className:`axis-panel-reveal`,children:[y.jsxs(`div`,{ref:j,style:D.dropdownCol1,children:[y.jsx(`div`,{style:D.panelHeader,children:`PRODUCT CATEGORIES`}),V.map(e=>{let t=p===e.id;return y.jsxs(`div`,{onMouseEnter:t=>{m(e.id),_(null);let n=P(t.currentTarget,30,220);b(n),C(n)},onClick:()=>R(e.link),className:`cascading-cat-item ${t?`active`:``}`,style:{...D.catItem,borderLeft:t?`3px solid #E30613`:`3px solid transparent`},children:[y.jsx(`span`,{className:`cat-icon-wrap`,style:D.catIconWrap,children:y.jsx(T,{name:ee[e.id]||`grid`,size:14})}),y.jsx(`span`,{style:{flex:1},children:e.title}),e.hasArrow&&y.jsx(T,{name:`chevronRight`,size:13,color:t?`#E30613`:`#94a3b8`,strokeWidth:2.2})]},e.id)})]}),p&&W.length>0&&y.jsxs(`div`,{style:{...D.dropdownCol2Flyout,marginTop:`${v}px`,transition:`margin-top 0.16s ease`},className:`axis-flyout-right`,children:[y.jsx(`div`,{style:D.panelHeader,children:`SERIES / LINEUP`}),y.jsx(`div`,{style:D.scrollableContent,children:W.map((e,t)=>{let n=g===t;return y.jsxs(`div`,{onMouseEnter:e=>{_(t),C(P(e.currentTarget,42,320))},onClick:()=>R(e.link),className:`cascading-series-item ${n?`active`:``}`,style:{...D.seriesItem,backgroundColor:n?`#f8fafc`:`transparent`,color:n?`#E30613`:`#1e293b`,fontWeight:n?`700`:`500`},children:[y.jsx(`span`,{style:{flex:1},children:e.name}),y.jsx(`span`,{className:`series-arrow`,style:{color:`#E30613`,opacity:+!!n,transition:`all 0.16s ease`,marginLeft:`10px`,display:`inline-flex`},children:y.jsx(T,{name:`chevronRight`,size:13,strokeWidth:2.3})})]},t)})})]}),p&&g!==null&&K.length>0&&y.jsxs(`div`,{style:{...D.dropdownCol3Flyout,marginTop:`${x}px`,transition:`margin-top 0.16s ease`},className:`axis-flyout-right`,children:[y.jsxs(`div`,{style:D.productPanelHeader,children:[y.jsxs(`div`,{style:{display:`flex`,flexDirection:`column`},children:[y.jsx(`span`,{style:D.productPanelTitle,children:G?.name||`Products`}),y.jsxs(`span`,{style:{...D.productPanelSubtitle,fontVariantNumeric:`tabular-nums`},children:[K.length,` Models Available`]})]}),y.jsx(c,{to:G?.link||ne?.link,onClick:L,style:D.viewAllSeriesLink,children:`View All ›`})]}),y.jsx(`div`,{style:D.productsScrollableGrid,children:K.map((e,t)=>y.jsxs(`div`,{onClick:()=>R(`/products/detron/${e.categoryId}/${encodeURIComponent(e.name)}`),className:`cascading-product-card`,style:D.productCard,children:[y.jsx(`div`,{style:D.productCardImgWrap,children:y.jsx(`img`,{src:e.image,alt:e.name,style:D.productCardImg,onError:e=>{e.target.src=`/images/detron.jpeg`}})}),y.jsxs(`div`,{style:D.productCardInfo,children:[y.jsx(`span`,{className:`product-card-title`,style:D.productCardTitle,children:e.name}),e.badge&&y.jsx(`span`,{style:D.productCardBadge,children:e.badge})]})]},t))})]})]})]}),y.jsx(c,{to:`/products/detron`,className:`axis-nav-trigger ${Y?`active`:``}`,onMouseEnter:L,onClick:()=>L(),children:y.jsxs(`span`,{children:[`DISCOVER `,y.jsx(S,{children:`DETRON`})]})}),y.jsxs(`div`,{style:D.navPanelWrap,onMouseEnter:()=>F(`gallery`),onMouseLeave:I,children:[y.jsxs(c,{to:`/gallery/service-gallery`,className:`axis-nav-trigger ${a===`gallery`?`open`:``} ${re?`active`:``}`,onClick:()=>L(),children:[y.jsx(`span`,{children:`GALLERY`}),y.jsx(T,{name:`chevronDown`,size:10,strokeWidth:2.4,style:{transition:`transform 0.22s cubic-bezier(0.16, 1, 0.3, 1)`,transform:a===`gallery`?`rotate(180deg)`:`rotate(0deg)`}})]}),a===`gallery`&&y.jsx(`div`,{style:D.dropdownCenterAnchored,className:`axis-panel-reveal`,children:y.jsxs(`div`,{style:D.dropdownCardWide,children:[y.jsx(`div`,{style:D.dropdownEyebrow,children:`GALLERY & TECHNICAL EVENTS`}),y.jsxs(c,{to:`/gallery/service-gallery`,className:`axis-drop-item`,onClick:L,children:[y.jsx(`div`,{className:`axis-drop-icon-box`,style:D.itemIconBox,children:y.jsx(T,{name:`image`,size:17})}),y.jsxs(`div`,{style:D.itemTextWrap,children:[y.jsx(`span`,{className:`axis-drop-title`,style:D.itemTitle,children:`Service Gallery`}),y.jsx(`span`,{style:D.itemSubtitle,children:`Workshop Overhaul & Metrology Records`})]}),y.jsx(`span`,{className:`axis-drop-arrow`,style:D.itemArrow,children:y.jsx(T,{name:`chevronRight`,size:14,strokeWidth:2.2})})]}),y.jsxs(c,{to:`/gallery/technical-seminar`,className:`axis-drop-item`,onClick:L,children:[y.jsx(`div`,{className:`axis-drop-icon-box`,style:D.itemIconBox,children:y.jsx(T,{name:`presentation`,size:17})}),y.jsxs(`div`,{style:D.itemTextWrap,children:[y.jsxs(`div`,{style:D.itemTitleRow,children:[y.jsx(`span`,{className:`axis-drop-title`,style:D.itemTitle,children:`Technical Seminar`}),y.jsx(`span`,{style:D.badgeSoon,children:`COMING SOON`})]}),y.jsx(`span`,{style:D.itemSubtitle,children:`Engineering Masterclasses & Integration`})]}),y.jsx(`span`,{className:`axis-drop-arrow`,style:D.itemArrow,children:y.jsx(T,{name:`chevronRight`,size:14,strokeWidth:2.2})})]}),y.jsxs(c,{to:`/gallery/exhibitions`,className:`axis-drop-item`,onClick:L,children:[y.jsx(`div`,{className:`axis-drop-icon-box`,style:D.itemIconBox,children:y.jsx(T,{name:`award`,size:17})}),y.jsxs(`div`,{style:D.itemTextWrap,children:[y.jsxs(`div`,{style:D.itemTitleRow,children:[y.jsx(`span`,{className:`axis-drop-title`,style:D.itemTitle,children:`Exhibitions`}),y.jsx(`span`,{style:D.badgeActive,children:`IMTEX 2027`})]}),y.jsx(`span`,{style:D.itemSubtitle,children:`21–27 Jan 2027 • BIEC, Bengaluru`})]}),y.jsx(`span`,{className:`axis-drop-arrow`,style:D.itemArrow,children:y.jsx(T,{name:`chevronRight`,size:14,strokeWidth:2.2})})]})]})})]}),y.jsxs(`div`,{style:D.navPanelWrap,onMouseEnter:()=>F(`fixtures`),onMouseLeave:I,children:[y.jsxs(c,{to:`/products/fixtures`,className:`axis-nav-trigger ${a===`fixtures`?`open`:``} ${e===`fixtures`?`active`:``}`,onClick:()=>L(),children:[y.jsx(`span`,{children:`CUSTOM FIXTURES`}),y.jsx(T,{name:`chevronDown`,size:10,strokeWidth:2.4,style:{transition:`transform 0.22s cubic-bezier(0.16, 1, 0.3, 1)`,transform:a===`fixtures`?`rotate(180deg)`:`rotate(0deg)`}})]}),a===`fixtures`&&y.jsxs(`div`,{style:D.cascadingRowRight,className:`axis-panel-reveal`,children:[J&&y.jsxs(`div`,{style:{...D.flyoutCardLeft,marginTop:`${w}px`,transition:`margin-top 0.16s ease`},className:`axis-flyout-left`,children:[y.jsx(`div`,{style:D.dropdownEyebrow,children:`SMART WORKHOLDING FEATURES`}),J.subItems.map((e,t)=>y.jsxs(`div`,{className:`axis-drop-item left-dir`,onClick:()=>R(e.to),children:[y.jsx(`div`,{className:`axis-drop-icon-box`,style:D.itemIconBox,children:y.jsx(T,{name:e.icon,size:16})}),y.jsxs(`div`,{style:D.itemTextWrap,children:[y.jsx(`span`,{className:`axis-drop-title`,style:D.itemTitle,children:e.title}),y.jsx(`span`,{style:D.itemSubtitle,children:e.subtitle})]}),y.jsx(`span`,{className:`axis-drop-arrow`,style:D.itemArrow,children:y.jsx(T,{name:`chevronRight`,size:14,strokeWidth:2.2})})]},t))]}),y.jsxs(`div`,{style:D.dropdownCardWide,children:[y.jsx(`div`,{style:D.dropdownEyebrow,children:`WORKHOLDING & FIXTURE SYSTEMS`}),U.map(e=>{let t=d===e.id;return y.jsxs(`div`,{className:`axis-drop-item ${e.subItems?`left-dir`:``} ${t?`sub-active`:``}`,onMouseEnter:t=>{e.subItems?(u(e.id),E(Math.max(0,t.currentTarget.offsetTop-34))):u(null)},onClick:()=>R(e.to),children:[e.subItems&&y.jsx(`span`,{className:`axis-drop-arrow`,style:{...D.itemArrow,opacity:.75,marginRight:`-2px`},children:y.jsx(T,{name:`chevronLeft`,size:14,strokeWidth:2.2})}),y.jsx(`div`,{className:`axis-drop-icon-box`,style:D.itemIconBox,children:y.jsx(T,{name:e.icon,size:17})}),y.jsxs(`div`,{style:D.itemTextWrap,children:[y.jsx(`span`,{className:`axis-drop-title`,style:D.itemTitle,children:e.title}),y.jsx(`span`,{style:D.itemSubtitle,children:e.subtitle})]}),!e.subItems&&y.jsx(`span`,{className:`axis-drop-arrow`,style:D.itemArrow,children:y.jsx(T,{name:`chevronRight`,size:14,strokeWidth:2.2})})]},e.id)})]})]})]}),y.jsxs(c,{to:`/contact`,className:`axis-contact-cta`,onMouseEnter:L,onClick:()=>L(),children:[y.jsx(`span`,{children:`CONTACT US`}),y.jsx(T,{name:`chevronRight`,size:12,strokeWidth:2.5})]})]})]})]})}var D={fixedHeaderGroup:{position:`fixed`,top:0,left:0,right:0,zIndex:10500,width:`100%`},topBar:{backgroundColor:`#0a0a0a`,color:`#ffffff`,padding:`5px 28px`,fontSize:`12px`,fontWeight:`600`,WebkitFontSmoothing:`antialiased`,textRendering:`geometricPrecision`,display:`flex`,justifyContent:`space-between`,alignItems:`center`,gap:`20px`,borderBottom:`1px solid #1c1c1c`,fontFamily:`var(--font-sans, 'Inter', sans-serif)`},topBarLeft:{display:`flex`,flex:1,minWidth:0,alignItems:`center`,gap:`16px`},topBarMetaItem:{display:`inline-flex`,alignItems:`center`,gap:`6px`,color:`#ffffff`,fontWeight:`600`,fontSize:`12px`,letterSpacing:`0.01em`},topBarDivider:{width:`1px`,height:`13px`,backgroundColor:`#2e2e2e`,display:`inline-block`},topBarRight:{display:`flex`,gap:`16px`,alignItems:`center`,flexShrink:0},contactItem:{color:`#f8fafc`,display:`inline-flex`,alignItems:`center`,minWidth:0},phoneTickerChunk:{fontVariantNumeric:`tabular-nums`,fontWeight:`700`,letterSpacing:`0.03em`,paddingRight:`96px`,display:`inline-block`,whiteSpace:`nowrap`},topContactLink:{color:`#ffffff`,fontWeight:`800`,fontSize:`12px`,textDecoration:`underline`,letterSpacing:`0.05em`},topAboutLink:{color:`#ffffff`,textDecoration:`none`,fontWeight:`800`,fontSize:`12px`,letterSpacing:`0.06em`,cursor:`pointer`},searchBox:{display:`flex`,alignItems:`center`,backgroundColor:`#171717`,padding:`4px 9px`,borderRadius:`3px`,border:`1px solid #333`},searchInput:{background:`none`,border:`none`,color:`#fff`,fontSize:`12px`,fontWeight:`500`,outline:`none`,width:`132px`,fontFamily:`inherit`},searchBtn:{background:`none`,border:`none`,cursor:`pointer`,padding:`0 2px`,display:`inline-flex`,alignItems:`center`},mainHeader:{display:`flex`,justifyContent:`space-between`,alignItems:`center`,padding:`8px 24px`,backgroundColor:`rgba(255, 255, 255, 0.98)`,backdropFilter:`blur(8px)`,boxShadow:`0 2px 12px rgba(15, 23, 42, 0.12)`,position:`relative`,zIndex:10001},dualLogoGroup:{display:`flex`,alignItems:`center`,gap:`14px`,flexShrink:0},logoLink:{display:`flex`,alignItems:`center`},logoCropWrap:{display:`block`,width:`227px`,height:`28px`,overflow:`hidden`,transform:`translateY(1px)`,flexShrink:0},logoImage:{width:`100%`,height:`auto`,display:`block`,objectFit:`contain`,transform:`translateY(-28.0%)`},logoImageDetron:{height:`28px`,width:`auto`,objectFit:`contain`},logoDivider:{height:`24px`,width:`1px`,backgroundColor:`#cbd5e1`},navMenu:{display:`flex`,alignItems:`center`,gap:`6px`,flexWrap:`nowrap`},navPanelWrap:{position:`relative`,display:`flex`,alignItems:`center`},dropdownCenterAnchored:{position:`absolute`,top:`100%`,left:`50%`,transform:`translateX(-50%)`,paddingTop:`10px`,zIndex:12500,textAlign:`left`},cascadingRowLeft:{position:`absolute`,top:`100%`,left:0,paddingTop:`10px`,display:`flex`,flexDirection:`row`,alignItems:`flex-start`,zIndex:12500,textAlign:`left`},cascadingRowRight:{position:`absolute`,top:`100%`,right:0,paddingTop:`10px`,display:`flex`,flexDirection:`row`,alignItems:`flex-start`,zIndex:12500,textAlign:`left`},dropdownCardWide:{width:`340px`,backgroundColor:`#ffffff`,border:`1px solid #e2e8f0`,borderTop:`3px solid #E30613`,borderRadius:`8px`,boxShadow:`0 20px 44px -6px rgba(15, 23, 42, 0.18), 0 8px 18px -2px rgba(15, 23, 42, 0.08)`,display:`flex`,flexDirection:`column`,padding:`8px`,boxSizing:`border-box`},flyoutCardRight:{width:`320px`,backgroundColor:`#ffffff`,border:`1px solid #e2e8f0`,borderTop:`3px solid #0f172a`,borderRadius:`8px`,boxShadow:`0 20px 44px -6px rgba(15, 23, 42, 0.18), 0 8px 18px -2px rgba(15, 23, 42, 0.08)`,display:`flex`,flexDirection:`column`,padding:`8px`,marginLeft:`8px`,boxSizing:`border-box`},flyoutCardLeft:{width:`320px`,backgroundColor:`#ffffff`,border:`1px solid #e2e8f0`,borderTop:`3px solid #0f172a`,borderRadius:`8px`,boxShadow:`0 20px 44px -6px rgba(15, 23, 42, 0.18), 0 8px 18px -2px rgba(15, 23, 42, 0.08)`,display:`flex`,flexDirection:`column`,padding:`8px`,marginRight:`8px`,boxSizing:`border-box`},dropdownEyebrow:{padding:`7px 12px 7px`,fontSize:`10px`,fontWeight:`800`,letterSpacing:`0.09em`,color:`#64748b`,textTransform:`uppercase`,borderBottom:`1px solid #f1f5f9`,marginBottom:`4px`,fontFamily:`var(--font-sans, 'Inter', sans-serif)`},itemIconBox:{width:`36px`,height:`36px`,borderRadius:`6px`,backgroundColor:`#f8fafc`,border:`1px solid #e2e8f0`,color:`#0f172a`,display:`flex`,alignItems:`center`,justifyContent:`center`,flexShrink:0,transition:`all 0.18s cubic-bezier(0.16, 1, 0.3, 1)`},itemTextWrap:{flexGrow:1,minWidth:0},itemTitleRow:{display:`flex`,alignItems:`center`,justifyContent:`space-between`,gap:`8px`},itemTitle:{fontSize:`13.5px`,fontWeight:`700`,color:`#0f172a`,lineHeight:`1.3`,letterSpacing:`-0.01em`,transition:`color 0.18s ease`,display:`block`},itemSubtitle:{fontSize:`12px`,fontWeight:`400`,color:`#475569`,display:`block`,marginTop:`2px`,lineHeight:`1.4`,whiteSpace:`nowrap`,overflow:`hidden`,textOverflow:`ellipsis`},itemArrow:{color:`#94a3b8`,opacity:0,transition:`all 0.18s ease`,flexShrink:0,display:`inline-flex`,alignItems:`center`},badgeSoon:{fontSize:`9px`,fontWeight:`800`,color:`#b45309`,backgroundColor:`#fffbeb`,border:`1px solid #fde68a`,padding:`2px 7px`,borderRadius:`12px`,letterSpacing:`0.05em`,flexShrink:0},badgeActive:{fontSize:`9px`,fontWeight:`800`,color:`#b91c1c`,backgroundColor:`#fef2f2`,border:`1px solid #fecaca`,padding:`2px 7px`,borderRadius:`12px`,letterSpacing:`0.05em`,fontVariantNumeric:`tabular-nums`,flexShrink:0},badgeGreen:{fontSize:`9px`,fontWeight:`800`,color:`#15803d`,backgroundColor:`#f0fdf4`,border:`1px solid #bbf7d0`,padding:`2px 7px`,borderRadius:`12px`,letterSpacing:`0.05em`,flexShrink:0},suggestionDropdown:{position:`absolute`,top:`100%`,right:0,marginTop:`6px`,width:`290px`,backgroundColor:`#ffffff`,border:`1px solid #e2e8f0`,borderTop:`3px solid #E30613`,borderRadius:`6px`,boxShadow:`0 16px 36px rgba(15, 23, 42, 0.2)`,zIndex:11e3,maxHeight:`340px`,overflowY:`auto`},suggestionItem:{display:`flex`,alignItems:`center`,gap:`12px`,padding:`10px 14px`,borderBottom:`1px solid #f1f5f9`,cursor:`pointer`,textAlign:`left`,backgroundColor:`#ffffff`},suggestionImg:{width:`36px`,height:`36px`,objectFit:`contain`,backgroundColor:`#f8fafc`,border:`1px solid #e2e8f0`,borderRadius:`4px`,padding:`2px`},suggestionDetails:{display:`flex`,flexDirection:`column`,textAlign:`left`},suggestionName:{fontSize:`12.5px`,fontWeight:`700`,color:`#0f172a`,transition:`color 0.16s ease`},suggestionCat:{fontSize:`10.5px`,color:`#E30613`,fontWeight:`600`,margin:`2px 0 0 0`},cascadingDropdown:{position:`absolute`,top:`100%`,left:0,paddingTop:`10px`,display:`flex`,flexDirection:`row`,alignItems:`flex-start`,zIndex:12e3,textAlign:`left`},panelHeader:{padding:`10px 16px 8px`,fontSize:`10px`,fontWeight:`800`,letterSpacing:`0.09em`,color:`#64748b`,textTransform:`uppercase`,borderBottom:`1px solid #f1f5f9`},dropdownCol1:{width:`225px`,backgroundColor:`#ffffff`,border:`1px solid #e2e8f0`,borderTop:`3px solid #E30613`,borderRadius:`8px`,boxShadow:`0 20px 44px -6px rgba(15, 23, 42, 0.18)`,display:`flex`,flexDirection:`column`,overflowY:`auto`,maxHeight:`460px`,order:1},catItem:{padding:`9px 14px`,display:`flex`,alignItems:`center`,gap:`10px`,fontSize:`13px`,fontWeight:`600`,borderBottom:`1px solid #f8fafc`,cursor:`pointer`,userSelect:`none`},catIconWrap:{width:`26px`,height:`26px`,borderRadius:`5px`,backgroundColor:`#f8fafc`,border:`1px solid #e2e8f0`,color:`#0f172a`,display:`inline-flex`,alignItems:`center`,justifyContent:`center`,flexShrink:0,transition:`all 0.16s ease`},dropdownCol2Flyout:{width:`250px`,backgroundColor:`#ffffff`,border:`1px solid #e2e8f0`,borderTop:`3px solid #0f172a`,borderRadius:`8px`,boxShadow:`0 20px 44px -6px rgba(15, 23, 42, 0.18)`,display:`flex`,flexDirection:`column`,overflow:`hidden`,maxHeight:`460px`,marginLeft:`8px`,order:2},scrollableContent:{flex:1,overflowY:`auto`},seriesItem:{padding:`11px 16px`,fontSize:`12.5px`,borderBottom:`1px solid #f8fafc`,display:`flex`,justifyContent:`space-between`,alignItems:`center`,cursor:`pointer`,userSelect:`none`},dropdownCol3Flyout:{width:`360px`,backgroundColor:`#ffffff`,border:`1px solid #e2e8f0`,borderTop:`3px solid #E30613`,borderRadius:`8px`,boxShadow:`0 20px 44px -6px rgba(15, 23, 42, 0.18)`,display:`flex`,flexDirection:`column`,overflow:`hidden`,maxHeight:`460px`,marginLeft:`8px`,order:3},productPanelHeader:{padding:`11px 16px`,borderBottom:`1px solid #f1f5f9`,display:`flex`,justifyContent:`space-between`,alignItems:`center`,backgroundColor:`#f8fafc`},productPanelTitle:{fontSize:`13px`,fontWeight:`700`,color:`#0f172a`},productPanelSubtitle:{fontSize:`11px`,color:`#475569`,marginTop:`1px`},viewAllSeriesLink:{fontSize:`11.5px`,fontWeight:`700`,color:`#E30613`,textDecoration:`none`,cursor:`pointer`},productsScrollableGrid:{flex:1,padding:`12px`,overflowY:`auto`,display:`flex`,flexDirection:`column`,gap:`8px`},productCard:{display:`flex`,alignItems:`center`,gap:`12px`,padding:`8px 12px`,backgroundColor:`#ffffff`,border:`1px solid #e2e8f0`,borderRadius:`6px`,boxShadow:`0 1px 3px rgba(0,0,0,0.03)`,cursor:`pointer`},productCardImgWrap:{width:`46px`,height:`46px`,borderRadius:`4px`,backgroundColor:`#f8fafc`,border:`1px solid #f1f5f9`,display:`flex`,alignItems:`center`,justifyContent:`center`,padding:`3px`,flexShrink:0},productCardImg:{width:`100%`,height:`100%`,objectFit:`contain`},productCardInfo:{display:`flex`,flexDirection:`column`,gap:`3px`,flex:1,minWidth:0},productCardTitle:{fontSize:`12.5px`,fontWeight:`700`,color:`#0f172a`,whiteSpace:`nowrap`,overflow:`hidden`,textOverflow:`ellipsis`},productCardBadge:{fontSize:`10px`,fontWeight:`600`,color:`#b91c1c`,backgroundColor:`#fef2f2`,padding:`2px 8px`,borderRadius:`4px`,alignSelf:`flex-start`,whiteSpace:`nowrap`,maxWidth:`100%`,overflow:`hidden`,textOverflow:`ellipsis`}};p.registerPlugin(m);var O=[{name:`HURCO`,src:`/logo_axis/HURCO.png`},{name:`Hision`,src:`/logo_axis/hision.png`},{name:`MAZAK`,src:`/logo_axis/MAZAK.png`},{name:`LMW`,src:`/logo_axis/LMW.png`},{name:`Lokesh`,src:`/logo_axis/lokesh.png`},{name:`STM`,src:`/logo_axis/STM.png`},{name:`Tsugami`,src:`/logo_axis/tsugami.png`},{name:`PHILLIPS`,src:`/logo_axis/PHILLIPS.png`}];function k(){h.useEffect(()=>{let e=document.title;document.title=`Axis Engineering Solutions | CNC Rotary Tables India – Detron Distributor`;let t=(e,t,n)=>{let r=document.querySelector(e);if(!r){r=document.createElement(`meta`);let[e,n]=t.split(`=`);r.setAttribute(e,n.replace(/"/g,``)),document.head.appendChild(r)}return r.setAttribute(`content`,n),r};return t(`meta[name="description"]`,`name=description`,`AXIS ENGINEERING SOLUTIONS – India's trusted supplier of CNC rotary tables, 4th axis and 5th axis CNC rotary table systems from Detron (Taiwan). We deliver direct drive rotary tables, custom CNC fixtures, and complete CNC workholding solutions with expert integration support across India.`),t(`meta[name="keywords"]`,`name=keywords`,`CNC Rotary Tables India, CNC rotary table, 4th axis CNC rotary table, 5th axis CNC rotary table, CNC rotary table supplier India, CNC rotary table solutions, CNC rotary table integration, custom CNC fixtures, CNC workholding solutions, direct drive rotary table, Detron rotary table India`),()=>{document.title=e}},[]);let e=h.useRef(null),t=h.useRef(null),n=h.useRef(null),r=h.useRef(null),i=h.useRef(null),a=h.useRef(null),o=h.useRef(null),l=h.useRef(null),s=h.useRef(null),d=h.useRef(null),u=e=>{e&&e.preventDefault(),d.current?.scrollIntoView({behavior:`smooth`})},[f,g]=h.useState({scale:1,x:50,y:50}),[_,v]=h.useState({scale:1,x:50,y:50});h.useEffect(()=>{window.location.hash||window.scrollTo(0,0);let e=p.context(()=>{p.fromTo(`.hero-fade-in`,{y:30,opacity:0},{y:0,opacity:1,duration:1.2,ease:`power3.out`,stagger:.2}),p.fromTo(`.slide-card`,{y:60,opacity:0,scale:.95},{y:0,opacity:1,scale:1,duration:1.2,ease:`power4.out`,stagger:.25,scrollTrigger:{trigger:d.current,start:`top 85%`,toggleActions:`play none none none`}}),p.utils.toArray(`.section-box`).forEach(e=>{p.fromTo(e,{y:80,opacity:0,scale:.98},{y:0,opacity:1,scale:1,duration:1.2,ease:`power3.out`,scrollTrigger:{trigger:e,start:`top 88%`,toggleActions:`play none none none`}})}),p.fromTo(n.current,{x:-100,opacity:0},{x:0,opacity:1,duration:1.2,ease:`power3.out`,scrollTrigger:{trigger:t.current,start:`top 85%`,toggleActions:`play none none none`}}),p.fromTo(r.current,{x:100,opacity:0},{x:0,opacity:1,duration:1.2,ease:`power3.out`,scrollTrigger:{trigger:t.current,start:`top 85%`,toggleActions:`play none none none`}}),i.current&&p.fromTo(i.current,{yPercent:-15},{yPercent:15,ease:`none`,scrollTrigger:{trigger:t.current,start:`top bottom`,end:`bottom top`,scrub:!0}}),p.fromTo(`.supply-card`,{y:60,opacity:0,scale:.96},{y:0,opacity:1,scale:1,duration:.8,stagger:.1,ease:`power3.out`,scrollTrigger:{trigger:a.current,start:`top 80%`,toggleActions:`play none none none`}}),p.fromTo(`.specialty-item`,{y:40,opacity:0,scale:.96},{y:0,opacity:1,scale:1,duration:.8,stagger:.08,ease:`power2.out`,scrollTrigger:{trigger:o.current,start:`top 80%`,toggleActions:`play none none none`}}),p.fromTo(`.choose-card`,{y:60,opacity:0,scale:.96},{y:0,opacity:1,scale:1,duration:.8,stagger:.12,ease:`power3.out`,scrollTrigger:{trigger:l.current,start:`top 80%`,toggleActions:`play none none none`}}),p.fromTo(`.stat-val`,{scale:.8,opacity:0},{scale:1,opacity:1,duration:1,stagger:.2,ease:`power2.out`,scrollTrigger:{trigger:s.current,start:`top 90%`,toggleActions:`play none none none`}})}),c=requestAnimationFrame(()=>{m.refresh()});return()=>{cancelAnimationFrame(c),e.revert()}},[]);let b=(e,t)=>{let n=e.currentTarget.getBoundingClientRect();t({scale:1.15,x:(e.clientX-n.left)/n.width*100,y:(e.clientY-n.top)/n.height*100})},x=e=>{e({scale:1,x:50,y:50})};return y.jsxs(`div`,{style:A.container,children:[y.jsx(`style`,{children:`
          .cta {
            display: inline-flex;
            align-items: center;
            padding: 11px 33px;
            text-decoration: none;
            font-size: 14px;
            font-weight: 800;
            color: white;
            background: #E30613;
            transition: 1s;
            box-shadow: 6px 6px 0 black;
            transform: skewX(-15deg);
            border: none;
            cursor: pointer;
            width: fit-content;
          }

          .cta:focus {
            outline: none;
          }

          .cta:hover {
            transition: 0.5s;
            box-shadow: 10px 10px 0 black;
            background: #E30613;
          }

          .cta .second {
            transition: 0.5s;
            margin-right: 0px;
            display: inline-flex;
            align-items: center;
          }

          .cta:hover .second {
            transition: 0.5s;
            margin-right: 25px;
          }

          .cta .span {
            transform: skewX(15deg);
            display: inline-block;
          }

          .cta .second {
            width: 20px;
            margin-left: 15px;
            position: relative;
            display: inline-flex;
            align-items: center;
          }

          .cta .one {
            transition: 0.4s;
            transform: translateX(-60%);
            fill: white;
          }

          .cta .two {
            transition: 0.5s;
            transform: translateX(-30%);
            fill: white;
          }

          .cta .three {
            fill: white;
          }

          .cta:hover .three {
            animation: color_anim 1s infinite 0.2s;
          }

          .cta:hover .one {
            transform: translateX(0%);
            animation: color_anim 1s infinite 0.6s;
          }

          .cta:hover .two {
            transform: translateX(0%);
            animation: color_anim 1s infinite 0.4s;
          }

          .slide-card:hover .cta {
            transition: 0.5s;
            box-shadow: 10px 10px 0 black;
            background: #E30613;
          }

          .slide-card:hover .cta .second {
            transition: 0.5s;
            margin-right: 25px;
          }

          .slide-card:hover .cta .three {
            animation: color_anim 1s infinite 0.2s;
          }

          .slide-card:hover .cta .one {
            transform: translateX(0%);
            animation: color_anim 1s infinite 0.6s;
          }

          .slide-card:hover .cta .two {
            transform: translateX(0%);
            animation: color_anim 1s infinite 0.4s;
          }

          @keyframes color_anim {
            0% {
              fill: white;
            }

            50% {
              fill: #000000;
            }

            100% {
              fill: white;
            }
          }

          /* Dark/Outline CTA button styling */
          .cta-dark {
            display: inline-flex;
            align-items: center;
            padding: 11px 33px;
            text-decoration: none;
            font-size: 14px;
            font-weight: 800;
            color: white;
            background: #000000;
            transition: 1s;
            box-shadow: 6px 6px 0 white;
            transform: skewX(-15deg);
            border: 2px solid white;
            cursor: pointer;
            width: fit-content;
          }

          .cta-dark:focus {
            outline: none;
          }

          .cta-dark:hover {
            transition: 0.5s;
            box-shadow: 10px 10px 0 #E30613;
            background: #000000;
          }

          .cta-dark .second {
            transition: 0.5s;
            margin-right: 0px;
            display: inline-flex;
            align-items: center;
          }

          .cta-dark:hover .second {
            transition: 0.5s;
            margin-right: 25px;
          }

          .cta-dark .span {
            transform: skewX(15deg);
            display: inline-block;
          }

          .cta-dark .second {
            width: 20px;
            margin-left: 15px;
            position: relative;
            display: inline-flex;
            align-items: center;
          }

          .cta-dark .one {
            transition: 0.4s;
            transform: translateX(-60%);
            fill: white;
          }

          .cta-dark .two {
            transition: 0.5s;
            transform: translateX(-30%);
            fill: white;
          }

          .cta-dark .three {
            fill: white;
          }

          .cta-dark:hover .three {
            animation: color_anim_dark 1s infinite 0.2s;
          }

          .cta-dark:hover .one {
            transform: translateX(0%);
            animation: color_anim_dark 1s infinite 0.6s;
          }

          .cta-dark:hover .two {
            transform: translateX(0%);
            animation: color_anim_dark 1s infinite 0.4s;
          }

          /* Red/White Accent Service CTA button styling */
          .cta-service {
            display: inline-flex;
            align-items: center;
            padding: 11px 28px;
            text-decoration: none;
            font-size: 14px;
            font-weight: 800;
            color: #ffffff;
            background: #E30613;
            transition: 0.5s;
            box-shadow: 6px 6px 0 #ffffff;
            transform: skewX(-15deg);
            border: 2px solid #ffffff;
            cursor: pointer;
            width: fit-content;
          }

          .cta-service:focus {
            outline: none;
          }

          .cta-service:hover {
            transition: 0.5s;
            box-shadow: 10px 10px 0 #000000;
            background: #b5040f;
          }

          .cta-service .span {
            transform: skewX(15deg);
            display: inline-block;
          }

          .cta-service .second {
            width: 20px;
            margin-left: 15px;
            position: relative;
            display: inline-flex;
            align-items: center;
            transition: 0.5s;
          }

          .cta-service:hover .second {
            margin-right: 25px;
          }

          .cta-service .one, .cta-service .two, .cta-service .three {
            fill: #ffffff;
          }

          /* Clean Elevation Hover Transition for Cards (No Red Cover Fill) */
          .supply-card, .choose-card, .specialty-item {
            position: relative !important;
            overflow: hidden !important;
            background-color: #f8fafc !important;
            border: 2px solid #e2e8f0 !important;
            transition: border-color 0.3s cubic-bezier(0.16, 1, 0.3, 1), 
                        box-shadow 0.3s cubic-bezier(0.16, 1, 0.3, 1), 
                        transform 0.3s cubic-bezier(0.16, 1, 0.3, 1) !important;
            z-index: 1 !important;
          }

          /* Default text & static accent colors for Supply Cards */
          .supply-card .supplyCardNum {
            color: #E30613 !important;
          }
          .supply-card h4 {
            color: #0f172a !important;
          }
          .supply-card p {
            color: #475569 !important;
          }
          .supply-card span {
            color: #E30613 !important;
          }

          /* Hover state for Supply Cards */
          .supply-card:hover {
            border-color: #cbd5e1 !important;
            transform: translateY(-6px) !important;
            box-shadow: 0 16px 36px rgba(15, 23, 42, 0.1) !important;
          }

          /* Default text & static accent colors for Specialties items */
          .specialty-item span {
            color: #1e293b !important;
          }
          .specialty-item svg {
            stroke: #E30613 !important;
          }

          /* Hover state for Specialties items */
          .specialty-item:hover {
            border-color: #cbd5e1 !important;
            transform: translateY(-4px) !important;
            box-shadow: 0 12px 28px rgba(15, 23, 42, 0.08) !important;
          }

          /* Default text & static top-border colors for Choose Cards */
          .choose-card {
            border-top: 4px solid #E30613 !important;
          }
          .choose-card h4 {
            color: #0f172a !important;
          }
          .choose-card p {
            color: #475569 !important;
          }

          /* Hover state for Choose Cards */
          .choose-card:hover {
            border-color: #cbd5e1 !important;
            border-top-color: #E30613 !important;
            transform: translateY(-6px) !important;
            box-shadow: 0 16px 36px rgba(15, 23, 42, 0.1) !important;
          }
          
          /* Connecting Line */
          .choose-grid-line, .specialty-grid-line {
            transition: background-color 0.3s ease;
          }

          /* Continuous Sliding Marquee from Left to Right */
          @keyframes slideLogosLeftToRight {
            0% {
              transform: translateX(-50%);
            }
            100% {
              transform: translateX(0%);
            }
          }
          .partner-logo-marquee-track {
            display: flex;
            width: max-content;
            align-items: center;
            gap: 28px;
            animation: slideLogosLeftToRight 35s linear infinite;
          }
          .partner-logo-marquee-track:hover {
            animation-play-state: paused;
          }
          .partner-logo-box {
            background: #ffffff;
            border: 1.5px solid #e2e8f0;
            border-radius: 10px;
            height: 78px;
            min-width: 170px;
            padding: 10px 24px;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 4px 14px rgba(0, 0, 0, 0.03);
            transition: all 0.3s ease;
            flex-shrink: 0;
          }
          .partner-logo-box:hover {
            transform: translateY(-4px);
            border-color: #cbd5e1;
            box-shadow: 0 10px 24px rgba(15, 23, 42, 0.08);
          }
          .partner-logo-img {
            max-height: 48px;
            max-width: 130px;
            width: auto;
            height: auto;
            object-fit: contain;
            transition: transform 0.3s ease;
          }
          .partner-logo-box:hover .partner-logo-img {
            transform: scale(1.08);
          }

          /* Horizontal Practice Cards */
          .practice-horizontal-card {
            background-color: #ffffff;
            border: 2px solid #e2e8f0;
            border-top: 4px solid #E30613;
            border-radius: 8px;
            padding: 28px 22px;
            text-align: left;
            display: flex;
            flex-direction: column;
            gap: 14px;
            position: relative;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.02);
            box-sizing: border-box;
            transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
          }
          .practice-horizontal-card:hover {
            transform: translateY(-6px);
            border-color: #cbd5e1;
            border-top-color: #E30613;
            box-shadow: 0 16px 36px rgba(15, 23, 42, 0.1);
          }
          @media (max-width: 768px) {
            .stats-divider {
              display: none !important;
            }
          }
        `}),y.jsx(E,{activePage:`home`,scrollToProducts:u}),y.jsxs(`div`,{ref:e,style:A.pinnedHeroWrapper,children:[y.jsx(`video`,{src:`/videos/detron_home_page_animation01.mp4`,autoPlay:!0,loop:!0,muted:!0,playsInline:!0,style:A.heroVideo}),y.jsx(`div`,{style:A.heroVideoOverlay}),y.jsxs(`div`,{style:A.heroTextOverlay,children:[y.jsx(`span`,{style:A.heroBadge,className:`hero-fade-in`,children:`INDIA'S TRUSTED PARTNER FOR CNC ROTARY TABLE SOLUTIONS`}),y.jsxs(`h1`,{style:A.heroTitle,className:`hero-fade-in`,children:[`One point solution for rotary table & `,y.jsx(`br`,{}),y.jsx(`span`,{style:A.heroRedHighlight,children:`rotary tilting table`})]}),y.jsxs(`p`,{style:A.heroDescription,className:`hero-fade-in`,children:[`From 4th axis and 5th axis CNC rotary tables to direct drive systems and custom workholding fixtures — every `,y.jsx(S,{children:`Detron`}),` product we deliver is engineered for precision, tested under load, and backed by expert integration support across India.`]}),y.jsxs(`div`,{style:A.heroButtonContainer,className:`hero-fade-in`,children:[y.jsxs(c,{to:`/contact`,className:`cta`,children:[y.jsx(`span`,{className:`span`,children:`REQUEST A QUOTE`}),y.jsx(`span`,{className:`second`,children:y.jsxs(`svg`,{width:`20px`,height:`10px`,viewBox:`0 0 22 10`,fill:`none`,children:[y.jsx(`path`,{d:`M2 1 L5 5 L2 9 H5 L8 5 L5 1 Z`,className:`one`}),y.jsx(`path`,{d:`M8 1 L11 5 L8 9 H11 L14 5 L11 1 Z`,className:`two`}),y.jsx(`path`,{d:`M14 1 L17 5 L14 9 H17 L20 5 L17 1 Z`,className:`three`})]})})]}),y.jsxs(c,{to:`/services`,className:`cta-service`,children:[y.jsx(`span`,{className:`span`,children:`SERVICE & GALLERY`}),y.jsx(`span`,{className:`second`,children:y.jsxs(`svg`,{width:`20px`,height:`10px`,viewBox:`0 0 22 10`,fill:`none`,children:[y.jsx(`path`,{d:`M2 1 L5 5 L2 9 H5 L8 5 L5 1 Z`,className:`one`}),y.jsx(`path`,{d:`M8 1 L11 5 L8 9 H11 L14 5 L11 1 Z`,className:`two`}),y.jsx(`path`,{d:`M14 1 L17 5 L14 9 H17 L20 5 L17 1 Z`,className:`three`})]})})]}),y.jsxs(c,{to:`/contact`,className:`cta-dark`,children:[y.jsx(`span`,{className:`span`,children:`TALK TO OUR ENGINEERS`}),y.jsx(`span`,{className:`second`,children:y.jsxs(`svg`,{width:`20px`,height:`10px`,viewBox:`0 0 22 10`,fill:`none`,children:[y.jsx(`path`,{d:`M2 1 L5 5 L2 9 H5 L8 5 L5 1 Z`,className:`one`}),y.jsx(`path`,{d:`M8 1 L11 5 L8 9 H11 L14 5 L11 1 Z`,className:`two`}),y.jsx(`path`,{d:`M14 1 L17 5 L14 9 H17 L20 5 L17 1 Z`,className:`three`})]})})]})]})]})]}),y.jsx(`div`,{style:A.scrollWrapperClip,children:y.jsxs(`section`,{id:`home-highlights`,ref:d,style:{...A.categorySection,scrollMarginTop:`110px`},children:[y.jsxs(c,{to:`/products/detron`,className:`slide-card`,style:{...A.categoryCard,textDecoration:`none`},onMouseMove:e=>b(e,g),onMouseLeave:()=>x(g),children:[y.jsx(`div`,{style:A.imageWrapper,children:y.jsx(`img`,{src:`/images/detron.jpeg`,alt:`Detron Technology CNC Rotary Table`,loading:`lazy`,decoding:`async`,style:{...A.zoomableImage,transform:`scale(${f.scale})`,transformOrigin:`${f.x}% ${f.y}%`}})}),y.jsxs(`div`,{style:A.cardContentOverlay,children:[y.jsxs(`div`,{children:[y.jsx(`span`,{style:{...A.cardTag,color:`#e2e8f0`},children:y.jsx(S,{children:`DETRON DEALER`})}),y.jsx(`h2`,{style:A.cardTitle,children:y.jsx(S,{children:`Detron`})}),y.jsx(`p`,{style:A.cardText,children:`Ultra-rigid 4th and 5th axis CNC rotary tables engineered in Taiwan for one job: hold tight tolerances at high load, shift after shift, without drifting.`})]}),y.jsxs(`span`,{className:`cta`,style:{marginTop:`24px`,width:`fit-content`},children:[y.jsx(`span`,{className:`span`,children:`DISCOVER DETRON RANGE`}),y.jsx(`span`,{className:`second`,children:y.jsxs(`svg`,{width:`20px`,height:`10px`,viewBox:`0 0 20 10`,children:[y.jsx(`path`,{d:`M2 1 L5 5 L2 9 H5 L8 5 L5 1 Z`,className:`one`}),y.jsx(`path`,{d:`M8 1 L11 5 L8 9 H11 L14 5 L11 1 Z`,className:`two`}),y.jsx(`path`,{d:`M14 1 L17 5 L14 9 H17 L20 5 L17 1 Z`,className:`three`})]})})]})]})]}),y.jsxs(c,{to:`/products/fixtures`,className:`slide-card`,style:{...A.categoryCard,textDecoration:`none`},onMouseMove:e=>b(e,v),onMouseLeave:()=>x(v),children:[y.jsx(`div`,{style:A.imageWrapper,children:y.jsx(`img`,{src:`/images/products_fixture/fixturecoverpic.jpg`,alt:`Axis Engineering Custom Workholding Fixture`,loading:`lazy`,decoding:`async`,style:{...A.zoomableImage,transform:`scale(${_.scale})`,transformOrigin:`${_.x}% ${_.y}%`}})}),y.jsxs(`div`,{style:A.cardContentOverlay,children:[y.jsxs(`div`,{children:[y.jsx(`span`,{style:A.cardTag,children:`BESPOKE DESIGN`}),y.jsx(`h2`,{style:A.cardTitle,children:`Custom Fixtures`}),y.jsx(`p`,{style:A.cardText,children:`No two components clamp the same way. We design workholding fixtures around your part's geometry — not the other way around — so cycle time and accuracy both go up.`})]}),y.jsxs(`span`,{className:`cta`,style:{marginTop:`24px`,width:`fit-content`},children:[y.jsx(`span`,{className:`span`,children:`EXPLORE FIXTURE SOLUTIONS`}),y.jsx(`span`,{className:`second`,children:y.jsxs(`svg`,{width:`20px`,height:`10px`,viewBox:`0 0 20 10`,children:[y.jsx(`path`,{d:`M2 1 L5 5 L2 9 H5 L8 5 L5 1 Z`,className:`one`}),y.jsx(`path`,{d:`M8 1 L11 5 L8 9 H11 L14 5 L11 1 Z`,className:`two`}),y.jsx(`path`,{d:`M14 1 L17 5 L14 9 H17 L20 5 L17 1 Z`,className:`three`})]})})]})]})]})]})}),y.jsx(`div`,{style:A.aboutWrapperClip,children:y.jsxs(`section`,{id:`home-about`,ref:t,style:{...A.aboutSectionBordered,scrollMarginTop:`110px`},className:`section-box`,children:[y.jsx(`div`,{ref:i,style:A.aboutBgWrapper,children:y.jsx(`img`,{src:`/logo_axis/axis_industry image.jpg`,alt:`Industry Background`,loading:`lazy`,decoding:`async`,style:A.aboutBgImage})}),y.jsxs(`div`,{style:A.aboutFlexRow,children:[y.jsxs(`div`,{ref:n,style:A.aboutTextCol,children:[y.jsx(`span`,{style:A.panelBadge,children:`COMPANY PROFILE`}),y.jsx(`h2`,{style:A.aboutTitle,children:`About Us`}),y.jsx(`h3`,{style:A.aboutSubheading,children:`Welcome to AXIS ENGINEERING SOLUTIONS`}),y.jsx(`div`,{style:A.aboutMissionBox,children:y.jsxs(`p`,{style:A.aboutMissionText,children:[y.jsx(`strong`,{children:`Our mission has stayed simple since day one:`}),` deliver cutting-edge technology at a fair price, backed by world-class service. Every product we recommend is chosen because it's the right fit for your application — not just the one we have on the shelf.`]})}),y.jsxs(`p`,{style:A.aboutDescription,children:[`We are proud to be the sole Indian distributor for `,y.jsx(S,{children:`Detron`}),` Machinery Co. Ltd., Taiwan — the world's leading manufacturer of CNC rotary tables. `,y.jsx(S,{children:`Detron`}),` products are engineered in-house under strict quality control, ensuring every component meets the precision and reliability our customers expect.`]}),y.jsx(`div`,{style:{marginTop:`24px`},children:y.jsxs(c,{to:`/about`,className:`cta`,children:[y.jsx(`span`,{className:`span`,children:`READ MORE`}),y.jsx(`span`,{className:`second`,children:y.jsxs(`svg`,{width:`20px`,height:`10px`,viewBox:`0 0 22 10`,fill:`none`,children:[y.jsx(`path`,{d:`M2 1 L5 5 L2 9 H5 L8 5 L5 1 Z`,className:`one`}),y.jsx(`path`,{d:`M8 1 L11 5 L8 9 H11 L14 5 L11 1 Z`,className:`two`}),y.jsx(`path`,{d:`M14 1 L17 5 L14 9 H17 L20 5 L17 1 Z`,className:`three`})]})})]})})]}),y.jsxs(`div`,{ref:r,style:A.aboutImageCol,children:[y.jsx(`img`,{src:`/logo_axis/axis_industry image.jpg`,alt:`Axis Engineering CNC Machine`,loading:`lazy`,decoding:`async`,style:A.aboutImageWithBorder}),y.jsx(`p`,{style:A.aboutRightDescription,children:`Since 2014, we've focused on providing fast-moving solutions to meet urgent delivery demands. Our team of electrical, electronics, mechatronics, and mechanical engineers works together to solve real integration challenges — not just move boxes.`})]})]})]})}),y.jsx(`div`,{style:A.sectionWrapperClip,children:y.jsxs(`section`,{id:`home-supply`,ref:a,style:{...A.sectionBoxCard,scrollMarginTop:`110px`},className:`section-box`,children:[y.jsxs(`div`,{style:A.sectionHeader,children:[y.jsx(`span`,{style:A.panelBadge,children:`OUR SOLUTIONS`}),y.jsx(`div`,{style:A.badgeLineCentered}),y.jsx(`h2`,{style:A.sectionTitle,children:`One-Point Solution for Automation & Integration`}),y.jsxs(`p`,{style:A.sectionSubtext,children:[`Based in Ayanambakkam, Chennai, AXIS ENGINEERING SOLUTIONS is the Authorized `,y.jsx(S,{children:`Detron`}),` Dealer (Taiwan) across India.`]})]}),y.jsx(`div`,{style:A.supplyGrid,children:[{num:`01`,title:`4th Axis Rotary Tables`,desc:`High-precision single and multi-spindle tables for VMCs, horizontal centers, and 5-axis machines.`,link:`/products/detron/4-axis`,img:`/images/products_detron/4th_axis.jpg`,icon:y.jsxs(`svg`,{width:`32`,height:`32`,viewBox:`0 0 24 24`,fill:`none`,stroke:`#E30613`,strokeWidth:`2`,children:[y.jsx(`circle`,{cx:`12`,cy:`12`,r:`9`}),y.jsx(`path`,{d:`M12 3v18M3 12h18`}),y.jsx(`circle`,{cx:`12`,cy:`12`,r:`2`,fill:`#E30613`,fillOpacity:`0.1`})]})},{num:`02`,title:`RCX Series (Roller Gear Cam)`,desc:`Backlash roller gear cam 4th axis tables delivering rapid 83.3 RPM indexing and wear-free precision.`,link:`/products/detron/rcx-series`,img:`/images/products_detron/4th_axis.jpg`,icon:y.jsxs(`svg`,{width:`32`,height:`32`,viewBox:`0 0 24 24`,fill:`none`,stroke:`#E30613`,strokeWidth:`2`,children:[y.jsx(`circle`,{cx:`12`,cy:`12`,r:`10`}),y.jsx(`polyline`,{points:`12 6 12 12 16 14`})]})},{num:`03`,title:`5th Axis Tilting Rotary Tables`,desc:`Simultaneous 5-axis capability with high clamping torque for complex aerospace and medical components.`,link:`/products/detron/5-axis`,img:`/images/products_detron/5th_axis.jpg`,icon:y.jsxs(`svg`,{width:`32`,height:`32`,viewBox:`0 0 24 24`,fill:`none`,stroke:`#E30613`,strokeWidth:`2`,children:[y.jsx(`circle`,{cx:`12`,cy:`12`,r:`9`}),y.jsx(`path`,{d:`M7 17l10-10M17 17L7 7`})]})},{num:`04`,title:`RCF Series (Roller Cam 5-Axis)`,desc:`Backlash roller gear cam tilting tables with rear-motor configuration for compact envelopes.`,link:`/products/detron/rcf-series`,img:`/images/products_detron/5th_axis.jpg`,icon:y.jsxs(`svg`,{width:`32`,height:`32`,viewBox:`0 0 24 24`,fill:`none`,stroke:`#E30613`,strokeWidth:`2`,children:[y.jsx(`circle`,{cx:`12`,cy:`12`,r:`10`}),y.jsx(`path`,{d:`M12 2a10 10 0 0 1 10 10M12 12l5 5`})]})},{num:`05`,title:`Auto Pallet Changers (APC)`,desc:`180° swing exchange and front-loading pallet changers for high-mix batch automation.`,link:`/products/detron/auto-pallet-changer`,img:`/images/products_detron/Auto-Pallet-changer.jpg`,icon:y.jsxs(`svg`,{width:`32`,height:`32`,viewBox:`0 0 24 24`,fill:`none`,stroke:`#E30613`,strokeWidth:`2`,children:[y.jsx(`rect`,{x:`2`,y:`3`,width:`9`,height:`9`,rx:`1`}),y.jsx(`rect`,{x:`13`,y:`3`,width:`9`,height:`9`,rx:`1`}),y.jsx(`rect`,{x:`2`,y:`14`,width:`9`,height:`9`,rx:`1`}),y.jsx(`rect`,{x:`13`,y:`14`,width:`9`,height:`9`,rx:`1`})]})},{num:`06`,title:`Intelligent Control Systems`,desc:`Standalone indexer controllers, multi-axis drives, and wireless interface modules.`,link:`/products/detron/intelligent-control`,img:`/images/products_detron/Intelligent-control.jpg`,icon:y.jsxs(`svg`,{width:`32`,height:`32`,viewBox:`0 0 24 24`,fill:`none`,stroke:`#E30613`,strokeWidth:`2`,children:[y.jsx(`rect`,{x:`4`,y:`4`,width:`16`,height:`16`,rx:`2`}),y.jsx(`rect`,{x:`9`,y:`9`,width:`6`,height:`6`}),y.jsx(`path`,{d:`M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 15h3M1 9h3M1 15h3`})]})},{num:`07`,title:`Precision Accessories`,desc:`Manual and pneumatic tailstocks, support tables, faceplates, and high-pressure rotary joints.`,link:`/products/detron/accessories`,img:`/images/products_detron/Accessories.jpg`,icon:y.jsxs(`svg`,{width:`32`,height:`32`,viewBox:`0 0 24 24`,fill:`none`,stroke:`#E30613`,strokeWidth:`2`,children:[y.jsx(`path`,{d:`M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83`}),y.jsx(`circle`,{cx:`12`,cy:`12`,r:`2`,fill:`#E30613`})]})},{num:`08`,title:`Custom Hydraulic Fixturing`,desc:`Engineered hydraulic fixture plates, tombstone fixtures, and leak-proof rotary oil distributors.`,link:`/products/fixtures`,img:`/images/products_fixture/fixturecoverpic.jpg`,icon:y.jsx(`svg`,{width:`32`,height:`32`,viewBox:`0 0 24 24`,fill:`none`,stroke:`#E30613`,strokeWidth:`2`,children:y.jsx(`path`,{d:`M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z`})})}].map((e,t)=>y.jsxs(c,{to:e.link,style:A.supplyCard,className:`supply-card`,children:[y.jsxs(`div`,{style:A.supplyCardContent,children:[y.jsx(`div`,{style:A.supplyIconBox,className:`supply-icon-circle`,children:e.icon}),y.jsx(`h4`,{style:A.supplyCardTitle,children:e.title}),y.jsx(`p`,{style:A.supplyCardDesc,children:e.desc}),y.jsx(`span`,{style:A.supplyCardLink,children:`EXPLORE RANGE →`})]}),y.jsx(`div`,{style:A.supplyCardImage,className:`supply-card-img-box`,children:y.jsx(`img`,{src:e.img,alt:e.title,loading:`lazy`,decoding:`async`,style:A.supplyCardImg,onError:e=>{e.target.src=`/images/detron.jpeg`}})})]},t))}),y.jsxs(`div`,{style:A.supplyBottomBox,children:[y.jsx(`p`,{style:A.supplyBottomText,children:`We handle the full picture — supply, integration, and application support — so you get total control over your automation, not just a component.`}),y.jsx(c,{to:`/products/detron/all`,style:A.btnRedPrimary,children:`VIEW ALL PRODUCTS →`})]})]})}),y.jsx(`div`,{style:A.sectionWrapperClip,children:y.jsxs(`section`,{id:`home-specialties`,ref:o,style:{...A.sectionBoxCard,scrollMarginTop:`110px`},className:`section-box`,children:[y.jsxs(`div`,{style:A.sectionHeader,children:[y.jsx(`span`,{style:A.panelBadge,children:`OUR STRENGTH`}),y.jsx(`div`,{style:A.badgeLineCentered}),y.jsx(`h2`,{style:A.sectionTitle,children:`What We Bring to Every Project`}),y.jsx(`p`,{style:A.sectionSubtext,children:`Our engineering capabilities span beyond standard solutions, providing end-to-end manufacturing with deep technical value.`})]}),y.jsxs(`div`,{style:A.specialtiesGrid,children:[y.jsx(`div`,{className:`specialty-grid-line line-1`,style:{...A.specialtyGridLine,top:`28%`}}),y.jsx(`div`,{className:`specialty-grid-line line-2`,style:{...A.specialtyGridLine,top:`72%`}}),[{text:`4th & 5th Axis CNC Interfacing`,icon:y.jsxs(`svg`,{width:`20`,height:`20`,viewBox:`0 0 24 24`,fill:`none`,stroke:`#E30613`,strokeWidth:`2.5`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[y.jsx(`circle`,{cx:`12`,cy:`12`,r:`9`}),y.jsx(`path`,{d:`M12 3v18M3 12h18`}),y.jsx(`circle`,{cx:`12`,cy:`12`,r:`2`,fill:`#E30613`})]})},{text:`Fanuc, Mitsubishi, Siemens & Heidenhain Integration`,icon:y.jsxs(`svg`,{width:`20`,height:`20`,viewBox:`0 0 24 24`,fill:`none`,stroke:`#E30613`,strokeWidth:`2.5`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[y.jsx(`rect`,{x:`4`,y:`4`,width:`16`,height:`16`,rx:`2`}),y.jsx(`path`,{d:`M9 9h6v6H9z`})]})},{text:`Direct Drive (DDR) Integration`,icon:y.jsxs(`svg`,{width:`20`,height:`20`,viewBox:`0 0 24 24`,fill:`none`,stroke:`#E30613`,strokeWidth:`2.5`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[y.jsx(`circle`,{cx:`12`,cy:`12`,r:`9`}),y.jsx(`circle`,{cx:`12`,cy:`12`,r:`3`}),y.jsx(`path`,{d:`M12 3v3M12 18v3M3 12h3M18 12h3`})]})},{text:`Hydraulic Fixture & Rotary Systems`,icon:y.jsxs(`svg`,{width:`20`,height:`20`,viewBox:`0 0 24 24`,fill:`none`,stroke:`#E30613`,strokeWidth:`2.5`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[y.jsx(`path`,{d:`M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z`}),y.jsx(`path`,{d:`m9 12 2 2 4-4`})]})},{text:`Jig Control Logic & Safety Interlocks`,icon:y.jsxs(`svg`,{width:`20`,height:`20`,viewBox:`0 0 24 24`,fill:`none`,stroke:`#E30613`,strokeWidth:`2.5`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[y.jsx(`rect`,{x:`3`,y:`11`,width:`18`,height:`11`,rx:`2`,ry:`2`}),y.jsx(`path`,{d:`M7 11V7a5 5 0 0 1 10 0v4`})]})},{text:`Servo Tuning & Cable Management`,icon:y.jsx(`svg`,{width:`20`,height:`20`,viewBox:`0 0 24 24`,fill:`none`,stroke:`#E30613`,strokeWidth:`2.5`,strokeLinecap:`round`,strokeLinejoin:`round`,children:y.jsx(`path`,{d:`M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z`})})}].map((e,t)=>y.jsxs(`div`,{style:A.specialtyItem,className:`specialty-item`,children:[y.jsx(`div`,{style:A.specialtyIconWrapper,className:`specialtyIconWrapper`,children:e.icon}),y.jsx(`span`,{style:A.specialtyText,children:e.text})]},t))]})]})}),y.jsx(`div`,{style:A.sectionWrapperClip,children:y.jsxs(`section`,{id:`home-advantage`,ref:l,style:{...A.sectionBoxCard,scrollMarginTop:`110px`},className:`section-box`,children:[y.jsx(`video`,{src:`/videos/detron_home_page_animation03.mp4`,autoPlay:!0,loop:!0,muted:!0,playsInline:!0,preload:`metadata`,style:{position:`absolute`,top:0,left:0,width:`100%`,height:`100%`,objectFit:`cover`,opacity:.75,zIndex:0,pointerEvents:`none`}}),y.jsxs(`div`,{style:{...A.sectionHeader,position:`relative`,zIndex:1},children:[y.jsxs(`div`,{style:A.badgeContainerCentered,children:[y.jsx(`div`,{style:A.badgeLineHorizontal}),y.jsx(`span`,{style:A.panelBadge,children:`THE AXIS ADVANTAGE`}),y.jsx(`div`,{style:A.badgeLineHorizontal})]}),y.jsx(`h2`,{style:A.sectionTitle,children:`Why Manufacturers Choose Axis`}),y.jsx(`div`,{style:A.badgeLineCentered}),y.jsx(`p`,{style:A.sectionSubtext,children:`We combine ready inventory, engineering expertise, and trusted partnerships to deliver real value to your machining operations.`})]}),y.jsxs(`div`,{style:A.chooseGrid,children:[y.jsx(`div`,{className:`choose-grid-line`,style:A.chooseGridLine}),[{title:`Stock on Hand, Not on Paper`,desc:`Fast-moving Detron models ready for immediate delivery, minimizing your lead times.`,icon:y.jsxs(`svg`,{width:`22`,height:`22`,viewBox:`0 0 24 24`,fill:`none`,stroke:`#E30613`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[y.jsx(`path`,{d:`M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z`}),y.jsx(`polyline`,{points:`3.27 6.96 12 12.01 20.73 6.96`}),y.jsx(`line`,{x1:`12`,y1:`22.08`,x2:`12`,y2:`12`})]})},{title:`Turnkey Integration`,desc:`Interfacing, controls, and safety logic—we don't just drop off a box, we make it run.`,icon:y.jsxs(`svg`,{width:`22`,height:`22`,viewBox:`0 0 24 24`,fill:`none`,stroke:`#E30613`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[y.jsx(`rect`,{x:`4`,y:`4`,width:`16`,height:`16`,rx:`2`,ry:`2`}),y.jsx(`rect`,{x:`9`,y:`9`,width:`6`,height:`6`}),y.jsx(`path`,{d:`M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 15h3M1 9h3M1 15h3`})]})},{title:`A Decade of Proof`,desc:`Trusted by STM, BFW, Hurco, LMW, AMS, and Phillips since 2014 across thousands of machines.`,icon:y.jsxs(`svg`,{width:`22`,height:`22`,viewBox:`0 0 24 24`,fill:`none`,stroke:`#E30613`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[y.jsx(`path`,{d:`M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z`}),y.jsx(`path`,{d:`m9 11 2 2 4-4`})]})},{title:`Senior Engineering Attention`,desc:`A focused 11–50 person team that understands your machining application inside-out.`,icon:y.jsxs(`svg`,{width:`22`,height:`22`,viewBox:`0 0 24 24`,fill:`none`,stroke:`#E30613`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[y.jsx(`path`,{d:`M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2`}),y.jsx(`circle`,{cx:`9`,cy:`7`,r:`4`}),y.jsx(`path`,{d:`M23 21v-2a4 4 0 0 0-3-3.87`}),y.jsx(`path`,{d:`M16 3.13a4 4 0 0 1 0 7.75`})]})}].map((e,t)=>y.jsxs(`div`,{style:A.chooseCard,className:`choose-card`,children:[y.jsx(`div`,{style:A.chooseIconCircle,className:`choose-icon-circle`,children:e.icon}),y.jsx(`h4`,{style:A.chooseCardTitle,children:e.title}),y.jsx(`p`,{style:A.chooseCardText,children:y.jsx(S,{children:e.desc})})]},t))]})]})}),y.jsx(`div`,{style:A.sectionWrapperClip,children:y.jsxs(`section`,{id:`home-quality`,style:{...A.sectionBoxCard,scrollMarginTop:`110px`},className:`section-box`,children:[y.jsxs(`div`,{style:A.sectionHeader,children:[y.jsxs(`div`,{style:A.badgeContainerCentered,children:[y.jsx(`div`,{style:A.badgeLineHorizontal}),y.jsx(`span`,{style:A.panelBadge,children:`QUALITY STANDARDS`}),y.jsx(`div`,{style:A.badgeLineHorizontal})]}),y.jsx(`h2`,{style:A.sectionTitle,children:`We Follow Best Practices`}),y.jsx(`div`,{style:A.badgeLineCentered}),y.jsx(`p`,{style:A.sectionSubtext,children:`Rigorous design protocols, standard compliance, and continuous manufacturing excellence embedded across every engineering solution.`})]}),y.jsx(`div`,{style:A.horizontalPracticesGrid,children:[{title:`Latest Designs`,desc:`Using advanced engineering CAD standards.`,icon:y.jsxs(`svg`,{width:`24`,height:`24`,viewBox:`0 0 24 24`,fill:`none`,stroke:`#E30613`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[y.jsx(`path`,{d:`M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z`}),y.jsx(`polyline`,{points:`3.27 6.96 12 12.01 20.73 6.96`}),y.jsx(`line`,{x1:`12`,y1:`22.08`,x2:`12`,y2:`12`})]})},{title:`Modern Technology`,desc:`Precision CNC hardware and electrical control design.`,icon:y.jsxs(`svg`,{width:`24`,height:`24`,viewBox:`0 0 24 24`,fill:`none`,stroke:`#E30613`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[y.jsx(`rect`,{x:`4`,y:`4`,width:`16`,height:`16`,rx:`2`,ry:`2`}),y.jsx(`rect`,{x:`9`,y:`9`,width:`6`,height:`6`}),y.jsx(`line`,{x1:`9`,y1:`1`,x2:`9`,y2:`4`}),y.jsx(`line`,{x1:`15`,y1:`1`,x2:`15`,y2:`4`}),y.jsx(`line`,{x1:`9`,y1:`20`,x2:`9`,y2:`23`}),y.jsx(`line`,{x1:`15`,y1:`20`,x2:`15`,y2:`23`}),y.jsx(`line`,{x1:`20`,y1:`9`,x2:`23`,y2:`9`}),y.jsx(`line`,{x1:`20`,y1:`15`,x2:`23`,y2:`15`}),y.jsx(`line`,{x1:`1`,y1:`9`,x2:`4`,y2:`9`}),y.jsx(`line`,{x1:`1`,y1:`15`,x2:`4`,y2:`15`})]})},{title:`Projects Delivered On Time`,desc:`Rigorous milestone scheduling and delivery support.`,icon:y.jsxs(`svg`,{width:`24`,height:`24`,viewBox:`0 0 24 24`,fill:`none`,stroke:`#E30613`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[y.jsx(`rect`,{x:`3`,y:`4`,width:`18`,height:`18`,rx:`2`,ry:`2`}),y.jsx(`line`,{x1:`16`,y1:`2`,x2:`16`,y2:`6`}),y.jsx(`line`,{x1:`8`,y1:`2`,x2:`8`,y2:`6`}),y.jsx(`line`,{x1:`3`,y1:`10`,x2:`21`,y2:`10`}),y.jsx(`polyline`,{points:`8 14 10 16 16 11`})]})},{title:`Improved Machine Processes`,desc:`Engineered to increase machining efficiency and tool life.`,icon:y.jsxs(`svg`,{width:`24`,height:`24`,viewBox:`0 0 24 24`,fill:`none`,stroke:`#E30613`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[y.jsx(`line`,{x1:`18`,y1:`20`,x2:`18`,y2:`10`}),y.jsx(`line`,{x1:`12`,y1:`20`,x2:`12`,y2:`4`}),y.jsx(`line`,{x1:`6`,y1:`20`,x2:`6`,y2:`14`}),y.jsx(`polyline`,{points:`12 4 18 10 18 4`}),y.jsx(`path`,{d:`M4 20h16`})]})}].map((e,t)=>y.jsxs(`div`,{className:`practice-horizontal-card`,children:[y.jsx(`div`,{style:A.practiceIconCircleBig,className:`practice-icon-circle-big`,children:e.icon}),y.jsx(`h4`,{style:A.practiceHorizontalTitle,children:e.title}),y.jsx(`p`,{style:A.practiceHorizontalDesc,children:e.desc})]},t))})]})}),y.jsx(`div`,{style:A.sectionWrapperClip,children:y.jsxs(`section`,{id:`home-partners`,style:{...A.sectionBoxCard,scrollMarginTop:`110px`},className:`section-box`,children:[y.jsxs(`div`,{style:A.sectionHeader,children:[y.jsxs(`div`,{style:A.badgeContainerCentered,children:[y.jsx(`div`,{style:A.badgeLineHorizontal}),y.jsx(`span`,{style:A.panelBadge,children:`INDUSTRY PARTNERSHIPS`}),y.jsx(`div`,{style:A.badgeLineHorizontal})]}),y.jsx(`h2`,{style:A.sectionTitle,children:`Trusted by India's Leading Machine Tool Builders`}),y.jsx(`div`,{style:A.badgeLineCentered}),y.jsx(`p`,{style:A.sectionSubtext,children:`Collaborating with India’s foremost machine tool manufacturers, OEMs, and automated production leaders.`})]}),y.jsx(`div`,{style:A.marqueeContainer,children:y.jsx(`div`,{className:`partner-logo-marquee-track`,children:[...O,...O].map((e,t)=>y.jsx(`div`,{className:`partner-logo-box`,children:y.jsx(`img`,{src:e.src,alt:e.name,loading:`lazy`,decoding:`async`,className:`partner-logo-img`})},t))})})]})}),y.jsx(`div`,{style:A.sectionWrapperClip,children:y.jsx(`section`,{ref:s,style:A.statsSectionBordered,className:`section-box`,children:y.jsxs(`div`,{style:A.statsGrid,children:[y.jsxs(`div`,{style:A.statCard,children:[y.jsx(`span`,{style:A.statVal,className:`stat-val`,children:`2014`}),y.jsx(`span`,{style:A.statLabel,children:`Founded`})]}),y.jsx(`div`,{className:`stats-divider`,style:A.statsDivider}),y.jsxs(`div`,{style:A.statCard,children:[y.jsx(`span`,{style:A.statVal,className:`stat-val`,children:`82`}),y.jsx(`span`,{style:A.statLabel,children:`Rotary Table Models`})]}),y.jsx(`div`,{className:`stats-divider`,style:A.statsDivider}),y.jsxs(`div`,{style:A.statCard,children:[y.jsx(`span`,{style:A.statVal,className:`stat-val`,children:`Ø125–800mm`}),y.jsx(`span`,{style:A.statLabel,children:`Table Range`})]}),y.jsx(`div`,{className:`stats-divider`,style:A.statsDivider}),y.jsxs(`div`,{style:A.statCard,children:[y.jsx(`span`,{style:A.statVal,className:`stat-val`,children:`10+ Years`}),y.jsx(`span`,{style:A.statLabel,children:`In Business`})]})]})})}),y.jsx(`div`,{style:A.sectionWrapperClip,children:y.jsx(`section`,{style:A.sectionBoxCard,className:`section-box`,children:y.jsxs(`div`,{style:A.closingCtaContent,children:[y.jsx(`h2`,{style:A.closingCtaTitle,children:`Have a Machine That Needs to Work Harder?`}),y.jsxs(`p`,{style:A.closingCtaDesc,children:[`Tell us what you're building, what you're machining, or what's slowing down your line — we'll tell you honestly whether a stock `,y.jsx(S,{children:`Detron`}),` table fits, or whether it's a custom fixture job.`]}),y.jsxs(`div`,{style:A.closingButtonContainer,children:[y.jsxs(c,{to:`/contact`,className:`cta`,children:[y.jsx(`span`,{className:`span`,children:`Request a Quote`}),y.jsx(`span`,{className:`second`,children:y.jsxs(`svg`,{width:`20px`,height:`10px`,viewBox:`0 0 22 10`,fill:`none`,children:[y.jsx(`path`,{d:`M2 1 L5 5 L2 9 H5 L8 5 L5 1 Z`,className:`one`}),y.jsx(`path`,{d:`M8 1 L11 5 L8 9 H11 L14 5 L11 1 Z`,className:`two`}),y.jsx(`path`,{d:`M14 1 L17 5 L14 9 H17 L20 5 L17 1 Z`,className:`three`})]})})]}),y.jsxs(c,{to:`/contact`,className:`cta-dark`,children:[y.jsx(`span`,{className:`span`,children:`Talk to Our Engineers`}),y.jsx(`span`,{className:`second`,children:y.jsxs(`svg`,{width:`20px`,height:`10px`,viewBox:`0 0 22 10`,fill:`none`,children:[y.jsx(`path`,{d:`M2 1 L5 5 L2 9 H5 L8 5 L5 1 Z`,className:`one`}),y.jsx(`path`,{d:`M8 1 L11 5 L8 9 H11 L14 5 L11 1 Z`,className:`two`}),y.jsx(`path`,{d:`M14 1 L17 5 L14 9 H17 L20 5 L17 1 Z`,className:`three`})]})})]})]})]})})}),y.jsx(w,{})]})}var A={container:{position:`relative`,width:`100%`,fontFamily:`var(--font-sans, 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif)`,backgroundColor:`transparent`,color:`#0f172a`,margin:0,padding:0},pinnedHeroWrapper:{position:`relative`,height:`100vh`,width:`100%`,overflow:`hidden`,display:`flex`,alignItems:`center`,justifyContent:`center`,backgroundColor:`#000000`},heroVideo:{position:`absolute`,top:0,left:0,width:`100%`,height:`100%`,objectFit:`cover`,pointerEvents:`none`,zIndex:0},heroVideoOverlay:{position:`absolute`,inset:0,background:`linear-gradient(180deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.45) 50%, rgba(0,0,0,0.85) 100%)`,zIndex:1},heroTextOverlay:{position:`relative`,zIndex:10,maxWidth:`1180px`,width:`100%`,boxSizing:`border-box`,textAlign:`center`,padding:`20px`,marginTop:`60px`,textShadow:`0 2px 10px rgba(0,0,0,0.9)`},heroBadge:{fontSize:`13.5px`,fontWeight:`900`,letterSpacing:`2px`,color:`#E30613`,backgroundColor:`rgba(0, 0, 0, 0.85)`,padding:`10px 22px`,borderLeft:`4px solid #E30613`,borderRadius:`3px`,display:`inline-block`,marginBottom:`20px`,boxShadow:`0 4px 20px rgba(0, 0, 0, 0.5)`},heroTitle:{fontSize:`46px`,fontWeight:`900`,color:`#ffffff`,margin:`10px 0 20px 0`,lineHeight:`1.25`,letterSpacing:`-0.5px`},heroRedHighlight:{color:`#E30613`},heroDescription:{fontSize:`16px`,color:`#cbd5e1`,lineHeight:`1.7`,maxWidth:`750px`,margin:`0 auto 32px auto`},heroButtonContainer:{display:`flex`,gap:`16px`,justifyContent:`center`},btnRedPrimary:{backgroundColor:`#E30613`,color:`#ffffff`,padding:`14px 32px`,border:`none`,borderRadius:`4px`,cursor:`pointer`,textDecoration:`none`,fontWeight:`800`,fontSize:`12px`,letterSpacing:`1px`,boxShadow:`0 4px 14px rgba(227, 6, 19, 0.4)`,transition:`background-color 0.2s, transform 0.2s`,display:`inline-block`},btnOutline:{backgroundColor:`rgba(0, 0, 0, 0.6)`,color:`#ffffff`,padding:`14px 32px`,borderRadius:`4px`,fontWeight:`800`,fontSize:`12px`,letterSpacing:`1px`,border:`2px solid #ffffff`,cursor:`pointer`,textDecoration:`none`,transition:`background-color 0.2s, border-color 0.2s`,display:`inline-block`},scrollWrapperClip:{width:`100%`,overflowX:`hidden`},categorySection:{position:`relative`,zIndex:20,display:`grid`,gridTemplateColumns:`repeat(auto-fit, minmax(400px, 1fr))`,gap:`32px`,padding:`80px 48px`,backgroundColor:`#f8fafc`},categoryCard:{position:`relative`,borderRadius:`8px`,borderTop:`4px solid #E30613`,boxShadow:`0 20px 40px rgba(0, 0, 0, 0.15)`,overflow:`hidden`,minHeight:`420px`,display:`flex`,flexDirection:`column`,cursor:`pointer`},imageWrapper:{position:`absolute`,inset:0,zIndex:0,overflow:`hidden`,backgroundColor:`#000000`},zoomableImage:{width:`100%`,height:`100%`,objectFit:`cover`,transition:`transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)`},cardContentOverlay:{position:`relative`,zIndex:10,flexGrow:1,background:`linear-gradient(135deg, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.3) 60%, rgba(0,0,0,0.8) 100%)`,padding:`40px`,display:`flex`,flexDirection:`column`,justifyContent:`space-between`,textAlign:`left`},cardTag:{fontSize:`11px`,fontWeight:`900`,color:`#E30613`,letterSpacing:`1.5px`,textShadow:`0 1px 4px rgba(0,0,0,0.9)`},cardTitle:{fontSize:`28px`,fontWeight:`900`,color:`#ffffff`,margin:`12px 0 16px 0`,textShadow:`0 2px 8px rgba(0,0,0,0.9)`},cardText:{fontSize:`14.5px`,color:`#cbd5e1`,lineHeight:`1.65`,textShadow:`0 1px 5px rgba(0,0,0,0.9)`},cardRedButton:{backgroundColor:`#E30613`,color:`#ffffff`,padding:`12px 24px`,borderRadius:`4px`,fontWeight:`800`,fontSize:`12px`,letterSpacing:`1px`,boxShadow:`0 4px 14px rgba(227, 6, 19, 0.4)`,display:`inline-block`,marginTop:`24px`,width:`fit-content`,transition:`background-color 0.2s, transform 0.2s, box-shadow 0.2s`},aboutWrapperClip:{width:`100%`,overflowX:`hidden`,backgroundColor:`transparent`,padding:`80px 24px`,boxSizing:`border-box`},sectionWrapperClip:{width:`100%`,overflowX:`hidden`,backgroundColor:`transparent`,padding:`40px 24px`,boxSizing:`border-box`},sectionBoxCard:{position:`relative`,zIndex:20,display:`flex`,flexDirection:`column`,gap:`48px`,padding:`60px`,backgroundColor:`#ffffff`,maxWidth:`1300px`,margin:`0 auto`,borderRadius:`12px`,border:`3px solid #cbd5e1`,boxShadow:`0 20px 50px rgba(0, 0, 0, 0.08)`,overflow:`hidden`},sideBySideWrapper:{maxWidth:`1300px`,margin:`0 auto`,display:`flex`,flexDirection:`row`,flexWrap:`wrap`,alignItems:`stretch`,gap:`32px`,boxSizing:`border-box`},leftCard:{flex:`1 1 550px`,position:`relative`,zIndex:20,display:`flex`,flexDirection:`column`,gap:`28px`,padding:`48px`,backgroundColor:`#ffffff`,borderRadius:`12px`,border:`3px solid #cbd5e1`,boxShadow:`0 20px 50px rgba(0, 0, 0, 0.08)`,boxSizing:`border-box`},rightCard:{flex:`1 1 450px`,position:`relative`,zIndex:20,display:`flex`,flexDirection:`column`,justifyContent:`center`,padding:`48px`,backgroundColor:`#ffffff`,borderRadius:`12px`,border:`3px solid #cbd5e1`,boxShadow:`0 20px 50px rgba(0, 0, 0, 0.08)`,boxSizing:`border-box`},sectionHeaderLeft:{maxWidth:`100%`,margin:`0 0 12px 0`,textAlign:`left`},sectionTitleLeft:{fontSize:`32px`,fontWeight:`900`,color:`#0f172a`,margin:`0 0 16px 0`,letterSpacing:`-0.5px`},verticalPracticesGrid:{display:`flex`,flexDirection:`column`,gap:`24px`,width:`100%`},panelBadgeLine:{width:`40px`,height:`3px`,backgroundColor:`#E30613`,marginTop:`4px`,marginBottom:`16px`},practiceFlexItem:{display:`flex`,alignItems:`center`,gap:`20px`,textAlign:`left`},practiceIconCircle:{width:`48px`,height:`48px`,borderRadius:`50%`,backgroundColor:`#f8fafc`,border:`1px solid #e2e8f0`,display:`flex`,alignItems:`center`,justifyContent:`center`,flexShrink:0,boxShadow:`0 4px 6px -1px rgba(0, 0, 0, 0.05)`},practiceTextWrapper:{display:`flex`,flexDirection:`column`,gap:`4px`},practiceDivider:{height:`1px`,backgroundColor:`#f1f5f9`,margin:`12px 0 12px 48px`,width:`calc(100% - 48px)`},rightCardDivider:{width:`60px`,height:`4px`,backgroundColor:`#E30613`,margin:`0 auto 32px auto`},logoLayout:{display:`flex`,flexDirection:`column`,gap:`48px`,marginTop:`48px`,alignItems:`center`,width:`100%`},logoRow:{display:`flex`,justifyContent:`center`,alignItems:`center`,gap:`36px`,flexWrap:`wrap`,width:`100%`},logoImg:{height:`42px`,width:`auto`,maxWidth:`140px`,objectFit:`contain`},logoDivider:{width:`1px`,height:`32px`,backgroundColor:`#cbd5e1`},aboutSectionBordered:{position:`relative`,zIndex:20,padding:`60px`,backgroundColor:`#ffffff`,maxWidth:`1300px`,margin:`0 auto`,borderRadius:`12px`,border:`3px solid #cbd5e1`,boxShadow:`0 20px 50px rgba(0, 0, 0, 0.08)`,overflow:`hidden`,boxSizing:`border-box`},statsSectionBordered:{position:`relative`,zIndex:20,padding:`48px`,backgroundColor:`#E30613`,maxWidth:`1300px`,margin:`0 auto`,borderRadius:`12px`,border:`1px solid #E30613`,boxShadow:`0 20px 50px rgba(227, 6, 19, 0.18)`,overflow:`hidden`,boxSizing:`border-box`},aboutTextCol:{flex:`1 1 500px`,maxWidth:`580px`,minWidth:`300px`,color:`#0f172a`,display:`flex`,flexDirection:`column`,justifyContent:`center`,textAlign:`left`,boxSizing:`border-box`},aboutTitle:{fontSize:`36px`,fontWeight:`900`,color:`#0f172a`,margin:`10px 0 6px 0`,letterSpacing:`-0.5px`},aboutSubheading:{fontSize:`20px`,fontWeight:`700`,color:`#475569`,marginBottom:`24px`},aboutMissionBox:{borderLeft:`4px solid #E30613`,paddingLeft:`20px`,marginBottom:`24px`,backgroundColor:`#f8fafc`,padding:`16px 20px`,borderRadius:`0 8px 8px 0`},aboutMissionText:{fontSize:`15px`,lineHeight:`1.6`,color:`#1e293b`,margin:0},aboutParagraph:{fontSize:`14.5px`,lineHeight:`1.7`,color:`#334155`,marginBottom:`18px`},aboutImageCol:{flex:`1 1 580px`,maxWidth:`600px`,minWidth:`320px`,position:`relative`,display:`flex`,flexDirection:`column`,alignItems:`center`,justifyContent:`center`,boxSizing:`border-box`},aboutImageCompositeWrapper:{position:`relative`,width:`100%`,display:`flex`,alignItems:`flex-end`,justifyContent:`center`},aboutImage:{width:`100%`,height:`auto`,borderRadius:`12px`,boxShadow:`0 15px 35px rgba(0, 0, 0, 0.15)`,display:`block`,border:`1px solid #e2e8f0`},aboutWorkerOverImage:{position:`absolute`,right:`-60px`,bottom:`-80px`,height:`105%`,maxHeight:`420px`,zIndex:3,pointerEvents:`none`,display:`flex`,alignItems:`flex-end`,justifyContent:`flex-end`},aboutWorkerImage:{height:`100%`,width:`auto`,objectFit:`contain`,display:`block`,filter:`drop-shadow(-8px 12px 20px rgba(0,0,0,0.25))`},aboutBgWrapper:{position:`absolute`,top:0,left:0,width:`100%`,height:`100%`,zIndex:0,pointerEvents:`none`},aboutBgImage:{width:`100%`,height:`100%`,objectFit:`cover`,opacity:.05},aboutLogoRow:{display:`flex`,alignItems:`center`,marginBottom:`20px`},aboutLogoTitle:{fontSize:`24px`,fontWeight:`900`,letterSpacing:`2px`,lineHeight:`1.2`},aboutLogoAxis:{color:`#E30613`},aboutLogoRest:{color:`#0f172a`},aboutDescription:{fontSize:`15px`,lineHeight:`1.8`,color:`#475569`,marginBottom:`28px`},aboutFlexRow:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`60px`,width:`100%`,position:`relative`,zIndex:1},aboutImageWithBorder:{width:`100%`,maxWidth:`580px`,height:`auto`,borderRadius:`8px`,boxShadow:`0 15px 35px rgba(0, 0, 0, 0.1)`,display:`block`,border:`8px solid #cbd5e1`,boxSizing:`border-box`},aboutRightDescription:{fontSize:`14.5px`,lineHeight:`1.7`,color:`#475569`,marginTop:`24px`,textAlign:`left`,width:`100%`,maxWidth:`580px`},supplySection:{backgroundColor:`transparent`,padding:`0`,textAlign:`center`},sectionHeader:{maxWidth:`800px`,margin:`0 auto 12px auto`,textAlign:`center`},panelBadge:{fontSize:`11px`,color:`#E30613`,fontWeight:`900`,letterSpacing:`2px`,display:`inline-block`,marginBottom:`12px`},sectionTitle:{fontSize:`36px`,fontWeight:`900`,color:`#0f172a`,margin:`0 0 16px 0`,letterSpacing:`-0.5px`},sectionSubtext:{fontSize:`15px`,color:`#1e293b`,fontWeight:`600`,lineHeight:`1.6`},supplyGrid:{display:`grid`,gridTemplateColumns:`repeat(auto-fit, minmax(350px, 1fr))`,gap:`24px`,width:`100%`},supplyCard:{backgroundColor:`#ffffff`,border:`2px solid #e2e8f0`,borderRadius:`8px`,padding:`24px`,textAlign:`left`,textDecoration:`none`,display:`flex`,flexDirection:`row`,alignItems:`center`,justifyContent:`space-between`,gap:`16px`,minHeight:`220px`,boxSizing:`border-box`,boxShadow:`0 4px 20px rgba(0, 0, 0, 0.02)`,transition:`transform 0.2s, box-shadow 0.2s`},badgeLineCentered:{width:`40px`,height:`3px`,backgroundColor:`#E30613`,margin:`4px auto 16px auto`},supplyCardContent:{display:`flex`,flexDirection:`column`,gap:`8px`,flex:`1 1 60%`},supplyCardImage:{flex:`0 0 110px`,width:`110px`,height:`110px`,display:`flex`,alignItems:`center`,justifyContent:`center`,overflow:`hidden`,borderRadius:`8px`,backgroundColor:`#ffffff`,border:`1px solid #e2e8f0`,padding:`6px`,boxSizing:`border-box`,boxShadow:`0 2px 8px rgba(0, 0, 0, 0.05)`},supplyCardImg:{width:`100%`,height:`100%`,objectFit:`contain`},supplyIconBox:{width:`44px`,height:`44px`,borderRadius:`50%`,backgroundColor:`#f8fafc`,border:`1px solid #e2e8f0`,display:`flex`,alignItems:`center`,justifyContent:`center`,marginBottom:`4px`,flexShrink:0,boxShadow:`0 4px 6px -1px rgba(0, 0, 0, 0.05)`},supplyCardTitle:{fontSize:`17px`,fontWeight:`800`,color:`#0f172a`,margin:0},supplyCardDesc:{fontSize:`13px`,color:`#475569`,lineHeight:`1.5`,margin:0},supplyCardLink:{fontSize:`12px`,fontWeight:`800`,color:`#E30613`,display:`block`,marginTop:`4px`},supplyBottomBox:{marginTop:`24px`,textAlign:`center`},supplyBottomText:{fontSize:`15px`,color:`#475569`,marginBottom:`24px`,fontWeight:`600`},specialtiesSection:{backgroundColor:`transparent`,padding:`0`},specialtiesGrid:{display:`grid`,gridTemplateColumns:`repeat(auto-fit, minmax(350px, 1fr))`,gap:`20px`,width:`100%`,position:`relative`,zIndex:1},specialtyGridLine:{position:`absolute`,left:`5%`,width:`90%`,height:`2px`,backgroundColor:`rgba(227, 6, 19, 0.2)`,zIndex:0,transition:`background-color 0.4s cubic-bezier(0.16, 1, 0.3, 1), transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)`,pointerEvents:`none`},specialtyItem:{backgroundColor:`#ffffff`,border:`2px solid #e2e8f0`,borderRadius:`6px`,padding:`20px 24px`,display:`flex`,alignItems:`center`,gap:`20px`,textAlign:`left`,boxShadow:`0 4px 20px rgba(0, 0, 0, 0.02)`,zIndex:2},specialtyIconWrapper:{display:`flex`,alignItems:`center`,justifyContent:`center`,width:`48px`,height:`48px`,backgroundColor:`#f8fafc`,border:`1px solid #e2e8f0`,borderRadius:`50%`,flexShrink:0},specialtyText:{fontSize:`14.5px`,fontWeight:`750`,color:`#0f172a`},chooseSection:{backgroundColor:`transparent`,padding:`0`},chooseGrid:{display:`grid`,gridTemplateColumns:`repeat(auto-fit, minmax(260px, 1fr))`,gap:`24px`,width:`100%`,position:`relative`,zIndex:1},chooseGridLine:{position:`absolute`,top:`84px`,left:`8%`,width:`84%`,height:`2px`,backgroundColor:`rgba(227, 6, 19, 0.2)`,zIndex:0,transition:`background-color 0.4s cubic-bezier(0.16, 1, 0.3, 1), transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)`,pointerEvents:`none`},chooseCard:{backgroundColor:`#ffffff`,border:`2px solid #e2e8f0`,borderTop:`4px solid #E30613`,borderRadius:`6px`,padding:`32px 24px`,textAlign:`left`,display:`flex`,flexDirection:`column`,gap:`16px`,position:`relative`,boxShadow:`0 4px 20px rgba(0, 0, 0, 0.02)`,boxSizing:`border-box`,zIndex:2},chooseIconCircle:{width:`48px`,height:`48px`,borderRadius:`50%`,backgroundColor:`#f8fafc`,border:`1px solid #e2e8f0`,display:`flex`,alignItems:`center`,justifyContent:`center`,marginBottom:`8px`,flexShrink:0,boxShadow:`0 4px 6px -1px rgba(0, 0, 0, 0.05)`,zIndex:2},chooseCardTitle:{fontSize:`18px`,fontWeight:`850`,color:`#0f172a`,margin:0},chooseCardText:{fontSize:`13.5px`,color:`#475569`,lineHeight:`1.6`,margin:0},badgeContainerCentered:{display:`flex`,alignItems:`center`,justifyContent:`center`,gap:`12px`,marginBottom:`12px`},badgeLineHorizontal:{width:`30px`,height:`2px`,backgroundColor:`#E30613`},practicesSection:{backgroundColor:`transparent`,padding:`0`},practicesGrid:{display:`grid`,gridTemplateColumns:`repeat(auto-fit, minmax(240px, 1fr))`,gap:`32px`,width:`100%`},horizontalPracticesGrid:{display:`grid`,gridTemplateColumns:`repeat(auto-fit, minmax(230px, 1fr))`,gap:`24px`,width:`100%`},practiceIconCircleBig:{width:`52px`,height:`52px`,borderRadius:`50%`,backgroundColor:`#f8fafc`,border:`1.5px solid #e2e8f0`,display:`flex`,alignItems:`center`,justifyContent:`center`,marginBottom:`4px`,flexShrink:0,boxShadow:`0 4px 6px -1px rgba(0, 0, 0, 0.05)`,transition:`all 0.3s ease`},practiceHorizontalTitle:{fontSize:`17px`,fontWeight:`800`,color:`#0f172a`,margin:0,transition:`color 0.3s ease`},practiceHorizontalDesc:{fontSize:`13.5px`,color:`#475569`,lineHeight:`1.6`,margin:0,transition:`color 0.3s ease`},practiceItem:{textAlign:`left`,position:`relative`,paddingLeft:`24px`},practicePoint:{position:`absolute`,left:0,top:`8px`,width:`8px`,height:`8px`,borderRadius:`50%`,backgroundColor:`#E30613`},practiceTitle:{fontSize:`18px`,fontWeight:`800`,color:`#0f172a`,margin:`0 0 8px 0`},practiceDesc:{fontSize:`13px`,color:`#475569`,lineHeight:`1.5`,margin:0},trustedBySection:{backgroundColor:`transparent`,padding:`0`},trustedByContainer:{width:`100%`,textAlign:`center`},trustedByTitle:{fontSize:`14.5px`,fontWeight:`900`,color:`#64748b`,letterSpacing:`2.5px`,textTransform:`uppercase`,marginBottom:`36px`},marqueeContainer:{width:`100%`,overflow:`hidden`,padding:`16px 0`,position:`relative`,maskImage:`linear-gradient(to right, transparent, black 10%, black 90%, transparent)`,WebkitMaskImage:`linear-gradient(to right, transparent, black 10%, black 90%, transparent)`},marqueeWrapper:{display:`flex`,justifyContent:`center`,alignItems:`center`,flexWrap:`wrap`,gap:`28px`},marqueeItem:{fontSize:`24px`,fontWeight:`900`,color:`#475569`,letterSpacing:`1px`},marqueeDot:{fontSize:`24px`,fontWeight:`900`,color:`#E30613`},statsBar:{backgroundColor:`#E30613`,padding:`0`,color:`#ffffff`},statsGrid:{display:`flex`,justifyContent:`space-around`,alignItems:`center`,width:`100%`,flexWrap:`wrap`,gap:`24px`},statCard:{display:`flex`,flexDirection:`column`,alignItems:`center`,minWidth:`150px`},statVal:{fontSize:`36px`,fontWeight:`900`,letterSpacing:`-0.5px`},statLabel:{fontSize:`11px`,fontWeight:`800`,textTransform:`uppercase`,letterSpacing:`1px`,marginTop:`6px`,color:`rgba(255, 255, 255, 0.85)`},statsDivider:{width:`1px`,height:`40px`,backgroundColor:`rgba(255, 255, 255, 0.25)`},closingCta:{backgroundColor:`transparent`,padding:`0`,textAlign:`center`},closingCtaContent:{width:`100%`,margin:`0 auto`},closingCtaTitle:{fontSize:`36px`,fontWeight:`900`,color:`#0f172a`,marginBottom:`16px`,letterSpacing:`-0.5px`},closingCtaDesc:{fontSize:`15.5px`,color:`#475569`,lineHeight:`1.75`,marginBottom:`32px`},closingButtonContainer:{display:`flex`,gap:`16px`,justifyContent:`center`,flexWrap:`wrap`}};function j({onComplete:e}){let[t,n]=h.useState(!0),[r,i]=h.useState(!1),a=h.useRef(null),o=h.useCallback(()=>{i(!0),setTimeout(()=>{n(!1),e&&e()},350)},[e]),l=()=>{a.current&&(a.current.playbackRate=1.75)};return h.useEffect(()=>{a.current&&(a.current.playbackRate=1.75,a.current.play().catch(()=>{}));let e=setTimeout(()=>{o()},5e3);return()=>{clearTimeout(e)}},[o]),t?y.jsxs(`div`,{onClick:o,style:{...te.overlay,opacity:+!r,pointerEvents:r?`none`:`all`},children:[y.jsx(`style`,{children:`
        .intro-video-player {
          width: 100vw;
          height: 100vh;
          object-fit: cover;
          display: block;
        }
        .intro-skip-btn {
          position: absolute;
          top: 24px;
          right: 28px;
          background: rgba(0, 0, 0, 0.55);
          color: #ffffff;
          border: 1px solid rgba(255, 255, 255, 0.35);
          border-radius: 20px;
          padding: 8px 18px;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 1.5px;
          cursor: pointer;
          backdrop-filter: blur(8px);
          transition: all 0.25s ease;
          z-index: 10;
        }
        .intro-skip-btn:hover {
          background: #E30613;
          border-color: #E30613;
          color: #ffffff;
          box-shadow: 0 0 15px rgba(227, 6, 19, 0.6);
        }
      `}),y.jsx(`button`,{className:`intro-skip-btn`,onClick:e=>{e.stopPropagation(),o()},children:`SKIP INTRO >`}),y.jsx(`video`,{ref:a,src:`/videos/intro/VID01.mp4`,className:`intro-video-player`,autoPlay:!0,muted:!0,playsInline:!0,onLoadedMetadata:l,onPlay:l,onEnded:o,onError:o})]}):null}var te={overlay:{position:`fixed`,top:0,left:0,right:0,bottom:0,width:`100vw`,height:`100vh`,backgroundColor:`#000000`,display:`flex`,alignItems:`center`,justifyContent:`center`,zIndex:0x7fffffff,transition:`opacity 0.35s cubic-bezier(0.25, 1, 0.5, 1)`,overflow:`hidden`,cursor:`pointer`}},M=e(t()),N=({name:e,size:t=14,color:n=`currentColor`,style:r={}})=>{let i={search:y.jsxs(y.Fragment,{children:[y.jsx(`circle`,{cx:`11`,cy:`11`,r:`8`}),y.jsx(`line`,{x1:`21`,y1:`21`,x2:`16.65`,y2:`16.65`})]}),location:y.jsxs(y.Fragment,{children:[y.jsx(`path`,{d:`M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z`}),y.jsx(`circle`,{cx:`12`,cy:`10`,r:`3`})]}),phone:y.jsx(`path`,{d:`M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.15 12 19.79 19.79 0 0 1 1.07 3.38 2 2 0 0 1 3.05 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.09 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21 16.92z`}),clock:y.jsxs(y.Fragment,{children:[y.jsx(`circle`,{cx:`12`,cy:`12`,r:`10`}),y.jsx(`polyline`,{points:`12 6 12 12 16 14`})]}),chat:y.jsx(y.Fragment,{children:y.jsx(`path`,{d:`M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z`})}),back:y.jsxs(y.Fragment,{children:[y.jsx(`line`,{x1:`19`,y1:`12`,x2:`5`,y2:`12`}),y.jsx(`polyline`,{points:`12 19 5 12 12 5`})]}),menu:y.jsxs(y.Fragment,{children:[y.jsx(`line`,{x1:`3`,y1:`12`,x2:`21`,y2:`12`}),y.jsx(`line`,{x1:`3`,y1:`6`,x2:`21`,y2:`6`}),y.jsx(`line`,{x1:`3`,y1:`18`,x2:`21`,y2:`18`})]}),mail:y.jsxs(y.Fragment,{children:[y.jsx(`path`,{d:`M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z`}),y.jsx(`polyline`,{points:`22,6 12,13 2,6`})]}),map:y.jsxs(y.Fragment,{children:[y.jsx(`polygon`,{points:`3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21`}),y.jsx(`line`,{x1:`9`,y1:`3`,x2:`9`,y2:`18`}),y.jsx(`line`,{x1:`15`,y1:`6`,x2:`15`,y2:`21`})]}),tool:y.jsx(`path`,{d:`M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z`}),plug:y.jsxs(y.Fragment,{children:[y.jsx(`path`,{d:`M18 6L6 18`}),y.jsx(`path`,{d:`M7 17l-5 5`}),y.jsx(`path`,{d:`M17 7l5-5`}),y.jsx(`rect`,{x:`10`,y:`3`,width:`4`,height:`6`,rx:`1`}),y.jsx(`rect`,{x:`10`,y:`15`,width:`4`,height:`6`,rx:`1`})]}),users:y.jsxs(y.Fragment,{children:[y.jsx(`path`,{d:`M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2`}),y.jsx(`circle`,{cx:`9`,cy:`7`,r:`4`}),y.jsx(`path`,{d:`M23 21v-2a4 4 0 0 0-3-3.87`}),y.jsx(`path`,{d:`M16 3.13a4 4 0 0 1 0 7.75`})]}),filetext:y.jsxs(y.Fragment,{children:[y.jsx(`path`,{d:`M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z`}),y.jsx(`polyline`,{points:`14 2 14 8 20 8`}),y.jsx(`line`,{x1:`16`,y1:`13`,x2:`8`,y2:`13`}),y.jsx(`line`,{x1:`16`,y1:`17`,x2:`8`,y2:`17`}),y.jsx(`polyline`,{points:`10 9 9 9 8 9`})]}),settings:y.jsxs(y.Fragment,{children:[y.jsx(`circle`,{cx:`12`,cy:`12`,r:`3`}),y.jsx(`path`,{d:`M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z`})]}),check:y.jsx(y.Fragment,{children:y.jsx(`polyline`,{points:`20 6 9 17 4 12`})}),send:y.jsxs(y.Fragment,{children:[y.jsx(`line`,{x1:`22`,y1:`2`,x2:`11`,y2:`13`}),y.jsx(`polygon`,{points:`22 2 15 22 11 13 2 9 22 2`})]}),close:y.jsxs(y.Fragment,{children:[y.jsx(`line`,{x1:`18`,y1:`6`,x2:`6`,y2:`18`}),y.jsx(`line`,{x1:`6`,y1:`6`,x2:`18`,y2:`18`})]}),msgcircle:y.jsx(y.Fragment,{children:y.jsx(`path`,{d:`M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z`})}),external:y.jsxs(y.Fragment,{children:[y.jsx(`path`,{d:`M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6`}),y.jsx(`polyline`,{points:`15 3 21 3 21 9`}),y.jsx(`line`,{x1:`10`,y1:`14`,x2:`21`,y2:`3`})]}),product:y.jsxs(y.Fragment,{children:[y.jsx(`rect`,{x:`2`,y:`3`,width:`20`,height:`14`,rx:`2`,ry:`2`}),y.jsx(`line`,{x1:`8`,y1:`21`,x2:`16`,y2:`21`}),y.jsx(`line`,{x1:`12`,y1:`17`,x2:`12`,y2:`21`})]}),award:y.jsxs(y.Fragment,{children:[y.jsx(`circle`,{cx:`12`,cy:`8`,r:`7`}),y.jsx(`polyline`,{points:`8.21 13.89 7 23 12 20 17 23 15.79 13.88`})]})};return y.jsx(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:t,height:t,viewBox:`0 0 24 24`,fill:`none`,stroke:n,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,style:{display:`inline-block`,verticalAlign:`middle`,flexShrink:0,...r},children:i[e]})},P={browse_products:`search`,location_info:`location`,contact_info:`phone`,hours_info:`clock`,faq_info:`chat`,main_menu:`menu`,contact_form:`mail`,whatsapp_chat:`phone`,view_map:`map`,cat_4axis:`product`,cat_rcx:`product`,cat_5axis:`product`,cat_rcf:`product`,cat_pallet:`product`,cat_special:`product`,cat_fixtures:`tool`,cat_access:`plug`,go_5axis_page:`external`,go_rcf_page:`external`,go_rcx_page:`external`,go_pallet_page:`external`,go_special_page:`external`,go_fixtures_page:`external`,go_accessories_page:`external`,go_service_page:`external`,faq_detron:`users`,faq_quote:`filetext`,faq_service:`settings`};function F(){let e=s(),[t,n]=h.useState(!1),[r,i]=h.useState([]),[a,o]=h.useState(``),[l,c]=h.useState(!1),d=h.useRef(null);h.useEffect(()=>{i([{id:1,sender:`bot`,text:`Welcome to **Axis Engineering Solutions**. I am **Axis**, your dedicated support assistant.

How may I assist you today?`,options:[{label:`Search / Browse Products`,value:`browse_products`},{label:`Office Location & Address`,value:`location_info`},{label:`Contact Information`,value:`contact_info`},{label:`Business Hours`,value:`hours_info`},{label:`FAQs & Support Services`,value:`faq_info`}]}])},[]),h.useEffect(()=>{d.current&&d.current.scrollIntoView({behavior:`smooth`})},[r,t,l]);let u=(t,r)=>{i(e=>[...e,{id:Date.now(),sender:`user`,text:r}]),c(!0),setTimeout(()=>{c(!1);let r={id:Date.now()+1,sender:`bot`};switch(t){case`main_menu`:r.text=`Main Menu — please select a category below or type your query directly.`,r.options=[{label:`Search / Browse Products`,value:`browse_products`},{label:`Office Location & Address`,value:`location_info`},{label:`Contact Information`,value:`contact_info`},{label:`Business Hours`,value:`hours_info`},{label:`FAQs & Support Services`,value:`faq_info`}];break;case`browse_products`:r.text=`Please select a product category to explore, or type a model reference (e.g. GXA-170S, RCX-210H, RCF-210H, Direct Drive) to search our catalogue.`,r.options=[{label:`Rotary Table 4 Axis`,value:`cat_4axis`},{label:`RCX Series (Roller Cam 4th Axis)`,value:`cat_rcx`},{label:`5-Axis Tilting Rotary Tables`,value:`cat_5axis`},{label:`RCF Series (Roller Gear Cam)`,value:`cat_rcf`},{label:`Auto Pallet Changer`,value:`cat_pallet`},{label:`Special Applications`,value:`cat_special`},{label:`Intelligent Control & Accessories`,value:`cat_access`},{label:`Custom Workholding Fixtures`,value:`cat_fixtures`},{label:`Return to Main Menu`,value:`main_menu`}];break;case`cat_4axis`:r.text=`**4-Axis Detron Rotary Tables** — Engineered for high-accuracy CNC indexing. Select a model to view technical specifications:`,r.options=[{label:`GXA-125S  |  Pneumatic 140 N.m`,value:`prod_GXA-125S`},{label:`GXA-170S / GXA-170H  |  300 / 450 N.m`,value:`prod_GXA-170S / GXA-170H`},{label:`GXA-210S / GXA-210H  |  400 / 600 N.m`,value:`prod_GXA-210S / GXA-210H`},{label:`GXA-255S / GXA-255H  |  700 / 1000 N.m`,value:`prod_GXA-255S / GXA-255H`},{label:`GXA-320S / GXA-320H  |  1100 / 1500 N.m`,value:`prod_GXA-320S / GXA-320H`},{label:`DV-170P  |  Direct Drive, 250 RPM`,value:`prod_DV-170P`},{label:`Return to Categories`,value:`browse_products`}];break;case`cat_rcx`:r.text=`**RCX Series 4th Axis Rotary Tables** — Backlash roller gear cam drive mechanism delivering ultra-fast indexing up to 83.3 RPM, heavy cutting rigidity, and wear-free accuracy.`,r.options=[{label:`RCX-170S / RCX-170H  |  Ø170mm Roller Cam`,value:`prod_RCX-170S / RCX-170H`},{label:`RCX-210S / RCX-210H  |  Ø210mm Roller Cam`,value:`prod_RCX-210S / RCX-210H`},{label:`RCX-250ES / RCX-250EH  |  Ø255mm 83.3 RPM`,value:`prod_RCX-250ES / RCX-250EH`},{label:`RCX-255H  |  Hydraulic 1270 N.m`,value:`prod_RCX-255H`},{label:`RCX-320H  |  Hydraulic 1600 N.m`,value:`prod_RCX-320H`},{label:`Browse Full RCX Series Catalogue`,value:`go_rcx_page`},{label:`Return to Categories`,value:`browse_products`}];break;case`cat_5axis`:r.text=`**5-Axis Detron Tilting Rotary Tables** — Designed for simultaneous multi-face and compound-angle machining operations.`,r.options=[{label:`GXA-170S-2W  |  Dual Spindle, 250mm Pitch`,value:`prod_GXA-170S-2W-250`},{label:`Browse Full 5-Axis Catalogue`,value:`go_5axis_page`},{label:`Return to Categories`,value:`browse_products`}];break;case`cat_rcf`:r.text=`**RCF / RFX Series Tilting Rotary Tables** — Backlash roller gear cam drive mechanism delivering exceptional rigidity and high-accuracy indexing for compact machining envelopes.`,r.options=[{label:`RCF-170S / RCF-170H  |  Ø170mm Roller Cam`,value:`prod_RCF-170S / RCF-170H`},{label:`RCF-210S / RCF-210H  |  Ø210mm Roller Cam`,value:`prod_RCF-210S / RCF-210H`},{label:`RCF-255H  |  Ø255mm Hydraulic Cam Tilt`,value:`prod_RCF-255H`},{label:`RCF-320H  |  Ø320mm Hydraulic Cam Tilt`,value:`prod_RCF-320H`},{label:`Browse Full RCF Series Catalogue`,value:`go_rcf_page`},{label:`Return to Categories`,value:`browse_products`}];break;case`cat_pallet`:r.text=`**Auto Pallet Changer Systems** — Detron's automatic pallet changers maximize CNC machine uptime by enabling unattended part loading and continuous production cycles.`,r.options=[{label:`Browse Auto Pallet Changer Catalogue`,value:`go_pallet_page`},{label:`Return to Categories`,value:`browse_products`}];break;case`cat_special`:r.text=`**Special Applications** — Custom-engineered Detron rotary table configurations for non-standard applications including large-bore, high-load, and unique axis-orientation requirements.`,r.options=[{label:`Browse Special Applications Catalogue`,value:`go_special_page`},{label:`Return to Categories`,value:`browse_products`}];break;case`cat_fixtures`:r.text=`**Custom Workholding Fixtures** — Bespoke hydraulic and pneumatic clamping fixtures engineered to your component specifications at our Chennai manufacturing facility.`,r.options=[{label:`View Fixtures Catalogue`,value:`go_fixtures_page`},{label:`Return to Categories`,value:`browse_products`}];break;case`cat_access`:r.text=`**Intelligent Control Systems & Accessories** — Genuine Detron control interfaces, rotary joints, and certified spare parts.`,r.options=[{label:`View Accessories Catalogue`,value:`go_accessories_page`},{label:`Return to Categories`,value:`browse_products`}];break;case`go_5axis_page`:n(!1),e(`/products/detron/5-axis`);return;case`go_rcf_page`:n(!1),e(`/products/detron/rcf-series`);return;case`go_rcx_page`:n(!1),e(`/products/detron/rcx-series`);return;case`go_pallet_page`:n(!1),e(`/products/detron/auto-pallet-changer`);return;case`go_special_page`:n(!1),e(`/products/detron/special-applications`);return;case`go_fixtures_page`:n(!1),e(`/products/fixtures`);return;case`go_accessories_page`:n(!1),e(`/products/detron/accessories`);return;case`go_service_page`:n(!1),e(`/services`);return;case`whatsapp_chat`:window.open(`https://wa.me/919003224117`,`_blank`);return;case`contact_form`:n(!1),e(`/contact`);return;case`view_map`:window.open(`https://maps.app.goo.gl/4hB7DMjNiiiabTDWA`,`_blank`);return;case`location_info`:r.text=`**Principal Office & Design Facility**

Axis Engineering Solutions
No. 78-B, 1st Floor, Geason Housing Colony,
Ayanambakkam, Chennai — 600095,
Tamil Nadu, India.`,r.options=[{label:`Open in Google Maps`,value:`view_map`},{label:`Return to Main Menu`,value:`main_menu`}];break;case`contact_info`:r.text=`**Sales & Technical Support Channels**

Mobile:   +91 90032 24117  |  +91 98849 12280
Tel / Fax:  044 – 4746 8749
Email:    info@axisengineeringsolutions.in
Contact Us:  +91 90032 24117  (wa.me/919003224117)

Our team responds to all technical inquiries within 24 business hours.`,r.options=[{label:`Contact Us Now`,value:`whatsapp_chat`},{label:`Submit an Inquiry Form`,value:`contact_form`},{label:`Return to Main Menu`,value:`main_menu`}];break;case`hours_info`:r.text=`**Business Operating Hours**

Monday – Saturday:   9:00 AM – 6:30 PM (IST)
Sunday:   Closed

For urgent technical support, please contact us via email.`,r.options=[{label:`Return to Main Menu`,value:`main_menu`}];break;case`faq_info`:r.text=`**Frequently Asked Questions** — Please select a topic:`,r.options=[{label:`About our Detron Dealership`,value:`faq_detron`},{label:`Requesting a Price Quotation`,value:`faq_quote`},{label:`Service, Warranty & Installation`,value:`faq_service`},{label:`Return to Main Menu`,value:`main_menu`}];break;case`faq_detron`:r.text=`**Detron Machinery — Authorized Detron Dealer**

Axis Engineering Solutions is the **Authorised Detron Dealer & Distributor of Detron Machinery Co., Ltd. (Taiwan)** — the world's largest professional NC Rotary Table manufacturer.

Detron products are designed by an international R&D team and manufactured entirely in-house under strict quality control standards.`,r.options=[{label:`Browse Detron Product Range`,value:`browse_products`},{label:`Return to FAQs`,value:`faq_info`}];break;case`faq_quote`:r.text=`**Requesting a Technical Quotation**

To receive an accurate price quotation, kindly provide the following details via our inquiry form:

• CNC machine controller interface (e.g. FANUC, Mitsubishi, Siemens)
• Required rotary table diameter & clamping specification
• Application or workpiece details

Quotations are issued within 24 business hours.`,r.options=[{label:`Submit Inquiry Form`,value:`contact_form`},{label:`Return to FAQs`,value:`faq_info`}];break;case`faq_service`:r.text=`**Technical Service & Workshop Gallery**

Our engineering centers provide:

• Spindle rebuilds & dual-lead worm backlash zeroing
• Sub-micron granite plate runout audits (≤ 0.003 mm)
• On-site CNC integration across India
• 100% genuine Detron OEM parts

Explore our workshop documentation gallery showcasing our service operations.`,r.options=[{label:`View Service Gallery`,value:`go_service_page`},{label:`Contact Technical Support`,value:`contact_info`},{label:`Return to FAQs`,value:`faq_info`}];break;default:if(t.startsWith(`prod_`)){let e=t.replace(`prod_`,``),n=p(e);if(n){let e=Object.entries(n.specs||{}).slice(0,6).map(([e,t])=>`${e}: ${t}`).join(`
`);r.text=`**${n.name}**
${n.badge||``}

${n.description}

— Key Technical Specifications —
${e}`,r.options=[{label:`View Full Specification Page`,value:`goto_prod_${n.categoryKey}_${n.name}`},{label:`Return to Categories`,value:`browse_products`}]}else r.text=`The model "${e}" was not located in our catalogue. Please browse the full product range below.`,r.options=[{label:`Browse Products`,value:`browse_products`}]}else if(t.startsWith(`goto_prod_`)){let r=t.replace(`goto_prod_`,``).split(`_`),i=r[0],a=r.slice(1).join(`_`);n(!1),e(`/products/detron/${i}/${a}`);return}}i(e=>[...e,r])},500)},p=e=>{for(let[t,n]of Object.entries(f))if(n.items){for(let r of n.items)if(r.products){let n=r.products.find(t=>t.name===e);if(n)return{...n,categoryKey:t}}}return null},m=e=>{if(e&&e.preventDefault(),!a.trim())return;let t=a;o(``),i(e=>[...e,{id:Date.now(),sender:`user`,text:t}]),c(!0),setTimeout(()=>{c(!1);let e=g(t);i(t=>[...t,{id:Date.now()+1,sender:`bot`,...e}])},500)},g=e=>{let t=e.toLowerCase().trim();if([`hi`,`hello`,`hey`,`greetings`,`good morning`,`good afternoon`,`good evening`].some(e=>t===e||t.startsWith(e)))return{text:`Good day. I am **Axis**, the official digital support assistant for Axis Engineering Solutions. How may I assist you?`,options:[{label:`Search / Browse Products`,value:`browse_products`},{label:`Office Location & Address`,value:`location_info`},{label:`Contact Information`,value:`contact_info`},{label:`Business Hours`,value:`hours_info`},{label:`FAQs & Support Services`,value:`faq_info`}]};if(t.includes(`thank`)||t.includes(`thx`)||[`ok`,`okay`,`great`,`perfect`,`awesome`,`noted`,`understood`].includes(t))return{text:`You are most welcome. It has been a pleasure assisting you. Should you require any further information regarding our products or services, please do not hesitate to reach out.`,options:[{label:`Browse Products`,value:`browse_products`},{label:`Main Menu`,value:`main_menu`}]};if(t.includes(`who are you`)||t.includes(`your name`)||t.includes(`who is this`)||t.includes(`what are you`)||t.includes(`name`))return{text:`I am **Axis** — the official digital support assistant for **Axis Engineering Solutions**, authorised distributor of Detron Machinery Co., Ltd. (Taiwan).

I am here to assist you with product information, technical specifications, contact details, and more.`,options:[{label:`Browse Products`,value:`browse_products`},{label:`Main Menu`,value:`main_menu`}]};if([`address`,`location`,`where`,`office`,`map`,`chennai`,`locate`,`directions`].some(e=>t.includes(e)))return{text:`**Principal Office & Design Facility**

Axis Engineering Solutions
No. 78-B, 1st Floor, Geason Housing Colony,
Ayanambakkam, Chennai — 600095,
Tamil Nadu, India.`,options:[{label:`Open in Google Maps`,value:`view_map`},{label:`Return to Main Menu`,value:`main_menu`}]};if([`phone`,`mobile`,`email`,`mail`,`contact`,`sales`,`call`,`number`,`reach`,`fax`,`tel`].some(e=>t.includes(e)))return{text:`**Sales & Technical Support Channels**

Mobile:   +91 90032 24117  |  +91 98849 12280
Tel / Fax:  044 – 4746 8749
Email:    info@axisengineeringsolutions.in
Contact Us:  +91 90032 24117  (wa.me/919003224117)

All inquiries are responded to within 24 business hours.`,options:[{label:`Contact Us Now`,value:`whatsapp_chat`},{label:`Submit Inquiry Form`,value:`contact_form`},{label:`Return to Main Menu`,value:`main_menu`}]};if([`hours`,`timing`,`open`,`close`,`saturday`,`sunday`,`working`,`schedule`].some(e=>t.includes(e)))return{text:`**Business Operating Hours**

Monday – Saturday:   9:00 AM – 6:30 PM (IST)
Sunday:   Closed`,options:[{label:`Return to Main Menu`,value:`main_menu`}]};if([`quote`,`price`,`pricing`,`cost`,`quotation`,`buy`,`purchase`,`order`,`rate`].some(e=>t.includes(e)))return{text:`**Requesting a Technical Quotation**

To issue an accurate price quotation, we require:
• CNC controller interface (FANUC, Mitsubishi, Siemens, etc.)
• Required table diameter and clamping torque
• Intended application details

Please submit your requirements via our inquiry form or contact our sales team directly.`,options:[{label:`Submit Inquiry Form`,value:`contact_form`},{label:`Return to Main Menu`,value:`main_menu`}]};if([`detron`,`taiwan`,`partner`,`dealer`,`distributor`,`authorized`,`authorised`,`manufacturer`].some(e=>t.includes(e)))return{text:`**Authorized Detron Dealer — Detron Machinery Co., Ltd.**

Axis Engineering Solutions is the **Authorised Detron Dealer & Distributor** of Detron Machinery Co., Ltd. (Taiwan) — the world's foremost NC Rotary Table manufacturer.

We deliver complete sales, installation, and post-sales support across India.`,options:[{label:`Browse Detron Products`,value:`browse_products`},{label:`Return to Main Menu`,value:`main_menu`}]};if([`warranty`,`service`,`services`,`gallery`,`support`,`maintenance`,`installation`,`commissioning`,`repair`,`reconditioning`,`runout`,`calibration`,`photo`,`photos`].some(e=>t.includes(e)))return{text:`**Technical Service & Workshop Gallery**

Our qualified engineering team provides:
• CNC rotary table spindle rebuilds & backlash zeroing
• Sub-micron granite plate metrology & runout audits (≤ 0.003 mm)
• Pan-India field integration (Fanuc, Siemens, Mitsubishi)
• 100% genuine Detron OEM parts and warranty

Explore our live workshop documentation gallery showcasing our service operations.`,options:[{label:`View Service Gallery`,value:`go_service_page`},{label:`Contact Technical Support`,value:`contact_info`},{label:`Return to Main Menu`,value:`main_menu`}]};if([`fixture`,`workholding`,`clamping`,`jig`,`hydraulic`,`pneumatic`].some(e=>t.includes(e)))return{text:`**Custom Workholding Fixtures**

We design and manufacture bespoke hydraulic and pneumatic clamping fixtures, tailored precisely to your component geometry and production requirements — engineered at our Chennai facility.`,options:[{label:`View Fixtures Catalogue`,value:`go_fixtures_page`},{label:`Return to Main Menu`,value:`main_menu`}]};if([`rcx`,`rcs`,`roller gear 4th`,`roller cam 4th`,`roller cam 4 axis`,`rcx-170`,`rcx-210`,`rcx-250`,`rcx-255`,`rcx-320`,`rcx-400`,`rcx-500`].some(e=>t.includes(e)))return{text:`**RCX Series 4th Axis Rotary Tables**

Equipped with backlash roller gear cam mechanisms and high-speed transmission (>80%), Detron RCX series tables deliver ultra-fast indexing up to 83.3 RPM, heavy cutting rigidity, and permanent wear-free accuracy.`,options:[{label:`View RCX Series Catalogue`,value:`go_rcx_page`},{label:`Browse All Categories`,value:`browse_products`},{label:`Return to Main Menu`,value:`main_menu`}]};if([`rcf`,`rfx`,`roller cam 5th`,`roller cam 5 axis`,`roller cam tilt`].some(e=>t.includes(e)))return{text:`**RCF / RFX Series Rotary Tables**

Equipped with backlash roller gear cam mechanisms and dual-axis tilting layout, Detron RCF series tables deliver superior rigidity, high repeatability, and space savings on multi-axis CNC machines.`,options:[{label:`View RCF Series Catalogue`,value:`go_rcf_page`},{label:`Browse All Categories`,value:`browse_products`},{label:`Return to Main Menu`,value:`main_menu`}]};let n=[],r=t.split(/\s+/).filter(e=>e.length>1);for(let[e,i]of Object.entries(f))if(i.items){for(let a of i.items)if(a.products)for(let i of a.products){let a=`${i.name} ${i.description} ${i.badge||``}`.toLowerCase();(i.name.toLowerCase().includes(t)||r.every(e=>a.includes(e)))&&n.push({...i,categoryKey:e})}}return n.length>0?{text:`**${n.length} result${n.length>1?`s`:``}** found in our product catalogue for your query:`,products:n.slice(0,4),options:[{label:`Browse All Categories`,value:`browse_products`},{label:`Return to Main Menu`,value:`main_menu`}]}:{text:`I was unable to locate information matching your query.

As your dedicated support assistant, I am equipped to help you with the following:

• Product specifications and catalogue browsing
• Office location and contact details
• Business hours and operating schedule
• Price quotation requests
• Technical service and warranty support
• Detron dealer information

Please refine your query or select one of the options below.`,options:[{label:`Browse Products`,value:`browse_products`},{label:`Office Location`,value:`location_info`},{label:`Contact Information`,value:`contact_info`},{label:`Return to Main Menu`,value:`main_menu`}]}};return M.createPortal(y.jsxs(y.Fragment,{children:[y.jsx(`button`,{onClick:()=>n(!t),title:`Axis Support Assistant`,style:{...I.fab,...t?I.fabOpen:{}},children:t?y.jsx(N,{name:`close`,size:20,color:`#fff`}):y.jsxs(y.Fragment,{children:[y.jsx(N,{name:`msgcircle`,size:22,color:`#fff`}),y.jsx(`span`,{style:I.fabBadge})]})}),t&&y.jsxs(`div`,{style:I.chatWindow,children:[y.jsxs(`div`,{style:I.header,children:[y.jsx(`div`,{style:I.headerAvatar,children:y.jsx(N,{name:`award`,size:18,color:`#fff`})}),y.jsxs(`div`,{style:I.headerMeta,children:[y.jsx(`p`,{style:I.headerName,children:`Axis Support Assistant`}),y.jsxs(`div`,{style:I.headerStatus,children:[y.jsx(`span`,{style:I.statusDot}),y.jsx(`span`,{style:I.statusLabel,children:`Online — Axis Engineering Solutions`})]})]}),y.jsx(`button`,{style:I.headerClose,onClick:()=>n(!1),children:y.jsx(N,{name:`close`,size:16,color:`#94a3b8`})})]}),y.jsxs(`div`,{style:I.body,children:[r.map(t=>y.jsxs(`div`,{style:I.msgWrapper,children:[y.jsxs(`div`,{style:{...I.bubble,...t.sender===`user`?I.userBubble:I.botBubble},children:[y.jsx(`p`,{style:t.sender===`user`?I.userText:I.botText,children:(e=>e?e.split(/(\*\*[^*]+\*\*)/g).map((e,t)=>e.startsWith(`**`)&&e.endsWith(`**`)?y.jsx(`strong`,{style:{fontWeight:700,color:`inherit`},children:x(e.slice(2,-2))},t):e.split(`
`).map((e,n,r)=>y.jsxs(`span`,{children:[x(e),n<r.length-1&&y.jsx(`br`,{})]},`${t}-${n}`))):null)(t.text)}),t.products&&t.products.length>0&&y.jsx(`div`,{style:I.productList,children:t.products.map((t,r)=>y.jsxs(`div`,{style:I.productItem,children:[y.jsxs(`div`,{style:I.productItemHeader,children:[y.jsx(N,{name:`product`,size:12,color:`#E30613`,style:{marginRight:6}}),y.jsx(`span`,{style:I.productName,children:y.jsx(S,{children:t.name})})]}),t.badge&&y.jsx(`p`,{style:I.productBadge,children:y.jsx(S,{children:t.badge})}),y.jsxs(`p`,{style:I.productDesc,children:[y.jsx(S,{children:t.description?.slice(0,90)}),`...`]}),y.jsxs(`button`,{style:I.productLink,onClick:()=>{n(!1),e(`/products/detron/${t.categoryKey||`4-axis`}/${t.name}`)},children:[y.jsx(N,{name:`external`,size:11,color:`#E30613`,style:{marginRight:4}}),`View Full Specification`]})]},r))})]}),t.sender===`bot`&&t.options?.length>0&&y.jsx(`div`,{style:I.pills,children:t.options.map((e,t)=>y.jsxs(`button`,{style:I.pill,onClick:()=>u(e.value,e.label),children:[y.jsx(N,{name:P[e.value]||`menu`,size:12,color:`#E30613`,style:{marginRight:6,flexShrink:0}}),y.jsx(`span`,{children:y.jsx(S,{children:e.label})})]},t))})]},t.id)),l&&y.jsx(`div`,{style:I.msgWrapper,children:y.jsx(`div`,{style:{...I.bubble,...I.botBubble},children:y.jsxs(`div`,{style:I.typingDots,children:[y.jsx(`span`,{style:{...I.dot,animationDelay:`0ms`}}),y.jsx(`span`,{style:{...I.dot,animationDelay:`160ms`}}),y.jsx(`span`,{style:{...I.dot,animationDelay:`320ms`}})]})})}),y.jsx(`div`,{ref:d})]}),y.jsxs(`form`,{onSubmit:m,style:I.inputBar,children:[y.jsx(`input`,{type:`text`,value:a,onChange:e=>o(e.target.value),placeholder:`Type your query here...`,style:I.input}),y.jsx(`button`,{type:`submit`,style:I.sendBtn,disabled:!a.trim(),children:y.jsx(N,{name:`send`,size:15,color:`#fff`})})]}),y.jsx(`div`,{style:I.footerStrip,children:y.jsxs(`div`,{style:I.footerStripRow,children:[y.jsx(N,{name:`award`,size:10,color:`#94a3b8`,style:{marginRight:5}}),y.jsx(`span`,{style:I.footerText,children:y.jsx(S,{children:`Axis Engineering Solutions — Authorised Detron Dealer`})})]})})]}),y.jsx(`a`,{href:`https://wa.me/919003224117`,target:`_blank`,rel:`noopener noreferrer`,title:`Contact Us`,style:I.waFab,children:y.jsx(`svg`,{width:`26`,height:`26`,viewBox:`0 0 24 24`,fill:`#ffffff`,children:y.jsx(`path`,{d:`M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z`})})}),y.jsx(`style`,{children:`
        @keyframes axisTypingBounce {
          0%, 60%, 100% { transform: translateY(0); opacity: 0.4; }
          30% { transform: translateY(-5px); opacity: 1; }
        }
        @keyframes axisFabPulse {
          0% { box-shadow: 0 0 0 0 rgba(227,6,19,0.5); }
          70% { box-shadow: 0 0 0 10px rgba(227,6,19,0); }
          100% { box-shadow: 0 0 0 0 rgba(227,6,19,0); }
        }
        @keyframes axisWaPulse {
          0% { box-shadow: 0 0 0 0 rgba(37,211,102,0.5); }
          70% { box-shadow: 0 0 0 10px rgba(37,211,102,0); }
          100% { box-shadow: 0 0 0 0 rgba(37,211,102,0); }
        }
      `})]}),document.body)}var I={fab:{position:`fixed`,bottom:28,right:28,width:56,height:56,borderRadius:`50%`,backgroundColor:`#E30613`,color:`#fff`,border:`none`,cursor:`pointer`,zIndex:99999,display:`flex`,alignItems:`center`,justifyContent:`center`,boxShadow:`0 4px 20px rgba(227,6,19,0.45)`,transition:`transform 0.25s ease, background-color 0.25s ease`,animation:`axisFabPulse 2.5s infinite`,outline:`none`},fabOpen:{backgroundColor:`#1e293b`,animation:`none`,boxShadow:`0 4px 20px rgba(0,0,0,0.25)`},fabBadge:{position:`absolute`,top:10,right:10,width:9,height:9,borderRadius:`50%`,backgroundColor:`#22c55e`,border:`2px solid #E30613`},waFab:{position:`fixed`,bottom:28,left:28,width:56,height:56,borderRadius:`50%`,backgroundColor:`#25D366`,border:`none`,cursor:`pointer`,zIndex:99999,display:`flex`,alignItems:`center`,justifyContent:`center`,boxShadow:`0 4px 20px rgba(37,211,102,0.5)`,animation:`axisWaPulse 2.5s infinite`,textDecoration:`none`},chatWindow:{position:`fixed`,bottom:`96px`,right:`24px`,top:`80px`,width:`390px`,maxHeight:`calc(100vh - 120px)`,maxWidth:`calc(100vw - 56px)`,display:`flex`,flexDirection:`column`,backgroundColor:`#ffffff`,borderRadius:14,border:`1px solid #e2e8f0`,boxShadow:`0 20px 60px rgba(0,0,0,0.12)`,overflow:`hidden`,zIndex:99999,fontFamily:`var(--font-sans, 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif)`},header:{display:`flex`,alignItems:`center`,gap:10,padding:`13px 16px`,backgroundColor:`#0f172a`,borderBottom:`3px solid #E30613`,flexShrink:0},headerAvatar:{width:38,height:38,borderRadius:`50%`,backgroundColor:`#E30613`,display:`flex`,alignItems:`center`,justifyContent:`center`,flexShrink:0},headerMeta:{flexGrow:1},headerName:{margin:0,fontSize:13,fontWeight:700,color:`#ffffff`,letterSpacing:`0.2px`},headerStatus:{display:`flex`,alignItems:`center`,gap:5,marginTop:3},statusDot:{width:7,height:7,borderRadius:`50%`,backgroundColor:`#22c55e`,flexShrink:0},statusLabel:{fontSize:10.5,color:`#94a3b8`,letterSpacing:`0.1px`},headerClose:{background:`none`,border:`none`,cursor:`pointer`,padding:5,display:`flex`,alignItems:`center`,flexShrink:0},body:{flexGrow:1,overflowY:`auto`,padding:`18px 16px`,backgroundColor:`#f8fafc`,display:`flex`,flexDirection:`column`,gap:14},msgWrapper:{display:`flex`,flexDirection:`column`,gap:8},bubble:{maxWidth:`88%`,borderRadius:10,padding:`11px 14px`,boxSizing:`border-box`},botBubble:{alignSelf:`flex-start`,backgroundColor:`#ffffff`,border:`1px solid #e2e8f0`,borderBottomLeftRadius:2,boxShadow:`0 1px 4px rgba(0,0,0,0.06)`},userBubble:{alignSelf:`flex-end`,backgroundColor:`#E30613`,borderBottomRightRadius:2},botText:{margin:0,fontSize:12.5,lineHeight:1.65,color:`#1e293b`,fontWeight:400},userText:{margin:0,fontSize:12.5,lineHeight:1.65,color:`#ffffff`,fontWeight:500},pills:{display:`flex`,flexWrap:`wrap`,gap:7,paddingLeft:2},pill:{display:`flex`,alignItems:`center`,backgroundColor:`#ffffff`,border:`1px solid #e2e8f0`,borderLeft:`3px solid #E30613`,color:`#1e293b`,padding:`6px 11px`,borderRadius:6,fontSize:11.5,fontWeight:600,cursor:`pointer`,transition:`all 0.15s ease`,outline:`none`,letterSpacing:`0.1px`,boxShadow:`0 1px 3px rgba(0,0,0,0.05)`,textAlign:`left`},productList:{display:`flex`,flexDirection:`column`,gap:9,marginTop:10},productItem:{backgroundColor:`#f8fafc`,border:`1px solid #e2e8f0`,borderLeft:`3px solid #E30613`,borderRadius:7,padding:`9px 11px`},productItemHeader:{display:`flex`,alignItems:`center`,marginBottom:2},productName:{fontSize:12.5,fontWeight:700,color:`#0f172a`},productBadge:{fontSize:10.5,color:`#E30613`,fontWeight:600,margin:`2px 0 4px`},productDesc:{fontSize:11.5,color:`#475569`,lineHeight:1.5,margin:`0 0 6px`},productLink:{display:`flex`,alignItems:`center`,background:`none`,border:`none`,color:`#E30613`,fontSize:11,fontWeight:700,cursor:`pointer`,padding:0,letterSpacing:`0.1px`},typingDots:{display:`flex`,gap:5,alignItems:`center`,padding:`2px 4px`},dot:{width:7,height:7,borderRadius:`50%`,backgroundColor:`#cbd5e1`,display:`inline-block`,animation:`axisTypingBounce 1s ease infinite`},inputBar:{display:`flex`,alignItems:`center`,gap:9,padding:`11px 14px`,backgroundColor:`#ffffff`,borderTop:`1px solid #e2e8f0`,flexShrink:0},input:{flexGrow:1,backgroundColor:`#f1f5f9`,border:`1px solid #cbd5e1`,borderRadius:7,padding:`9px 12px`,fontSize:12.5,color:`#0f172a`,outline:`none`,fontFamily:`inherit`,letterSpacing:`0.1px`},sendBtn:{width:36,height:36,borderRadius:7,backgroundColor:`#E30613`,color:`#fff`,border:`none`,cursor:`pointer`,display:`flex`,alignItems:`center`,justifyContent:`center`,flexShrink:0,transition:`opacity 0.2s ease`},footerStrip:{display:`flex`,flexDirection:`column`,alignItems:`center`,gap:6,padding:`8px 14px`,backgroundColor:`#f8fafc`,borderTop:`1px solid #e2e8f0`,flexShrink:0},footerStripRow:{display:`flex`,alignItems:`center`},footerText:{fontSize:10,color:`#94a3b8`,fontWeight:500,letterSpacing:`0.2px`},whatsappBtn:{display:`flex`,alignItems:`center`,backgroundColor:`#f0fdf4`,border:`1px solid #bbf7d0`,borderRadius:6,padding:`5px 10px`,fontSize:11,fontWeight:700,color:`#15803d`,textDecoration:`none`,letterSpacing:`0.1px`,transition:`background-color 0.2s ease`}},L=`/images/exhibitions/2027-01-21_to_2027-01-27_IMTEX_2027.jpg`,R=`axis_imtex_2027_popup_seen`;function z({active:e}){let t=s(),n=l(),[r,i]=h.useState(!1);h.useEffect(()=>{let e=new Image;e.src=L,typeof e.decode==`function`&&e.decode().catch(()=>{})},[]),h.useEffect(()=>{if(!e)return;if(n.pathname.includes(`exhibitions`)){try{window.sessionStorage.setItem(R,`1`)}catch{}return}let t=!1;try{t=window.sessionStorage.getItem(R)===`1`}catch{}if(t)return;let r=window.requestAnimationFrame(()=>{i(!0)});return()=>window.cancelAnimationFrame(r)},[e,n.pathname]);let a=h.useCallback(()=>{i(!1);try{window.sessionStorage.setItem(R,`1`)}catch{}},[]),o=h.useCallback(()=>{a(),t(`/gallery/exhibitions`)},[a,t]);return h.useEffect(()=>{if(!r)return;let e=e=>{e.key===`Escape`&&a()};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[r,a]),r?y.jsxs(`div`,{style:B.backdrop,onClick:a,role:`dialog`,"aria-modal":`true`,"aria-label":`IMTEX 2027 Upcoming Exhibition Invitation`,children:[y.jsx(`style`,{children:`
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
      `}),y.jsxs(`div`,{className:`imtex-popup-card`,style:B.card,onClick:e=>e.stopPropagation(),children:[y.jsx(`button`,{type:`button`,className:`imtex-popup-close`,onClick:a,"aria-label":`Close IMTEX 2027 popup`,style:B.closeBtn,children:y.jsxs(`svg`,{width:`16`,height:`16`,viewBox:`0 0 24 24`,fill:`none`,stroke:`#ffffff`,strokeWidth:`2.5`,strokeLinecap:`round`,children:[y.jsx(`line`,{x1:`18`,y1:`6`,x2:`6`,y2:`18`}),y.jsx(`line`,{x1:`6`,y1:`6`,x2:`18`,y2:`18`})]})}),y.jsx(`div`,{style:B.posterClickableArea,onClick:o,role:`button`,tabIndex:0,onKeyDown:e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),o())},children:y.jsx(`img`,{src:L,alt:`IMTEX 2027 — Axis Engineering Solutions x Detron, Hall No. 04, Booth C134, 21-27 Jan 2027`,decoding:`async`,style:B.posterImg})}),y.jsxs(`div`,{style:B.footerBar,children:[y.jsxs(`div`,{style:B.footerMeta,children:[y.jsx(`span`,{style:B.footerTitle,children:`IMTEX 2027 • BIEC, BENGALURU`}),y.jsx(`span`,{style:B.footerSub,children:`21–27 Jan 2027 \xA0|\xA0 Hall No. 04 • Booth C134`})]}),y.jsxs(`button`,{type:`button`,className:`imtex-popup-cta`,onClick:o,style:B.ctaBtn,children:[y.jsx(`span`,{children:`Explore Event Details`}),y.jsxs(`svg`,{width:`14`,height:`14`,viewBox:`0 0 24 24`,fill:`none`,stroke:`#ffffff`,strokeWidth:`2.5`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[y.jsx(`line`,{x1:`5`,y1:`12`,x2:`19`,y2:`12`}),y.jsx(`polyline`,{points:`12 5 19 12 12 19`})]})]})]})]})]}):null}var B={backdrop:{position:`fixed`,inset:0,zIndex:99e3,backgroundColor:`rgba(8, 12, 20, 0.74)`,display:`flex`,alignItems:`center`,justifyContent:`center`,padding:`16px`},card:{position:`relative`,width:`min(480px, 94vw)`,backgroundColor:`#0f172a`,borderRadius:`12px`,overflow:`hidden`,border:`1px solid rgba(255, 255, 255, 0.14)`,boxShadow:`0 24px 60px rgba(0, 0, 0, 0.55)`,display:`flex`,flexDirection:`column`},closeBtn:{position:`absolute`,top:`10px`,right:`10px`,zIndex:5,width:`32px`,height:`32px`,borderRadius:`50%`,backgroundColor:`rgba(15, 23, 42, 0.88)`,border:`1px solid rgba(255, 255, 255, 0.25)`,display:`flex`,alignItems:`center`,justifyContent:`center`,cursor:`pointer`,transition:`background-color 0.15s ease, border-color 0.15s ease`},posterClickableArea:{cursor:`pointer`,backgroundColor:`#ffffff`,lineHeight:0},posterImg:{width:`100%`,maxHeight:`72vh`,objectFit:`contain`,display:`block`},footerBar:{padding:`12px 16px`,backgroundColor:`#0f172a`,display:`flex`,alignItems:`center`,justifyContent:`space-between`,gap:`12px`,flexWrap:`wrap`,fontFamily:`var(--font-sans, 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif)`},footerMeta:{display:`flex`,flexDirection:`column`,gap:`2px`},footerTitle:{fontSize:`12px`,fontWeight:`800`,letterSpacing:`0.06em`,color:`#ffffff`},footerSub:{fontSize:`11.5px`,fontWeight:`600`,color:`#cbd5e1`},ctaBtn:{display:`inline-flex`,alignItems:`center`,gap:`6px`,backgroundColor:`#E30613`,color:`#ffffff`,border:`none`,borderRadius:`6px`,padding:`9px 14px`,fontSize:`12px`,fontWeight:`800`,letterSpacing:`0.03em`,cursor:`pointer`,transition:`background-color 0.15s ease`,whiteSpace:`nowrap`}};function V({error:e,onRetry:t}){return y.jsxs(`div`,{style:{backgroundColor:`#0f172a`,minHeight:`100vh`,color:`#ffffff`,fontFamily:`var(--font-sans, 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif)`},children:[y.jsx(E,{}),y.jsx(`div`,{style:{height:`82px`}}),y.jsxs(`section`,{style:{maxWidth:`900px`,margin:`0 auto`,padding:`80px 24px 100px 24px`,textAlign:`center`},children:[y.jsx(`div`,{style:{display:`inline-flex`,alignItems:`center`,justifyContent:`center`,marginBottom:`32px`},children:y.jsx(`div`,{style:{width:`120px`,height:`120px`,borderRadius:`50%`,backgroundColor:`rgba(239, 68, 68, 0.1)`,border:`1px solid rgba(239, 68, 68, 0.3)`,display:`flex`,alignItems:`center`,justifyContent:`center`,boxShadow:`0 0 40px rgba(239, 68, 68, 0.25)`},children:y.jsxs(`svg`,{width:`56`,height:`56`,viewBox:`0 0 24 24`,fill:`none`,stroke:`#ef4444`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[y.jsx(`rect`,{x:`2`,y:`2`,width:`20`,height:`8`,rx:`2`,ry:`2`}),y.jsx(`rect`,{x:`2`,y:`14`,width:`20`,height:`8`,rx:`2`,ry:`2`}),y.jsx(`line`,{x1:`6`,y1:`6`,x2:`6.01`,y2:`6`}),y.jsx(`line`,{x1:`6`,y1:`18`,x2:`6.01`,y2:`18`}),y.jsx(`line`,{x1:`10`,y1:`6`,x2:`10.01`,y2:`6`}),y.jsx(`line`,{x1:`10`,y1:`18`,x2:`10.01`,y2:`18`})]})})}),y.jsx(`div`,{style:{fontSize:`14px`,fontWeight:`900`,color:`#ef4444`,letterSpacing:`3px`,textTransform:`uppercase`,marginBottom:`8px`},children:`ERROR CODE: 500`}),y.jsx(`h1`,{style:{fontSize:`42px`,fontWeight:`900`,margin:`0 0 16px 0`,letterSpacing:`-0.5px`,color:`#ffffff`},children:`Server Processing Error`}),y.jsx(`p`,{style:{fontSize:`16px`,color:`#94a3b8`,maxWidth:`580px`,margin:`0 auto 40px auto`,lineHeight:`1.6`},children:`An unexpected application error occurred while communicating with the server. Our technical monitoring system has logged this incident.`}),y.jsxs(`div`,{style:{display:`flex`,gap:`16px`,justifyContent:`center`,flexWrap:`wrap`,marginBottom:`50px`},children:[y.jsxs(`button`,{onClick:t||(()=>window.location.reload()),style:{backgroundColor:`#E30613`,color:`#ffffff`,border:`none`,padding:`12px 32px`,borderRadius:`8px`,fontSize:`13px`,fontWeight:`800`,cursor:`pointer`,display:`flex`,alignItems:`center`,gap:`10px`,boxShadow:`0 4px 20px rgba(227, 6, 19, 0.4)`,transition:`all 0.2s ease`},children:[y.jsx(`svg`,{width:`16`,height:`16`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2.5`,strokeLinecap:`round`,strokeLinejoin:`round`,children:y.jsx(`path`,{d:`M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67`})}),y.jsx(`span`,{children:`Reload Application`})]}),y.jsxs(`a`,{href:`/contact`,style:{backgroundColor:`#1e293b`,color:`#ffffff`,textDecoration:`none`,padding:`12px 28px`,borderRadius:`8px`,fontSize:`13px`,fontWeight:`800`,display:`flex`,alignItems:`center`,gap:`10px`,border:`1px solid #334155`,transition:`all 0.2s ease`},children:[y.jsxs(`svg`,{width:`16`,height:`16`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2.5`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[y.jsx(`path`,{d:`M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z`}),y.jsx(`polyline`,{points:`22,6 12,13 2,6`})]}),y.jsx(`span`,{children:`Contact Support`})]})]}),e&&y.jsxs(`div`,{style:{backgroundColor:`#1e293b`,borderRadius:`12px`,padding:`20px`,border:`1px solid #334155`,textAlign:`left`,marginTop:`20px`},children:[y.jsx(`div`,{style:{fontSize:`11px`,fontWeight:`800`,color:`#ef4444`,letterSpacing:`1px`,textTransform:`uppercase`,marginBottom:`8px`},children:`Diagnostic Error Output:`}),y.jsx(`pre`,{style:{margin:0,fontSize:`12px`,color:`#cbd5e1`,overflowX:`auto`,fontFamily:`monospace`},children:e.toString()})]})]}),y.jsx(w,{})]})}var H=class extends h.Component{constructor(e){super(e),this.state={hasError:!1,error:null,errorInfo:null}}static getDerivedStateFromError(e){return{hasError:!0,error:e}}componentDidCatch(e,t){console.error(`Axis Engineering App Error Boundary caught:`,e,t),this.setState({errorInfo:t})}render(){return this.state.hasError?y.jsx(V,{error:this.state.error,onRetry:()=>{this.setState({hasError:!1,error:null,errorInfo:null}),window.location.reload()}}):this.props.children}};function U(){let[e,t]=h.useState(navigator.onLine),[n,r]=h.useState(!1);return h.useEffect(()=>{let e=()=>{t(!1),r(!1)},n=()=>{t(!0),r(!0);let e=setTimeout(()=>{r(!1)},3500);return()=>clearTimeout(e)};return window.addEventListener(`offline`,e),window.addEventListener(`online`,n),()=>{window.removeEventListener(`offline`,e),window.removeEventListener(`online`,n)}},[]),e&&!n?null:y.jsxs(`div`,{style:{position:`fixed`,bottom:`24px`,left:`50%`,transform:`translateX(-50%)`,zIndex:99999,display:`flex`,alignItems:`center`,gap:`12px`,padding:`10px 20px`,borderRadius:`50px`,backgroundColor:e?`#059669`:`#0f172a`,color:`#ffffff`,boxShadow:e?`0 10px 30px rgba(5, 150, 105, 0.4)`:`0 10px 30px rgba(15, 23, 42, 0.4)`,fontSize:`13px`,fontWeight:`700`,letterSpacing:`0.3px`,animation:`slideUpBanner 0.4s ease-out`,border:`1px solid rgba(255, 255, 255, 0.15)`},children:[y.jsx(`style`,{children:`
        @keyframes slideUpBanner {
          from { transform: translate(-50%, 40px); opacity: 0; }
          to { transform: translate(-50%, 0); opacity: 1; }
        }
        @keyframes pulseDot {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
      `}),e?y.jsxs(y.Fragment,{children:[y.jsxs(`svg`,{width:`18`,height:`18`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2.5`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[y.jsx(`path`,{d:`M5 12.55a11 11 0 0 1 14.08 0`}),y.jsx(`path`,{d:`M1.42 9a16 16 0 0 1 21.16 0`}),y.jsx(`path`,{d:`M8.53 16.11a6 6 0 0 1 6.95 0`}),y.jsx(`line`,{x1:`12`,y1:`20`,x2:`12.01`,y2:`20`})]}),y.jsx(`span`,{children:`Back Online — Connection Restored`})]}):y.jsxs(y.Fragment,{children:[y.jsx(`div`,{style:{width:`10px`,height:`10px`,borderRadius:`50%`,backgroundColor:`#ef4444`,animation:`pulseDot 1.2s infinite`}}),y.jsxs(`svg`,{width:`18`,height:`18`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2.5`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[y.jsx(`line`,{x1:`1`,y1:`1`,x2:`23`,y2:`23`}),y.jsx(`path`,{d:`M16.72 11.06A10.94 10.94 0 0 1 19 12.55`}),y.jsx(`path`,{d:`M5 12.55a10.94 10.94 0 0 1 5.17-2.39`}),y.jsx(`path`,{d:`M10.71 5.05A16 16 0 0 1 22.58 9`}),y.jsx(`path`,{d:`M1.42 9a15.91 15.91 0 0 1 4.7-2.88`}),y.jsx(`path`,{d:`M8.53 16.11a6 6 0 0 1 6.95 0`}),y.jsx(`line`,{x1:`12`,y1:`20`,x2:`12.01`,y2:`20`})]}),y.jsx(`span`,{children:`Offline Mode — Connection Lost`}),y.jsx(`button`,{onClick:()=>window.location.reload(),style:{backgroundColor:`rgba(255, 255, 255, 0.2)`,color:`#ffffff`,border:`none`,padding:`4px 10px`,borderRadius:`20px`,fontSize:`11px`,fontWeight:`800`,cursor:`pointer`,marginLeft:`6px`},children:`Retry`})]})]})}function ne({children:e}){let t=l(),[n,r]=h.useState(!1),[i,a]=h.useState(t),[o,c]=h.useState(`fadeIn`);return h.useEffect(()=>{if(t.pathname!==i.pathname){r(!0),c(`fadeOut`);let e=setTimeout(()=>{a(t),c(`fadeIn`),r(!1)},200);return()=>clearTimeout(e)}},[t,i]),y.jsxs(`div`,{style:{position:`relative`,minHeight:`100vh`,width:`100%`},children:[y.jsx(`style`,{children:`
        @keyframes topLoadingBar {
          0% { width: 0%; left: 0; }
          50% { width: 70%; left: 15%; }
          100% { width: 100%; left: 0; }
        }
        .page-fade-in {
          opacity: 1;
          transform: none;
          transition: opacity 0.25s ease-out;
        }
        .page-fade-out {
          opacity: 0.3;
          transition: opacity 0.2s ease-in;
        }
      `}),n&&y.jsx(`div`,{style:{position:`fixed`,top:0,left:0,right:0,height:`3px`,backgroundColor:`#E30613`,zIndex:999999,boxShadow:`0 0 10px rgba(227, 6, 19, 0.8), 0 0 5px rgba(227, 6, 19, 0.6)`,animation:`topLoadingBar 0.3s ease-in-out infinite`}}),y.jsx(`div`,{className:o===`fadeIn`?`page-fade-in`:`page-fade-out`,children:e})]})}var W=`modulepreload`,G={},K={},q=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},J=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=function(e){return`/`+e}(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=i.pathname.endsWith(`.css`);return q(G,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?K[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:W,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete K[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(K[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},re=h.lazy(()=>J(()=>import(`./Contact-aQqs1YIJ.js`),__vite__mapDeps([0,1,2,3,4,5,6]))),Y=h.lazy(()=>J(()=>import(`./DetronProducts-BnI2TuWE.js`),__vite__mapDeps([7,1,2,3]))),X=h.lazy(()=>J(()=>import(`./AllDetronProducts-DuCHJ997.js`),__vite__mapDeps([8,1,2,3]))),ie=h.lazy(()=>J(()=>import(`./FixtureProducts-C-VUFv27.js`),__vite__mapDeps([9,1,2,3]))),ae=h.lazy(()=>J(()=>import(`./DetronProductDetailPage-9xpL4Zk8.js`),__vite__mapDeps([10,1,2,3,11]))),oe=h.lazy(()=>J(()=>import(`./About-DGdJ_tPK.js`),__vite__mapDeps([12,1,2,3,5]))),se=h.lazy(()=>J(()=>import(`./FourAxis-DpeXUQJv.js`),__vite__mapDeps([13,1,2,3,11]))),ce=h.lazy(()=>J(()=>import(`./FiveAxis-CE585yFb.js`),__vite__mapDeps([14,1,2,3,11]))),le=h.lazy(()=>J(()=>import(`./RcfSeries-LvX8V18E.js`),__vite__mapDeps([15,1,2,3,11]))),Z=h.lazy(()=>J(()=>import(`./RcxSeries-D7HtdpL6.js`),__vite__mapDeps([16,1,2,3,11]))),ue=h.lazy(()=>J(()=>import(`./AutoPalletChanger-BuZg6l2x.js`),__vite__mapDeps([17,1,2,3,11]))),de=h.lazy(()=>J(()=>import(`./SpecialApplications-BSR4ssPH.js`),__vite__mapDeps([18,1,2,3,11]))),et=h.lazy(()=>J(()=>import(`./Accessories-CiZu8LOq.js`),__vite__mapDeps([19,1,2,3,11]))),tt=h.lazy(()=>J(()=>import(`./IntelligentControl-CY8acaaA.js`),__vite__mapDeps([20,1,2,3,11]))),nt=h.lazy(()=>J(()=>import(`./DetronModelDetailPage-CXRykEMt.js`),__vite__mapDeps([21,1,2,3,11,6]))),Q=h.lazy(()=>J(()=>import(`./ServiceGallery-I5BhKm7H.js`),__vite__mapDeps([22,1,2,3]))),rt=h.lazy(()=>J(()=>import(`./GalleryComingSoon-SyjWn58M.js`),__vite__mapDeps([23,1,2,3]))),it=h.lazy(()=>J(()=>import(`./ExhibitionsPage-2_m3VwyZ.js`),__vite__mapDeps([24,1,2,3]))),at=h.lazy(()=>J(()=>import(`./NotFoundPage-DHR10tqZ.js`),__vite__mapDeps([25,1,2,3]))),ot=h.lazy(()=>J(()=>import(`./TimeoutPage-D4nE9J_j.js`),__vite__mapDeps([26,1,2,3])));function $(){window.scrollTo({top:0,left:0,behavior:`instant`}),document.documentElement.scrollTop=0,document.body.scrollTop=0}function st(){let{pathname:e,hash:t}=l(),n=i();return h.useEffect(()=>{if(t){let e=t.slice(1),n=()=>{let t=document.getElementById(e);return t?(t.scrollIntoView({behavior:`smooth`,block:`start`}),!0):!1};if(!n()){let e=setTimeout(n,260);return()=>clearTimeout(e)}}else n!==`POP`&&$()},[e,t,n]),null}g.createRoot(document.getElementById(`root`)).render(y.jsx(h.StrictMode,{children:y.jsx(function(){let[e,t]=h.useState(!0),[n,r]=h.useState(0);return h.useEffect(()=>{let e=()=>{$(),r(e=>e+1),t(!0)};return window.addEventListener(`showAxisSplash`,e),()=>window.removeEventListener(`showAxisSplash`,e)},[]),y.jsx(H,{children:y.jsxs(o,{children:[e&&y.jsx(j,{onComplete:()=>{t(!1),$(),requestAnimationFrame(()=>{$()})}},n),y.jsx(z,{active:!e}),y.jsx(st,{}),y.jsx(U,{}),y.jsx(F,{}),y.jsxs(`div`,{className:`App`,children:[y.jsx(`div`,{className:`detron-global-backdrop`,"aria-hidden":`true`,children:y.jsx(`div`,{className:`detron-global-backdrop-img`,style:{backgroundImage:`url(/images/detron.jpeg)`}})}),y.jsx(ne,{children:y.jsx(h.Suspense,{fallback:y.jsx(`div`,{style:{minHeight:`60vh`}}),children:y.jsxs(d,{children:[y.jsx(a,{path:`/`,element:y.jsx(k,{})}),y.jsx(a,{path:`/about`,element:y.jsx(oe,{})}),y.jsx(a,{path:`/contact`,element:y.jsx(re,{})}),y.jsx(a,{path:`/services`,element:y.jsx(Q,{})}),y.jsx(a,{path:`/gallery`,element:y.jsx(Q,{})}),y.jsx(a,{path:`/service`,element:y.jsx(Q,{})}),y.jsx(a,{path:`/gallery/service-gallery-2026`,element:y.jsx(Q,{})}),y.jsx(a,{path:`/gallery/service-gallery`,element:y.jsx(Q,{})}),y.jsx(a,{path:`/services/service-gallery-2026`,element:y.jsx(Q,{})}),y.jsx(a,{path:`/gallery/technical-seminar`,element:y.jsx(rt,{type:`seminar`})}),y.jsx(a,{path:`/services/technical-seminar`,element:y.jsx(rt,{type:`seminar`})}),y.jsx(a,{path:`/gallery/exhibitions`,element:y.jsx(it,{})}),y.jsx(a,{path:`/services/exhibitions`,element:y.jsx(it,{})}),y.jsx(a,{path:`/exhibitions`,element:y.jsx(it,{})}),y.jsx(a,{path:`/products/detron`,element:y.jsx(Y,{})}),y.jsx(a,{path:`/products/detron/all`,element:y.jsx(X,{})}),y.jsx(a,{path:`/products/all`,element:y.jsx(X,{})}),y.jsx(a,{path:`/products/detron/4-axis`,element:y.jsx(se,{})}),y.jsx(a,{path:`/products/detron/5-axis`,element:y.jsx(ce,{})}),y.jsx(a,{path:`/products/detron/rcf-series`,element:y.jsx(le,{})}),y.jsx(a,{path:`/products/detron/rcf`,element:y.jsx(le,{})}),y.jsx(a,{path:`/products/detron/rcx-series`,element:y.jsx(Z,{})}),y.jsx(a,{path:`/products/detron/rcx`,element:y.jsx(Z,{})}),y.jsx(a,{path:`/products/detron/rcs`,element:y.jsx(Z,{})}),y.jsx(a,{path:`/products/detron/auto-pallet-changer`,element:y.jsx(ue,{})}),y.jsx(a,{path:`/products/detron/special-application`,element:y.jsx(de,{})}),y.jsx(a,{path:`/products/detron/special-applications`,element:y.jsx(de,{})}),y.jsx(a,{path:`/products/detron/accessories`,element:y.jsx(et,{})}),y.jsx(a,{path:`/products/detron/intelligent-control`,element:y.jsx(tt,{})}),y.jsx(a,{path:`/products/detron/:productId/:modelName`,element:y.jsx(nt,{})}),y.jsx(a,{path:`/products/detron/:productId/:modelName/*`,element:y.jsx(nt,{})}),y.jsx(a,{path:`/products/detron/:productId`,element:y.jsx(ae,{})}),y.jsx(a,{path:`/products/fixtures`,element:y.jsx(ie,{})}),y.jsx(a,{path:`/404`,element:y.jsx(at,{})}),y.jsx(a,{path:`/500`,element:y.jsx(V,{error:Error(`Simulated 500 API failure for demonstration`)})}),y.jsx(a,{path:`/timeout`,element:y.jsx(ot,{})}),y.jsx(a,{path:`*`,element:y.jsx(at,{})})]})})})]})]})})},{})}));export{v as i,w as n,S as r,E as t};