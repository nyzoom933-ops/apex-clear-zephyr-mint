import{Jn as e}from"./site-header-Cg20fRuV.js";import{t}from"./createLucideIcon-wOE7gYG9.js";import{a as n,c as r,o as i,r as a}from"./promo-6gJpFEv4.js";import{n as o}from"./wealth-letter-1AlxmySH.js";var s=t(`menu`,[[`path`,{d:`M4 12h16`,key:`1lakjw`}],[`path`,{d:`M4 18h16`,key:`19g7jn`}],[`path`,{d:`M4 6h16`,key:`1o0s65`}]]),c=t(`x`,[[`path`,{d:`M18 6 6 18`,key:`1bl5f8`}],[`path`,{d:`m6 6 12 12`,key:`d8bk6v`}]]);function l(e){return d[e]?.label||e}var u=new Set([`lead_intro`,`lead_application`,`lead_promo`,`lead_invite_reminder`,`lead_extension`,`lead_htr`,`lead_htr_call`,`lead_followup`,`lead_promo_reminder`,`lead_exclusive`,`lead_exclusive_fdic`,`lead_cdars`,`lead_cdars_intro`,`lead_wealth`,`lead_account_ready`,`invoice_advisor`,`inbox_note`,`portal_login`]),d={application_submitted:{label:`Application received`,clientSubject:`We received your application`,clientLead:`We received your {{company}} application.`,clientNext:`We will review it and email you when there is an update.`,adminSubject:`New application from {{name}}`,adminLead:`{{name}} ({{email}}) submitted an application.`},application_approved:{label:`Application approved`,clientSubject:`Your investor portal is open`,clientLead:`Your application is approved. The investor portal is open for this email address.`,clientNext:`Sign in with this email and the password from your application. Open Funding to choose a certificate.`,adminSubject:`Application approved for {{name}}`,adminLead:`{{name}} ({{email}}) was approved. Their investor sign-in is active.`},portal_login:{label:`Portal sign-in`,clientSubject:`Your investor portal sign-in`,clientLead:`A sign-in for the investor portal is ready. Use the email and temporary password below.`,clientNext:`After you sign in, open Manage and choose Change password. Enter the temporary password, then a new password of at least 8 characters, and save it.`,adminSubject:`Portal sign-in sent to {{name}}`,adminLead:`A portal sign-in was emailed to {{name}} ({{email}}). The temporary password is not included here.`},application_hold:{label:`Application on hold`,clientSubject:`Your application is on hold`,clientLead:`Your application is on hold while the desk reviews it. The investor portal stays closed.`,clientNext:`No funding can start yet. Watch for another email when the application moves back to review or is approved.`,adminSubject:`Application on hold for {{name}}`,adminLead:`{{name}} ({{email}}) was placed on hold.`},application_pending:{label:`Application in review`,clientSubject:`Your application is in review`,clientLead:`Your application is in review again. The investor portal stays closed until it is approved.`,clientNext:`Nothing else is required unless the desk asks for another document.`,adminSubject:`Application returned to review for {{name}}`,adminLead:`{{name}} ({{email}}) was returned to pending review.`},investment_submitted:{label:`Certificate requested`,clientSubject:`We received your certificate request`,clientLead:`Your certificate request is recorded. It is not funded until you accept the terms and the advisor confirms payment.`,clientNext:`Sign in, open the certificate, and accept the terms. Do not send a wire yet.`,adminSubject:`New certificate request from {{name}}`,adminLead:`{{name}} ({{email}}) requested a certificate.`},terms_accepted:{label:`Terms accepted`,clientSubject:`Your certificate terms are accepted`,clientLead:`Your application signature is now on this certificate. The request is waiting for an advisor call.`,clientNext:`Wait for your advisor. If you asked not to be called, they will use email. Do not send funds until funding instructions are in the portal.`,adminSubject:`{{name}} accepted certificate terms`,adminLead:`{{name}} ({{email}}) accepted the investment terms.`},approved_phone:{label:`Approved by phone`,clientSubject:`Your certificate was approved by phone`,clientLead:`Your advisor approved this certificate by phone. It is still not active.`,clientNext:`Wait for the invoice in your portal. Send the wire only after that invoice is there.`,adminSubject:`Certificate approved by phone for {{name}}`,adminLead:`{{name}} ({{email}}) was marked approved by phone.`},instructions_sent:{label:`Invoice generated`,clientSubject:`Your payment invoice is ready`,clientLead:`Your payment invoice is ready in the portal. The certificate stays pending until the wire is confirmed.`,clientNext:`Send the wire using the invoice in the portal, then upload the bank confirmation on this certificate.`,adminSubject:`Invoice generated for {{name}}`,adminLead:`An invoice was generated for {{name}} ({{email}}).`},payment_uploaded:{label:`Wire confirmation`,clientSubject:`We received your wire confirmation`,clientLead:`Your wire confirmation is with your advisor. The certificate is not active yet.`,clientNext:`Nothing else is required. The certificate moves to Active CDs after the advisor approves the payment.`,adminSubject:`Wire confirmation from {{name}}`,adminLead:`{{name}} ({{email}}) uploaded a wire confirmation.`},payment_rejected:{label:`Wire confirmation rejected`,clientSubject:`Please upload the wire confirmation again`,clientLead:`The wire confirmation was not accepted.`,clientNext:`Upload a new confirmation from the investment. The certificate stays inactive until your advisor approves the payment.`,adminSubject:`Wire confirmation rejected for {{name}}`,adminLead:`The wire confirmation for {{name}} ({{email}}) was rejected.`},payment_approved:{label:`Payment receipt`,clientSubject:`Your payment receipt`,clientLead:`Your advisor approved the payment. This certificate is active. The payment receipt is attached.`,clientNext:`Open Active CDs in the portal to see the term, APY, and maturity date. Keep the receipt with your records.`,adminSubject:`Payment receipt for {{name}}`,adminLead:`Payment was approved for {{name}} ({{email}}). The certificate is active and the receipt is attached.`},investment_cancelled:{label:`Certificate cancelled`,clientSubject:`Your certificate request was cancelled`,clientLead:`This certificate request was cancelled and will not be funded.`,clientNext:`No wire is due for this request. Sign in if you want to open a new certificate.`,adminSubject:`Certificate cancelled for {{name}}`,adminLead:`A certificate for {{name}} ({{email}}) was cancelled.`},lead_intro:{label:`Lead introduction`,clientSubject:`Current CD rates for {{name}}`,clientLead:``,clientNext:``,adminSubject:`Intro sent to {{name}}`,adminLead:`An introduction with the current promo rates was sent to {{name}} ({{email}}).`},lead_application:{label:`Lead application`,clientSubject:`CD application form for {{name}}`,clientLead:``,clientNext:``,adminSubject:`Application email sent to {{name}}`,adminLead:`A custom-term application email was sent to {{name}} ({{email}}).`},lead_promo:{label:`Lead promotional application`,clientSubject:`Promotional CD application for {{name}}`,clientLead:``,clientNext:``,adminSubject:`Promotional application email sent to {{name}}`,adminLead:`A promotional application email was sent to {{name}} ({{email}}).`},lead_invite_reminder:{label:`Application link reminder`,clientSubject:`Your application link expires soon`,clientLead:``,clientNext:``,adminSubject:`Application reminder for {{name}}`,adminLead:`A reminder was sent to {{name}} ({{email}}) because the application link is about to expire.`},lead_extension:{label:`Rate extension`,clientSubject:`Important Reminder: Current Promotional CD Rates – Limited Time Remaining`,clientLead:``,clientNext:``,adminSubject:`Rate extension sent to {{name}}`,adminLead:`The extended promotional CD offer was sent to {{name}} ({{email}}).`},lead_htr:{label:`HTR follow-up`,clientSubject:`Following Up on Your CD Information Request`,clientLead:``,clientNext:``,adminSubject:`HTR follow-up sent to {{name}}`,adminLead:`A follow-up was sent to {{name}} ({{email}}) after they could not be reached.`},lead_htr_call:{label:`HTR with form`,clientSubject:`Following Up on Your CD Information Request`,clientLead:``,clientNext:``,adminSubject:`HTR with form sent to {{name}}`,adminLead:`A follow-up with a call form was sent to {{name}} ({{email}}).`},lead_followup:{label:`Promo application follow-up`,clientSubject:`Follow-Up: 10 & 22 Month Promotional CD Opportunities`,clientLead:``,clientNext:``,adminSubject:`Promo application follow-up sent to {{name}}`,adminLead:`A 10 and 22 month application follow-up was sent to {{name}} ({{email}}).`},lead_promo_reminder:{label:`Promo application reminder`,clientSubject:`Follow-Up: 10 & 22 Month Promotional CD Opportunities`,clientLead:``,clientNext:``,adminSubject:`Promo application reminder sent to {{name}}`,adminLead:`A promotional application reminder was sent to {{name}} ({{email}}).`},lead_exclusive:{label:`Promo rates 250+`,clientSubject:`Exclusive new-client CD promotion`,clientLead:``,clientNext:``,adminSubject:`Promo rates 250+ sent to {{name}}`,adminLead:`Promo rates 250+ was sent to {{name}} ({{email}}).`},lead_exclusive_fdic:{label:`Promo rates`,clientSubject:`Exclusive new-client CD promotion`,clientLead:``,clientNext:``,adminSubject:`Promo rates sent to {{name}}`,adminLead:`Promo rates was sent to {{name}} ({{email}}).`},lead_cdars:{label:`CDARS application`,clientSubject:`Certificate of Deposit Account Registry Service (CDARS)`,clientLead:``,clientNext:``,adminSubject:`CDARS application sent to {{name}}`,adminLead:`A CDARS application was sent to {{name}} ({{email}}).`},lead_cdars_intro:{label:`CDARS introduction`,clientSubject:`An introduction to CDARS`,clientLead:``,clientNext:``,adminSubject:`CDARS introduction sent to {{name}}`,adminLead:`A CDARS introduction was sent to {{name}} ({{email}}).`},lead_wealth:{label:`Brokered CD`,clientSubject:`Brokered CD rates`,clientLead:``,clientNext:``,adminSubject:`Brokered CD sent to {{name}}`,adminLead:`A brokered CD introduction was sent to {{name}} ({{email}}).`},lead_account_ready:{label:`Application and ID received`,clientSubject:`Your Promotional CD account is ready for funding`,clientLead:``,clientNext:``,adminSubject:`Account ready notice sent to {{name}}`,adminLead:`The application and photo identification were confirmed received for {{name}} ({{email}}).`},invoice_advisor:{label:`Advisor invoice letter`,clientSubject:`Your CD is ready for funding`,clientLead:``,clientNext:``,adminSubject:`Advisor invoice letter sent to {{name}}`,adminLead:`An advisor sent {{name}} ({{email}}) a personal invoice letter.`},inbox_note:{label:`Inbox email`,clientSubject:`A note from your advisor`,clientLead:``,clientNext:``,adminSubject:`Inbox email sent to {{name}}`,adminLead:`An advisor sent {{name}} ({{email}}) a message from the inbox.`}},f={name:`Jonah Hale`,email:`jonah.hale@example.com`,detail:`22-month · 4.40% APY
$250,000.00`,companyName:e},p=[{id:`classic`,label:`Classic blue`,note:`Blue bar, blue buttons, the current letter.`},{id:`letterhead`,label:`Letterhead`,note:`White letterhead, black rule, serif type.`},{id:`ledger`,label:`Ledger`,note:`Charcoal header, square corners, gray paper.`},{id:`counsel`,label:`Counsel`,note:`Navy header, serif type, ivory paper.`}];function m(e){return p.some(t=>t.id===e)?e:`classic`}var h=[{id:`style`,label:`Match the letter style`,stack:``},{id:`arial`,label:`Arial`,stack:`Arial, Helvetica, sans-serif`},{id:`verdana`,label:`Verdana`,stack:`Verdana, Geneva, sans-serif`},{id:`tahoma`,label:`Tahoma`,stack:`Tahoma, Geneva, sans-serif`},{id:`trebuchet`,label:`Trebuchet`,stack:`'Trebuchet MS', Helvetica, sans-serif`},{id:`georgia`,label:`Georgia`,stack:`Georgia, 'Times New Roman', serif`},{id:`times`,label:`Times New Roman`,stack:`'Times New Roman', Times, serif`},{id:`garamond`,label:`Garamond`,stack:`Garamond, Palatino, serif`},{id:`courier`,label:`Courier`,stack:`'Courier New', Courier, monospace`}];function g(e){return h.some(t=>t.id===e)?e:`style`}function _(e){return h.find(t=>t.id===g(e))?.stack||``}var v=[{id:`header`,label:`Header`},{id:`cardHeader`,label:`Card headers`},{id:`button`,label:`Buttons`},{id:`heading`,label:`Headings and footer`},{id:`accent`,label:`Labels`},{id:`paper`,label:`Paper`},{id:`card`,label:`Cards`},{id:`text`,label:`Text`},{id:`border`,label:`Borders`},{id:`muted`,label:`Muted text`}],y={header:`#006fcf`,cardHeader:`#006fcf`,button:`#006fcf`,heading:`#12315c`,accent:`#1d8ece`,paper:`#f2f5f8`,card:`#f7fbfe`,text:`#3d3d3d`,border:`#d6e4ef`,muted:`#8c8c8c`},b={classic:{...y},letterhead:{...y,header:`#ffffff`,cardHeader:`#1a1a1a`,button:`#1a1a1a`,accent:`#5c5c5c`,text:`#1a1a1a`,muted:`#5c5c5c`},ledger:{...y,header:`#2a2a2a`,cardHeader:`#2a2a2a`,button:`#2a2a2a`,heading:`#1f1f1f`,accent:`#4a4a4a`,paper:`#f3f3f3`,card:`#f7f7f7`,border:`#d0d0d0`},counsel:{...y,header:`#0e2744`,cardHeader:`#0e2744`,button:`#0e2744`,heading:`#0e2744`,accent:`#0e2744`,paper:`#f6f3ec`,card:`#fbf8f2`,border:`#ddd6c8`}};function x(e){let t=(e||``).trim().match(/^#?([0-9a-fA-F]{6})$/);return t?`#${t[1].toLowerCase()}`:``}function S(e){return e.replace(/(^|[^A-Za-z])([Aa])( +)(?=[aeiouAEIOU])/g,(e,t,n,r)=>`${t}${n===`A`?`An`:`an`}${r}`)}function C(e,t,n){if(!e||typeof e!=`string`)return typeof e==`string`?e:``;let r=m(t),i=T(r,n),a=E(e,i),o=x(n?.headerText),s=o||D(i.header),c=x(n?.buttonText)||D(i.button),l=D(i.heading),u=o||(s===`#ffffff`?`#d6ebff`:i.muted);a=a.replaceAll(`letter-spacing:1px; color:#ffffff;`,`letter-spacing:1px; color:${s};`).replaceAll(`letter-spacing:0.14em;color:#ffffff;`,`letter-spacing:0.14em;color:${s};`).replaceAll(`color:#ffffff; text-decoration:none;`,`color:${c}; text-decoration:none;`).replaceAll(`color:#ffffff;text-decoration:none;`,`color:${c}; text-decoration:none;`).replaceAll(`color:#ffffff; font-weight:700;`,`color:${s}; font-weight:700;`).replaceAll(`color:#fff; font-size:12px;`,`color:${s}; font-size:12px;`).replaceAll(`color:#d6ebff;`,`color:${u};`).replaceAll(`color:#d6ecfa;`,`color:${u};`).replaceAll(`background:${i.heading}; padding:18px 32px; color:#ffffff;`,`background:${i.heading}; padding:18px 32px; color:${l};`).replaceAll(`font-weight:700; color:#ffffff;">We’re here to help.`,`font-weight:700; color:${l};">We’re here to help.`).replaceAll(`line-height:21px; color:#ffffff;">For assistance`,`line-height:21px; color:${l};">For assistance`),(r===`letterhead`||r===`counsel`)&&(a=a.replaceAll(`Arial, Helvetica, sans-serif`,`Georgia, 'Times New Roman', serif`).replaceAll(`Arial,sans-serif`,`Georgia, 'Times New Roman', serif`));let d=_(n?.font);return d&&(a=a.replaceAll(`Georgia, 'Times New Roman', serif`,d).replaceAll(`Arial, Helvetica, sans-serif`,d).replaceAll(`Arial,sans-serif`,d)),r!==`classic`&&(a=a.replaceAll(`border-radius:12px`,`border-radius:0`).replaceAll(`border-radius:8px`,`border-radius:0`).replaceAll(`border-radius:6px`,`border-radius:0`).replaceAll(`border-radius:2px`,`border-radius:0`)),r===`letterhead`&&(a=a.replaceAll(`background:${i.header}; padding:16px 32px;`,`background:${i.header};border-bottom:1px solid ${i.button};padding:16px 32px;`).replaceAll(`background:${i.header};padding:18px 32px;`,`background:${i.header};border-bottom:1px solid ${i.button};padding:18px 32px;`).replaceAll(`background:${i.heading}; height:4px; font-size:0; line-height:0;`,`background:${i.button}; height:1px; font-size:0; line-height:0;`)),S(a)}function w(e,t,n=`0`){return`<table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin:${n};"><tr><td align="center" bgcolor="#006fcf" style="background:#006fcf; border-radius:6px;"><a href="${$(e||`#`)}" target="_blank" style="display:inline-block; padding:14px 28px; font-family:Arial, Helvetica, sans-serif; font-size:15px; font-weight:700; letter-spacing:0.3px; line-height:20px; color:#ffffff; text-decoration:none; background:#006fcf; border:1px solid #006fcf; border-radius:6px;">${$(t)}</a></td></tr></table>`}function T(e,t){let n={...b[e]};if(!t)return n;for(let e of v){let r=x(t[e.id]);r&&r!==y[e.id]&&(n[e.id]=r)}return n}function E(e,t){return e.replaceAll(`background:#006fcf; padding:16px 32px;`,`background:${t.header}; padding:16px 32px;`).replaceAll(`background:#006fcf;padding:18px 32px;`,`background:${t.header};padding:18px 32px;`).replaceAll(`background:#006fcf; padding:10px;`,`background:${t.cardHeader}; padding:10px;`).replaceAll(`background:#006fcf; padding:8px;`,`background:${t.cardHeader}; padding:8px;`).replaceAll(`background:#006fcf; color:#ffffff; padding:10px 8px;`,`background:${t.cardHeader}; color:#ffffff; padding:10px 8px;`).replaceAll(`border-top:3px solid #006fcf`,`border-top:3px solid ${t.cardHeader}`).replaceAll(`border-bottom:3px solid #006fcf`,`border-bottom:3px solid ${t.cardHeader}`).replaceAll(`background:#006fcf;`,`background:${t.button};`).replaceAll(`background:#006fcf`,`background:${t.button}`).replaceAll(`#006fcf`,t.button).replaceAll(`#12315c`,t.heading).replaceAll(`#1d8ece`,t.accent).replaceAll(`#f2f5f8`,t.paper).replaceAll(`#fbfbfb`,t.paper).replaceAll(`#f7fbfe`,t.card).replaceAll(`#f7f7f7`,t.card).replaceAll(`#e7f3fb`,t.card).replaceAll(`#d6e4ef`,t.border).replaceAll(`#e0e0e0`,t.border).replaceAll(`#3d3d3d`,t.text).replaceAll(`#262626`,t.text).replaceAll(`#8c8c8c`,t.muted).replaceAll(`#5a6a7a`,t.muted)}function D(e){let t=e.replace(`#`,``),n=Number.parseInt(t.slice(0,2),16),r=Number.parseInt(t.slice(2,4),16),i=Number.parseInt(t.slice(4,6),16);return[n,r,i].every(e=>Number.isFinite(e))&&(.2126*n+.7152*r+.0722*i)/255>.62?`#1a1a1a`:`#ffffff`}var O=new Set([`investment_submitted`,`terms_accepted`,`approved_phone`,`instructions_sent`,`payment_uploaded`,`payment_rejected`,`payment_approved`,`investment_cancelled`]);function k(e,t,n){let r=d[e],i=n.companyName?.trim()||`Account Holding`,a=n.name.trim()||`Investor`,s=Z(n.copy?.lead??(t===`client`?r.clientLead:r.adminLead),a,n.email,i),c=Z(n.copy?.subject??(t===`client`?r.clientSubject:r.adminSubject),a,n.email,i),l=n.copy?.next??r.clientNext,u=t===`client`&&l?Z(l,a,n.email,i):``,f=e===`lead_intro`||e===`lead_application`||e===`lead_promo`||e===`lead_invite_reminder`||e===`lead_extension`||e===`lead_htr`||e===`lead_htr_call`||e===`lead_followup`||e===`lead_promo_reminder`||e===`lead_exclusive`||e===`lead_exclusive_fdic`||e===`lead_cdars`||e===`lead_cdars_intro`||e===`lead_wealth`||e===`lead_account_ready`||e===`invoice_advisor`,p=f&&t===`client`,m=t===`client`?f?M(n.portalUrl):Ze(n.portalUrl):``,h=p||n.extraHtml?[]:n.detail.split(`
`).map(e=>e.trim()).filter(Boolean);t===`client`&&O.has(e)&&(h.some(e=>e.startsWith(`Promo APY`))||h.push(`Promo APY +1.125%`),h.some(e=>e.startsWith(`Final APY`))||h.push(`Final APY 5.525%`));let g=p?``:t===`client`?`Hello ${a},`:`Operations desk,`,_=p?[n.detail.trim()||`The letter is in the HTML version.`,m?`Application\n${m}`:``].filter(Boolean).join(`

`):[g,``,s,...n.detail.trim()?[``,n.detail.trim()]:[],...u?[``,`What happens next`,u]:[],...m?[``,`Open the investor portal`,m]:[],...t===`client`?[``,te(n.trustCopy).text]:[],``,`Please do not reply to this email. This mailbox is not monitored.`,n.companyPhone?.trim()?`We're here to help. Call ${n.companyPhone.trim()}.`:`We're here to help.`,``,i].join(`
`),v=p?n.extraHtml||(e===`invoice_advisor`?Je(n.portalUrl,n.advisor,n.companyPhone):e===`lead_account_ready`?Ne(n.portalUrl,n.advisor,n.companyPhone):e===`lead_wealth`?o(n.portalUrl,n.advisor,n.companyPhone):e===`lead_cdars_intro`?Ge(n.portalUrl,n.advisor,n.companyPhone):e===`lead_cdars`?Ke(n.portalUrl,n.advisor,n.companyPhone):e===`lead_exclusive_fdic`?He(n.portalUrl,n.advisor,n.companyPhone,`standard`,n.trustCopy):e===`lead_exclusive`?He(n.portalUrl,n.advisor,n.companyPhone,void 0,n.trustCopy):e===`lead_promo_reminder`?ke(n.portalUrl,n.advisor,n.companyPhone,n.trustCopy):e===`lead_followup`?Ee(n.portalUrl,n.advisor,n.companyPhone):e===`lead_htr_call`?Ce(n.portalUrl,n.advisor,n.companyPhone):e===`lead_htr`?Se(n.portalUrl,n.advisor,n.companyPhone):e===`lead_intro`?Xe(n.portalUrl,n.advisor,n.companyPhone):e===`lead_extension`?Ye(n.portalUrl,n.advisor,n.companyPhone):e===`lead_promo`?fe(n.portalUrl,n.advisor,n.companyPhone):e===`lead_invite_reminder`?pe(n.portalUrl,n.advisor,n.companyPhone):de(n.portalUrl,n.advisor,n.companyPhone)):``,y=p?n.advisorStyle:n.transactionalStyle;return{step:e,audience:t,label:r.label,subject:c,text:_,html:C(v||$e({eyebrow:r.label,greeting:g,lead:s,lines:h,next:u,audience:t,company:i,companyPhone:n.companyPhone,logo:n.emailLogo,portalUrl:m,portalLabel:`Open the investor portal`,extraHtml:f?``:n.extraHtml||``,trustCopy:n.trustCopy}),y,n.emailColors)}}function A(t,n,r=e){let i=d.application_approved,a=t.trim()||`Investor`,o=n.trim(),s=r.trim()||`Account Holding`;return{subject:Z(i.clientSubject,a,o,s),lead:Z(i.clientLead,a,o,s),next:Z(i.clientNext,a,o,s)}}function j(t=e,n=null,r=``,i,a=``,o){let s={...f,companyName:t,emailLogo:n,portalUrl:r,advisor:i,companyPhone:a,advisorStyle:o?.advisor,transactionalStyle:o?.transactional,emailColors:{...o?.colors||{},font:o?.font||o?.colors?.font,buttonText:o?.buttonText??o?.colors?.buttonText,headerText:o?.headerText??o?.colors?.headerText},trustCopy:o?.trust};return Object.keys(d).filter(e=>e!==`inbox_note`).flatMap(e=>[k(e,`client`,s),k(e,`admin`,s)])}function M(e){let t=e?.trim()??``;return/^https?:\/\//i.test(t)?t.replace(/\/$/,``)+`/application`:``}function N(e,t){let n=$(e);return t?`<a href="${$(t)}" style="color:#ffffff !important; text-decoration:underline; font-weight:700;"><span style="color:#ffffff !important;">${n}</span></a>`:`<strong style="color:#ffffff;">${n}</strong>`}function P(e){let t=e.replace(/[^\d+]/g,``);return N(e,t?`tel:${t}`:``)}function F(e){return`${$(e)}. © ${new Date().getFullYear()}`}function ee(e){return`*Certain Promotional Certificate of Deposit (CD) offerings are facilitated through affiliated partner banks. The issuing and holding institution may differ from ${e}.`}var I=[{title:`Confidence in every deposit`,body:`Your eligible deposits are protected by FDIC insurance, providing added peace of mind and financial security.`},{title:`Make your savings work harder`,body:`Earn competitive interest with a fixed CD rate, giving you a clear picture of your potential returns.`},{title:`A simple way to save`,body:`Enjoy a straightforward account-opening process, transparent terms, and easy-to-understand savings options.`}];function L(e){let t=Array.isArray(e)?e:[];return I.map((e,n)=>{let r=t[n],i=typeof r?.title==`string`?r.title.trim():``,a=typeof r?.body==`string`?r.body.trim():``;return{title:i||e.title,body:a||e.body}})}function te(e){let t=L(e);return{html:`<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin-top:0; border-collapse:separate; border-spacing:8px 0;"><tr>${t.map(e=>`<td width="33%" valign="top" align="left" style="width:33%; padding:8px 12px 0 12px; background:#f7fbfe; font-family:Arial, Helvetica, sans-serif; font-size:14px; line-height:17px; font-weight:700; color:#12315c; text-align:left;">${$(e.title)}</td>`).join(``)}</tr><tr>${t.map(e=>`<td width="33%" valign="top" align="left" style="width:33%; padding:6px 12px 8px 12px; background:#f7fbfe; border-bottom:3px solid #006fcf; font-family:Arial, Helvetica, sans-serif; font-size:12px; line-height:16px; color:#3d3d3d; text-align:left;">${$(e.body)}</td>`).join(``)}</tr></table>`,text:t.map(e=>`${e.title}\n${e.body}`).join(`

`)}}function R(e,t,n){let r=e?.name?.trim()||t,i=e?.personalPhone?.trim()||e?.phone?.trim()||``,a=e?.email?.trim()||e?.mailbox?.trim()||``,o=e?.role?.trim()||``,s=t.trim()&&t.trim().toLowerCase()!==r.toLowerCase()?t.trim():``,c=n?.closing?.trim()||`Best regards`,l=(e,t)=>`<tr><td style="padding:1px 12px 1px 0; font-family:Arial, Helvetica, sans-serif; font-size:13px; line-height:18px; color:#5a6a7a; vertical-align:top;">${e}</td><td style="padding:1px 0; font-family:Arial, Helvetica, sans-serif; font-size:13px; line-height:18px; color:#1a1a1a;">${t}</td></tr>`,u=i?ne(i,`tel:${i.replace(/[^\d+]/g,``)}`):``,d=a?ne(a,`mailto:${a}`):``,f=[u?l(`Direct`,u):``,d?l(`Email`,d):``].join(``);return{html:`<table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin:0; border-collapse:collapse; font-family:Arial, Helvetica, sans-serif; color:#1a1a1a;">
    <tr><td style="padding:0 0 8px 0; font-size:15px; line-height:22px;">${$(c)},</td></tr>
    <tr><td style="border-left:3px solid #006fcf; padding:0 0 0 12px;">
      <p style="margin:0; font-size:16px; line-height:22px; font-weight:700; color:#12315c;">${$(r)}</p>
      ${o?`<p style="margin:2px 0 0 0; font-size:13px; line-height:18px; color:#3d3d3d;">${$(o)}</p>`:``}
      ${s?`<p style="margin:1px 0 0 0; font-size:13px; line-height:18px; color:#3d3d3d;">${$(s)}</p>`:``}
      ${f?`<table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin-top:8px;">${f}</table>`:``}
    </td></tr>
  </table>`,text:[c+`,`,``,r,o,s,i?`Direct: ${i}`:``,a?`Email: ${a}`:``].filter(Boolean).join(`
`)}}function ne(e,t){let n=$(e);return t?`<a href="${$(t)}" style="color:#1a1a1a; text-decoration:none;">${n}</a>`:n}function re(e){let t=R(e.advisor,e.company),n=e.panelHtml?``:oe(e.message),r=e.panelHtml||ae(e.details||[]),i=e.quote?.trim()?`<tr><td style="padding:8px 36px 8px 36px;"><p style="margin:0; padding:12px 14px; border-left:3px solid #d6e4ef; color:#5a6a7a; font-family:Arial, Helvetica, sans-serif; font-size:13px; line-height:20px;">${$(e.quote.trim()).replace(/\n/g,`<br>`)}</p></td></tr>`:``,a=e.logoCid?`cid:${e.logoCid}`:Q(e.logo,e.pageUrl),o=a?`<img src="${a}" alt="${$(e.company)}" height="32" style="display:block;height:32px;width:auto;max-width:180px;border:0;">`:`<p style="margin:0; font-family:Arial, Helvetica, sans-serif; font-size:13px; letter-spacing:1px; color:#ffffff;">${$(e.company.toUpperCase())}</p>`,s=e.companyPhone?.trim()||``,c=s?`please call:<br>${P(s)}`:`please reply to this email.`,l=`<!DOCTYPE html>
<html lang="en">
<body style="margin:0; padding:0; background:#f2f5f8; font-family:Arial, Helvetica, sans-serif; color:#1a1a1a;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background:#f2f5f8;">
    <tr><td align="center" style="padding:20px 10px;">
      <table role="presentation" width="640" cellspacing="0" cellpadding="0" border="0" style="max-width:640px; width:100%; background:#ffffff;">
        <tr><td style="background:#006fcf; padding:16px 32px;">${o}</td></tr>
        <tr><td style="background:#12315c; height:4px; font-size:0; line-height:0;">&nbsp;</td></tr>
        <tr><td style="padding:28px 36px 8px 36px;">
          <p style="margin:0; font-size:15px; line-height:23px;">${$(e.greeting)}</p>
          <div style="margin:14px 0 0 0; font-size:15px; line-height:23px;">${n}</div>
          ${r}
          ${e.panelHtml?``:ie(e.closing)}
        </td></tr>
        ${i}
        <tr><td style="padding:4px 36px 8px 36px;">${t.html}</td></tr>
        <tr><td class="help-bar" style="background:#12315c; padding:18px 32px; color:#ffffff; font-family:Arial, Helvetica, sans-serif;">
          <p style="margin:0 0 4px 0; font-size:14px; font-weight:700; color:#ffffff;">We’re here to help.</p>
          <p style="margin:0; font-size:14px; line-height:21px; color:#ffffff;">For assistance or to speak with a representative, ${c}</p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`,u=(e.details||[]).map(([e,t])=>`${e}: ${t}`).join(`
`);return{html:l,text:[e.greeting,``,e.message,u,e.closing?.trim()||``,e.quote?.trim()?`\n${e.quote.trim()}`:``,``,t.text,s?`We're here to help. Call ${s}.`:``].filter(Boolean).join(`
`)}}function ie(e){return(e||``).split(/\n\n+/).map(e=>e.trim()).filter(Boolean).map(e=>`<p style="margin:18px 0 0 0; font-size:15px; line-height:23px;">${$(e)}</p>`).join(``)}function ae(e){let t=e.filter(([,e])=>String(e||``).trim());if(!t.length)return``;let n=(e,t,n)=>`<tr>
      <td width="46%" style="width:46%; padding:8px 10px; background:${n?`#f3f3f3`:`#ffffff`}; border:1px solid #e4e4e4; font-family:Arial, Helvetica, sans-serif; font-size:13px; line-height:18px; color:#333333;">${$(e)}</td>
      <td width="54%" style="width:54%; padding:8px 10px; background:#ffffff; border:1px solid #e4e4e4; font-family:Arial, Helvetica, sans-serif; font-size:13px; line-height:18px; text-align:right; color:#222222;">${$(t)}</td>
    </tr>`;return`<p style="margin:18px 0 10px 0; font-family:Arial, Helvetica, sans-serif; font-size:18px; line-height:24px; font-weight:700; color:#1565c0;">Certificate</p>
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="width:100%; border-collapse:collapse; table-layout:fixed;">
      ${t.map(([e,t],r)=>n(e,t,r%2==0)).join(``)}
    </table>`}function oe(e){let t=e.replace(/\r\n/g,`
`).split(`
`),n=[],r=0;for(;r<t.length;){if(!t[r].trim()){r+=1;continue}if(z(t,r)){let e=[];for(;r<t.length&&t[r].includes(`|`);)e.push(t[r]),r+=1;n.push(B(e));continue}let e=/^[-*]\s+/.test(t[r].trim()),i=/^\d+\.\s+/.test(t[r].trim());if(e||i){let i=[],a=e?/^[-*]\s+/:/^\d+\.\s+/;for(;r<t.length&&a.test(t[r].trim());)i.push(t[r].trim().replace(a,``)),r+=1;let o=e?`ul`:`ol`;n.push(`<${o} style="margin:0 0 14px 18px; padding:0; font-size:15px; line-height:23px;">${i.map(e=>`<li style="margin:0 0 4px 0;">${H(e)}</li>`).join(``)}</${o}>`);continue}let a=[];for(;r<t.length&&t[r].trim()&&!z(t,r)&&!/^[-*]\s+/.test(t[r].trim())&&!/^\d+\.\s+/.test(t[r].trim());)a.push(t[r]),r+=1;n.push(`<p style="margin:0 0 14px 0; font-size:15px; line-height:23px;">${H(a.join(`
`)).replace(/\n/g,`<br>`)}</p>`)}if(n.length){let e=n.length-1;n[e]=n[e].replace(`style="margin:0 0 14px 0;`,`style="margin:0;`).replace(`style="margin:0 0 14px 18px;`,`style="margin:0 0 0 18px;`)}return n.join(``)||`<p style="margin:0; font-size:15px; line-height:23px;">&nbsp;</p>`}function z(e,t){return!!(e[t]?.includes(`|`)&&e[t+1]&&/^\s*\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?\s*$/.test(e[t+1]))}function B(e){let t=V(e[0]),n=V(e[1]).map(e=>e.trim().endsWith(`:`)&&e.trim().startsWith(`:`)?`center`:e.trim().endsWith(`:`)?`right`:`left`),r=e.slice(2).map(V);return`<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="border:1px solid #d6e4ef; margin:0 0 14px 0;"><tr>${t.map((e,t)=>`<td align="${n[t]||`left`}" style="background:#12315c; color:#ffffff; padding:10px 14px; font-size:11px; font-weight:700; letter-spacing:0.3px;">${H(e)}</td>`).join(``)}</tr>${r.map((e,t)=>{let i=t%2?`#f7fbfe`:`#ffffff`,a=t===r.length-1?``:`border-bottom:1px solid #e7eef4;`;return`<tr>${e.map((e,t)=>`<td align="${n[t]||`left`}" style="padding:11px 14px; background:${i}; ${a} font-size:14px; line-height:20px; color:#1a1a1a;">${H(e)}</td>`).join(``)}</tr>`}).join(``)}</table>`}function V(e){return e.trim().replace(/^\|/,``).replace(/\|$/,``).split(`|`).map(e=>e.trim())}function H(e){let t=$(e);return t=t.replace(/\[([^\]\n]+)\]\((https?:\/\/[^\s)]+|mailto:[^\s)]+)\)/g,`<a href="$2" style="color:#006fcf; text-decoration:underline;">$1</a>`),t=t.replace(/\*\*([^*\n]+)\*\*/g,`<strong>$1</strong>`),t=t.replace(/(^|[\s(])\*([^*\n]+)\*(?=[\s).,;:]|$)/g,`$1<em>$2</em>`),t}function U(e){let t=e?.trim()||``;return t?`please call:<br>${P(t)}`:`please contact the main office.`}function se(e){let t=e.company.trim()||`Account Holding`,n=e.leadName.trim()||`Client`,r=e.advisorName?.trim();return{subject:`Current CD rates for ${n}`,headline:`Lock in a fixed rate with ${t}.`,welcome:`We are delighted to welcome you to ${t}. This new-client-only special promo is built to help you save with a fixed return over a term you choose. ${r?`${r} can walk through the options with you.`:`Your advisor can walk through the options with you.`}`,certificate:`Choose a term that fits your plans and earn a fixed rate for that term. A penalty may apply if you withdraw before maturity.`,offer:e.offerIntro?.trim()||`A tiered introductory bonus for new clients. The bonus applies for the full duration of the CD and increases with the amount you place.`,protection:e.protection?.trim()||`Deposits are FDIC insured. Capital protection covers the first $250,000 per individual or $500,000 per joint account.`,ready:`Opening a promotional CD starts with your advisor. Confirm that the new-money and new-client rules apply to you.`,thanks:`Thank you for considering ${t}. We look forward to helping you with your savings plans.`}}function ce(e,t){let n=(t||[]).filter(e=>Number.isInteger(e)&&e>0);if(!n.length)return e;let r=new Set(n);return e.filter(e=>r.has(e))}function le(e){let t=e.company.trim()||`Account Holding`,r=e.leadName.trim()||`Client`,o=e.advisor,s=e.offer.protection.trim()||e.protection?.trim()||`Deposits are FDIC insured. Capital protection covers the first $250,000 per individual or $500,000 per joint account.`,c=e.offer.tiers.map(e=>e.minAmount).filter(e=>Number.isFinite(e)&&e>0),l=c.length?`$${Math.min(...c).toLocaleString(`en-US`)}`:e.minimum?.trim()||`$100,000`,u=e.offer.startsOn&&e.offer.endsOn?`Offer available from ${i(e.offer.startsOn)} – ${i(e.offer.endsOn)}`:``,d=se({leadName:r,company:t,advisorName:o?.name,offerIntro:e.offer.intro,protection:s}),f=e.copy,p=f?.headline.trim()||d.headline,m=f?.welcome.trim()||d.welcome,h=f?.certificate.trim()||d.certificate,g=f?.offer.trim()||d.offer,_=f?.protection.trim()||d.protection,v=f?.ready.trim()||d.ready,y=f?.thanks.trim()||d.thanks,b=ce([...new Set(e.offer.tiers.flatMap(e=>e.months))].sort((e,t)=>e-t),e.months),x=b.map(t=>({month:t,apy:(e.terms.find(e=>e.months===t)?.apy||`—`).replace(/\s*APY/i,``)})),S=Q(e.logo,e.portalUrl),C=S?`<img src="${S}" alt="${$(t)}" height="32" style="display:block;height:32px;width:auto;border:0;">`:`<span style="font-family:Arial, Helvetica, sans-serif; font-size:26px; font-weight:700; letter-spacing:1px; color:#ffffff;">${$(t)}</span>`,w=x.map(e=>`${e.month}-month`).join(x.length===2?` and `:`, `)||`the terms below`,T=[],E=x.length===3?3:2;for(let e=0;e<x.length;e+=E){let t=x.slice(e,e+E),n=t.map((e,n)=>`<td class="stack" width="${t.length===3?`33%`:t.length===1?`100%`:`50%`}" valign="top" style="${t.length===1?``:n===0?`padding-right:6px;`:n===t.length-1?`padding-left:6px;`:`padding-left:6px;padding-right:6px;`}">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="border:1px solid #d6e4ef;">
            <tr><td style="background:#006fcf; padding:10px; text-align:center; color:#ffffff; font-weight:700; letter-spacing:0.6px;">${e.month}-MONTH CD</td></tr>
            <tr><td style="padding:18px; text-align:center; background:#f7fbfe;"><span style="font-size:36px; font-weight:700; color:#12315c;">${$(e.apy)}</span><br><span style="color:#006fcf; font-weight:700; letter-spacing:1px;">APY</span></td></tr>
          </table>
        </td>`).join(``);T.push(`<tr>${n}</tr>`)}let D=e.offer.tiers.map((t,r)=>{let i=r===e.offer.tiers.length-1,o=i?`#e7f3fb`:r%2?`#f7fbfe`:`#ffffff`,s=i?``:`border-bottom:1px solid #e7eef4;`,c=K(e.terms.filter(e=>b.includes(e.months)),t.months.filter(e=>b.includes(e)),t.bonusPercent);return`<tr>
        <td style="padding:11px 14px; background:${o}; ${s} ${i?`font-weight:700; color:#12315c;`:``}">${$(a(t))}</td>
        <td align="right" style="padding:11px 14px; background:${o}; ${s} font-weight:700; color:${i?`#006fcf`:`#12315c`};">${$(n(t.bonusPercent))}</td>
        <td align="right" style="padding:11px 14px; background:${o}; ${s} font-weight:700; color:${i?`#006fcf`:`#12315c`};">${c}</td>
      </tr>`}).join(``),O=R(o,t),k=U(e.companyPhone),A=`${Re().disclosures.replaceAll(`{{minimum}}`,l).replaceAll(`{{window}}`,Ve(e.offer))}\n\n${ee(t)}`,j=A.split(/\n{2,}/).map(e=>`<p style="margin:8px 0 0 0; font-size:11px; line-height:16px; color:#5a6a7a;">${Y(e.trim())}</p>`).join(``),M=x.slice(0,2).map(e=>`${e.month}-month CD ${e.apy} APY`).join(` and `)||`Current certificate rates`;return{text:[`Dear ${r},`,m,x.map(e=>`${e.month}-month CD ${e.apy} APY`).join(`
`),`Early withdrawal penalties may apply. Minimum balance to open: ${l} new money required.`,g,e.offer.tiers.map(t=>`${a(t)} · additional bonus ${n(t.bonusPercent)} · total promotional APY ${K(e.terms.filter(e=>b.includes(e.months)),t.months.filter(e=>b.includes(e)),t.bonusPercent,`text`)}`).join(`
`),u,_,v,y,O.text,e.companyPhone?.trim()?`We're here to help. Call ${e.companyPhone.trim()}.`:``,`Account terms and disclosures`,X(A)].filter(Boolean).join(`

`),html:`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="format-detection" content="telephone=no, date=no, address=no, email=no">
  <title>Current CD rates</title>
  <style type="text/css">
    body, table, td, a { -webkit-text-size-adjust:100%; -ms-text-size-adjust:100%; }
    table, td { mso-table-lspace:0pt; mso-table-rspace:0pt; }
    body { margin:0 !important; padding:0 !important; width:100% !important; }
    .help-bar, .help-bar a, .help-bar span { color:#ffffff !important; }
    @media screen and (max-width:600px) {
      .email-container { width:100% !important; }
      .stack { display:block !important; width:100% !important; }
    }
  </style>
</head>
<body style="margin:0; padding:0; background:#f2f5f8; font-family:Arial, Helvetica, sans-serif; color:#1a1a1a;">
  <div style="display:none; max-height:0; overflow:hidden; opacity:0;">New client only special promo. ${$(M)}.</div>
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background:#f2f5f8;">
    <tr>
      <td align="center" style="padding:20px 10px;">
        <table role="presentation" class="email-container" width="640" cellspacing="0" cellpadding="0" border="0" style="max-width:640px; width:100%; background:#ffffff;">
          <tr>
            <td style="background:#006fcf; padding:16px 32px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td>${C}</td>
                  <td align="right" style="font-family:Arial, Helvetica, sans-serif; font-size:11px; letter-spacing:1px; color:#d6ecfa; text-transform:uppercase;">New client only<br>special promo</td>
                </tr>
              </table>
            </td>
          </tr>
          <tr><td style="background:#12315c; height:4px; font-size:0; line-height:0;">&nbsp;</td></tr>
          <tr>
            <td style="padding:28px 36px 8px 36px;">
              <p style="margin:0 0 4px 0; font-family:Arial, Helvetica, sans-serif; font-size:13px; letter-spacing:1.2px; text-transform:uppercase; color:#006fcf; font-weight:700;">Online CD (Certificate of Deposit)</p>
              <h1 style="margin:0 0 8px 0; font-family:Arial, Helvetica, sans-serif; font-size:26px; line-height:32px; color:#12315c;">${$(p)}</h1>
              <p style="margin:16px 0 0 0; font-size:15px; line-height:23px;">Dear ${$(r)},</p>
              <p style="margin:14px 0 0 0; font-size:15px; line-height:23px;">${Y(m)}</p>
              <p style="margin:14px 0 0 0; font-size:15px; line-height:23px;"><strong>Certificates of Deposit (CDs):</strong> ${Y(h)}</p>
            </td>
          </tr>
          <tr>
            <td style="padding:22px 36px 6px 36px;">
              <p style="margin:0 0 12px 0; font-size:18px; font-weight:700; color:#12315c;">Special limited-time CDs</p>
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">${T.join(``)||`<tr><td style="padding:12px; border:1px solid #d6e4ef;">Promotional rates are not published yet.</td></tr>`}</table>
              <p style="margin:12px 0 0 0; font-size:13px; color:#5a6a7a; text-align:center;">Early withdrawal penalties may apply. Minimum balance to open: ${$(l)} new money required.</p>
            </td>
          </tr>
          <tr>
            <td style="padding:18px 36px 8px 36px;">
              <p style="margin:0 0 6px 0; font-size:16px; font-weight:700; color:#12315c;">Promotional new-client offer</p>
              <p style="margin:0 0 12px 0; font-size:14px; line-height:21px;">${Y(g)}</p>
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="border:1px solid #d6e4ef;">
                <tr>
                  <td style="background:#12315c; color:#ffffff; padding:10px 14px; font-size:11px; font-weight:700; letter-spacing:0.3px;">Qualifying Deposit</td>
                  <td align="right" style="background:#12315c; color:#ffffff; padding:10px 14px; font-size:11px; font-weight:700; letter-spacing:0.3px;">Additional Bonus</td>
                  <td align="right" style="background:#12315c; color:#ffffff; padding:10px 14px; font-size:11px; font-weight:700; letter-spacing:0.3px;">Total Promotional APY</td>
                </tr>
                ${D||`<tr><td colspan="3" style="padding:11px 14px;">No bonus tiers are set.</td></tr>`}
              </table>
              ${u?`<p style="margin:10px 0 0 0; text-align:center; font-size:13px; font-style:italic; color:#333;">${$(u)}</p>`:``}
            </td>
          </tr>
          <tr>
            <td style="padding:16px 36px 4px 36px;">
              <p style="margin:0 0 6px 0; font-size:16px; font-weight:700; color:#12315c;">FDIC coverage</p>
              <p style="margin:0; font-size:14px; line-height:21px;">${Y(_)}</p>
            </td>
          </tr>
          <tr>
            <td style="padding:16px 36px 8px 36px;">
              <p style="margin:0 0 6px 0; font-size:16px; font-weight:700; color:#12315c;">Ready to get started?</p>
              <p style="margin:0; font-size:14px; line-height:21px;">${Y(v)}</p>
              <p style="margin:14px 0 0 0; font-size:14px; line-height:21px;">${Y(y)}</p>
              <div style="margin:12px 0 0 0;">${O.html}</div>
            </td>
          </tr>
          <tr>
            <td style="padding:8px 28px 20px 28px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td class="stack" width="33%" valign="top" style="padding:8px; background:#f7fbfe;">
                    <p style="margin:0 0 4px 0; font-size:13px; font-weight:700; color:#006fcf;">Security you can trust</p>
                    <p style="margin:0; font-size:12px; line-height:18px; color:#333;">Deposits are protected with FDIC coverage on the terms in this letter.</p>
                  </td>
                  <td class="stack" width="33%" valign="top" style="padding:8px;">
                    <p style="margin:0 0 4px 0; font-size:13px; font-weight:700; color:#006fcf;">Competitive CD rates</p>
                    <p style="margin:0; font-size:12px; line-height:18px; color:#333;">Choose the term that fits your goals and earn a rate that works for you.</p>
                  </td>
                  <td class="stack" width="33%" valign="top" style="padding:8px; background:#f7fbfe;">
                    <p style="margin:0 0 4px 0; font-size:13px; font-weight:700; color:#006fcf;">Terms that fit your plans</p>
                    <p style="margin:0; font-size:12px; line-height:18px; color:#333;">${$(w)} options to save on your schedule.</p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td class="help-bar" style="background:#12315c; padding:18px 36px; color:#ffffff;">
              <p style="margin:0 0 4px 0; font-size:14px; font-weight:700;">We’re here to help.</p>
              <p style="margin:0; font-size:14px; line-height:21px; color:#ffffff;">For assistance or to speak with a representative, ${k}</p>
            </td>
          </tr>
          <tr>
            <td style="padding:16px 36px 22px 36px; background:#f7fbfe;">
              <p style="margin:0 0 4px 0; font-size:11px; font-weight:700; letter-spacing:0.4px; text-transform:uppercase; color:#12315c;">Account terms & disclosures</p>
              ${j}
              <p style="margin:12px 0 0 0; font-size:11px; line-height:16px; color:#8a9aaa;">${F(t)}</p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`}}function W(e){let t=e.months||0,n=t?`${t}-month`:`CD`,r=e.variant===`promo`,i=e.variant===`exclusive`;return{subject:i?`Exclusive CD application — ${n}`:r?t?`Promotional CD application — ${n}`:`Promotional CD application`:t?`CD application form — ${n}`:`CD application form`,headline:i?`Your exclusive ${n} CD application is ready.`:r?t?`Your promotional ${n} CD application is ready.`:`Your promotional CD application is ready.`:t?`Your ${n} CD application is ready.`:`Your CD application is ready.`,hope:i?`This certificate term and rate were prepared for you alone. They do not appear on any other application.`:r?`Your promotional Certificate of Deposit application is ready for completion.`:`I hope you're doing well.`,ready:i?`This personal link expires 48 hours after this email is sent.`:r?`Your personalized application link is valid for **48 hours from the time this email is sent.**`:`Your certificate application is ready. This personal link expires 48 hours after this email is sent.`,instruction:r?`Please use the button below to access your application. Once submitted, your advisor will coordinate the remaining account-opening process.`:`Use the button below before the link expires.`,codeNote:`Enter this code on your application to apply the promotional rate.`,followUp:r?`Please complete your application within the 48-hour validity period. If your link expires before you have an opportunity to complete the application, please contact us to request a new one.`:`Please finish within 48 hours. If the link expires, ask your advisor for a new one.`,thanks:r?`Thank you for your interest. We appreciate the opportunity to assist you with your Certificate of Deposit needs and look forward to receiving your application.`:`Thank you for your prompt attention. We look forward to receiving your application.`,promoCode:``}}function ue(e){let t=e.company.trim()||`Account Holding`,r=e.leadName.trim()||`Client`,i=Number(e.months)||0;(e.apy||`—`).replace(/\s*APY/i,``);let o=e.advisor,s=W({leadName:r,company:t,months:i,advisorName:o?.name,variant:e.variant}),c=e.copy,l=c?.headline.trim()||s.headline,u=c?.hope.trim()||s.hope,d=c?.ready.trim()||s.ready,f=c?.instruction.trim()||s.instruction,p=c?.codeNote.trim()||s.codeNote,m=c?.followUp.trim()||s.followUp,h=c?.thanks.trim()||s.thanks,g=(c?.promoCode??s.promoCode).trim(),_=e.minimum?.trim()||`$100,000`,v=i?[{months:i,apy:e.apy}]:(e.terms||[]).filter(e=>e.months>0),y=(e.variant===`promo`?e.offer.tiers.filter(e=>!i||e.months.includes(i)):[]).map((e,t,r)=>{let o=t===r.length-1,s=o?`#e7f3fb`:t%2?`#f7fbfe`:`#ffffff`,c=o?``:`border-bottom:1px solid #e7eef4;`,l=K(v,i?[i]:e.months,e.bonusPercent);return`<tr>
        <td style="padding:11px 14px; background:${s}; ${c} ${o?`font-weight:700; color:#12315c;`:``}">${$(a(e))}</td>
        <td align="right" style="padding:11px 14px; background:${s}; ${c} font-weight:700; color:${o?`#006fcf`:`#12315c`};">${$(n(e.bonusPercent))}</td>
        <td align="right" style="padding:11px 14px; background:${s}; ${c} font-weight:700; color:${o?`#006fcf`:`#12315c`};">${l}</td>
      </tr>`}).join(``),b=e.link?.trim()||G(e.portalUrl,i,g),x=Q(e.logo,e.portalUrl),S=x?`<img src="${x}" alt="${$(t)}" height="32" style="display:block;height:32px;width:auto;border:0;">`:`<span style="font-family:Arial, Helvetica, sans-serif; font-size:26px; font-weight:700; letter-spacing:1px; color:#ffffff;">${$(t)}</span>`,C=R(o,t),T=U(e.companyPhone),E=e.variant===`promo`||!i?`Click here for application`:`${i}-Month CD Application`,D=w(b||`#`,E),O=g?`<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background:#e7f3fb; border-left:4px solid #006fcf;"><tr><td style="padding:16px 18px;">
        <p style="margin:0 0 4px 0; font-size:12px; font-weight:700; letter-spacing:0.8px; color:#006fcf;">YOUR PROMOTIONAL CODE</p>
        <p style="margin:0; font-size:22px; font-weight:700; letter-spacing:1px; color:#12315c;">${$(g)}</p>
        <p style="margin:8px 0 0 0; font-size:14px; line-height:21px; color:#333333;">${$(p)}</p>
      </td></tr></table>`:``,k=e.variant===`promo`?`Promotional offer<br>48-hour application link`:`Certificate<br>application`,A=e.variant===`promo`,j=y?`<p style="margin:18px 0 4px 0; font-size:16px; font-weight:700; color:#12315c;">${A?`Promotional Bonus Structure`:`Relationship bonus for the full term`}</p>
          ${A?`<p style="margin:0 0 8px 0; font-size:14px; line-height:21px; color:#333;">Additional bonus applies for the full CD term based on qualifying deposit amount.</p>`:``}
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="border:1px solid #d6e4ef;">
            <tr>
              <td style="background:#12315c; color:#fff; padding:10px 14px; font-size:11px; font-weight:700; letter-spacing:0.3px;">Qualifying Deposit</td>
              <td align="right" style="background:#12315c; color:#fff; padding:10px 14px; font-size:11px; font-weight:700; letter-spacing:0.3px;">Additional Bonus</td>
              <td align="right" style="background:#12315c; color:#fff; padding:10px 14px; font-size:11px; font-weight:700; letter-spacing:0.3px;">Total Promotional APY</td>
            </tr>
            ${y}
          </table>`:``,M=v.map(e=>{let t=(e.apy||`—`).replace(/\s*APY/i,``);return`<td class="stack" width="${v.length>=3?`${Math.floor(100/v.length)}%`:v.length===2?`50%`:`220`}" valign="top" style="padding:0 6px 10px 0;">
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0"><tr><td style="border:1px solid #d6e4ef;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
          <tr><td style="background:#006fcf; padding:8px; text-align:center; color:#fff; font-size:12px; font-weight:700;">${e.months}-MONTH CD</td></tr>
          <tr><td style="padding:14px; text-align:center; background:#f7fbfe; font-size:28px; font-weight:700; color:#12315c;">${$(t)} <span style="font-size:12px; color:#006fcf;">APY</span></td></tr>
        </table>
      </td></tr></table>
    </td>`}).join(``),N=v.map(e=>`${e.months}-month`).join(v.length===2?` and `:`, `),P=v.length?`<p style="margin:18px 0 4px 0; font-size:16px; font-weight:700; color:#12315c;">${A?`Choose Your Promotional CD Term`:v.length>1?`Choose either promotional term on the application`:`New-client rate on this application`}</p>
       ${A?`<p style="margin:0 0 8px 0; font-size:14px; line-height:21px; color:#333;">${v.length===2?`Select either promotional term when completing your application.`:`Select a promotional term when completing your application.`}</p>`:``}
       <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0"><tr>${M}</tr></table>`:``,ee=A?`Promotional rates are subject to eligibility requirements, qualifying deposit amounts, and applicable account terms. Rates are subject to change. Please refer to the applicable account disclosures for complete details.`:`This personal application link expires 48 hours after it is sent. Minimum to open: ${_}. A penalty may be imposed for early withdrawal.`,I=(A?[[`FDIC insured`,`Eligible deposits are protected subject to applicable FDIC coverage limits and requirements.`],[`Competitive CD rates`,`Take advantage of promotional rates designed to help maximize your savings.`],[`Promotional terms`,N?`Choose between ${N} CD options.`:`Choose between 10-month and 22-month CD options.`]]:[[`Security you can trust`,`Deposits are protected with FDIC coverage on the terms in this letter.`],[`Competitive CD rates`,`Choose the term that fits your goals and earn a rate that works for you.`],[`Terms that fit your plans`,i?`A ${i}-month term to save on your schedule.`:`A term that fits your schedule.`]]).map(([e,t],n)=>`<td class="stack" width="33%" valign="top" style="padding:8px;${n===1?``:` background:#f7fbfe;`}"><p style="margin:0 0 4px 0; font-size:13px; font-weight:700; color:#006fcf;">${$(e)}</p><p style="margin:0; font-size:12px; line-height:18px; color:#333;">${$(t)}</p></td>`).join(``),L=`${O}
          ${A?`${P}${j}`:``}
          <p style="margin:16px 0 0 0; font-size:14px; line-height:21px;">${H(m)}</p>
          <p style="margin:14px 0 0 0; font-size:14px; line-height:21px;">${H(h)}</p>
          <div style="margin:12px 0 0 0;">${C.html}</div>`;return{text:[`Dear ${r},`,u,d,f,g?`Promotional code: ${g}`:``,v.map(e=>`${e.months}-month CD ${(e.apy||`—`).replace(/\s*APY/i,``)} APY`).join(`
`),m,h,b?`${E}: ${b}`:``,C.text,e.companyPhone?.trim()?`We're here to help. Call ${e.companyPhone.trim()}.`:``].filter(Boolean).join(`

`),html:`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="format-detection" content="telephone=no, date=no, address=no, email=no">
  <title>CD Application Form</title>
  <style type="text/css">
    body, table, td, a { -webkit-text-size-adjust:100%; -ms-text-size-adjust:100%; }
    table, td { mso-table-lspace:0pt; mso-table-rspace:0pt; }
    body { margin:0 !important; padding:0 !important; width:100% !important; }
    .help-bar, .help-bar a, .help-bar span { color:#ffffff !important; }
    @media screen and (max-width:600px) {
      .email-container { width:100% !important; }
      .stack { display:block !important; width:100% !important; }
    }
  </style>
</head>
<body style="margin:0; padding:0; background:#f2f5f8; font-family:Arial, Helvetica, sans-serif; color:#1a1a1a;">
  <div style="display:none; max-height:0; overflow:hidden; opacity:0;">Your ${$(i?`${i}-month`:``)} CD application form is ready.${g?` Promo code ${$(g)}.`:``}</div>
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background:#f2f5f8;">
    <tr><td align="center" style="padding:20px 10px;">
      <table role="presentation" class="email-container" width="640" cellspacing="0" cellpadding="0" border="0" style="max-width:640px; width:100%; background:#ffffff;">
        <tr><td style="background:#006fcf; padding:16px 32px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0"><tr>
            <td>${S}</td>
            <td align="right" style="font-family:Arial, Helvetica, sans-serif; font-size:11px; letter-spacing:1px; color:#d6ecfa; text-transform:uppercase;">${k}</td>
          </tr></table>
        </td></tr>
        <tr><td style="background:#12315c; height:4px; font-size:0; line-height:0;">&nbsp;</td></tr>
        <tr><td style="padding:28px 36px 8px 36px;">
          <p style="margin:0 0 4px 0; font-size:13px; letter-spacing:1.2px; text-transform:uppercase; color:#006fcf; font-weight:700;">Certificate of Deposit</p>
          <h1 style="margin:0 0 8px 0; font-family:Arial, Helvetica, sans-serif; font-size:26px; line-height:32px; color:#12315c;">${$(l)}</h1>
          <p style="margin:16px 0 0 0; font-size:15px; line-height:23px;">Dear ${$(r)},</p>
          <p style="margin:14px 0 0 0; font-size:15px; line-height:23px;">${H(u)}</p>
          <p style="margin:14px 0 0 0; font-size:15px; line-height:23px;">${H(d)}</p>
          <p style="margin:14px 0 0 0; font-size:15px; line-height:23px;">${H(f)}</p>
        </td></tr>
        <tr><td style="padding:8px 36px 6px 36px;" align="center">${D}</td></tr>
        <tr><td style="padding:18px 36px 8px 36px;">
          ${L}
        </td></tr>
        ${A?``:`<tr><td style="padding:10px 36px 6px 36px;">
          ${P}
          ${j}
        </td></tr>`}
        <tr><td style="padding:12px 28px 20px 28px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0"><tr>
            ${I}
          </tr></table>
        </td></tr>
        <tr><td class="help-bar" style="background:#12315c; padding:18px 36px; color:#ffffff;">
          <p style="margin:0 0 4px 0; font-size:14px; font-weight:700;">We’re here to help.</p>
          <p style="margin:0; font-size:14px; line-height:21px; color:#ffffff;">For assistance or to speak with a representative, ${T}</p>
        </td></tr>
        <tr><td style="padding:16px 36px 22px 36px; background:#f7fbfe;">
          <p style="margin:0; font-size:11px; line-height:16px; color:#5a6a7a;">${$(ee)}</p>
          <p style="margin:8px 0 0 0; font-size:11px; line-height:16px; color:#8a9aaa;">${F(t)}</p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`,subject:c?.subject.trim()||s.subject}}function G(e,t,n){let r=M(e);if(!r)return``;let i=new URLSearchParams;t&&i.set(`term`,String(t)),n&&i.set(`code`,n);let a=i.toString();return a?`${r}?${a}`:r}function de(t,n,r){return ue({leadName:`Jonah Hale`,company:e,months:12,apy:`3.65%`,portalUrl:t,link:G(t,12,``)||`#`,variant:`custom`,advisor:n??{name:`Alex Morgan`,phone:`(202) 555-0148`,email:`alex@example.com`},offer:{intro:``,protection:``,finePrint:``,startsOn:`2026-10-01`,endsOn:`2026-10-31`,tiers:[{id:`a`,minAmount:1e5,maxAmount:174999,bonusPercent:.75,months:[10]},{id:`b`,minAmount:5e5,maxAmount:null,bonusPercent:1.25,months:[10]}]},minimum:`$100,000`,companyPhone:r}).html}function fe(t,n,r){return ue({leadName:`Jonah Hale`,company:e,months:10,apy:`4.40%`,variant:`promo`,portalUrl:t,link:G(t,10,`CD48K2MP`)||`#`,copy:{...W({leadName:`Jonah Hale`,company:e,months:10,variant:`promo`}),promoCode:`CD48K2MP`},offer:{intro:``,protection:``,finePrint:``,startsOn:`2026-10-01`,endsOn:`2026-10-31`,tiers:[{id:`a`,minAmount:1e5,maxAmount:174999,bonusPercent:.75,months:[10]},{id:`b`,minAmount:5e5,maxAmount:null,bonusPercent:1.25,months:[10]}]},advisor:n??{name:`Alex Morgan`,phone:`(202) 555-0148`,email:`alex@example.com`},companyPhone:r,minimum:`$100,000`}).html}function pe(t,n,r){let i=G(t,10,`CD48K2MP`)||`https://example.com/application?invite=preview`;return me({leadName:`Jonah Hale`,company:e,months:10,apy:`4.40%`,promoCode:`CD48K2MP`,link:i,advisorName:n?.name||`Alex Morgan`,advisor:n,companyPhone:r}).html}function me(e){let t=e.company.trim()||`Account Holding`,n=e.leadName.trim()||`Client`,r=(e.apy||`—`).replace(/\s*APY/i,``),i=Q(e.logo,e.link),a=i?`<img src="${i}" alt="${$(t)}" height="32" style="display:block;height:32px;width:auto;border:0;">`:`<span style="font-family:Arial, Helvetica, sans-serif; font-size:26px; font-weight:700; letter-spacing:1px; color:#ffffff;">${$(t)}</span>`,o=w(e.link||`#`,`Open the application`),s=e.promoCode.trim()?`<p style="margin:16px 0 0 0; font-size:14px; line-height:21px;">Your promotional code is <strong>${$(e.promoCode.trim())}</strong>.</p>`:``,c=R(e.advisor??(e.advisorName?{name:e.advisorName,phone:``,email:``}:void 0),t),l=U(e.companyPhone),u=`Your application link expires soon`,d=e.months>0?`${e.months}-month certificate`:`promotional certificate`;return{subject:u,text:[`Dear ${n},`,`Your ${d} application link expires in about 2 hours.`,e.promoCode?`Promotional code: ${e.promoCode}`:``,e.link?`Open the application\n${e.link}`:``].filter(Boolean).join(`

`),html:`<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>${$(u)}</title></head>
<body style="margin:0; padding:0; background:#f2f5f8; font-family:Arial, Helvetica, sans-serif; color:#1a1a1a;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background:#f2f5f8;"><tr><td align="center" style="padding:20px 10px;">
    <table role="presentation" width="640" cellspacing="0" cellpadding="0" border="0" style="max-width:640px; width:100%; background:#ffffff;">
      <tr><td style="background:#006fcf; padding:16px 32px;">${a}</td></tr>
      <tr><td style="background:#12315c; height:4px; font-size:0; line-height:0;">&nbsp;</td></tr>
      <tr><td style="padding:28px 36px 24px 36px;">
        <p style="margin:0 0 4px 0; font-size:13px; letter-spacing:1.2px; text-transform:uppercase; color:#006fcf; font-weight:700;">Application link</p>
        <h1 style="margin:0 0 8px 0; font-size:26px; line-height:32px; color:#12315c;">Your link expires in about 2 hours.</h1>
        <p style="margin:16px 0 0 0; font-size:15px; line-height:23px;">Dear ${$(n)},</p>
        <p style="margin:14px 0 0 0; font-size:15px; line-height:23px;">The link for your ${$(d)}${e.months>0&&r&&r!==`—`?` at ${$(r)} APY`:``} is still open, and it expires in about 2 hours. Use the button below to finish the application. ${e.months>0?``:`Choose the promotional term on the form.`}</p>
        ${s}
        <p style="margin:18px 0 0 0;">${o}</p>
        <div style="margin:12px 0 0 0;">${c.html}</div>
      </td></tr>
      <tr><td class="help-bar" style="background:#12315c; padding:18px 36px; color:#ffffff;">
        <p style="margin:0 0 4px 0; font-size:14px; font-weight:700;">We’re here to help.</p>
        <p style="margin:0; font-size:14px; line-height:21px; color:#ffffff;">For assistance or to speak with a representative, ${l}</p>
      </td></tr>
    </table>
  </td></tr></table>
</body></html>`}}function K(e,t,n,r=`html`){let i=e.filter(e=>t.includes(e.months)).map(e=>({months:e.months,total:he(e.apy,n)}));if(!i.length)return`—`;let a=[...new Set(i.map(e=>e.total))];if(a.length===1)return $(a[0]||`—`);let o=i.map(e=>`${e.total} (${e.months}-mo)`);return r===`text`?o.join(`, `):o.map(e=>$(e)).join(`<br>`)}function he(e,t){let n=r(e)*100+t,i=Math.round(n*1e3)%10==0?2:3;return`${n.toFixed(i)}%`}var ge=[[`$100,000 – $174,999`,`+0.75%`,`5.25% APY`],[`$175,000 – $249,999`,`+0.99%`,`5.49% APY`],[`$250,000 – $499,999`,`+1.125%`,`5.625% APY`],[`$500,000 and above`,`+1.25%`,`5.75% APY`]];function _e(){let e=new Uint8Array(6);return crypto.getRandomValues(e),`CD${Array.from(e,e=>`ABCDEFGHJKLMNPQRSTUVWXYZ23456789`[e%32]).join(``)}`}function ve(){return{subject:`Important Reminder: Current Promotional CD Rates – Limited Time Remaining`,announce:`I wanted to reach out with an important reminder regarding our **current Promotional CD Rates.**`,base:`We are extending the opportunity through the **end of next week** for clients interested in taking advantage of the current promotional terms. If you are considering moving forward, this would be an ideal time to begin the account-opening process so we can work toward securing the promotional rate while the offer remains available.`,flexibility:`**The good news is that you do not necessarily need to have your funds ready to transfer by the end of next week.** If you need additional time to arrange the funding after your account has been established and the promotional rate secured, we can discuss accommodating an extended funding timeframe.`,opportunity:`For your convenience, I have included the application information and promotional code below.`,contact:`Please make note of the promotional code, as it will be requested during the application process.`,urgency:`Once your application has been received and processed, we can proceed with establishing your account and securing the applicable promotional rate, subject to the promotional terms. From there, we can coordinate the funding timeline if you require additional time to arrange your transfer.`,closing:`With the promotional opportunity available through the end of next week, I would encourage you to begin the application process at your earliest convenience if you would like to take advantage of the current rates.

If you have any questions, need assistance completing the application, or would like to discuss additional time for funding, please feel free to reply to this email. We would be happy to work with you to coordinate the next steps.

Thank you for your time and consideration. We appreciate the opportunity to assist you.`}}function ye(e){let t=e.company.trim()||`Account Holding`,n=e.leadName.trim()||`Client`,r=ve(),i=e.copy,a=i?.subject.trim()||r.subject,o=i?.announce.trim()||r.announce,s=i?.base.trim()||r.base,c=i?.flexibility.trim()||r.flexibility,l=i?.opportunity.trim()||r.opportunity,u=i?.contact.trim()||r.contact,d=i?.urgency.trim()||r.urgency,f=i?.closing.trim()||r.closing,p=Q(e.logo,e.portalUrl),m=p?`<img src="${p}" alt="${$(t)}" height="32" style="display:block;height:32px;width:auto;border:0;">`:`<span style="font-family:Arial, Helvetica, sans-serif; font-size:26px; font-weight:700; letter-spacing:1px; color:#ffffff;">${$(t)}</span>`,h=R(e.advisor,t,{closing:`Best regards`}),g=U(e.companyPhone),_=e.link?.trim()||``,v=(e.promoCode||``).trim(),y=_?w(_,`Click here for application`,`8px 0 0`):``,b=v?`<p style="margin:18px 0 6px 0; font-size:15px; line-height:23px; font-weight:700;">Promotional Code:</p>
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background:#e7f3fb; border-left:4px solid #006fcf;"><tr><td style="padding:14px 18px;">
            <p style="margin:0; font-size:22px; font-weight:700; letter-spacing:1px; color:#12315c;">${$(v)}</p>
          </td></tr></table>`:`<p style="margin:18px 0 0 0; font-size:15px; line-height:23px;"><strong>Promotional Code:</strong> Included with this email.</p>`,x=ge.map((e,t)=>{let n=t===ge.length-1,r=n?`#e7f3fb`:t%2?`#f7fbfe`:`#ffffff`,i=n?``:`border-bottom:1px solid #e7eef4;`;return`<tr>
      <td style="padding:11px 14px; background:${r}; ${i}">${$(e[0])}</td>
      <td align="right" style="padding:11px 14px; background:${r}; ${i} font-weight:700; color:#12315c;">${$(e[1])}</td>
      <td align="right" style="padding:11px 14px; background:${r}; ${i} font-weight:700; color:#006fcf;">${$(e[2])}</td>
    </tr>`}).join(``),S=e=>`<p style="margin:14px 0 0 0; font-size:15px; line-height:23px;">${Y(e)}</p>`,C=e=>e.split(/\n\n+/).map(e=>e.trim()).filter(Boolean).map(S).join(``);return{subject:a,text:[`Dear ${n},`,X(o),X(s),X(c),`New Account Promotional Rates`,...ge.map(e=>`${e[0]} · ${e[1]} · ${e[2]}`),X(l),`Application Form:`,_||``,v?`Promotional Code: ${v}`:``,X(u),X(d),X(f),h.text,e.companyPhone?.trim()?`We're here to help. Call ${e.companyPhone.trim()}.`:``].filter(Boolean).join(`

`),html:`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="format-detection" content="telephone=no, date=no, address=no, email=no">
  <title>${$(a)}</title>
</head>
<body style="margin:0; padding:0; background:#f2f5f8; font-family:Arial, Helvetica, sans-serif; color:#1a1a1a;">
  <div style="display:none; max-height:0; overflow:hidden; opacity:0;">The current promotional CD rates remain available through the end of next week.</div>
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background:#f2f5f8;">
    <tr><td align="center" style="padding:20px 10px;">
      <table role="presentation" width="640" cellspacing="0" cellpadding="0" border="0" style="max-width:640px; width:100%; background:#ffffff;">
        <tr><td style="background:#006fcf; padding:16px 32px;">${m}</td></tr>
        <tr><td style="background:#12315c; height:4px; font-size:0; line-height:0;">&nbsp;</td></tr>
        <tr><td style="padding:28px 36px 8px 36px;">
          <p style="margin:0 0 4px 0; font-size:13px; letter-spacing:1.2px; text-transform:uppercase; color:#006fcf; font-weight:700;">Current promotional CD rates</p>
          <h1 style="margin:0; font-size:26px; line-height:32px; color:#12315c;">Limited time remaining</h1>
          <p style="margin:16px 0 0 0; font-size:15px; line-height:23px;">Dear ${$(n)},</p>
          ${S(o)}
          ${S(s)}
          ${S(c)}
          <p style="margin:22px 0 10px 0; font-size:18px; font-weight:700; color:#12315c;">New Account Promotional Rates</p>
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="border:1px solid #d6e4ef;">
            <tr>
              <td style="background:#12315c; color:#ffffff; padding:10px 14px; font-size:11px; font-weight:700;">Qualifying Deposit</td>
              <td align="right" style="background:#12315c; color:#ffffff; padding:10px 14px; font-size:11px; font-weight:700;">Additional Bonus</td>
              <td align="right" style="background:#12315c; color:#ffffff; padding:10px 14px; font-size:11px; font-weight:700;">Total Promotional APY</td>
            </tr>
            ${x}
          </table>
          ${S(l)}
          <p style="margin:18px 0 4px 0; font-size:15px; line-height:23px; font-weight:700;">Application Form:</p>
          ${y}
          ${b}
          ${S(u)}
          ${S(d)}
          ${C(f)}
          <div style="margin:12px 0 0 0;">${h.html}</div>
        </td></tr>
        <tr><td class="help-bar" style="background:#12315c; padding:18px 36px; color:#ffffff;">
          <p style="margin:0 0 4px 0; font-size:14px; font-weight:700; color:#ffffff;">We’re here to help.</p>
          <p style="margin:0; font-size:14px; line-height:21px; color:#ffffff;">For assistance or to speak with a representative, ${g}</p>
        </td></tr>
        <tr><td style="padding:16px 36px 22px 36px; background:#f7fbfe;">
          <p style="margin:0; font-size:11px; line-height:16px; color:#5a6a7a;">Promotional rates are subject to eligibility, qualifying deposit amounts, and applicable account terms. Rates are subject to change. A penalty may be imposed for early withdrawal.</p>
          <p style="margin:8px 0 0 0; font-size:11px; line-height:16px; color:#8a9aaa;">${F(t)}</p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body></html>`}}function be(){return{subject:`Following Up on Your CD Information Request`,opening:`We are reaching out regarding the Certificate of Deposit (CD) information request you recently submitted through our online inquiry form. We have attempted to connect with you to discuss the high-yield CD options currently available but have not yet been able to reach you.`,offer:`If you are still exploring CD opportunities, we would be happy to speak with you and review the options available. Please reply to this email with the best day, time, and phone number to reach you, or feel free to contact us directly at the number below.`,decline:`If you have already found a CD solution that meets your needs or are no longer interested at this time, simply reply to this email and let us know. We will update our records and remove you from our follow-up list.`,closing:`We appreciate your interest and look forward to the opportunity to assist you.`}}function xe(e){let t=e.company.trim()||`Account Holding`,n=e.leadName.trim()||`Client`,r=be(),i=e.copy,a=i?.subject.trim()||r.subject,o=i?.opening.trim()||r.opening,s=i?.offer.trim()||r.offer,c=i?.decline.trim()||r.decline,l=i?.closing.trim()||r.closing,u=e.schedule&&e.link?.trim()||``,d=e.schedule?`Use the button below to ask for a call. Include the best day, time, time zone, and phone number, and an advisor will call you.`:``,f=Q(e.logo,e.portalUrl),p=f?`<img src="${f}" alt="${$(t)}" height="32" style="display:block;height:32px;width:auto;border:0;">`:`<span style="font-family:Arial, Helvetica, sans-serif; font-size:26px; font-weight:700; letter-spacing:1px; color:#ffffff;">${$(t)}</span>`,m=R(e.advisor,t,{closing:`Sincerely`}),h=U(e.companyPhone),g=e=>`<p style="margin:14px 0 0 0; font-size:15px; line-height:23px;">${Y(e)}</p>`,_=u?w(u,`Request an advisor call`,`16px 0 0`):``;return{subject:a,text:[`Dear ${n},`,X(o),X(s),d,u?`Request an advisor call: ${u}`:``,X(c),X(l),m.text,e.companyPhone?.trim()?`We're here to help. Call ${e.companyPhone.trim()}.`:``].filter(Boolean).join(`

`),html:`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="format-detection" content="telephone=no, date=no, address=no, email=no">
  <title>${$(a)}</title>
</head>
<body style="margin:0; padding:0; background:#f2f5f8; font-family:Arial, Helvetica, sans-serif; color:#1a1a1a;">
  <div style="display:none; max-height:0; overflow:hidden; opacity:0;">Following up on your Certificate of Deposit information request.</div>
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background:#f2f5f8;">
    <tr><td align="center" style="padding:20px 10px;">
      <table role="presentation" width="640" cellspacing="0" cellpadding="0" border="0" style="max-width:640px; width:100%; background:#ffffff;">
        <tr><td style="background:#006fcf; padding:16px 32px;">${p}</td></tr>
        <tr><td style="background:#12315c; height:4px; font-size:0; line-height:0;">&nbsp;</td></tr>
        <tr><td style="padding:28px 36px 8px 36px;">
          <p style="margin:0 0 4px 0; font-size:13px; letter-spacing:1.2px; text-transform:uppercase; color:#006fcf; font-weight:700;">Certificate of Deposit</p>
          <h1 style="margin:0; font-size:26px; line-height:32px; color:#12315c;">Following up on your request</h1>
          <p style="margin:16px 0 0 0; font-size:15px; line-height:23px;">Dear ${$(n)},</p>
          ${g(o)}
          ${g(s)}
          ${e.schedule?g(d):``}
          ${_}
          ${g(c)}
          ${g(l)}
          <div style="margin:12px 0 0 0;">${m.html}</div>
        </td></tr>
        <tr><td class="help-bar" style="background:#12315c; padding:18px 36px; color:#ffffff;">
          <p style="margin:0 0 4px 0; font-size:14px; font-weight:700; color:#ffffff;">We’re here to help.</p>
          <p style="margin:0; font-size:14px; line-height:21px; color:#ffffff;">For assistance or to speak with a representative, ${h}</p>
        </td></tr>
        <tr><td style="padding:16px 36px 22px 36px; background:#f7fbfe;">
          <p style="margin:0; font-size:11px; line-height:16px; color:#8a9aaa;">${F(t)}</p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body></html>`}}function Se(t,n,r){return xe({leadName:`Jonah Hale`,company:e,portalUrl:t,advisor:n,companyPhone:r}).html}function Ce(t,n,r){let i=(t||``).trim().replace(/\/$/,``);return xe({leadName:`Jonah Hale`,company:e,portalUrl:t,advisor:n,companyPhone:r,schedule:!0,link:`${i||`https://preview.local`}/call?token=preview`}).html}function we(){return{subject:`Follow-Up: 10 & 22 Month Promotional CD Opportunities`,opening:`We are following up regarding the **10 & 22 Month Promotional CD Rates** we previously discussed with you.`,proceed:`To move forward and secure the promotional terms discussed, please complete and return the application form below. Once received and processed, we can proceed with establishing your account and securing the applicable promotional rate for your selected term.`,formTitle:`Application Form — Please Complete and Return`,expireTitle:`Important: Application Expiration & Assistance`,expire:`Please note that the application form will expire **48 hours** after it is issued.`,time:`If you need additional time to complete the application, simply let us know when you expect to be available, and we can arrange to have it sent closer to your preferred time.`,assist:`If you would prefer assistance from a representative, please provide your preferred date and time, and we will arrange for someone from our team to reach out and walk you through the application process.`,urge:`We encourage you to complete the application at your earliest convenience, as promotional rates are subject to availability and may change without notice.`,changeTitle:`Need a Different Term or Have Your Plans Changed?`,change:`We understand that financial plans and priorities can change. If the **10-month or 22-month term** is no longer what you are looking for, please let us know. We may have other promotional CD options available that better suit your needs.`,other:`If you have decided not to proceed at this time, simply reply to this email so we can update our records accordingly. We appreciate the opportunity to assist you and would welcome the opportunity to reconnect in the future.`,thanks:`Thank you for your time and consideration. We look forward to assisting you.`,codeNote:`Enter this code on the application to apply the promotional rate.`,promoCode:``}}function Te(e){let t=e.company.trim()||`Account Holding`,n=e.leadName.trim()||`Client`,r=we(),i=e.copy,a=(e,t)=>e?.trim()||t,o=a(i?.subject,r.subject),s=a(i?.opening,r.opening),c=a(i?.proceed,r.proceed),l=a(i?.formTitle,r.formTitle),u=a(i?.expireTitle,r.expireTitle),d=a(i?.expire,r.expire),f=a(i?.time,r.time),p=a(i?.assist,r.assist),m=a(i?.urge,r.urge),h=a(i?.changeTitle,r.changeTitle),g=a(i?.change,r.change),_=a(i?.other,r.other),v=a(i?.thanks,r.thanks),y=a(i?.codeNote,r.codeNote),b=(e.promoCode||i?.promoCode||``).trim(),x=e.link?.trim()||``,S=Q(e.logo,e.portalUrl),C=S?`<img src="${S}" alt="${$(t)}" height="32" style="display:block;height:32px;width:auto;border:0;">`:`<span style="font-family:Arial, Helvetica, sans-serif; font-size:26px; font-weight:700; letter-spacing:1px; color:#ffffff;">${$(t)}</span>`,T=R(e.advisor,t,{closing:`Sincerely`}),E=U(e.companyPhone),D=e=>e.trim()?`<p style="margin:14px 0 0 0; font-size:15px; line-height:23px;">${Y(e)}</p>`:``,O=e=>`<p style="margin:22px 0 0 0; font-size:18px; line-height:24px; font-weight:700; color:#12315c;">${Y(e)}</p>`,k=x?w(x,`Click here for application`,`10px 0 0`):``,A=b?`<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin-top:16px; background:#e7f3fb; border-left:4px solid #006fcf;"><tr><td style="padding:16px 18px;">
        <p style="margin:0 0 4px 0; font-size:12px; font-weight:700; letter-spacing:0.8px; color:#006fcf;">PROMOTIONAL CODE</p>
        <p style="margin:0; font-size:22px; font-weight:700; letter-spacing:1px; color:#12315c;">${$(b)}</p>
        <p style="margin:8px 0 0 0; font-size:14px; line-height:21px; color:#333333;">${$(y)}</p>
      </td></tr></table>`:``,j=e.trust?te(e.trustCopy):null;return{subject:o,text:[`Dear ${n},`,X(s),X(c),X(l),x?`Click here for application: ${x}`:``,b?`Promotional code: ${b}`:``,y,X(u),X(d),X(f),X(p),X(m),X(h),X(g),X(_),X(v),T.text,e.companyPhone?.trim()?`We're here to help. Call ${e.companyPhone.trim()}.`:``,j?.text||``].filter(Boolean).join(`

`),html:`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="format-detection" content="telephone=no, date=no, address=no, email=no">
  <title>${$(o)}</title>
</head>
<body style="margin:0; padding:0; background:#f2f5f8; font-family:Arial, Helvetica, sans-serif; color:#1a1a1a;">
  <div style="display:none; max-height:0; overflow:hidden; opacity:0;">Your 10 and 22 month promotional CD application is ready and expires in 48 hours.</div>
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background:#f2f5f8;">
    <tr><td align="center" style="padding:20px 10px;">
      <table role="presentation" width="640" cellspacing="0" cellpadding="0" border="0" style="max-width:640px; width:100%; background:#ffffff;">
        <tr><td style="background:#006fcf; padding:16px 32px;">${C}</td></tr>
        <tr><td style="background:#12315c; height:4px; font-size:0; line-height:0;">&nbsp;</td></tr>
        <tr><td style="padding:28px 36px 24px 36px;">
          <p style="margin:0 0 4px 0; font-size:13px; letter-spacing:1.2px; ${e.trust?``:`text-transform:uppercase; `}color:#006fcf; font-weight:700;">${$(e.kicker?.trim()||`Promotional certificate`)}</p>
          <h1 style="margin:0; font-size:26px; line-height:32px; color:#12315c;">${$(e.title?.trim()||`10 & 22 month application`)}</h1>
          <p style="margin:16px 0 0 0; font-size:15px; line-height:23px;">Dear ${$(n)},</p>
          ${D(s)}
          ${D(c)}
          ${O(l)}
          ${k}
          ${A}
          ${O(u)}
          ${D(d)}
          ${D(f)}
          ${D(p)}
          ${D(m)}
          ${O(h)}
          ${D(g)}
          ${D(_)}
          ${D(v)}
          <div style="margin:12px 0 0 0;">${T.html}</div>
        </td></tr>
        ${j?`<tr><td style="padding:0 30px 14px 30px; background:#ffffff;">${j.html}</td></tr>`:``}
        <tr><td class="help-bar" style="background:#12315c; padding:18px 36px; color:#ffffff;">
          <p style="margin:0 0 4px 0; font-size:14px; font-weight:700; color:#ffffff;">We’re here to help.</p>
          <p style="margin:0; font-size:14px; line-height:21px; color:#ffffff;">For assistance or to speak with a representative, ${E}</p>
        </td></tr>
        <tr><td style="padding:16px 36px 22px 36px; background:#f7fbfe;">
          <p style="margin:0; font-size:11px; line-height:16px; color:#5a6a7a;">Each application link expires 48 hours after this email is sent. Promotional rates are subject to availability and may change. A penalty may be imposed for early withdrawal.</p>
          <p style="margin:8px 0 0 0; font-size:11px; line-height:16px; color:#8a9aaa;">${F(t)}</p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body></html>`}}function Ee(t,n,r){let i=M(t);return Te({leadName:`Jonah Hale`,company:e,portalUrl:t,advisor:n,companyPhone:r,promoCode:_e(),link:i||`#`}).html}function De(){return{...we(),subject:`Follow-Up: 10 & 22 Month Promotional CD Opportunities`,opening:`This is a reminder regarding the **10- and 22-Month Promotional CD Rates** we previously discussed with you.`}}function Oe(e){let t=De(),n=e.copy,r=n?{subject:n.subject.trim()||t.subject,opening:n.opening.trim()||t.opening,proceed:n.proceed.trim()||t.proceed,formTitle:n.formTitle.trim()||t.formTitle,expireTitle:n.expireTitle.trim()||t.expireTitle,expire:n.expire.trim()||t.expire,time:n.time.trim()||t.time,assist:n.assist.trim()||t.assist,urge:n.urge.trim()||t.urge,changeTitle:n.changeTitle.trim()||t.changeTitle,change:n.change.trim()||t.change,other:n.other.trim()||t.other,thanks:n.thanks.trim()||t.thanks,codeNote:n.codeNote.trim()||t.codeNote,promoCode:n.promoCode.trim()}:t;return Te({...e,copy:r,kicker:`10- and 22-Month promotional CD`,title:`Application reminder`,trust:!0})}function ke(t,n,r,i){let a=M(t);return Oe({leadName:`Jonah Hale`,company:e,portalUrl:t,advisor:n,companyPhone:r,promoCode:_e(),link:a||`#`,trustCopy:i}).html}function Ae(e){let t=e.company.trim()||`Account Holding`,n=e.leadName.trim()||`Client`,r=`Status Update: Promotional CD Application`,i=je(e.amount),a=Me(e.apy),o=`${e.months}-Month CD`,s=`Your Promotional CD account for the amount of ${i}, with a ${a} APY - ${o}, has now been successfully established and is ready for funding.`,c=Q(e.logo,e.portalUrl),l=c?`<img src="${c}" alt="${$(t)}" height="32" style="display:block;height:32px;width:auto;border:0;">`:`<span style="font-family:Arial, Helvetica, sans-serif; font-size:26px; font-weight:700; letter-spacing:1px; color:#ffffff;">${$(t)}</span>`,u=R(e.advisor,t,{closing:`Sincerely`}),d=U(e.companyPhone);return{subject:r,text:[`Dear ${n},`,`This email is to confirm that your application for the Promotional CD account, along with the photo identification have been received and approved.`,s,`Once you confirm that you are ready to proceed, we will provide the funding instructions and one of our Senior Advisors will assist you through the process.`,u.text,e.companyPhone?.trim()?`We're here to help. Call ${e.companyPhone.trim()}.`:``].filter(Boolean).join(`

`),html:`<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>${$(r)}</title></head>
<body style="margin:0; padding:0; background:#f2f5f8; font-family:Arial, Helvetica, sans-serif; color:#1a1a1a;">
  <div style="display:none; max-height:0; overflow:hidden; opacity:0;">Your application and photo identification have been received. The promotional CD account is ready for funding.</div>
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background:#f2f5f8;"><tr><td align="center" style="padding:20px 10px;">
    <table role="presentation" width="640" cellspacing="0" cellpadding="0" border="0" style="max-width:640px; width:100%; background:#ffffff;">
      <tr><td style="background:#006fcf; padding:16px 32px;">${l}</td></tr>
      <tr><td style="background:#12315c; height:4px; font-size:0; line-height:0;">&nbsp;</td></tr>
      <tr><td style="padding:28px 36px 24px 36px;">
        <p style="margin:0; font-size:13px; letter-spacing:1.2px; text-transform:uppercase; color:#006fcf; font-weight:700;">Promotional CD</p>
        <h1 style="margin:8px 0 0 0; font-size:26px; line-height:32px; color:#12315c;">Application and identification completed</h1>
        <p style="margin:16px 0 0 0; font-size:15px; line-height:23px;">Dear ${$(n)},</p>
        <p style="margin:14px 0 0 0; font-size:15px; line-height:23px;">This email is to confirm that your application for the Promotional CD account, along with the photo identification have been received and approved.</p>
        <p style="margin:14px 0 0 0; font-size:15px; line-height:23px;">Your Promotional CD account for the amount of <strong>${$(i)}</strong>, with a <strong>${$(a)} APY</strong> - <strong>${$(o)}</strong>, has now been successfully established and is ready for funding.</p>
        <p style="margin:14px 0 0 0; font-size:15px; line-height:23px;">Once you confirm that you are ready to proceed, we will provide the funding instructions and one of our Senior Advisors will assist you through the process.</p>
        <div style="margin:12px 0 0 0;">${u.html}</div>
      </td></tr>
      <tr><td class="help-bar" style="background:#12315c; padding:18px 36px; color:#ffffff;">
        <p style="margin:0 0 4px 0; font-size:14px; font-weight:700; color:#ffffff;">We’re here to help.</p>
        <p style="margin:0; font-size:14px; line-height:21px; color:#ffffff;">For assistance or to speak with a representative, ${d}</p>
      </td></tr>
      <tr><td style="padding:16px 36px 22px 36px; background:#f7fbfe;">
        <p style="margin:0; font-size:11px; line-height:16px; color:#5a6a7a;">This notice confirms receipt and approval of the application and photo identification. Funding instructions are sent only after you confirm that you are ready to proceed. A penalty may apply to an early withdrawal.</p>
        <p style="margin:8px 0 0 0; font-size:11px; line-height:16px; color:#8a9aaa;">${F(t)}</p>
      </td></tr>
    </table>
  </td></tr></table>
</body></html>`}}function je(e){let t=e.trim().replace(/[$\s]/g,``);if(!(t.includes(`,`)?/^\d{1,3}(,\d{3})+(\.\d{1,2})?$/:/^\d+(\.\d{1,2})?$/).test(t))return e.trim()||`$0`;let n=Number(t.replace(/,/g,``));return Number.isFinite(n)?n.toLocaleString(`en-US`,{style:`currency`,currency:`USD`,maximumFractionDigits:n%1?2:0}):e.trim()}function Me(e){let t=e.trim().replace(/\s*APY/i,``).replace(/%/g,``);return t?`${t}%`:`—`}function Ne(t,n,r){return Ae({leadName:`Jonah Hale`,company:e,portalUrl:t,advisor:n,companyPhone:r,amount:`500000`,apy:`5.5%`,months:10}).html}function Pe(e,t,n,r,i){let a=Number(String(t).replace(/[^0-9.]/g,``)),o=q(e);if(!Number.isFinite(o)||!Number.isFinite(a)||!n||!r)return{current:o||0,interest:0};let s=Le(n,i),c=Date.parse(`${n.slice(0,10)}T00:00:00.000Z`),l=Date.parse(`${r.slice(0,10)}T00:00:00.000Z`),u=s?Date.parse(`${s}T00:00:00.000Z`):l;if(!Number.isFinite(c)||!Number.isFinite(l)||l<=c)return{current:o,interest:0};let d=Math.max(0,Math.round((Math.min(l,Number.isFinite(u)?u:l)-c)/864e5)),f=q(o*(1+a/100/365)**d);return{current:f,interest:q(f-o)}}function q(e){return Math.round(e*100)/100}function J(e){return e.toLocaleString(`en-US`,{style:`currency`,currency:`USD`,minimumFractionDigits:2,maximumFractionDigits:2})}function Fe(e){let t=e.company.trim()||`Account Holding`,n=e.leadName.trim()||`Client`,r=Ie(e.asOf),i=`Update on Your CD Portfolio as of ${r}`,a=e.holdings.filter(e=>e.months>0&&Number.isFinite(e.principal)).map(t=>{let n=Pe(t.principal,t.apy,t.openedOn,e.asOf,t.months);return{name:`${t.months}-Month CD`,opened:Ie(t.openedOn),term:`${t.months} months`,maturity:Ie(Le(t.openedOn,t.months)),rate:Me(t.apy),principal:q(t.principal),current:n.current,interest:n.interest}}),o=a.reduce((e,t)=>({principal:q(e.principal+t.principal),current:q(e.current+t.current),interest:q(e.interest+t.interest)}),{principal:0,current:0,interest:0}),s=[`As requested, I have provided you with a quick update on your current Certificates of Deposit (CDs) held with ${t} as of ${r}.`,``,`CD | Open Date | Term | Maturity | Rate | Principal | Interest Earned | Current Value`,`:--- | :--- | :--- | :--- | ---: | ---: | ---: | ---:`,...a.map(e=>`${e.name} | ${e.opened} | ${e.term} | ${e.maturity} | ${e.rate} | ${J(e.principal)} | ${J(e.interest)} | ${J(e.current)}`),`**Total** |  |  |  |  | **${J(o.principal)}** | **${J(o.interest)}** | **${J(o.current)}**`,``,`Please let me know if you’d like to discuss purchasing an additional CD or if you’d like me to prepare projections through each maturity date.`].join(`
`),c=e.advisor||{name:`Your advisor`,phone:``,email:``,role:``},l=re({company:t,companyPhone:e.companyPhone,logo:e.logo,pageUrl:e.portalUrl,advisor:c,greeting:`Dear ${n},`,message:s});return{subject:i,text:l.text,html:l.html,message:s}}function Ie(e){let[t,n,r]=e.slice(0,10).split(`-`).map(Number);return!t||!n||!r?e||`—`:new Date(Date.UTC(t,n-1,r)).toLocaleDateString(`en-US`,{month:`long`,day:`numeric`,year:`numeric`,timeZone:`UTC`})}function Le(e,t){let[n,r,i]=e.slice(0,10).split(`-`).map(Number);return!n||!r||!i||!t?``:new Date(Date.UTC(n,r-1+t,i)).toISOString().slice(0,10)}function Re(e=`Promo rates 250+`){return{subject:`Exclusive new-client CD promotion`,title:e,yieldLine:`Earn up to **{{apy}}** Annual Percentage Yield (APY)`,intro:`Thank you for your interest in {{company}}. Based on your interest, I wanted to share our current New-Client Promotional CD Offer, which features fixed rates and additional promotional rate enhancements for qualifying new deposits.`,both:`{{availability}}, with total promotional APYs of up to **{{apy}}**, depending on the qualifying deposit amount.`,enhance:`Qualifying deposits are eligible for an additional rate enhancement based on the total deposit amount. The applicable enhancement is reflected in the total promotional APY shown below.`,windowNote:`Promotional offer valid {{window}}. Promotional APYs are available to qualifying new clients meeting applicable new-money and deposit requirements. Rates and availability are subject to change.`,fdic:`All deposits placed at {{company}} are covered by the standard FDIC insurance amount of $250,000 per customer. If your deposits exceed this amount, we can help you unlock more insurance protection for greater peace of mind. We'll split your deposit into increments less than $250,000 and place these funds across our network of well-capitalized banks. By doing this, your entire deposit remains fully protected, while you continue to work with just one bank.`,readyTitle:`Ready to secure your promotional rate?`,ready:`If you are considering taking advantage of this offer, I would be happy to help you identify the most suitable term and promotional rate based on your intended deposit amount.`,start:`**To get started, simply reply to this email with the approximate amount you are considering depositing and your preferred CD term ({{termChoice}}).** I can then walk you through the next steps and assist with getting your application underway.`,urge:`Promotional rates are subject to availability and may change during the offer period, so I encourage you to reach out while the current promotion is available.`,closing:`I look forward to helping you take advantage of this opportunity.`,codeNote:`Enter this code on the application to apply the promotional rate.`,promoCode:``,disclosures:`**Annual Percentage Yield (APY):** The advertised APYs reflect the annualized yield based on the applicable interest rate and compounding method. The total promotional APY is determined by the qualifying deposit amount and applicable promotional terms.

**Interest Rate:** The interest rate is fixed for the selected CD term, subject to the applicable account agreement and promotional terms.

**Early Withdrawal Penalty:** An early withdrawal penalty applies to withdrawals made before maturity. The applicable penalty is described in the account agreement and Truth in Savings disclosures. Early withdrawal may reduce earnings.

**Minimum Deposit:** A minimum opening deposit of {{minimum}} in qualifying new funds is required.

**Promotional Eligibility:** The promotional offer is available to qualifying new clients from {{window}}. Applicable deposit requirements and promotional eligibility must be satisfied.

**FDIC Coverage:** FDIC insurance is subject to applicable coverage limits and ownership rules. Deposits held in the same ownership category at the same insured institution are generally aggregated.

Please review the applicable account agreement and Truth in Savings disclosures for complete account terms and conditions.`}}function ze(e){let t=e.company.trim()||`Account Holding`,r=e.leadName.trim()||`Client`,i=Re(),o=e.copy,s=(e,t)=>e?.trim()||t,c=ce([...new Set(e.offer.tiers.flatMap(e=>e.months))].sort((e,t)=>e-t),e.months),l=c.map(t=>({month:t,apy:(e.terms.find(e=>e.months===t)?.apy||`—`).replace(/\s*APY/i,``).replace(/%/g,``).trim()||`—`})),u=Be(e.terms.filter(e=>c.includes(e.months)),{...e.offer,tiers:e.offer.tiers.map(e=>({...e,months:e.months.filter(e=>c.includes(e))}))})||`—`,d=l.map(e=>`${e.month}-month`),f=d.length<=1?d[0]||``:d.length===2?`${d[0]} and ${d[1]}`:`${d.slice(0,-1).join(`, `)}, and ${d[d.length-1]}`,p=d.length===1?`${f} term`:d.length?`${f} terms`:`10-month and 22-month terms`,m=d.length===1?`The ${p} is available`:d.length===2?`Both ${p} are available`:`The ${p} are available`,h=l.length===1?`${l[0].month} months`:l.length===2?`${l[0].month} or ${l[1].month} months`:l.length?`${l.slice(0,-1).map(e=>e.month).join(`, `)}, or ${l[l.length-1].month} months`:`10 or 22 months`,g=Ve(e.offer),_=e.offer.tiers.map(e=>e.minAmount).filter(e=>Number.isFinite(e)&&e>0),v=_.length?`$${Math.min(..._).toLocaleString(`en-US`)}`:e.minimum?.trim()||`$100,000`,y=`Minimum opening deposit: ${v} in qualifying new funds.`,b=e=>e.replaceAll(`{{company}}`,t).replaceAll(`{{apy}}`,u).replaceAll(`{{terms}}`,p).replaceAll(`{{availability}}`,m).replaceAll(`{{termChoice}}`,h).replaceAll(`(10 or 22 months)`,`(${h})`).replaceAll(`{{window}}`,g).replaceAll(`{{minimum}}`,v),x=e.fdicStyle===`standard`?`Promo rates`:`Promo rates 250+`,S=e=>{let t=(e||``).trim();return!t||t===`Exclusive new-client CD promotion`||t===`Promo rates`||t===`Promo rates 250+`||t===i.subject||t===i.title},C=b(S(o?.subject)?`Exclusive new-client CD promotion`:o.subject),w=b(S(o?.title)?x:o.title),T=b(s(o?.yieldLine,i.yieldLine)).replaceAll(`5.75%`,u===`—`?`5.75%`:u),E=b(s(o?.intro,i.intro)),D=b(s(o?.both,i.both)).replaceAll(`5.75%`,u===`—`?`5.75%`:u);/^Both\s/i.test(D)&&d.length!==2&&(D=D.replace(/^Both\s+.+?\sare available/i,m));let O=b(s(o?.enhance,i.enhance)),k=b(s(o?.windowNote,i.windowNote)),A=b(e.fdicStyle===`standard`?`Eligible deposits are insured by the Federal Deposit Insurance Corporation (FDIC) up to **$250,000 per depositor, per insured bank, per ownership category**, including principal and accrued interest, subject to applicable FDIC rules.`:s(o?.fdic,i.fdic)),j=e.fdicStyle===`standard`?`FDIC insured`:`Added FDIC Insurance on Your Deposits`,M=b(s(o?.readyTitle,i.readyTitle)),N=b(s(o?.ready,i.ready)),P=b(s(o?.start,i.start)),I=b(s(o?.urge,i.urge)),L=b(s(o?.closing,i.closing)),ne=`${b(s(o?.disclosures,i.disclosures))}\n\n${ee(t)}`,re=Q(e.logo,e.portalUrl),ie=re?`<img src="${re}" alt="${$(t)}" height="32" style="display:block;height:32px;width:auto;border:0;">`:`<span style="font-family:Arial, Helvetica, sans-serif; font-size:26px; font-weight:700; letter-spacing:1px; color:#ffffff;">${$(t)}</span>`,ae=R(e.advisor,t,{closing:`Best regards`}),oe=U(e.companyPhone),z=e=>e.trim()?`<p style="margin:14px 0 0 0; font-size:15px; line-height:23px;">${Y(e)}</p>`:``,B=e=>`<p style="margin:22px 0 0 0; font-size:16px; line-height:22px; font-weight:700; letter-spacing:0.4px; text-transform:uppercase; color:#12315c;">${Y(e)}</p>`,V=l.map(e=>`<td style="background:#006fcf; color:#ffffff; padding:10px 8px; text-align:center; font-size:12px; font-weight:700; letter-spacing:0.4px;">${e.month}-MONTH CD</td>`).join(``),H=l.map(e=>`<td style="background:#f7fbfe; padding:16px 8px; text-align:center; font-size:28px; font-weight:700; color:#12315c;">${$(e.apy===`—`?`—`:`${e.apy}%`)} <span style="font-size:12px; color:#006fcf;">APY</span></td>`).join(``),se=l.map(()=>`<td style="padding:8px; text-align:center; font-size:13px; color:#333333; border-top:1px solid #d6e4ef;">Fixed Rate</td>`).join(``),le=l.length?`<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="border:1px solid #d6e4ef;">
        <tr>${V}</tr>
        <tr>${H}</tr>
        <tr>${se}</tr>
      </table>`:`<p style="margin:0; font-size:14px; color:#5a6a7a;">Promotional rates are not published yet.</p>`,W=e.offer.tiers.map((t,r)=>{let i=r===e.offer.tiers.length-1,o=i?`#e7f3fb`:r%2?`#f7fbfe`:`#ffffff`,s=i?`font-weight:700;`:``,l=i?``:`border-bottom:1px solid #e7eef4;`,u=K(e.terms.filter(e=>c.includes(e.months)),t.months.filter(e=>c.includes(e)),t.bonusPercent);return`<tr>
      <td style="padding:11px 14px; background:${o}; ${l} ${s}">${$(a(t))}</td>
      <td align="center" style="padding:11px 14px; background:${o}; ${l} ${s} color:#12315c;">${$(n(t.bonusPercent))}</td>
      <td align="center" style="padding:11px 14px; background:${o}; ${l} ${s} color:${i?`#006fcf`:`#12315c`};">${u}</td>
    </tr>`}).join(``),ue=ne.split(/\n{2,}/).map(e=>`<p style="margin:8px 0 0 0; font-size:11px; line-height:16px; color:#5a6a7a;">${Y(e.trim())}</p>`).join(``),G=te(e.trustCopy);return{subject:C,text:[t,`Member FDIC`,X(w),X(T),`Dear ${r},`,X(E),X(D),`Available CD terms`,...l.map(e=>`${e.month}-month CD ${e.apy===`—`?`—`:`${e.apy}%`} APY · Fixed Rate`),y,`New-client promotional rate enhancements`,X(O),...e.offer.tiers.map(t=>`${a(t)} · ${n(t.bonusPercent)} · ${K(e.terms.filter(e=>c.includes(e.months)),t.months.filter(e=>c.includes(e)),t.bonusPercent,`text`)}`),X(k),j,X(A),X(M),X(N),X(P),X(I),X(L),ae.text,G.text,`Account terms and disclosures`,X(ne)].filter(Boolean).join(`

`),html:`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${$(C)}</title>
</head>
<body style="margin:0; padding:0; background:#f2f5f8; font-family:Arial, Helvetica, sans-serif; color:#1a1a1a;">
  <div style="display:none; max-height:0; overflow:hidden; opacity:0;">${$(X(w))}. Earn up to ${$(u)} APY.</div>
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background:#f2f5f8;">
    <tr><td align="center" style="padding:20px 10px;">
      <table role="presentation" width="640" cellspacing="0" cellpadding="0" border="0" style="max-width:640px; width:100%; background:#ffffff;">
        <tr><td style="background:#006fcf; padding:16px 32px;">
          ${ie}
          <p style="margin:8px 0 0 0; font-size:11px; letter-spacing:0.8px; color:#d6ecfa;">Member FDIC</p>
        </td></tr>
        <tr><td style="background:#12315c; height:4px; font-size:0; line-height:0;">&nbsp;</td></tr>
        <tr><td style="padding:28px 36px 24px 36px;">
          <p style="margin:0; font-size:13px; letter-spacing:1.2px; text-transform:uppercase; color:#006fcf; font-weight:700;">${Y(w)}</p>
          <h1 style="margin:8px 0 0 0; font-size:26px; line-height:32px; color:#12315c;">${Y(T)}</h1>
          <p style="margin:16px 0 0 0; font-size:15px; line-height:23px;">Dear ${$(r)},</p>
          ${z(E)}
          ${z(D)}
          ${B(`Available CD terms`)}
          <div style="margin-top:12px;">${le}</div>
          <p style="margin:12px 0 0 0; font-size:14px; line-height:21px;"><strong>${$(y)}</strong></p>
          ${B(`New-client promotional rate enhancements`)}
          ${z(O)}
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin-top:12px; border:1px solid #d6e4ef;">
            <tr>
              <td style="background:#12315c; color:#ffffff; padding:10px 14px; font-size:11px; font-weight:700;">Qualifying Deposit</td>
              <td align="center" style="background:#12315c; color:#ffffff; padding:10px 14px; font-size:11px; font-weight:700;">Additional Rate</td>
              <td align="center" style="background:#12315c; color:#ffffff; padding:10px 14px; font-size:11px; font-weight:700;">Total Promotional APY</td>
            </tr>
            ${W||`<tr><td colspan="3" style="padding:11px 14px;">No promotional tiers are set.</td></tr>`}
          </table>
          <p style="margin:12px 0 0 0; font-size:13px; line-height:20px; font-style:italic; color:#333333;">${Y(k)}</p>
          ${e.fdicStyle===`standard`?B(j):`<p style="margin:22px 0 0 0; font-size:16px; line-height:22px; font-weight:700; color:#12315c;">${$(j)}</p>`}
          ${z(A)}
          ${B(M)}
          ${z(N)}
          ${z(P)}
          ${z(I)}
          ${z(L)}
          <div style="margin:12px 0 0 0;">${ae.html}</div>
        </td></tr>
        <tr><td style="padding:0 30px 14px 30px; background:#ffffff;">${G.html}</td></tr>
        <tr><td class="help-bar" style="background:#12315c; padding:18px 36px; color:#ffffff;">
          <p style="margin:0 0 4px 0; font-size:14px; font-weight:700; color:#ffffff;">We’re here to help.</p>
          <p style="margin:0; font-size:14px; line-height:21px; color:#ffffff;">For assistance or to speak with a representative, ${oe}</p>
        </td></tr>
        <tr><td style="padding:16px 36px 22px 36px; background:#f7fbfe;">
          <p style="margin:0 0 4px 0; font-size:11px; font-weight:700; letter-spacing:0.4px; text-transform:uppercase; color:#12315c;">Account terms & disclosures</p>
          ${ue}
          <p style="margin:12px 0 0 0; font-size:11px; line-height:16px; color:#8a9aaa;">${F(t)}</p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body></html>`}}function Be(e,t){let n=0;for(let i of t.tiers)for(let t of e){if(!i.months.includes(t.months))continue;let e=r(t.apy)*100+i.bonusPercent;e>n&&(n=e)}if(!n)return``;let i=Math.round(n*1e3)%10==0?2:3;return`${n.toFixed(i)}%`}function Ve(e){if(!e.startsOn||!e.endsOn)return`November 1–30, 2026`;let t=new Date(`${e.startsOn.slice(0,10)}T00:00:00Z`),n=new Date(`${e.endsOn.slice(0,10)}T00:00:00Z`);if(Number.isNaN(t.getTime())||Number.isNaN(n.getTime()))return`${i(e.startsOn)}–${i(e.endsOn)}`;let r=t.toLocaleString(`en-US`,{month:`long`,timeZone:`UTC`}),a=n.toLocaleString(`en-US`,{month:`long`,timeZone:`UTC`});return t.getUTCFullYear()===n.getUTCFullYear()&&t.getUTCMonth()===n.getUTCMonth()?`${r} ${t.getUTCDate()}–${n.getUTCDate()}, ${t.getUTCFullYear()}`:`${r} ${t.getUTCDate()}, ${t.getUTCFullYear()} – ${a} ${n.getUTCDate()}, ${n.getUTCFullYear()}`}function He(t,n,r,i,a){return ze({leadName:`Jonah Hale`,company:e,portalUrl:t,advisor:n,companyPhone:r,minimum:`$100,000`,fdicStyle:i,trustCopy:a,terms:[{months:10,apy:`4.50%`},{months:22,apy:`4.50%`}],offer:{intro:``,protection:``,finePrint:``,startsOn:`2026-11-01`,endsOn:`2026-11-30`,tiers:[{id:`a`,minAmount:1e5,maxAmount:174999,bonusPercent:.75,months:[10,22]},{id:`b`,minAmount:175e3,maxAmount:249999,bonusPercent:.99,months:[10,22]},{id:`c`,minAmount:25e4,maxAmount:499999,bonusPercent:1.125,months:[10,22]},{id:`d`,minAmount:5e5,maxAmount:null,bonusPercent:1.25,months:[10,22]}]}}).html}function Ue(e){let t=e.company.trim()||`Account Holding`,n=e.leadName.trim()||`Client`,r=`Certificate of Deposit Account Registry Service (CDARS)`,i=e.terms.filter(e=>e.apy.trim()),a=Q(e.logo,e.portalUrl),o=a?`<img src="${a}" alt="${$(t)}" height="32" style="display:block;height:32px;width:auto;border:0;">`:`<span style="font-family:Arial, Helvetica, sans-serif; font-size:26px; font-weight:700; letter-spacing:1px; color:#ffffff;">${$(t)}</span>`,s=R(e.advisor,t,{closing:`Sincerely`}),c=U(e.companyPhone),l=e.link?.trim()||``,u=l?w(l,`Click here for application`,`16px 0 0`):``,d=i.map(e=>`<td style="background:#006fcf; color:#ffffff; padding:10px 8px; text-align:center; font-size:12px; font-weight:700;">${e.months}-MONTH</td>`).join(``),f=i.map(e=>`<td style="background:#f7fbfe; padding:16px 8px; text-align:center; font-size:22px; font-weight:700; color:#12315c;">${$(e.apy.replace(/\s*APY/i,``).replace(/%/g,``))}% <span style="font-size:12px; color:#006fcf;">APY</span></td>`).join(``),p=i.map(()=>`<td style="padding:8px; text-align:center; font-size:13px; color:#333333; border-top:1px solid #d6e4ef;">Fixed rate</td>`).join(``),m=i.length?`<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin-top:12px; border:1px solid #d6e4ef;"><tr>${d}</tr><tr>${f}</tr><tr>${p}</tr></table>`:`<p style="margin:12px 0 0 0; font-size:14px;">CDARS rates are not set yet.</p>`;return{subject:r,text:[`Dear ${n},`,`Looking for the security of a certificate of deposit, with FDIC insurance across more than one bank? CDARS may be the right placement.`,`CDARS is an FDIC-insured certificate program. It places $500,000 to $50 million in certificates held at other FDIC-insured banks.`,`Your funds are allocated so the amount at any one bank, including interest paid at maturity, stays within FDIC coverage — currently $250,000 per depositor, per institution.`,`Terms are 1, 3, 6, and 12 months. You may name banks to exclude. One statement covers the whole placement.`,...i.map(e=>`${e.months}-month CDARS ${e.apy} APY`),`One competitive rate is paid on the entire amount. The rate is fixed. Interest is compounded daily and paid at maturity. Early withdrawal is subject to a penalty.`,l?`Click here for application: ${l}`:``,s.text].filter(Boolean).join(`

`),html:`<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>${$(r)}</title></head>
<body style="margin:0; padding:0; background:#f2f5f8; font-family:Arial, Helvetica, sans-serif; color:#1a1a1a;">
  <div style="display:none; max-height:0; overflow:hidden; opacity:0;">CDARS places $500,000 to $50 million in FDIC-insured certificates across banks.</div>
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background:#f2f5f8;"><tr><td align="center" style="padding:20px 10px;">
    <table role="presentation" width="640" cellspacing="0" cellpadding="0" border="0" style="max-width:640px; width:100%; background:#ffffff;">
      <tr><td style="background:#006fcf; padding:16px 32px;">${o}</td></tr>
      <tr><td style="background:#12315c; height:4px; font-size:0; line-height:0;">&nbsp;</td></tr>
      <tr><td style="padding:28px 36px 24px 36px;">
        <p style="margin:0; font-size:13px; letter-spacing:1.2px; text-transform:uppercase; color:#006fcf; font-weight:700;">Certificate of deposit</p>
        <h1 style="margin:8px 0 0 0; font-size:26px; line-height:32px; color:#12315c;">Account Registry Service (CDARS)</h1>
        <p style="margin:16px 0 0 0; font-size:15px; line-height:23px;">Dear ${$(n)},</p>
        <p style="margin:14px 0 0 0; font-size:15px; line-height:23px;">Looking for the security of a certificate of deposit, with the additional safety of FDIC insurance across more than one bank? CDARS may be the right placement for you.</p>
        <p style="margin:14px 0 0 0; font-size:15px; line-height:23px;">CDARS is an FDIC-insured certificate program. It lets you place <strong>$500,000 to $50 million</strong> in certificates held by other FDIC-insured banks, through one relationship with ${$(t)}.</p>
        <p style="margin:22px 0 0 0; font-size:16px; line-height:22px; font-weight:700; letter-spacing:0.4px; text-transform:uppercase; color:#12315c;">How CDARS works</p>
        <p style="margin:14px 0 0 0; font-size:15px; line-height:23px;">Funds are allocated among banks so the amount at any one bank, including interest paid at maturity, does not exceed FDIC coverage — currently <strong>$250,000 per depositor, per institution</strong>.</p>
        <p style="margin:14px 0 0 0; font-size:15px; line-height:23px;">You choose how long the funds stay placed. Terms are <strong>1, 3, 6, and 12 months</strong>. You may name banks you do not want used. However many banks hold the certificates, you receive one statement.</p>
        ${m}
        <p style="margin:12px 0 0 0; font-size:14px; line-height:21px;"><strong>Minimum placement: $500,000. Maximum placement: $50 million.</strong></p>
        <p style="margin:22px 0 0 0; font-size:16px; line-height:22px; font-weight:700; letter-spacing:0.4px; text-transform:uppercase; color:#12315c;">What you receive</p>
        <p style="margin:14px 0 0 0; font-size:15px; line-height:23px;">1. One competitive rate on the entire amount.<br>2. A fixed rate of return.<br>3. Interest compounded daily and paid at maturity.</p>
        <p style="margin:14px 0 0 0; font-size:15px; line-height:23px;">Early withdrawal is subject to a penalty. To move forward, complete the application below and choose the term.</p>
        ${u}
        <div style="margin:12px 0 0 0;">${s.html}</div>
      </td></tr>
      <tr><td class="help-bar" style="background:#12315c; padding:18px 36px; color:#ffffff;">
        <p style="margin:0 0 4px 0; font-size:14px; font-weight:700; color:#ffffff;">We’re here to help.</p>
        <p style="margin:0; font-size:14px; line-height:21px; color:#ffffff;">For assistance or to speak with a representative, ${c}</p>
      </td></tr>
      <tr><td style="padding:16px 36px 22px 36px; background:#f7fbfe;">
        <p style="margin:0; font-size:11px; line-height:16px; color:#5a6a7a;">CDARS placements are certificates at FDIC-insured banks. Insurance is subject to FDIC limits and ownership rules, currently $250,000 per depositor, per insured bank, per ownership category. The application link expires 48 hours after this email is sent. A penalty may apply to an early withdrawal. Rates can change before the application is submitted.</p>
        <p style="margin:8px 0 0 0; font-size:11px; line-height:16px; color:#8a9aaa;">${F(t)}</p>
      </td></tr>
    </table>
  </td></tr></table>
</body></html>`}}function We(e){let t=e.company.trim()||`Account Holding`,n=e.leadName.trim()||`Client`,r=`An introduction to CDARS`,i=(e.terms||[]).filter(e=>e.apy.trim()),a=Q(e.logo,e.portalUrl),o=a?`<img src="${a}" alt="${$(t)}" height="32" style="display:block;height:32px;width:auto;border:0;">`:`<span style="font-family:Arial, Helvetica, sans-serif; font-size:26px; font-weight:700; letter-spacing:1px; color:#ffffff;">${$(t)}</span>`,s=R(e.advisor,t,{closing:`Sincerely`}),c=U(e.companyPhone),l=e=>e.apy.replace(/\s*APY/i,``).replace(/%/g,``),u=i.length?`<p style="margin:22px 0 0 0; font-size:16px; line-height:22px; font-weight:700; letter-spacing:0.4px; text-transform:uppercase; color:#12315c;">Current terms</p>
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin-top:12px; border:1px solid #d6e4ef;"><tr>${i.map(e=>`<td style="background:#006fcf; color:#ffffff; padding:10px 8px; text-align:center; font-size:12px; font-weight:700;">${e.months}-MONTH</td>`).join(``)}</tr><tr>${i.map(e=>`<td style="background:#f7fbfe; padding:16px 8px; text-align:center; font-size:22px; font-weight:700; color:#12315c;">${$(l(e))}% <span style="font-size:12px; color:#006fcf;">APY</span></td>`).join(``)}</tr><tr>${i.map(()=>`<td style="padding:8px; text-align:center; font-size:13px; color:#333333; border-top:1px solid #d6e4ef;">Fixed rate</td>`).join(``)}</tr></table>`:``;return{subject:r,text:[`Dear ${n},`,`Thank you for your interest in ${t}. I wanted to introduce a certificate program for larger placements that need FDIC insurance beyond a single bank.`,`CDARS, the Certificate of Deposit Account Registry Service, places $500,000 to $50 million in certificates held at other FDIC-insured banks. You keep one relationship with us and receive one statement for the whole placement.`,`Funds are allocated so the amount at any one bank, including interest paid at maturity, stays within FDIC coverage. That limit is currently $250,000 per depositor, per insured bank, per ownership category.`,`You choose a 1-month, 3-month, 6-month, or 12-month term. You may also name any banks that should not be used.`,...i.map(e=>`${e.months}-month CDARS ${l(e)}% APY, fixed`),`One competitive rate is paid on the entire amount. The rate is fixed for the term you choose. Interest is compounded daily and paid at maturity.`,`The minimum placement is $500,000. The maximum is $50 million. An early withdrawal is subject to a penalty.`,`If this fits what you are looking for, reply to this email or call us. We will walk through the terms and send the application when you are ready.`,s.text].filter(Boolean).join(`

`),html:`<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>${$(r)}</title></head>
<body style="margin:0; padding:0; background:#f2f5f8; font-family:Arial, Helvetica, sans-serif; color:#1a1a1a;">
  <div style="display:none; max-height:0; overflow:hidden; opacity:0;">CDARS places $500,000 to $50 million in certificates across FDIC-insured banks, with one statement.</div>
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background:#f2f5f8;"><tr><td align="center" style="padding:20px 10px;">
    <table role="presentation" width="640" cellspacing="0" cellpadding="0" border="0" style="max-width:640px; width:100%; background:#ffffff;">
      <tr><td style="background:#006fcf; padding:16px 32px;">${o}</td></tr>
      <tr><td style="background:#12315c; height:4px; font-size:0; line-height:0;">&nbsp;</td></tr>
      <tr><td style="padding:28px 36px 24px 36px;">
        <p style="margin:0; font-size:13px; letter-spacing:1.2px; text-transform:uppercase; color:#006fcf; font-weight:700;">Certificate of deposit</p>
        <h1 style="margin:8px 0 0 0; font-size:26px; line-height:32px; color:#12315c;">An introduction to CDARS</h1>
        <p style="margin:16px 0 0 0; font-size:15px; line-height:23px;">Dear ${$(n)},</p>
        <p style="margin:14px 0 0 0; font-size:15px; line-height:23px;">Thank you for your interest in ${$(t)}. I wanted to introduce a certificate program for larger placements that need FDIC insurance beyond a single bank.</p>
        <p style="margin:14px 0 0 0; font-size:15px; line-height:23px;"><strong>CDARS</strong>, the Certificate of Deposit Account Registry Service, places <strong>$500,000 to $50 million</strong> in certificates held at other FDIC-insured banks. You keep one relationship with ${$(t)} and receive one statement for the whole placement.</p>
        <p style="margin:22px 0 0 0; font-size:16px; line-height:22px; font-weight:700; letter-spacing:0.4px; text-transform:uppercase; color:#12315c;">How it works</p>
        <p style="margin:14px 0 0 0; font-size:15px; line-height:23px;">Funds are allocated among banks so the amount at any one institution, including interest paid at maturity, stays within FDIC coverage. That limit is currently <strong>$250,000 per depositor, per insured bank, per ownership category</strong>.</p>
        <p style="margin:14px 0 0 0; font-size:15px; line-height:23px;">You choose a <strong>1-month, 3-month, 6-month, or 12-month</strong> term. You may also name any banks that should not be used.</p>
        ${u}
        <p style="margin:22px 0 0 0; font-size:16px; line-height:22px; font-weight:700; letter-spacing:0.4px; text-transform:uppercase; color:#12315c;">What the placement pays</p>
        <p style="margin:14px 0 0 0; font-size:15px; line-height:23px;">1. One competitive rate on the entire amount.<br>2. A fixed rate for the term you choose.<br>3. Interest compounded daily and paid at maturity.</p>
        <p style="margin:14px 0 0 0; font-size:15px; line-height:23px;">The minimum placement is <strong>$500,000</strong>. The maximum is <strong>$50 million</strong>. An early withdrawal is subject to a penalty.</p>
        <p style="margin:14px 0 0 0; font-size:15px; line-height:23px;">If this fits what you are looking for, reply to this email or call us. We will walk through the terms and send the application when you are ready.</p>
        <div style="margin:12px 0 0 0;">${s.html}</div>
      </td></tr>
      <tr><td class="help-bar" style="background:#12315c; padding:18px 36px; color:#ffffff;">
        <p style="margin:0 0 4px 0; font-size:14px; font-weight:700; color:#ffffff;">We’re here to help.</p>
        <p style="margin:0; font-size:14px; line-height:21px; color:#ffffff;">For assistance or to speak with a representative, ${c}</p>
      </td></tr>
      <tr><td style="padding:16px 36px 22px 36px; background:#f7fbfe;">
        <p style="margin:0; font-size:11px; line-height:16px; color:#5a6a7a;">CDARS placements are certificates issued by FDIC-insured banks. Insurance is subject to FDIC limits and ownership rules. Rates, if shown, can change before an application is submitted. A penalty may apply to an early withdrawal.</p>
        <p style="margin:8px 0 0 0; font-size:11px; line-height:16px; color:#8a9aaa;">${F(t)}</p>
      </td></tr>
    </table>
  </td></tr></table>
</body></html>`}}function Ge(t,n,r){return We({leadName:`Jonah Hale`,company:e,portalUrl:t,advisor:n,companyPhone:r,terms:[{months:1,apy:`4.00%`},{months:3,apy:`4.10%`},{months:6,apy:`4.20%`},{months:12,apy:`4.35%`}]}).html}function Ke(t,n,r){let i=M(t);return Ue({leadName:`Jonah Hale`,company:e,portalUrl:t,advisor:n,companyPhone:r,link:i||`#`,terms:[{months:1,apy:`4.00%`},{months:3,apy:`4.10%`},{months:6,apy:`4.20%`},{months:12,apy:`4.35%`}]}).html}function qe(e){let t=e.company.trim()||`Account Holding`,n=e.clientName.trim()||`Client`,r=e.finalApy.includes(`%`)?e.finalApy:`${e.finalApy}%`,i=e.term.match(/(\d+)/)?.[1],a=i?`${i} months`:e.term.trim(),o=`Your CD is ready for funding`,s=`Thank you for choosing ${t} for your financial needs. We are pleased to inform you that your Certificate of Deposit (CD) is now ready for funding.`,c=[[`Deposit amount:`,e.amount],[`Interest Rate:`,r],...a?[[`Term:`,a]]:[]],l=e.promo?`When making the payment, kindly pay extra attention to the Customer Reference Number (CRN). This number is the same as your Customer ID: ${e.crn} and is unique to you. It is crucial that this CRN is used correctly, as it will be used to confirm that the funds are allocated to the correct CD with your chosen promotional offer for new customers.`:`When making the payment, kindly pay extra attention to the Customer Reference Number (CRN). This number is the same as your Customer ID: ${e.crn} and is unique to you. It is crucial that this CRN is used correctly, as it will be used to confirm that the funds are allocated to the correct CD.`,u=`Once you have made payment into your CD, kindly reply to this email with proof of payment so I can follow it up with the accounts department.`,d=`If you have any questions or need further assistance, please do not hesitate to reach out.`,f=Q(e.logo,e.portalUrl),p=f?`<img src="${f}" alt="${$(t)}" height="32" style="display:block;height:32px;width:auto;border:0;">`:`<span style="font-family:Arial, Helvetica, sans-serif; font-size:26px; font-weight:700; letter-spacing:1px; color:#ffffff;">${$(t)}</span>`,m=R(e.advisor,t,{closing:`Sincerely`}),h=U(e.companyPhone),g=e=>`<p style="margin:14px 0 0 0; font-size:15px; line-height:23px;">${$(e)}</p>`,_=w(e.link||`#`,`CD Payment Invoice`,`18px 0 0`);return{subject:o,text:[`Dear ${n},`,s,`CD Details:`,...c.map(([e,t])=>`• ${e} ${t}`),`Please find the link to your invoice below:`,e.link?`CD Payment Invoice\n${e.link}`:``,l,u,d,m.text,e.companyPhone?.trim()?`We're here to help. Call ${e.companyPhone.trim()}.`:``].filter(Boolean).join(`

`),html:`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="format-detection" content="telephone=no, date=no, address=no, email=no">
  <title>${$(o)}</title>
</head>
<body style="margin:0; padding:0; background:#f2f5f8; font-family:Arial, Helvetica, sans-serif; color:#1a1a1a;">
  <div style="display:none; max-height:0; overflow:hidden; opacity:0;">Your certificate is ready for funding.</div>
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background:#f2f5f8;">
    <tr><td align="center" style="padding:20px 10px;">
      <table role="presentation" width="640" cellspacing="0" cellpadding="0" border="0" style="max-width:640px; width:100%; background:#ffffff;">
        <tr><td style="background:#006fcf; padding:16px 32px;">${p}</td></tr>
        <tr><td style="background:#12315c; height:4px; font-size:0; line-height:0;">&nbsp;</td></tr>
        <tr><td style="padding:28px 36px 8px 36px;">
          <p style="margin:0; font-size:15px; line-height:23px;">Dear ${$(n)},</p>
          ${g(s)}
          <p style="margin:18px 0 8px 0; font-size:15px; line-height:23px; font-weight:700;">CD Details:</p>
          <ul style="margin:0; padding:0 0 0 20px; font-size:15px; line-height:23px;">
            ${c.map(([e,t])=>`<li style="margin:0 0 6px 0;"><strong>${$(e)}</strong> ${$(t)}</li>`).join(``)}
          </ul>
          <p style="margin:14px 0 0 0; font-size:15px; line-height:23px;">Please find the link to your invoice below:</p>
          ${_}
          ${g(l)}
          ${g(u)}
          ${g(d)}
          <div style="margin:12px 0 0 0;">${m.html}</div>
        </td></tr>
        <tr><td class="help-bar" style="background:#12315c; padding:18px 36px; color:#ffffff;">
          <p style="margin:0 0 4px 0; font-size:14px; font-weight:700; color:#ffffff;">We’re here to help.</p>
          <p style="margin:0; font-size:14px; line-height:21px; color:#ffffff;">For assistance or to speak with a representative, ${h}</p>
        </td></tr>
        <tr><td style="padding:16px 36px 22px 36px; background:#f7fbfe;">
          <p style="margin:0; font-size:11px; line-height:16px; color:#8a9aaa;">${F(t)}</p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body></html>`}}function Je(t,n,r){return qe({clientName:`Jonah Hale`,company:e,amount:`$250,000.00`,finalApy:`5.525%`,term:`22-month`,crn:`AH-004821`,promo:!0,link:t?`${t.replace(/\/$/,``)}/invoice/sample`:``,advisor:n,portalUrl:t,companyPhone:r}).html}function Y(e){return e.replace(/\r\n/g,`
`).split(/(\*\*[^*]+\*\*)/g).map(e=>e.startsWith(`**`)&&e.endsWith(`**`)?`<strong>${$(e.slice(2,-2))}</strong>`:$(e)).join(``).replace(/\n/g,`<br>`)}function X(e){return e.replace(/\*\*/g,``)}function Ye(t,n,r){let i=M(t)||`#`;return ye({leadName:`Jonah Hale`,company:e,portalUrl:t,advisor:n,companyPhone:r,link:i,promoCode:_e()}).html}function Xe(t,n,r){return le({leadName:`Jonah Hale`,company:e,portalUrl:t,terms:[{months:10,apy:`4.40%`},{months:22,apy:`4.40%`}],offer:{intro:`Our promotional new-client offer adds a bonus for the whole term of the certificate. The bonus rises with the amount you place.`,protection:`FDIC insured. Capital protection covers the first $250,000 per individual or $500,000 per joint account.`,finePrint:`Early withdrawal penalties may apply. Minimum balance to open: $100,000 of new money.`,startsOn:`2026-10-01`,endsOn:`2026-10-31`,tiers:[{id:`a`,minAmount:1e5,maxAmount:174999,bonusPercent:.75,months:[10,22]},{id:`b`,minAmount:175e3,maxAmount:249999,bonusPercent:.99,months:[10,22]},{id:`c`,minAmount:25e4,maxAmount:499999,bonusPercent:1.125,months:[10,22]},{id:`d`,minAmount:5e5,maxAmount:null,bonusPercent:1.25,months:[10,22]}]},advisor:n??{name:`Alex Morgan`,phone:`(202) 555-0148`,email:`alex@example.com`},companyPhone:r,minimum:`$100,000`}).html}function Ze(e){let t=e?.trim()??``;return/^https?:\/\//i.test(t)?t.replace(/\/$/,``)+`/login`:``}function Z(e,t,n,r){return e.replaceAll(`{{name}}`,t).replaceAll(`{{email}}`,n).replaceAll(`{{company}}`,r)}function Qe(e){let t=e?.trim()||``;return`<tr><td style="background:#12315c; padding:18px 32px; color:#ffffff; font-family:Arial,sans-serif;">
    <p style="margin:0 0 4px 0; font-size:14px; font-weight:700; color:#ffffff;">We’re here to help.</p>
    <p style="margin:0; font-size:14px; line-height:21px; color:#ffffff;">For assistance or to speak with a representative, ${t?`please call:<br>${P(t)}`:`please sign in to your investor portal.`}</p>
  </td></tr>
  <tr><td style="padding:12px 32px 4px; font-family:Arial,sans-serif; font-size:12px; line-height:18px; color:#8c8c8c;">Please do not reply to this email. This mailbox is not monitored.</td></tr>`}function $e(e){let t=e.lines.map(e=>`<p style="margin:0 0 6px;font-size:14px;line-height:1.4;color:#3d3d3d;">${$(e)}</p>`).join(``),n=t?`<tr><td style="padding:0 32px 24px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f7f7f7;border:1px solid #e0e0e0;border-radius:8px;"><tr><td style="padding:14px 16px;">${t}</td></tr></table></td></tr>`:``,r=e.next?`<tr><td style="padding:0 32px 8px;font-family:Arial,sans-serif;"><p style="margin:0 0 6px;font-size:12px;letter-spacing:0.08em;text-transform:uppercase;color:#1d8ece;">What happens next</p><p style="margin:0;font-size:15px;line-height:1.5;color:#3d3d3d;">${nt(e.next)}</p></td></tr>`:``,i=e.extraHtml?`<tr><td style="padding:16px 32px 8px;font-family:Arial,sans-serif;">${e.extraHtml}</td></tr>`:``,a=e.portalUrl?`<tr><td style="padding:20px 32px 0;font-family:Arial,sans-serif;">${w(e.portalUrl,e.portalLabel||`Open the investor portal`)}</td></tr>`:``,o=e.audience===`client`?`<tr><td style="padding:8px 16px 28px;">${te(e.trustCopy).html}</td></tr>`:``,s=e.audience===`client`?`Investor note`:`Desk note`,c=Q(e.logo,e.portalUrl),l=c?`<img src="${c}" alt="${$(e.company)}" height="32" style="display:block;height:32px;width:auto;max-width:180px;border:0;">`:`<p style="margin:0;font-family:Arial,sans-serif;font-size:12px;letter-spacing:0.14em;color:#ffffff;">${$(e.company.toUpperCase())}</p>`,u=e.eyebrow||e.greeting||e.lead?`<tr><td style="padding:28px 32px 8px;font-family:Arial,sans-serif;">
          ${e.eyebrow?`<p style="margin:0 0 8px;font-size:12px;letter-spacing:0.08em;text-transform:uppercase;color:#1d8ece;">${$(e.eyebrow)}</p>`:``}
          ${e.greeting?`<p style="margin:0 0 12px;font-size:16px;color:#262626;">${$(e.greeting)}</p>`:``}
          ${e.lead?`<p style="margin:0;font-size:15px;line-height:1.5;color:#3d3d3d;">${nt(e.lead)}</p>`:``}
        </td></tr>`:``;return`<!doctype html>
<html>
<body style="margin:0;padding:0;background:#fbfbfb;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#fbfbfb;padding:24px 12px;">
    <tr><td align="center">
      <table role="presentation" width="560" cellpadding="0" cellspacing="0" style="width:560px;max-width:100%;background:#ffffff;border:1px solid #e0e0e0;border-radius:12px;overflow:hidden;">
        <tr><td style="background:#006fcf;padding:18px 32px;">
          ${l}
          <p style="margin:8px 0 0;font-family:Arial,sans-serif;font-size:12px;color:#d6ebff;">${$(s)}</p>
        </td></tr>
        ${u}
        ${n}
        ${i}
        ${r}
        ${a}
        ${o}
        ${Qe(e.companyPhone)}
        <tr><td style="padding:8px 32px 28px;font-family:Arial,sans-serif;font-size:12px;color:#8c8c8c;">${$(e.company)} · Investor accounts</td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`}function Q(e,t){let n=e?.trim()||``;if(!/^data:image\//i.test(n))return tt(n);let r=`/email-logo?v=${et(n)}`,i=(t||``).trim().replace(/\/$/,``);return/^https?:\/\//i.test(i)?`${i}${r}`:r}function et(e){let t=0,n=`${e.length}:${e.slice(0,240)}`;for(let e=0;e<n.length;e+=1)t=t*33+n.charCodeAt(e)>>>0;return t.toString(36)}function tt(e){return!e||!/^data:image\/[a-zA-Z0-9.+-]+;base64,[a-zA-Z0-9+/=\s]+$/.test(e)?``:e.replace(/\s/g,``)}function nt(e){return $(e).replaceAll(`
`,`<br>`)}function $(e){return e.replace(/[&<>"]/g,e=>e===`&`?`&amp;`:e===`<`?`&lt;`:e===`>`?`&gt;`:`&quot;`)}export{Oe as A,ze as C,le as D,xe as E,j as M,c as N,l as O,s as P,De as S,Te as T,Re as _,h as a,be as b,re as c,C as d,Pe as f,W as g,Ue as h,v as i,k as j,_e as k,A as l,We as m,y as n,p as o,Fe as p,I as r,Ae as s,u as t,ue as u,ve as v,ye as w,se as x,we as y};