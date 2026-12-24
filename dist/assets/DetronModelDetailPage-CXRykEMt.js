import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{f as t,l,r,t as o}from"./vendor-react-Bkkq3-5u.js";import{t as a}from"./product-catalog-C9woBZvM.js";import{i,n,r as c,t as s}from"./index-DP90zKMr.js";import{t as u}from"./sendInquiryEmail-CsKhtqGz.js";var d=e(t()),f=o();function p(){let{productId:e,modelName:t}=l(),[o,p]=d.useState(!1),[h,g]=d.useState(!1),[_,v]=d.useState(``),[y,b]=d.useState({name:``,email:``,phone:``,company:``,message:`Hi, I am interested in the Detron ${t}. Please send details and pricing.`});d.useEffect(()=>{window.scrollTo(0,0),p(!1),v(``)},[e,t]);let x=t?decodeURIComponent(t).trim():``,S=(e,t)=>{if(!e||!t)return!1;let l=e.trim().toLowerCase(),r=t.trim().toLowerCase();return!!(l===r||encodeURIComponent(e).toLowerCase()===r||l.split(`/`).map(e=>e.trim()).includes(r))},C=(e,t)=>{if(!e||!t)return!1;let l=e.trim().toLowerCase(),r=t.trim().toLowerCase();return l.includes(r)||r.includes(l)},w=a[e],T=null,E=null;if(w)for(let e of w.items){let t=e.products.find(e=>S(e.name,x));if(t){T=t,E=e.size;break}}if(!T)for(let e of Object.values(a)){for(let t of e.items){let l=t.products.find(e=>S(e.name,x));if(l){T=l,E=t.size,w=e;break}}if(T)break}if(!T&&w)for(let e of w.items){let t=e.products.find(e=>C(e.name,x));if(t){T=t,E=e.size;break}}if(!T)for(let e of Object.values(a)){for(let t of e.items){let l=t.products.find(e=>C(e.name,x));if(l){T=l,E=t.size,w=e;break}}if(T)break}if(!T){if(w&&w.items.length>0&&w.items[0].products.length>0)T=w.items[0].products[0],E=w.items[0].size;else return f.jsxs(`div`,{style:m.errorContainer,children:[f.jsx(`h2`,{children:`Product Not Found`}),f.jsx(r,{to:`/products/detron`,style:m.errorBtn,children:`Back to Products`})]})}let D=e=>{let{name:t,value:l}=e.target;b(e=>({...e,[t]:l}))},O=async e=>{if(e.preventDefault(),!h){g(!0),v(``);try{if((await u({name:y.name,email:y.email,phone:y.phone,company:y.company,productInterest:`Detron ${T.name}`,message:y.message,sourcePage:`Detron Model Page — ${T.name}`}))?.disabled){v(`Automated email enquiry is currently paused. Please email info@axisengineeringsolutions.in or call +91 90032 24117 directly.`);return}p(!0)}catch(e){v(`Could not send enquiry (${e.message||`network error`}). Please try again or email info@axisengineeringsolutions.in.`)}finally{g(!1)}}},k=[];for(let e of w.items)for(let t of e.products)t.name!==T.name&&k.length<4&&k.push({name:t.name,badge:t.badge,image:t.image,specs:t.specs});return f.jsxs(`div`,{style:m.container,children:[f.jsx(`style`,{children:`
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
      `}),f.jsx(s,{activePage:`detron`}),f.jsx(`div`,{style:{height:`82px`}}),f.jsx(`div`,{style:m.breadcrumbWrapper,children:f.jsxs(`div`,{style:m.breadcrumb,children:[f.jsx(r,{to:`/`,style:m.breadLink,children:`Home`}),` »`,f.jsxs(r,{to:`/products/detron`,style:m.breadLink,children:[` `,f.jsx(c,{children:`Detron Products`})]}),` »`,f.jsxs(r,{to:`/products/detron/${e}`,style:m.breadLink,children:[` `,f.jsx(c,{children:w.title})]}),` »`,f.jsxs(`span`,{style:m.breadActive,children:[` `,f.jsx(c,{children:T.name}),` Details`]})]})}),f.jsx(`section`,{style:m.mainSection,children:f.jsxs(`div`,{style:m.gridWrapper,children:[f.jsxs(`div`,{style:m.leftCol,children:[f.jsx(`div`,{style:m.mainImageCard,className:`main-product-image-card`,children:f.jsx(`img`,{src:T.image,alt:T.name,style:m.mainImage,className:`main-product-image`,onError:e=>{e.target.src=`/images/detron.jpeg`}})}),f.jsx(`div`,{style:m.referenceText,children:`◈ TECHNICAL REFERENCE DESIGN - 100% SPEC COMPLIANT`}),f.jsx(`div`,{style:m.trustBanner,children:f.jsx(`p`,{style:m.trustBannerText,children:`Engineered for ultra-high rigidity, continuous precision, and maximum machining uptime. Backed by Axis Engineering’s expert technical team and nationwide service support.`})})]}),f.jsxs(`div`,{style:m.rightCol,children:[f.jsx(`span`,{style:m.productBadge,children:f.jsx(c,{children:T.badge})}),f.jsx(`h1`,{style:m.productTitle,children:f.jsx(c,{children:T.name})}),f.jsxs(`h4`,{style:m.sizeGroupLabel,children:[`Category Group: `,E]}),f.jsx(`p`,{style:m.productDescription,children:f.jsx(c,{children:T.description})}),f.jsxs(`div`,{style:m.enquiryCard,children:[f.jsx(`h3`,{style:m.enquiryHeading,children:`Request Quote / Technical Specs`}),o?f.jsxs(`div`,{style:m.successBox,children:[f.jsx(`h4`,{children:`Thank You!`}),f.jsxs(`p`,{children:[`Your enquiry for `,T.name,` has been sent. Our team will get back to you shortly.`]})]}):f.jsxs(`form`,{onSubmit:O,style:m.formGroup,children:[f.jsxs(`div`,{style:m.formRow,children:[f.jsx(`input`,{type:`text`,name:`name`,placeholder:`Your Name *`,required:!0,className:`enquiry-form-input`,value:y.name,onChange:D}),f.jsx(`input`,{type:`email`,name:`email`,placeholder:`Email Address *`,required:!0,className:`enquiry-form-input`,value:y.email,onChange:D})]}),f.jsxs(`div`,{style:m.formRow,children:[f.jsx(`input`,{type:`text`,name:`phone`,placeholder:`Phone Number`,className:`enquiry-form-input`,value:y.phone,onChange:D}),f.jsx(`input`,{type:`text`,name:`company`,placeholder:`Company Name`,className:`enquiry-form-input`,value:y.company,onChange:D})]}),f.jsx(`textarea`,{name:`message`,rows:`3`,placeholder:`Enquiry Details`,className:`enquiry-form-input`,style:{resize:`none`},value:y.message,onChange:D}),_&&f.jsx(`div`,{role:`alert`,style:m.errorAlert,children:_}),f.jsx(`button`,{type:`submit`,disabled:h,style:{...m.submitBtn,opacity:h?.72:1,cursor:h?`not-allowed`:`pointer`},children:h?`SENDING ENQUIRY...`:`SUBMIT ENQUIRY`})]})]})]})]})}),f.jsx(`section`,{style:m.specsSection,children:f.jsxs(`div`,{style:m.specsWrapper,children:[f.jsx(`h2`,{style:m.specsHeading,children:`Technical Configurations & Dimensions`}),f.jsx(`div`,{style:m.specsDivider}),f.jsxs(`table`,{className:`specs-table`,children:[f.jsx(`thead`,{children:f.jsxs(`tr`,{children:[f.jsx(`th`,{className:`param-col`,children:`MODEL`}),f.jsx(`th`,{className:`unit-col`,children:`Unit`}),f.jsx(`th`,{className:`val-col`,children:T.name})]})}),f.jsx(`tbody`,{children:Object.entries(T.specs).map(([e,t])=>f.jsxs(`tr`,{children:[f.jsx(`td`,{className:`param-cell`,children:e}),f.jsx(`td`,{className:`unit-cell`,children:i(e,t)}),f.jsx(`td`,{className:`val-cell`,children:t})]},e))})]})]})}),k.length>0&&f.jsx(`section`,{style:m.relatedSection,children:f.jsxs(`div`,{style:m.relatedWrapper,children:[f.jsx(`h2`,{style:m.relatedHeading,children:`Other Models in this Category`}),f.jsx(`div`,{style:m.relatedDivider}),f.jsx(`div`,{style:m.relatedGrid,children:k.map(t=>f.jsxs(r,{to:`/products/detron/${e}/${encodeURIComponent(t.name)}`,className:`related-card`,children:[f.jsx(`div`,{className:`related-card-img-wrapper`,children:f.jsx(`img`,{src:t.image,alt:t.name,className:`related-card-img`,onError:e=>{e.target.src=`/images/detron.jpeg`}})}),f.jsx(`div`,{className:`related-card-bottom`,children:f.jsx(`h4`,{className:`related-card-title`,children:t.name})})]},t.name))})]})}),f.jsx(n,{})]})}var m={container:{width:`100%`,fontFamily:`var(--font-sans, 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif)`,backgroundColor:`transparent`,color:`#0f172a`,margin:0,padding:0,minHeight:`100vh`,overflowX:`hidden`},fixedHeaderGroup:{position:`fixed`,top:0,left:0,right:0,zIndex:100,width:`100%`},topBar:{backgroundColor:`#0a0a0a`,color:`#ffffff`,padding:`8px 32px`,fontSize:`11px`,display:`flex`,justifyContent:`space-between`,alignItems:`center`,borderBottom:`1px solid #222`},topBarLeft:{display:`flex`,gap:`20px`,alignItems:`center`},topBarRight:{display:`flex`,gap:`16px`,alignItems:`center`},contactItem:{color:`#f8fafc`},topContactLink:{color:`#ffffff`,cursor:`pointer`,fontWeight:`700`,fontSize:`11px`,textDecoration:`underline`},utilityLink:{color:`#e2e8f0`,textDecoration:`none`,fontWeight:`600`},warrantyBtn:{backgroundColor:`#E30613`,color:`#ffffff`,padding:`6px 12px`,borderRadius:`2px`,textDecoration:`none`,fontWeight:`700`,fontSize:`11px`},mainHeader:{display:`flex`,justifyContent:`space-between`,alignItems:`center`,padding:`16px 32px`,backgroundColor:`rgba(255, 255, 255, 0.98)`,borderBottom:`1px solid #e2e8f0`},logoGroup:{cursor:`pointer`,display:`flex`,alignItems:`center`},logoImage:{height:`32px`,width:`auto`,display:`block`,objectFit:`contain`},logoImageDetron:{height:`28px`,width:`auto`,display:`block`,objectFit:`contain`},logoDivider:{height:`24px`,width:`1px`,backgroundColor:`#cbd5e1`,margin:`0 8px`},dualLogoGroup:{display:`flex`,alignItems:`center`,gap:`16px`},logoLink:{display:`flex`,alignItems:`center`},navMenu:{display:`flex`,alignItems:`center`,gap:`28px`},navLink:{textDecoration:`none`,color:`#0f172a`,fontWeight:`700`,fontSize:`11px`,letterSpacing:`0.3px`},navLinkActive:{textDecoration:`none`,color:`#E30613`,fontWeight:`800`,fontSize:`11px`,letterSpacing:`0.3px`},contactHeaderBtn:{backgroundColor:`#000000`,color:`#ffffff`,textDecoration:`none`,padding:`8px 16px`,borderRadius:`2px`,fontWeight:`700`,fontSize:`11px`},breadcrumbWrapper:{maxWidth:`1200px`,margin:`30px auto 10px auto`,padding:`0 24px`},breadcrumb:{fontSize:`13px`,fontWeight:`500`,color:`#64748b`},breadLink:{color:`#64748b`,textDecoration:`none`,transition:`color 0.2s`},breadActive:{color:`#E30613`,fontWeight:`700`},mainSection:{width:`100%`,padding:`20px 0 50px 0`},gridWrapper:{maxWidth:`1200px`,margin:`0 auto`,padding:`0 24px`,display:`grid`,gridTemplateColumns:`repeat(auto-fit, minmax(380px, 1fr))`,gap:`40px`},leftCol:{display:`flex`,flexDirection:`column`,gap:`16px`},mainImageCard:{backgroundColor:`#f8fafc`,border:`1px solid #e2e8f0`,borderRadius:`12px`,height:`405px`,display:`flex`,alignItems:`center`,justifyContent:`center`,boxShadow:`0 8px 24px rgba(0,0,0,0.05)`},mainImage:{width:`auto`,maxWidth:`85%`,height:`auto`,maxHeight:`85%`,objectFit:`contain`},referenceText:{fontSize:`11px`,color:`#64748b`,fontWeight:`800`,letterSpacing:`1px`,textAlign:`center`},trustBanner:{backgroundColor:`#f8fafc`,border:`1px solid #e2e8f0`,borderLeft:`4px solid #E30613`,borderRadius:`8px`,padding:`12px 16px`,marginTop:`4px`,boxShadow:`0 2px 8px rgba(0, 0, 0, 0.03)`,boxSizing:`border-box`},trustBannerText:{margin:0,fontSize:`12px`,lineHeight:`1.5`,color:`#334155`,fontWeight:`600`,textAlign:`center`},rightCol:{display:`flex`,flexDirection:`column`,textAlign:`left`},productBadge:{alignSelf:`flex-start`,backgroundColor:`#f1f5f9`,color:`#0f172a`,border:`1px solid #cbd5e1`,padding:`6px 14px`,borderRadius:`30px`,fontSize:`12px`,fontWeight:`700`,letterSpacing:`0.5px`,marginBottom:`16px`},productTitle:{fontSize:`36px`,fontWeight:`900`,margin:`0 0 6px 0`,color:`#0f172a`},sizeGroupLabel:{fontSize:`14px`,fontWeight:`600`,color:`#64748b`,margin:`0 0 16px 0`},productDescription:{fontSize:`15px`,lineHeight:`1.6`,color:`#475569`,margin:`0 0 24px 0`},enquiryCard:{backgroundColor:`#ffffff`,border:`1px solid #e2e8f0`,borderRadius:`12px`,padding:`24px`,boxShadow:`0 8px 24px rgba(0,0,0,0.05)`},enquiryHeading:{fontSize:`16px`,fontWeight:`800`,color:`#0f172a`,margin:`0 0 20px 0`,borderBottom:`1px solid #e2e8f0`,paddingBottom:`10px`},formGroup:{display:`flex`,flexDirection:`column`,gap:`16px`},formRow:{display:`flex`,gap:`16px`},submitBtn:{backgroundColor:`#0f172a`,color:`#ffffff`,border:`none`,padding:`12px`,fontWeight:`800`,fontSize:`13px`,borderRadius:`4px`,cursor:`pointer`,letterSpacing:`1px`,transition:`background-color 0.2s`,boxShadow:`0 4px 12px rgba(29,78,216,0.25)`},successBox:{backgroundColor:`#ecfdf5`,border:`1px solid #a7f3d0`,color:`#065f46`,padding:`20px`,borderRadius:`8px`,textAlign:`center`},errorAlert:{backgroundColor:`#fef2f2`,border:`1px solid #fecaca`,color:`#b91c1c`,padding:`10px 12px`,borderRadius:`6px`,fontSize:`12.5px`,fontWeight:`600`,lineHeight:`1.4`},specsSection:{width:`100%`,padding:`40px 0 60px 0`,backgroundColor:`rgba(248, 250, 252, 0.52)`,borderTop:`1px solid #e2e8f0`,borderBottom:`1px solid #e2e8f0`},specsWrapper:{maxWidth:`1200px`,margin:`0 auto`,padding:`0 24px`},specsHeading:{fontSize:`24px`,fontWeight:`900`,color:`#0f172a`,margin:`0 0 10px 0`,textAlign:`left`},specsDivider:{width:`60px`,height:`4px`,backgroundColor:`#E30613`,borderRadius:`2px`,marginBottom:`20px`},relatedSection:{width:`100%`,backgroundColor:`rgba(255, 255, 255, 0.58)`,padding:`60px 0 80px 0`,borderTop:`1px solid #e2e8f0`},relatedWrapper:{maxWidth:`1200px`,margin:`0 auto`,padding:`0 24px`,textAlign:`center`},relatedHeading:{fontSize:`24px`,fontWeight:`900`,color:`#0f172a`,margin:`0 0 10px 0`},relatedDivider:{width:`60px`,height:`4px`,backgroundColor:`#E30613`,margin:`0 auto 40px auto`,borderRadius:`2px`},relatedGrid:{display:`grid`,gridTemplateColumns:`repeat(auto-fill, minmax(220px, 1fr))`,gap:`24px`,width:`100%`},errorContainer:{padding:`100px 20px`,textAlign:`center`},errorBtn:{backgroundColor:`#E30613`,color:`white`,padding:`12px 24px`,borderRadius:`4px`,textDecoration:`none`,fontWeight:`700`,display:`inline-block`,marginTop:`20px`}};export{p as default};