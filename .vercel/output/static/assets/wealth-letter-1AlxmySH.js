var e=[{id:`chase`,badge:`Highest APY`,bank:`Chase`,member:`Member FDIC`,term:`12 Month CD`,minimum:`$250,000 minimum`,apy:`5.50%`},{id:`cit`,badge:`Brokered CD`,bank:`CIT Bank`,member:`Member FDIC · Online`,term:`12 Month CD`,minimum:`$100,000 minimum`,apy:`5.20%`},{id:`truist`,badge:`Brokered CD`,bank:`Truist`,member:`Member FDIC`,term:`18 Month CD`,minimum:`$50,000 minimum`,apy:`4.95%`},{id:`bofa`,badge:`Brokered CD`,bank:`Bank of America`,member:`Member FDIC`,term:`18 Month CD`,minimum:`$20,000 minimum`,apy:`4.60%`}];function t(e){let t=e?.trim()||``;if(!/^data:image\//i.test(t))return``;let n=0,r=`${t.length}:${t.slice(0,240)}`;for(let e=0;e<r.length;e+=1)n=n*33+r.charCodeAt(e)>>>0;return`/email-logo?v=${n.toString(36)}`}function n(e){return/^[aeiou]/i.test(e.trim())?`an`:`a`}function r(e){return e.replace(/[&<>"]/g,e=>e===`&`?`&amp;`:e===`<`?`&lt;`:e===`>`?`&gt;`:`&quot;`)}function i(e,t){let n=e.trim();return/^https?:\/\//i.test(n)?`${n}${n.includes(`?`)?`&`:`?`}offer=${encodeURIComponent(t)}`:``}function a(e=new Date){let t=[`January`,`February`,`March`,`April`,`May`,`June`,`July`,`August`,`September`,`October`,`November`,`December`],n=e.getUTCDate(),r=n%100;return`${n}${r>=11&&r<=13?`th`:n%10==1?`st`:n%10==2?`nd`:n%10==3?`rd`:`th`} ${t[e.getUTCMonth()]} ${e.getUTCFullYear()}`}function o(e){return`<table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin:0 auto;"><tr><td align="center" bgcolor="#006fcf" style="background:#006fcf; border-radius:6px;"><a href="${r(e||`#`)}" target="_blank" style="display:inline-block; padding:12px 18px; font-family:Arial, Helvetica, sans-serif; font-size:14px; font-weight:700; letter-spacing:0.2px; line-height:18px; color:#ffffff; text-decoration:none; background:#006fcf; border:1px solid #006fcf; border-radius:6px;">${r(`Apply now`)}</a></td></tr></table>`}function s(e,t){let n=[e.term,e.minimum,e.member].filter(Boolean).map(e=>r(e)).join(`<br>`);return`<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="border:1px solid #d6e4ef;">
    <tr><td style="background:#006fcf; padding:10px; text-align:center; color:#ffffff; font-family:Arial, Helvetica, sans-serif; font-weight:700; letter-spacing:0.6px;">${r(e.bank)}</td></tr>
    <tr><td style="padding:18px 12px 6px; text-align:center; background:#f7fbfe; font-family:Arial, Helvetica, sans-serif;"><span style="font-size:32px; line-height:36px; font-weight:700; color:#12315c;">${r(e.apy.replace(/\s*APY/i,``))}</span><br><span style="color:#006fcf; font-weight:700; letter-spacing:1px;">APY</span></td></tr>
    <tr><td style="padding:4px 12px 14px; text-align:center; background:#f7fbfe; font-family:Arial, Helvetica, sans-serif; font-size:12px; line-height:18px; color:#3d3d3d;">${e.badge?`<span style="color:#006fcf; font-weight:700;">${r(e.badge)}</span><br>`:``}${n}</td></tr>
    <tr><td align="center" style="padding:0 12px 16px; background:#f7fbfe;">${o(t)}</td></tr>
  </table>`}function c(o){let c=o.company.trim()||`Wealth`,l=o.leadName.trim()||`Client`,u=o.advisor,d=u?.name?.trim()||c,f=u?.role?.trim()||``,p=u?.personalPhone?.trim()||u?.phone?.trim()||o.companyPhone?.trim()||``,m=u?.email?.trim()||u?.mailbox?.trim()||``,h=a(),g=(o.offers?.length?o.offers:e).map(e=>({offer:e,href:i(o.link||``,e.id)})),_=[],v=g.length===3?3:2;for(let e=0;e<g.length;e+=v){let t=g.slice(e,e+v);_.push(`<tr>${t.map((e,n)=>`<td class="stack" width="${t.length===3?`33%`:t.length===1?`100%`:`50%`}" valign="top" style="${t.length===1?`padding:0 0 12px;`:n===0?`padding:0 6px 12px 0;`:n===t.length-1?`padding:0 0 12px 6px;`:`padding:0 6px 12px;`}">${s(e.offer,e.href)}</td>`).join(``)}</tr>`)}let y=[`Dedicated wealth guidance throughout the inquiry process`,`Competitive fixed-rate CD opportunities from leading U.S. banks`,`FDIC-eligible deposits, subject to applicable limits`,`Ongoing cash-management and portfolio support`].map(e=>`<tr><td style="padding:3px 8px 3px 0; color:#006fcf; font-size:14px;">✓</td><td style="padding:3px 0; font-family:Arial, Helvetica, sans-serif; font-size:14px; line-height:20px; color:#3d3d3d;">${e}</td></tr>`).join(``),b=[[`Direct Access`,`Clear points of contact when decisions need attention.`],[`Integrated View`,`Banking, investing and planning considered together.`],[`Ongoing Review`,`Strategies revisited as markets and priorities evolve.`],[`Generational Focus`,`Support for preserving and transitioning wealth over time.`]],x={html:[b.slice(0,2),b.slice(2)].map(e=>`<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin:0 0 8px 0; border-collapse:separate; border-spacing:8px 0;"><tr>${e.map(([e,t])=>`<td class="stack" width="50%" valign="top" align="left" style="width:50%; padding:16px 14px; background:#ffffff; border:1px solid #d6e4ef; border-bottom:3px solid #006fcf; font-family:Arial, Helvetica, sans-serif; text-align:left;"><p style="margin:0; font-size:14px; line-height:17px; font-weight:700; color:#12315c;">${r(e)}</p><p style="margin:6px 0 0 0; font-size:12px; line-height:16px; color:#3d3d3d;">${r(t)}</p></td>`).join(``)}</tr></table>`).join(``),text:b.map(([e,t])=>`${e}\n${t}`).join(`

`)},S=o.callLink?.trim()||``,C=o.companyPhone?.trim()||p,w=C.replace(/[^\d+]/g,``),T=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m)?`mailto:${m}`:``,E=e=>`<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#12315c" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-2px;margin-right:6px;">${e}</svg>`,D=(e,t,n)=>`<a href="${r(e)}" style="display:inline-block; border:1px solid #12315c; color:#12315c; font-family:Arial, Helvetica, sans-serif; font-size:12px; font-weight:700; letter-spacing:0.4px; line-height:16px; text-decoration:none; padding:10px 12px; background:#ffffff;">${n}${r(t)}</a>`,O=[w?D(`tel:${w}`,`Call ${C}`,E(`<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.35 1.9.66 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.31 1.85.53 2.81.66A2 2 0 0 1 22 16.92z"/>`)):``,S?D(S,`Call back`,E(`<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>`)):``,T?D(T,`Email`,E(`<path d="M4 4h16v16H4z"/><path d="m22 6-10 7L2 6"/>`)):``].filter(Boolean),k=O.length?`<table role="presentation" cellspacing="0" cellpadding="0" border="0"><tr>${O.map(e=>`<td class="stack" style="padding:0 8px 8px 0;">${e}</td>`).join(``)}</tr></table>`:``,A=[`Dear ${l},`,`${c} extends its warm regards and appreciation following your recent consultation with ${n(c)} ${c} financial advisor.`,`This week's brokered CD rates`,g.map(e=>`${e.offer.bank} ${e.offer.term} ${e.offer.apy} APY`).join(`
`),x.text,o.link?`Apply\n${o.link}`:``,w?`Call ${C}`:``,S?`Call back\n${S}`:``,T?`Email ${m}`:``,`Best regards,`,d,f,p,m].filter(Boolean).join(`

`),j=t(o.logo),M=j?`<img src="${j}" alt="${r(c)}" height="32" style="display:block;height:32px;width:auto;max-width:180px;border:0;">`:`<p style="margin:0; font-family:Arial, Helvetica, sans-serif; font-size:22px; font-weight:700; letter-spacing:0.4px; color:#ffffff;">${r(c.toUpperCase())}</p>`,N=`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${r(c)} | Brokered CD rates</title>
  <style type="text/css">
    body, table, td, a { -webkit-text-size-adjust:100%; -ms-text-size-adjust:100%; }
    table, td { mso-table-lspace:0pt; mso-table-rspace:0pt; }
    body { margin:0 !important; padding:0 !important; width:100% !important; }
    @media screen and (max-width:600px) {
      .email-container { width:100% !important; }
      .stack { display:block !important; width:100% !important; }
    }
  </style>
</head>
<body style="margin:0; padding:0; background:#f2f5f8; font-family:Arial, Helvetica, sans-serif; color:#1a1a1a;">
  <div style="display:none; max-height:0; overflow:hidden;">Brokered CD rates from ${r(c)}.</div>
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background:#f2f5f8;">
    <tr><td align="center" style="padding:20px 10px;">
      <table role="presentation" class="email-container" width="640" cellspacing="0" cellpadding="0" border="0" style="max-width:640px; width:100%; background:#ffffff;">
        <tr><td style="background:#006fcf; padding:16px 32px;">${M}</td></tr>
        <tr><td style="background:#12315c; height:4px; font-size:0; line-height:0;">&nbsp;</td></tr>
        <tr><td style="padding:0;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
            <tr><td style="background:#12315c; padding:22px 32px;">
              <p style="margin:0; font-family:Arial, Helvetica, sans-serif; font-size:26px; line-height:32px; font-weight:700; color:#ffffff;">Solutions today.</p>
              <p style="margin:2px 0 0 0; font-family:Arial, Helvetica, sans-serif; font-size:26px; line-height:32px; font-weight:700; color:#ffffff;">Security for tomorrow.</p>
            </td></tr>
            <tr><td style="background:#f7fbfe; padding:16px 32px;">
              <p style="margin:0; font-family:Arial, Helvetica, sans-serif; font-size:15px; line-height:22px; color:#1d8ece;">We help you grow, preserve and transition wealth with confidence — so you can focus on what matters most.</p>
            </td></tr>
          </table>
        </td></tr>
        <tr><td style="padding:22px 32px 8px 32px; font-family:Arial, Helvetica, sans-serif; font-size:15px; line-height:23px; color:#3d3d3d;">
          <p style="margin:0 0 12px 0;">Dear ${r(l)},</p>
          <p style="margin:0 0 12px 0;">${r(c)} extends its warm regards and appreciation following your recent consultation with ${n(c)} ${r(c)} financial advisor. The session was designed to be both insightful and valuable, helping to shape and strengthen each client's financial path. It is ${r(c)}'s priority to ensure that every interaction provides meaningful guidance as clients move toward their financial goals.</p>
          <p style="margin:0;">As part of your ongoing investment and cash-management strategy, we wanted to share information about Certificates of Deposit (CDs), which may appeal to investors seeking safety, predictable returns and preservation of capital.</p>
        </td></tr>
        <tr><td style="padding:18px 26px 18px 26px;">
          <p style="margin:0 0 10px 0; font-family:Arial, Helvetica, sans-serif; font-size:12px; letter-spacing:1px; font-weight:700; color:#1d8ece;">WHAT WE OFFER</p>
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
            <tr>
              ${[[`Personalized Wealth Strategy`,`Coordinated planning across investments, liquidity needs and long-term objectives.`],[`Banking & Cash Management`,`Deposit, savings and cash-flow solutions structured around your spending requirements.`],[`Investment & Income Planning`,`Diversified portfolio strategies focused on income, resilience and capital preservation.`]].map(([e,t])=>`<td class="stack" width="33%" valign="top" style="padding:6px;"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background:#f7fbfe; border-top:3px solid #006fcf;"><tr><td style="padding:14px 12px; font-family:Arial, Helvetica, sans-serif;"><p style="margin:0; font-size:14px; line-height:18px; font-weight:700; color:#12315c;">${e}</p><p style="margin:6px 0 0 0; font-size:12px; line-height:17px; color:#3d3d3d;">${t}</p></td></tr></table></td>`).join(``)}
            </tr>
          </table>
        </td></tr>
        <tr><td style="padding:0;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
            <tr><td style="background:#12315c; padding:16px 32px;">
              <p style="margin:0; font-family:Arial, Helvetica, sans-serif; font-size:18px; font-weight:700; color:#ffffff;">Strength. Stability. Stewardship.</p>
            </td></tr>
            <tr><td style="background:#f7fbfe; padding:16px 32px;">
              <p style="margin:0; font-family:Arial, Helvetica, sans-serif; font-size:15px; line-height:22px; color:#3d3d3d;">${r(c)} is committed to building stronger futures for our clients and their families, with competitive deposit opportunities from leading U.S. banks.</p>
            </td></tr>
          </table>
        </td></tr>
        <tr><td style="padding:8px 32px 4px 32px;">
          <p style="margin:0; font-family:Arial, Helvetica, sans-serif; font-size:12px; letter-spacing:0.08em; text-transform:uppercase; color:#1d8ece; font-weight:700;">Brokered CD rates</p>
          <p style="margin:6px 0 0 0; font-family:Arial, Helvetica, sans-serif; font-size:22px; line-height:28px; font-weight:700; color:#12315c;">Rates from other banks</p>
          <p style="margin:4px 0 14px 0; font-family:Arial, Helvetica, sans-serif; font-size:13px; color:#5a6a7a;">Rates shown as provided · ${r(h)}</p>
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">${_.join(``)}</table>
        </td></tr>
        <tr><td style="padding:18px 32px 8px 32px;">
          <p style="margin:0 0 8px 0; font-family:Arial, Helvetica, sans-serif; font-size:16px; font-weight:700; color:#12315c;">Why invest through ${r(c)}?</p>
          <table role="presentation" cellspacing="0" cellpadding="0" border="0">${y}</table>
          <p style="margin:12px 0 0 0; font-family:Arial, Helvetica, sans-serif; font-size:11px; line-height:16px; color:#5a6a7a;">Rates are subject to change. APY = Annual Percentage Yield. Confirm current availability, rate and terms with ${r(c)} before opening. FDIC insurance is subject to applicable ownership categories and limits.</p>
        </td></tr>
        <tr><td style="padding:8px 24px 8px 24px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="border-collapse:separate; border-spacing:8px 0;">
            <tr>
              <td class="stack" width="50%" valign="top" style="width:50%; background:#f7fbfe; border-bottom:3px solid #006fcf; padding:16px 14px; font-family:Arial, Helvetica, sans-serif;">
                <p style="margin:0; font-size:16px; line-height:20px; font-weight:700; color:#12315c;">CD Deposit Solutions</p>
                <p style="margin:6px 0 0 0; font-size:13px; line-height:19px; color:#5a6a7a;">Explore competitive rates and flexible terms designed to help you grow your cash with confidence.</p>
                <p style="margin:8px 0 0 0; font-size:13px; line-height:20px; color:#3d3d3d;">✓ Terms from 6 to 60 months<br>✓ Competitive fixed rates<br>✓ Eligible for FDIC coverage</p>
              </td>
              <td class="stack" width="50%" valign="top" style="width:50%; background:#ffffff; border:1px solid #d6e4ef; border-bottom:3px solid #12315c; padding:16px 14px; font-family:Arial, Helvetica, sans-serif;">
                <p style="margin:0; font-size:16px; line-height:20px; font-weight:700; color:#12315c;">Fixed Income Solutions</p>
                <p style="margin:6px 0 0 0; font-size:13px; line-height:19px; color:#5a6a7a;">Build a resilient, income-generating portfolio across a broad range of fixed income investments — from government bonds to corporate bonds and certificates of deposit.</p>
              </td>
            </tr>
          </table>
        </td></tr>
        <tr><td style="padding:18px 24px 8px 24px;">
          <p style="margin:0 0 10px 0; font-family:Arial, Helvetica, sans-serif; font-size:16px; font-weight:700; color:#12315c;">Why clients choose ${r(c)}</p>
          ${x.html}
        </td></tr>
        <tr><td style="padding:8px 32px 18px 32px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background:#f7fbfe;">
            <tr><td style="padding:16px;">
              <p style="margin:0; font-size:15px; font-weight:700; color:#12315c;">We're here for you</p>
              <p style="margin:4px 0 10px 0; font-size:13px; line-height:18px; color:#5a6a7a;">Continue the conversation with ${r(d)}.</p>
              ${k}
            </td></tr>
          </table>
          <p style="margin:16px 0 0 0; font-size:16px; font-weight:700; color:#12315c;">${r(d)}</p>
          <p style="margin:2px 0 0 0; font-size:13px; line-height:18px; color:#5a6a7a;">${r(f||c)}<br>${r(c)}${p?`<br>${r(p)}`:``}${m?`<br>${r(m)}`:``}</p>
        </td></tr>
        <tr><td style="padding:16px 24px 22px 24px; background:#12315c;">
          <p style="margin:0; font-family:Arial, Helvetica, sans-serif; font-size:11px; line-height:16px; color:#ffffff;">${r(c)} banking products and services are subject to approval. Eligible deposits are insured by the FDIC up to $250,000 per depositor, per insured bank, per ownership category. Brokered CDs are obligations of the issuing bank, not of ${r(c)}, and are subject to the issuing bank's terms.</p>
          <p style="margin:10px 0 0 0; font-family:Arial, Helvetica, sans-serif; font-size:11px; line-height:16px; color:#ffffff;">Federal law requires us to obtain, verify and record information that identifies each person who opens an account. The information you provide may be used to verify your identity. This message is not an offer or a commitment to open an account.</p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;return{subject:`${c} | Brokered CD rates`,text:A,html:N}}function l(e,t,n){let r=(e||``).trim().replace(/\/$/,``);return c({leadName:`Client`,company:`Wealth`,advisor:t,portalUrl:r,companyPhone:n,link:r?`${r}/onboarding?invite=preview`:``}).html}export{l as n,c as r,e as t};