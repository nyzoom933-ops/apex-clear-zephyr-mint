import{a as e,c as t,r as n}from"./promo-6gJpFEv4.js";var r=[{id:`chase`,badge:`Highest APY`,bank:`Chase`,member:`Member FDIC`,term:`12 Month CD`,minimum:`$250,000 minimum`,apy:`5.50%`},{id:`cit`,badge:`Brokered CD`,bank:`CIT Bank`,member:`Member FDIC · Online`,term:`12 Month CD`,minimum:`$100,000 minimum`,apy:`5.20%`},{id:`truist`,badge:`Brokered CD`,bank:`Truist`,member:`Member FDIC`,term:`18 Month CD`,minimum:`$50,000 minimum`,apy:`4.95%`},{id:`bofa`,badge:`Brokered CD`,bank:`Bank of America`,member:`Member FDIC`,term:`18 Month CD`,minimum:`$20,000 minimum`,apy:`4.60%`}];function i(r,i){let a=i?.tiers||[];if(!a.length||!r.length)return{html:``,text:``};let o=(e,n)=>{let r=t(e)*100+n,i=Math.round(r*1e3)%10==0?2:3;return`${r.toFixed(i)}%`},c=a.map((t,i)=>{let c=r.filter(e=>t.months.includes(e.months)).map(e=>o(e.apy,t.bonusPercent)),l=[...new Set(c)],u=l.length?l.join(` / `):`—`,d=i===a.length-1,f=d?`#e7f3fb`:i%2?`#f7fbfe`:`#ffffff`;return`<tr>
      <td style="padding:11px 14px; background:${f}; ${d?`font-weight:700;`:`border-bottom:1px solid #d6e4ef;`}">${s(n(t))}</td>
      <td align="center" style="padding:11px 14px; background:${f}; ${d?`font-weight:700;`:`border-bottom:1px solid #d6e4ef;`}">${s(e(t.bonusPercent))}</td>
      <td align="center" style="padding:11px 14px; background:${f}; color:#006fcf; font-weight:700; ${d?``:`border-bottom:1px solid #d6e4ef;`}">${s(u)}</td>
    </tr>`}).join(``),l=a.map(t=>{let i=r.filter(e=>t.months.includes(e.months)).map(e=>`${o(e.apy,t.bonusPercent)} (${e.months}-month)`);return`${n(t)} · ${e(t.bonusPercent)} · ${i.join(`, `)||`—`}`}).join(`
`);return{html:`<p style="margin:0 0 8px 0; font-family:Arial, Helvetica, sans-serif; font-size:16px; font-weight:700; color:#12315c;">Promotional bonus rates</p>
    <p style="margin:0 0 12px 0; font-family:Arial, Helvetica, sans-serif; font-size:13px; line-height:19px; color:#5a6a7a;">These bonuses apply to our promotional certificate terms, based on the qualifying deposit.</p>
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="border:1px solid #d6e4ef;">
      <tr>
        <td style="background:#12315c; color:#ffffff; padding:10px 14px; font-size:11px; font-weight:700;">Qualifying Deposit</td>
        <td align="center" style="background:#12315c; color:#ffffff; padding:10px 14px; font-size:11px; font-weight:700;">Additional Bonus</td>
        <td align="center" style="background:#12315c; color:#ffffff; padding:10px 14px; font-size:11px; font-weight:700;">Total Promotional APY</td>
      </tr>
      ${c}
    </table>`,text:l}}function a(e){let t=e?.trim()||``;if(!/^data:image\//i.test(t))return``;let n=0,r=`${t.length}:${t.slice(0,240)}`;for(let e=0;e<r.length;e+=1)n=n*33+r.charCodeAt(e)>>>0;return`/email-logo?v=${n.toString(36)}`}function o(e){return/^[aeiou]/i.test(e.trim())?`an`:`a`}function s(e){return e.replace(/[&<>"]/g,e=>e===`&`?`&amp;`:e===`<`?`&lt;`:e===`>`?`&gt;`:`&quot;`)}function c(e,t){let n=e.trim();return/^https?:\/\//i.test(n)?`${n}${n.includes(`?`)?`&`:`?`}offer=${encodeURIComponent(t)}`:``}function l(e=new Date){let t=[`January`,`February`,`March`,`April`,`May`,`June`,`July`,`August`,`September`,`October`,`November`,`December`],n=e.getUTCDate(),r=n%100;return`${n}${r>=11&&r<=13?`th`:n%10==1?`st`:n%10==2?`nd`:n%10==3?`rd`:`th`} ${t[e.getUTCMonth()]} ${e.getUTCFullYear()}`}function u(e){return`<table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin:0 auto;"><tr><td align="center" bgcolor="#006fcf" style="background:#006fcf; border-radius:6px;"><a href="${s(e||`#`)}" target="_blank" style="display:inline-block; padding:12px 18px; font-family:Arial, Helvetica, sans-serif; font-size:14px; font-weight:700; letter-spacing:0.2px; line-height:18px; color:#ffffff; text-decoration:none; background:#006fcf; border:1px solid #006fcf; border-radius:6px;">${s(`Apply now`)}</a></td></tr></table>`}function d(e,t){let n=[e.term,e.minimum,e.member].filter(Boolean).map(e=>s(e)).join(`<br>`);return`<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="border:1px solid #d6e4ef;">
    <tr><td style="background:#006fcf; padding:10px; text-align:center; color:#ffffff; font-family:Arial, Helvetica, sans-serif; font-weight:700; letter-spacing:0.6px;">${s(e.bank)}</td></tr>
    <tr><td style="padding:18px 12px 6px; text-align:center; background:#f7fbfe; font-family:Arial, Helvetica, sans-serif;"><span style="font-size:32px; line-height:36px; font-weight:700; color:#12315c;">${s(e.apy.replace(/\s*APY/i,``))}</span><br><span style="color:#006fcf; font-weight:700; letter-spacing:1px;">APY</span></td></tr>
    <tr><td style="padding:4px 12px 14px; text-align:center; background:#f7fbfe; font-family:Arial, Helvetica, sans-serif; font-size:12px; line-height:18px; color:#3d3d3d;">${e.badge?`<span style="color:#006fcf; font-weight:700;">${s(e.badge)}</span><br>`:``}${n}</td></tr>
    <tr><td align="center" style="padding:0 12px 16px; background:#f7fbfe;">${u(t)}</td></tr>
  </table>`}function f(e){let t=e.company.trim()||`Wealth`,n=e.leadName.trim()||`Client`,u=e.advisor,f=u?.name?.trim()||t,p=u?.role?.trim()||``,m=u?.personalPhone?.trim()||u?.phone?.trim()||e.companyPhone?.trim()||``,h=u?.email?.trim()||u?.mailbox?.trim()||``,g=l(),_=(e.offers?.length?e.offers:r).map(t=>({offer:t,href:c(e.link||``,t.id)})),v=i(e.terms||[],e.promo),y=[],b=_.length===3?3:2;for(let e=0;e<_.length;e+=b){let t=_.slice(e,e+b);y.push(`<tr>${t.map((e,n)=>`<td class="stack" width="${t.length===3?`33%`:t.length===1?`100%`:`50%`}" valign="top" style="${t.length===1?`padding:0 0 12px;`:n===0?`padding:0 6px 12px 0;`:n===t.length-1?`padding:0 0 12px 6px;`:`padding:0 6px 12px;`}">${d(e.offer,e.href)}</td>`).join(``)}</tr>`)}let x=[`Dedicated wealth guidance throughout the inquiry process`,`Competitive fixed-rate CD opportunities from leading U.S. banks`,`FDIC-eligible deposits, subject to applicable limits`,`Ongoing cash-management and portfolio support`].map(e=>`<tr><td style="padding:3px 8px 3px 0; color:#006fcf; font-size:14px;">✓</td><td style="padding:3px 0; font-family:Arial, Helvetica, sans-serif; font-size:14px; line-height:20px; color:#3d3d3d;">${e}</td></tr>`).join(``),S=[[`Direct Access`,`Clear points of contact when decisions need attention.`],[`Integrated View`,`Banking, investing and planning considered together.`],[`Ongoing Review`,`Strategies revisited as markets and priorities evolve.`],[`Generational Focus`,`Support for preserving and transitioning wealth over time.`]],C=(e,t,n)=>`<td class="stack" width="50%" valign="top" style="width:50%; background:${n?`#f7fbfe`:`#ffffff`}; border:1px solid #d6e4ef; padding:16px 18px; font-family:Arial, Helvetica, sans-serif;">
        <p style="margin:0; font-size:14px; line-height:18px; font-weight:700; color:#12315c;">${e}</p>
        <p style="margin:6px 0 0 0; font-size:13px; line-height:18px; color:#3d3d3d;">${t}</p>
      </td>`,w=[S.slice(0,2),S.slice(2)].map((e,t)=>`<tr>${e.map(([e,n],r)=>C(e,n,(t+r)%2==0)).join(``)}</tr>`).join(``),T=e.callLink?.trim()||``,E=T?`<a href="${s(T)}" style="display:inline-block; border:1px solid #12315c; color:#12315c; font-family:Arial, Helvetica, sans-serif; font-size:12px; font-weight:700; letter-spacing:0.6px; text-decoration:none; padding:10px 14px;">CONTACT</a>`:``,D=[`Dear ${n},`,`${t} extends its warm regards and appreciation following your recent consultation with ${o(t)} ${t} financial advisor.`,`This week's brokered CD rates`,_.map(e=>`${e.offer.bank} ${e.offer.term} ${e.offer.apy} APY`).join(`
`),v.text,e.link?`Apply\n${e.link}`:``,e.callLink?`Request a call\n${e.callLink}`:``,`Best regards,`,f,p,m,h].filter(Boolean).join(`

`),O=a(e.logo),k=O?`<img src="${O}" alt="${s(t)}" height="32" style="display:block;height:32px;width:auto;max-width:180px;border:0;">`:`<p style="margin:0; font-family:Arial, Helvetica, sans-serif; font-size:22px; font-weight:700; letter-spacing:0.4px; color:#ffffff;">${s(t.toUpperCase())}</p>`,A=`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${s(t)} | Brokered CD rates</title>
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
  <div style="display:none; max-height:0; overflow:hidden;">Brokered CD rates from ${s(t)}.</div>
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background:#f2f5f8;">
    <tr><td align="center" style="padding:20px 10px;">
      <table role="presentation" class="email-container" width="640" cellspacing="0" cellpadding="0" border="0" style="max-width:640px; width:100%; background:#ffffff;">
        <tr><td style="background:#006fcf; padding:16px 32px;">${k}</td></tr>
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
          <p style="margin:0 0 12px 0;">Dear ${s(n)},</p>
          <p style="margin:0 0 12px 0;">${s(t)} extends its warm regards and appreciation following your recent consultation with ${o(t)} ${s(t)} financial advisor. The session was designed to be both insightful and valuable, helping to shape and strengthen each client's financial path. It is ${s(t)}'s priority to ensure that every interaction provides meaningful guidance as clients move toward their financial goals.</p>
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
              <p style="margin:0; font-family:Arial, Helvetica, sans-serif; font-size:15px; line-height:22px; color:#3d3d3d;">${s(t)} is committed to building stronger futures for our clients and their families, with competitive deposit opportunities from leading U.S. banks.</p>
            </td></tr>
          </table>
        </td></tr>
        <tr><td style="padding:8px 32px 4px 32px;">
          <p style="margin:0; font-family:Arial, Helvetica, sans-serif; font-size:12px; letter-spacing:0.08em; text-transform:uppercase; color:#1d8ece; font-weight:700;">Brokered CD rates</p>
          <p style="margin:6px 0 0 0; font-family:Arial, Helvetica, sans-serif; font-size:22px; line-height:28px; font-weight:700; color:#12315c;">Rates from other banks</p>
          <p style="margin:4px 0 14px 0; font-family:Arial, Helvetica, sans-serif; font-size:13px; color:#5a6a7a;">Rates shown as provided · ${s(g)}</p>
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">${y.join(``)}</table>
        </td></tr>
        ${v.html?`<tr><td style="padding:18px 32px 8px 32px; background:#ffffff;">${v.html}</td></tr>`:``}
        <tr><td style="padding:18px 32px 8px 32px;">
          <p style="margin:0 0 8px 0; font-family:Arial, Helvetica, sans-serif; font-size:16px; font-weight:700; color:#12315c;">Why invest through ${s(t)}?</p>
          <table role="presentation" cellspacing="0" cellpadding="0" border="0">${x}</table>
          <p style="margin:12px 0 0 0; font-family:Arial, Helvetica, sans-serif; font-size:11px; line-height:16px; color:#5a6a7a;">Rates are subject to change. APY = Annual Percentage Yield. Confirm current availability, rate and terms with ${s(t)} before opening. FDIC insurance is subject to applicable ownership categories and limits.</p>
        </td></tr>
        <tr><td style="padding:8px 32px 8px 32px;">
          <p style="margin:0; font-family:Arial, Helvetica, sans-serif; font-size:16px; font-weight:700; color:#12315c;">CD Deposit Solutions</p>
          <p style="margin:4px 0 0 0; font-size:13px; line-height:19px; color:#5a6a7a;">Explore competitive rates and flexible terms designed to help you grow your cash with confidence.</p>
          <p style="margin:8px 0 0 0; font-size:13px; line-height:20px; color:#3d3d3d;">✓ Terms from 6 to 60 months<br>✓ Competitive fixed rates<br>✓ Eligible for FDIC coverage</p>
          <p style="margin:16px 0 0 0; font-family:Arial, Helvetica, sans-serif; font-size:16px; font-weight:700; color:#12315c;">Fixed Income Solutions</p>
          <p style="margin:4px 0 0 0; font-size:13px; line-height:19px; color:#5a6a7a;">Build a resilient, income-generating portfolio across a broad range of fixed income investments — from government bonds to corporate bonds and certificates of deposit.</p>
        </td></tr>
        <tr><td style="padding:18px 32px 8px 32px;">
          <p style="margin:0 0 10px 0; font-family:Arial, Helvetica, sans-serif; font-size:16px; font-weight:700; color:#12315c;">Why clients choose ${s(t)}</p>
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="border-collapse:collapse;">${w}</table>
        </td></tr>
        <tr><td style="padding:8px 32px 18px 32px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background:#f7fbfe;">
            <tr><td style="padding:16px;">
              <p style="margin:0; font-size:15px; font-weight:700; color:#12315c;">We're here for you</p>
              <p style="margin:4px 0 10px 0; font-size:13px; line-height:18px; color:#5a6a7a;">Continue the conversation with ${s(f)}.</p>
              ${E}
            </td></tr>
          </table>
          <p style="margin:16px 0 0 0; font-size:16px; font-weight:700; color:#12315c;">${s(f)}</p>
          <p style="margin:2px 0 0 0; font-size:13px; line-height:18px; color:#5a6a7a;">${s(p||t)}<br>${s(t)}${m?`<br>${s(m)}`:``}${h?`<br>${s(h)}`:``}</p>
        </td></tr>
        <tr><td style="padding:16px 24px 22px 24px; background:#12315c;">
          <p style="margin:0; font-family:Arial, Helvetica, sans-serif; font-size:11px; line-height:16px; color:#ffffff;">${s(t)} banking products and services are subject to approval. Eligible deposits are insured by the FDIC up to $250,000 per depositor, per insured bank, per ownership category. Brokered CDs are obligations of the issuing bank, not of ${s(t)}, and are subject to the issuing bank's terms.</p>
          <p style="margin:10px 0 0 0; font-family:Arial, Helvetica, sans-serif; font-size:11px; line-height:16px; color:#ffffff;">Federal law requires us to obtain, verify and record information that identifies each person who opens an account. The information you provide may be used to verify your identity. This message is not an offer or a commitment to open an account.</p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;return{subject:`${t} | Brokered CD rates`,text:D,html:A}}function p(e,t,n){let r=(e||``).trim().replace(/\/$/,``);return f({leadName:`Client`,company:`Wealth`,advisor:t,portalUrl:r,companyPhone:n,link:r?`${r}/onboarding?invite=preview`:``}).html}export{p as n,f as r,r as t};