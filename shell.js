/* Zaair-ul-Haramain — luxury shell: decorative sidebar + compact header, shared by every page */
(function(){
var sc=document.currentScript,root=(sc&&sc.dataset.root)||'',active=(sc&&sc.dataset.active)||'hub',isHub=active==='hub';
function g(k,d){try{var x=localStorage.getItem(k);return x==null?d:JSON.parse(x)}catch(e){return d}}
function s(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
var onlyKeys=null,UL=g('hhUiLang','ur'),CO=g('hhCo','hh'),cur=isHub?'home':active,bell=0,who={n:'',r:''};
function L(u,e,a){return UL==='en'?e:UL==='ar'?a:u}
function esc(x){return String(x==null?'':x).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
var P={home:'M3 11.5 12 4l9 7.5M5.5 10v9.5h4.5v-6h4v6h4.5V10',crm:'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20c.6-3.6 3.2-5.5 6.5-5.5s5.9 1.9 6.5 5.5M16 4.3a3.5 3.5 0 0 1 0 6.4M18 14.8c1.9.7 3.2 2.4 3.5 5.2',
 q:'M4 7.5 12 4l8 3.5v9L12 20l-8-3.5zM4 7.5l8 3.5 8-3.5M12 11v9M4 11.2l8 3.4 8-3.4',v:'M3 7.5A1.5 1.5 0 0 1 4.5 6h15A1.5 1.5 0 0 1 21 7.5V10a2 2 0 0 0 0 4v2.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 16.5V14a2 2 0 0 0 0-4zM14 6v12',
 r:'M6 3h12v18l-2-1.4-2 1.4-2-1.4-2 1.4-2-1.4L6 21zM9 8h6M9 12h6M9 16h3',h:'M3.5 7.5h17v12h-17zM3.5 7.5 6 4h12l2.5 3.5M16 13.5h2',acc:'M4 20V10M10 20V4M16 20v-7M22 20H2',
 find:'M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13zM15.5 15.5 21 21',lib:'M5 21V4h9v17M14 9h5v12M8 8h3M8 12h3M8 16h3M3 21h18',
 '@rates':'M5 4h14v16H5zM8.5 8.5h7M8.5 12h7M8.5 15.5h4',' @brochure':'',
 '@brochure':'M4 5h16v14H4zM4 15l4.5-4.5 4 4 2.5-2.5L20 17M15 9.5h.01',tp:'M12 4 3 8.5l9 4.5 9-4.5zM3 12.5l9 4.5 9-4.5M3 16.5l9 4.5 9-4.5',bk:'M12 3 5 6v5.5c0 4.4 3 8 7 9.5 4-1.5 7-5.1 7-9.5V6zM9 12l2 2 4-4',
 search:'M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13zM15.5 15.5 21 21',bell:'M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20.5a2 2 0 0 0 4 0',gear:'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 13.5l1.6 1.2-1.8 3.1-1.9-.6a7 7 0 0 1-1.7 1l-.4 2h-3.6l-.4-2a7 7 0 0 1-1.7-1l-1.9.6-1.8-3.1 1.6-1.2a7 7 0 0 1 0-2l-1.6-1.2 1.8-3.1 1.9.6a7 7 0 0 1 1.7-1l.4-2h3.6l.4 2a7 7 0 0 1 1.7 1l1.9-.6 1.8 3.1-1.6 1.2a7 7 0 0 1 0 2z',menu:'M4 7h16M4 12h16M4 17h16'};
function ic(k,c){return '<svg viewBox="0 0 24 24" aria-hidden="true" class="'+(c||'')+'"><path d="'+(P[k]||P.home)+'" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>'}
function groups(){return [
 [L('خلاصہ','Overview','نظرة عامة'),[['home',L('ڈیش بورڈ','Dashboard','لوحة التحكم'),'Dashboard']]],
 [L('سیلز اور بکنگ','Sales & Bookings','المبيعات والحجوزات'),[['crm',L('کلائنٹس اور لیڈز (CRM)','Clients & Leads (CRM)','العملاء والفرص'),'CRM'],['q',L('کوٹیشن بلڈر','Quote Builder','منشئ عروض الأسعار'),'Umrah Packages'],['v',L('بکنگ واؤچر','Booking Voucher','قسيمة الحجز'),'Travel Voucher'],['r',L('ادائیگیاں اور رسیدیں','Payments','المدفوعات'),'Receipts']]],
 [L('فنانس','Finance','المالية'),[['h',L('واجب الوصول رقم','Receivables','المستحقات'),'Client Accounts'],['acc',L('منافع و نقصان','Profit & Loss','الأرباح والخسائر'),'Profit & Loss']]],
 [L('ہوٹل اور ریٹس','Hotels & Pricing','الفنادق والأسعار'),[['find',L('ہوٹل فائنڈر','Hotel Finder','البحث عن الفنادق'),'Hotel Search'],['lib',L('سپلائر ریٹس','Supplier Rates','أسعار الموردين'),'Hotel List']]],
 [L('مارکیٹنگ اسٹوڈیو','Marketing Studio','استوديو التسويق'),[['@rates',L('ریٹ شیٹ ڈیزائنر','Rate Sheet Designer','مصمم جدول الأسعار'),'Rate Card'],['@brochure',L('پیکج فلائر ڈیزائنر','Package Flyer Designer','مصمم نشرات الباقات'),'Package Brochure']]],
 [L('ترتیبات','Settings','الإعدادات'),[['bk',L('بیک اپ اور ترتیبات','Backup & Settings','النسخ الاحتياطي والإعدادات'),'Backup & Security']]]]}
var rtl=UL!=='en',side=rtl?'right':'left',other=rtl?'left':'right',W=272;
var NAV='#102B50',MID='#0A1B35',CH='#D6B45B',GD='#C9A23F';
var fonts=document.createElement('link');fonts.rel='stylesheet';fonts.href='https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Noto+Nastaliq+Urdu:wght@400;600;700&family=Noto+Naskh+Arabic:wght@400;600;700&display=swap';document.head.appendChild(fonts);
var pat="url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='56'%3E%3Cg fill='none' stroke='%23D6B45B' stroke-opacity='.07' stroke-width='1'%3E%3Crect x='14' y='14' width='28' height='28'/%3E%3Crect x='14' y='14' width='28' height='28' transform='rotate(45 28 28)'/%3E%3C/g%3E%3C/svg%3E\")";
function css(){var uf=UL==='ur'?'"Noto Nastaliq Urdu","Noto Naskh Arabic",Inter,serif':UL==='ar'?'"Noto Naskh Arabic",Inter,serif':'Inter,"Noto Naskh Arabic",sans-serif';
 return '#zhSide,#zhSide *,#zhHead,#zhHead *{box-sizing:border-box}'+
 '#zhSide{position:fixed;top:0;bottom:0;'+side+':0;width:'+W+'px;background:'+pat+',linear-gradient(180deg,'+MID+' 0%,'+NAV+' 55%,'+MID+' 100%);color:#fff;z-index:9000;overflow-y:auto;overflow-x:hidden;padding:0 16px 26px;font-family:'+uf+';direction:'+(rtl?'rtl':'ltr')+';border-'+other+':1px solid rgba(214,180,91,.55);box-shadow:0 0 30px rgba(10,27,53,.35);transition:transform .25s ease;scrollbar-width:thin;scrollbar-color:#2a4673 transparent}'+
 '#zhSide .arch{position:relative;margin:14px 4px 6px;padding:30px 10px 14px;text-align:center}'+
 '#zhSide .arch svg.fr{position:absolute;inset:0;width:100%;height:100%}'+
 '#zhSide .arch img{position:relative;width:86px;height:86px;border-radius:50%;box-shadow:0 0 0 3px '+MID+',0 0 0 5px '+CH+',0 8px 20px rgba(0,0,0,.45);background:#fff}'+
 '#zhSide .arch b{position:relative;display:block;margin-top:10px;font:700 '+(UL==='en'?'21px/1.6 Inter,sans-serif':'25px/2.3 "Noto Nastaliq Urdu","Noto Naskh Arabic",serif')+';margin-bottom:'+(UL==='en'?'2px':'8px')+';color:'+CH+';text-shadow:0 2px 6px rgba(0,0,0,.4)}'+
 '#zhSide .arch small{position:relative;display:block;font:600 11px/1.4 Inter,sans-serif;letter-spacing:2.5px;color:#d8e0f0;text-transform:uppercase}'+
 '#zhSide .orn{display:flex;align-items:center;gap:8px;justify-content:center;margin:4px 0 8px;color:'+CH+'}#zhSide .orn i{flex:1;height:1px;background:linear-gradient(90deg,transparent,'+CH+',transparent)}#zhSide .orn span{width:7px;height:7px;transform:rotate(45deg);background:'+CH+'}'+
 '#zhSide .zg{position:relative;font:600 12px/1.6 '+uf+';color:'+CH+';opacity:.9;margin:16px 6px 4px;padding-'+side+':44px}'+
 '#zhSide .rail{position:relative}#zhSide .rail:before{content:"";position:absolute;top:22px;bottom:22px;'+side+':27px;width:2px;background:linear-gradient(180deg,rgba(214,180,91,0),'+CH+' 8%,'+GD+' 92%,rgba(214,180,91,0));opacity:.75}'+
 '#zhSide .zi{position:relative;display:flex;align-items:center;gap:12px;width:100%;margin:7px 0;padding:8px 12px;min-height:48px;border-radius:13px;background:linear-gradient(180deg,#14335d,'+NAV+');border:1px solid rgba(214,180,91,.32);box-shadow:0 3px 10px rgba(0,0,0,.25),inset 0 1px 0 rgba(255,255,255,.05);color:#fff;text-decoration:none;cursor:pointer;font:600 15px/1.9 '+uf+';text-align:start;transition:background .2s,border-color .2s,transform .2s}'+
 '#zhSide .zi .ic{flex:none;display:grid;place-items:center;width:32px;height:32px;border-radius:50%;background:'+MID+';border:1.5px solid '+CH+';color:'+CH+';box-shadow:0 0 0 3px rgba(10,27,53,.9)}#zhSide .zi .ic svg{width:17px;height:17px}'+
 '#zhSide .zi .tx{display:flex;flex-direction:column;gap:3px;line-height:1.5;padding:3px 0}#zhSide .zi .tx .u{display:block;line-height:'+(UL==='en'?'1.4':'2.15')+';padding-bottom:'+(UL==='en'?'0':'2px')+'}#zhSide .zi .tx em{display:block;font:500 10.5px/1.3 Inter,sans-serif;font-style:normal;color:#9fb0cf;letter-spacing:.3px}'+
 '#zhSide .zi:hover{border-color:'+CH+';transform:translateX('+(rtl?'-2px':'2px')+')}'+
 '#zhSide .zi.on{background:linear-gradient(180deg,#e3c676,'+CH+' 45%,'+GD+');border-color:#f1dc9c;color:'+NAV+';box-shadow:0 6px 16px rgba(201,162,63,.35),inset 0 1px 0 rgba(255,255,255,.45)}#zhSide .zi.on .ic{background:'+NAV+';color:'+CH+';border-color:'+NAV+'}#zhSide .zi.on .tx em{color:#3b4f73}'+
 '#zhSide .zi:focus-visible{outline:2px solid #f1dc9c;outline-offset:2px}'+
 '#zhSide .foot{margin:18px 6px 0;padding-top:12px;border-top:1px solid rgba(214,180,91,.25);text-align:center;font:500 11px/1.6 Inter,sans-serif;color:#8fa2c4;letter-spacing:.4px}'+
 '#zhHead{position:sticky;top:0;z-index:8000;display:flex;align-items:center;justify-content:center;gap:16px;min-height:64px;padding:8px 22px;background:linear-gradient(180deg,'+MID+',#0d2242);color:#fff;border-bottom:2px solid '+CH+';box-shadow:0 4px 18px rgba(10,27,53,.25);direction:'+(rtl?'rtl':'ltr')+';font-family:'+uf+'}'+
 '#zhHead .br{display:flex;align-items:center;gap:10px;min-width:0}#zhHead .br img{width:40px;height:40px;border-radius:50%;box-shadow:0 0 0 2px '+CH+'}#zhHead .br b{display:block;font:700 '+(UL==='en'?'16px/1.5 Inter,sans-serif':'18px/2.2 "Noto Nastaliq Urdu","Noto Naskh Arabic",serif')+';margin-bottom:'+(UL==='en'?'0':'4px')+';color:'+CH+';white-space:nowrap}#zhHead .br span{display:block;font:600 11px/1.3 Inter,sans-serif;color:#cdd7ea;letter-spacing:.5px;white-space:nowrap}#zhHead .br small{display:block;font:400 10.5px/1.3 Inter,sans-serif;color:#8fa2c4;white-space:nowrap}'+
 '#zhHead .mid{flex:0 1 460px;display:flex;justify-content:center;min-width:0;padding:0 6px}#zhHead .act{display:flex;align-items:center;gap:8px;flex:none}#zhHead .br{flex:none}#zhHead .sr{position:relative;display:flex!important;flex-direction:row!important;gap:0!important;margin:0!important;align-items:center;width:min(460px,100%)}#zhHead .sr input{width:100%!important;direction:inherit!important;text-align:start!important;min-height:38px;border-radius:20px;border:1px solid rgba(214,180,91,.45);background:rgba(255,255,255,.07);color:#fff;padding:0 38px 0 14px;font:14px Inter,"Noto Naskh Arabic",sans-serif}#zhHead .sr input::placeholder{color:#9fb0cf}#zhHead .sr svg{position:absolute;'+(rtl?'left':'right')+':12px;width:17px;height:17px;color:'+CH+';pointer-events:none}'+
 '#zhHead select{min-height:38px;border-radius:10px;border:1px solid rgba(214,180,91,.5);background:#13305a;color:#fff;font:600 13px Inter,"Noto Naskh Arabic",sans-serif;padding:0 8px;width:auto}'+
 '#zhHead .ib{position:relative;display:grid;place-items:center;width:40px;height:40px;border-radius:12px;border:1px solid rgba(214,180,91,.45);background:rgba(255,255,255,.05);color:'+CH+';cursor:pointer;text-decoration:none}#zhHead .ib svg{width:19px;height:19px}#zhHead .ib:hover{background:rgba(214,180,91,.15)}#zhHead .ib i{position:absolute;top:-5px;'+(rtl?'left':'right')+':-5px;min-width:18px;height:18px;border-radius:9px;background:#b3473f;color:#fff;font:700 10.5px/18px Inter,sans-serif;font-style:normal;text-align:center;padding:0 4px;box-shadow:0 0 0 2px '+MID+'}'+
 '#zhHead .pf{display:flex;align-items:center;gap:8px;padding:3px 10px 3px 3px;border-radius:22px;border:1px solid rgba(214,180,91,.45)}#zhHead .pf span{display:grid;place-items:center;width:32px;height:32px;border-radius:50%;background:'+CH+';color:'+NAV+';font:700 14px Inter,sans-serif}#zhHead .pf em{font:500 12.5px/1.3 Inter,"Noto Naskh Arabic",sans-serif;font-style:normal;color:#dfe6f3;max-width:130px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'+
 '#zhHead .mb{display:none}#zhOv{display:none}'+
 '@media(min-width:1000px){body{padding-'+side+':'+W+'px!important}}'+
 '@media(max-width:999px){#zhSide{transform:translateX('+(rtl?'105%':'-105%')+')}#zhSide.open{transform:none}#zhOv.open{display:block;position:fixed;inset:0;background:rgba(10,27,53,.55);z-index:8999}#zhHead .mb{display:grid}#zhHead .br small,#zhHead .pf em{display:none}}'+
 '@media(max-width:1000px){#zhHead{flex-wrap:wrap;row-gap:8px;justify-content:center;column-gap:14px!important}#zhHead .br{flex:none;min-width:0}#zhHead .act{gap:8px;margin:0}#zhHead .mid{max-width:560px;margin:0 auto}#zhHead .mid{order:9;flex:1 0 100%;padding:0 0 4px}#zhHead .sr{display:flex!important;width:100%}#zhHead .sr input{height:40px!important;font-size:14px!important}#zhHead .sgo{display:none!important}}@media(max-width:700px){#zhHead{gap:7px;padding:6px 10px;min-height:56px}#zhHead .br span{display:none}#zhHead select{max-width:84px;font-size:12px;padding:0 4px}#zhHead .ib{width:36px;height:36px}#zhHead .gear{display:none}}'+
 '#zhHead .sgo{display:none}#zhSide .zs{display:none;gap:6px;margin:4px 0 10px}#zhSide .zs select{flex:1;min-height:38px;border-radius:10px;border:1px solid rgba(214,180,91,.5);background:#13305a;color:#fff;font:600 13px Inter,"Noto Naskh Arabic",sans-serif}'+'@media(max-width:700px){#zhHead select{display:none}#zhSide .zs{display:flex}#zhHead .br img{width:34px;height:34px}}'+
 '@media(prefers-reduced-motion:reduce){#zhSide,#zhSide .zi{transition:none}}'}
function archSvg(){return '<svg class="fr" viewBox="0 0 240 230" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="zg" x1="0" x2="1"><stop offset="0" stop-color="#9c7a24"/><stop offset=".5" stop-color="#F3DD95"/><stop offset="1" stop-color="#9c7a24"/></linearGradient></defs><path d="M10 228V96C10 58 54 40 92 26 108 20 116 10 120 2c4 8 12 18 28 24 38 14 82 32 82 70v132" fill="rgba(16,43,80,.55)" stroke="url(#zg)" stroke-width="2.2"/><path d="M20 228V100C20 66 60 50 96 36 110 31 117 23 120 16c3 7 10 15 24 20 36 14 76 30 76 64v128" fill="none" stroke="#D6B45B" stroke-opacity=".45" stroke-width="1"/><circle cx="120" cy="10" r="3" fill="#D6B45B"/></svg>'}
function href(k){if(k==='@rates')return root+'rates/index.html';if(k==='@brochure')return root+'brochure/index.html';return root+'index.html'+(k==='home'?'':'#c-'+k)}
function isOn(k){return k===cur||(k==='@rates'&&active==='rates')||(k==='@brochure'&&active==='brochure')}
var st;function render(){
 if(!st){st=document.createElement('style');st.id='zhCss';document.head.appendChild(st)}st.textContent=css();
 var a=document.getElementById('zhSide');if(!a){a=document.createElement('aside');a.id='zhSide';document.body.insertBefore(a,document.body.firstChild)}
 var hd=document.getElementById('zhHead');if(!hd){hd=document.createElement('header');hd.id='zhHead';var m=document.querySelector('main');(isHub&&m?m.parentNode:document.body).insertBefore(hd,isHub&&m?m:document.body.firstChild.nextSibling)}
 var o=document.getElementById('zhOv');if(!o){o=document.createElement('div');o.id='zhOv';document.body.appendChild(o);o.onclick=close}
 a.setAttribute('aria-label','Menu');
 var h='<div class="arch">'+archSvg()+'<img src="'+root+'app-logo.png?v=2" alt=""><b>'+L('ٹریول کیلکولیٹر','Travel Calculator','حاسبة السفر')+'</b><small>by HH Travel &amp; Tours</small></div><div class="orn"><i></i><span></span><i></i></div><div class="zs"><select data-zs="co" aria-label="Company"><option value="hh">HH Travel</option><option value="sky">SkyKing</option><option value="ss">Safar e Saadat</option></select><select data-zs="lang" aria-label="Language"><option value="ur">اردو</option><option value="en">English</option><option value="ar">العربية</option></select></div>';
 groups().forEach(function(gr){var its=gr[1].filter(function(it){return !onlyKeys||onlyKeys.indexOf(it[0])>=0});if(!its.length)return;h+='<div class="zg">'+gr[0]+'</div><div class="rail">';
  its.forEach(function(it){var k=it[0],on=isOn(k),inner='<span class="ic">'+ic(k)+'</span><span class="tx"><span class="u">'+it[1]+'</span>'+(UL!=='en'?'<em>'+it[2]+'</em>':'')+'</span>';
   if(isHub&&k[0]!=='@')h+='<button class="zi'+(on?' on':'')+'" data-zk="'+k+'" data-zt="'+k+'"'+(on?' aria-current="page"':'')+'>'+inner+'</button>';else h+='<a class="zi'+(on?' on':'')+'" data-zk="'+k+'" href="'+href(k)+'">'+inner+'</a>'});h+='</div>'});
 h+='<div class="foot">HH Travel &amp; Tours<br>Umrah • Hajj • Air Ticketing • Worldwide Tours</div>';a.innerHTML=h;
 var ini=(who.n||'H').trim().charAt(0).toUpperCase();
 hd.innerHTML='<button class="ib mb" id="zhBurger" aria-label="Menu">'+ic('menu')+'</button><div class="br"><img src="'+root+'app-logo.png?v=2" alt=""><div><b>'+L('ٹریول کیلکولیٹر','Travel Calculator','حاسبة السفر')+'</b><span>HH TRAVEL &amp; TOURS</span><small>'+L('عمرہ • حج • ایئر ٹکٹنگ • ورلڈ وائیڈ ٹورز','Umrah • Hajj • Air ticketing • Worldwide tours','عمرة • حج • تذاكر • جولات')+'</small></div></div><div class="mid">'+
  '<label class="sr">'+ic('search')+'<input id="zhQ" type="search" placeholder="'+L('کلائنٹ، فون یا ہوٹل تلاش کریں…','Search client, phone or hotel…','ابحث عن عميل أو فندق…')+'" aria-label="Search"></label><button class="ib sgo" id="zhQgo" aria-label="Search">'+ic('search')+'</button></div><div class="act">'+
  '<select id="zhCo" aria-label="Company"><option value="hh">HH Travel</option><option value="sky">SkyKing</option><option value="ss">Safar e Saadat</option></select><select id="zhLang" aria-label="Language"><option value="ur">اردو</option><option value="en">English</option><option value="ar">العربية</option></select>'+
  '<button class="ib" id="zhBell" aria-label="Notifications">'+ic('bell')+(bell?'<i>'+bell+'</i>':'')+'</button><button class="ib gear" id="zhGear" aria-label="Settings">'+ic('gear')+'</button><div class="pf" title="'+esc(who.n)+'"><span>'+esc(ini)+'</span><em>'+esc([who.n,/^(ایڈمن|Admin|مسؤول)$/.test(who.r||'')||!who.r?L('ایڈمن','Admin','مسؤول'):/^(ایجنٹ|Agent|موظف)$/.test(who.r)?L('ایجنٹ','Agent','موظف'):who.r].filter(Boolean).join(' · '))+'</em></div></div>';
 hd.querySelector('#zhCo').value=CO;hd.querySelector('#zhLang').value=UL;
 hd.querySelector('#zhBurger').onclick=function(){a.classList.add('open');o.classList.add('open')};
 hd.querySelector('#zhCo').onchange=function(e){CO=e.target.value;s('hhCo',CO);changed()};
 hd.querySelector('#zhLang').onchange=function(e){UL=e.target.value;s('hhUiLang',UL);try{localStorage.setItem('hh-ui-lang',UL)}catch(x){}changed()};
 var go=function(q){if(isHub)window.dispatchEvent(new CustomEvent('zh-search',{detail:q}));else{try{sessionStorage.setItem('zhQ',q)}catch(x){}location.href=root+'index.html#c-gs'}};
 hd.querySelector('#zhQ').onkeydown=function(e){if(e.key==='Enter'&&e.target.value.trim())go(e.target.value.trim())};
 hd.querySelector('#zhQgo').onclick=function(){go('')};
 hd.querySelector('#zhBell').onclick=function(){if(isHub)window.dispatchEvent(new CustomEvent('zh-bell'));else location.href=root+'index.html#c-crm'};
 hd.querySelector('#zhGear').onclick=function(){if(isHub)window.dispatchEvent(new CustomEvent('zh-tab',{detail:'bk'}));else location.href=root+'index.html#c-bk'};
 var zc=a.querySelector('[data-zs=co]'),zl=a.querySelector('[data-zs=lang]');zc.value=CO;zl.value=UL;zc.onchange=function(e){CO=e.target.value;s('hhCo',CO);changed()};zl.onchange=function(e){UL=e.target.value;s('hhUiLang',UL);try{localStorage.setItem('hh-ui-lang',UL)}catch(x){}changed()};
 a.onclick=function(e){var b=e.target.closest('[data-zt]');if(b){window.dispatchEvent(new CustomEvent('zh-tab',{detail:b.getAttribute('data-zt')}));close()}};
}
function close(){var a=document.getElementById('zhSide'),o=document.getElementById('zhOv');if(a)a.classList.remove('open');if(o)o.classList.remove('open')}
function changed(){if(isHub){rtl=UL!=='en';side=rtl?'right':'left';other=rtl?'left':'right';window.dispatchEvent(new CustomEvent('zh-change',{detail:{UL:UL,CO:CO}}));render()}else location.reload()}
function subInit(){if(isHub)return;var st=document.createElement('style');
 st.textContent=':root{color-scheme:light!important;--navy:#102B50;--navy-soft:#173a66;--gold:#C9A23F;--gold-pale:#f7efd9;--bg:#FAF8F1;--paper:#FAF8F1;--card:#fff;--sheet:#fff;--ink:#102B50;--mut:#5b6475;--muted:#5b6475;--line:#eadfbf}'+
 'body{background:#FAF8F1!important}body>header:not(#zhHead){display:none!important}'+
 'main{max-width:1600px!important;gap:18px!important;padding:18px 20px!important;align-items:start}'+
 'main .card,#form>fieldset{background:#fff!important;border:1px solid #eadfbf!important;border-radius:16px!important;box-shadow:0 6px 20px rgba(16,43,80,.06);padding:14px 18px 18px!important}'+
 '#form>fieldset>legend{float:left;width:100%;padding:0 0 6px!important;margin:0 0 10px;border-bottom:2px solid #C9A23F;color:#102B50;font-size:17px}#form>fieldset>legend+*{clear:both}'+
 'main .card h2{color:#102B50!important;border-bottom:2px solid #C9A23F!important}'+
 'main input,main select,main textarea{border-color:#e2d6b6!important;border-radius:10px!important}'+
 'main button:not(.zt){border-radius:10px}'+
 '#zhSet{position:sticky;top:76px;align-self:start;display:flex;flex-direction:column;gap:6px;background:linear-gradient(180deg,#0A1B35,#102B50);border:1px solid rgba(214,180,91,.55);border-radius:16px;padding:12px 10px;box-shadow:0 8px 24px rgba(10,27,53,.18)}'+
 '#zhSet h4{margin:0 4px 6px;color:#D6B45B;font:700 14px/1.9 "Noto Nastaliq Urdu","Noto Naskh Arabic",Inter,sans-serif;border-bottom:1px solid rgba(214,180,91,.35);padding-bottom:4px}'+
 '#zhSet .zt{display:flex;align-items:center;gap:8px;width:100%;min-height:42px;padding:4px 8px;border-radius:12px;border:1px solid rgba(214,180,91,.35);background:rgba(255,255,255,.04);color:#fff;font:600 13.5px/1.8 "Noto Naskh Arabic",Inter,sans-serif;text-align:start;cursor:pointer}'+
 '#zhSet .zt i{flex:none;display:grid;place-items:center;width:24px;height:24px;border-radius:50%;border:1px solid #D6B45B;color:#D6B45B;font:700 11px Inter,sans-serif;font-style:normal}'+
 '#zhSet .zt:hover{background:rgba(214,180,91,.12)}#zhSet .zt.on{background:linear-gradient(135deg,#E9CF86,#C9A23F);color:#102B50;border-color:#E9CF86}#zhSet .zt.on i{background:#102B50;border-color:#102B50;color:#E9CF86}'+
 '#zhSet #sync{margin:6px 0 0;align-self:flex-start}.zhHide{display:none!important}'+
 '@media(min-width:1200px){main{grid-template-columns:210px minmax(0,1.1fr) minmax(320px,1fr)!important}}'+
 '@media(max-width:1199px){main{grid-template-columns:minmax(0,1fr)!important}#zhSet{position:sticky;top:64px;z-index:50;flex-direction:row;overflow-x:auto;padding:8px;gap:6px}#zhSet h4{display:none}#zhSet .zt{width:auto;flex:none;white-space:nowrap;min-height:38px;line-height:1.6}#zhSet{align-items:center;flex-wrap:nowrap}#zhSet #sync{display:none}#prevWrap,.preview{order:5}}';
 document.head.appendChild(st);
 var m=document.querySelector('main');if(!m)return;
 var col=document.getElementById('form')||m.querySelector(':scope>section');if(!col)return;
 var cards=[].slice.call(col.children).filter(function(c){return c.matches('.card,fieldset')});if(cards.length<2)return;
 var nav=document.createElement('nav');nav.id='zhSet';nav.setAttribute('aria-label','Settings');
 var key='zhSet_'+active,cur=0;try{cur=+(localStorage.getItem(key)||0)}catch(e){}if(!(cur>=0&&cur<cards.length))cur=0;
 function lab(c){var t=c.querySelector(':scope>h2,:scope>legend');return t?t.textContent.replace(/^\s*[0-9۰-۹١-٩]+\s*[۔.\-–]\s*/,'').trim():'—'}
 function draw(){nav.innerHTML='<h4>'+L('سیٹنگ مینیو','Settings menu','قائمة الإعدادات')+'</h4>'+cards.map(function(c,i){return '<button type="button" class="zt'+(i===cur?' on':'')+'" data-i="'+i+'"><i>'+(i+1)+'</i><span>'+esc(lab(c))+'</span></button>'}).join('');
  var sy=document.getElementById('sync');if(sy)nav.appendChild(sy);
  cards.forEach(function(c,i){c.classList.toggle('zhHide',i!==cur)})}
 nav.onclick=function(e){var b=e.target.closest('.zt');if(!b)return;cur=+b.dataset.i;try{localStorage.setItem(key,cur)}catch(x){}draw();if(window.innerWidth<1200)col.scrollIntoView({behavior:'smooth',block:'start'});else window.scrollTo({top:0,behavior:'smooth'})};
 m.insertBefore(nav,m.firstChild);draw();
 window.ZH.showCard=function(el){var c=el&&el.closest&&el.closest('.card,fieldset');var i=cards.indexOf(c);if(i>=0&&i!==cur){cur=i;draw()}};
 document.addEventListener('focusin',function(e){var c=e.target.closest&&e.target.closest('.zhHide');if(c)window.ZH.showCard(c)});
}
function init(){render();subInit();(function(){var l=document.createElement('link');l.rel='stylesheet';l.href=root+'theme.css?v=8';document.head.appendChild(l)})();document.addEventListener('keydown',function(e){if(e.key==='Escape')close()})}
function zhImg(file,max){max=max||1800;return new Promise(function(res,rej){
 var bad=function(){rej({code:'decode',message:'decode'})};
 var draw=function(src,w,h){var r=Math.min(1,max/Math.max(w,h)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(w*r));c.height=Math.max(1,Math.round(h*r));var x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(src,0,0,c.width,c.height);c.toBlob(function(b){b?res(b):bad()},'image/jpeg',0.85)};
 var viaImg=function(){try{var u=URL.createObjectURL(file),im=new Image();im.onload=function(){URL.revokeObjectURL(u);draw(im,im.naturalWidth,im.naturalHeight)};im.onerror=function(){URL.revokeObjectURL(u);bad()};im.src=u}catch(e){bad()}};
 if(window.createImageBitmap)createImageBitmap(file).then(function(b){draw(b,b.width,b.height)},viaImg);else viaImg()})}
function zhAiErr(e){var c=(e&&e.code)||(e&&e.message==='empty'?'empty':''),m={offline_none:L('بغیر AI اس بروشر میں کوئی پیکج (ہوٹل اور ریٹ) نہیں پہچانا جا سکا۔ صاف تصویر لیں یا AI سے پڑھوائیں۔','No package (hotel and rate) could be recognised in this brochure without AI. Use a clearer picture or read it with AI.','تعذّر التعرف على باقة بدون ذكاء اصطناعي.'),decode:L('یہ تصویر براؤزر نہیں کھول سکا (شاید HEIC یا خراب فائل)۔ تصویر کا سکرین شاٹ لے کر وہ ڈالیں، یا JPG/PNG بھیجیں۔','The browser could not open this picture (maybe HEIC or damaged). Take a screenshot of it and use that, or send a JPG/PNG.','تعذّر فتح الصورة؛ التقط لقطة شاشة لها.'),
 not_granted:L('AI کی اجازت نہیں دی گئی۔ صفحہ دوبارہ کھول کر اجازت والے خانے میں "Allow" دبائیں۔','Permission for AI was not given. Reopen the page and press Allow.','لم يُسمح باستخدام الذكاء الاصطناعي.'),
 images_unavailable:L('اس جگہ AI تصویر نہیں پڑھ سکتا۔ ایپ کو claude.ai (ایپ یا ویب) کے اندر کھولیں۔','AI cannot read pictures here. Open the app inside claude.ai.','لا يمكن قراءة الصور هنا.'),
 image_rejected:L('تصویر بہت بڑی یا غلط قسم کی ہے۔ سکرین شاٹ لے کر دوبارہ ڈالیں۔','The picture is too big or the wrong type. Use a screenshot.','الصورة كبيرة أو غير مدعومة.'),
 nokey:L('AI کی چابی نہیں لگی۔ ڈیش بورڈ › بیک اپ اور حفاظت › AI کی ترتیبات میں اپنی Gemini، Claude یا ChatGPT کی چابی لگائیں۔','No AI key set. Add your Gemini, Claude or ChatGPT key in Backup & settings › AI settings.','لا يوجد مفتاح AI.'),
 pro:L('AI سے پڑھوانا پرو ورژن میں ہے۔ «پرو ورژن لیں» دبا کر سالانہ پرو لیں۔','Reading with AI is a Pro feature.','القراءة بالذكاء الاصطناعي ميزة احترافية.'),
 captured:L('پرامپٹ تیار ہو گیا۔','Prompt ready.','الموجه جاهز.'),
 local_off:L('لیپ ٹاپ والا AI (Ollama) نہیں ملا۔ Ollama چلائیں، یا AI کی ترتیبات میں دوسری چابی چنیں۔','Your laptop AI (Ollama) is not running.','الذكاء المحلي غير متاح.'),
 cancelled:L('بھیجنا روک دیا گیا۔','Cancelled.','تم الإلغاء.'),
 novision:L('یہ AI تصویر نہیں پڑھتا۔ تصویر کے لیے Gemini، Claude یا ChatGPT چنیں۔','This AI cannot read pictures; pick Gemini, Claude or ChatGPT.','هذا النموذج لا يقرأ الصور.'),
 svc_off:L('ایڈمن کی AI سروس بند ہے یا اس کی مدت ختم ہو گئی۔ ایڈمن سے رابطہ کریں یا اپنی چابی لگائیں۔','The admin AI service is off or expired.','خدمة AI متوقفة.'),
 svc_limit:L('اس مہینے کی AI حد پوری ہو گئی۔','This month\'s AI limit is used up.','انتهى حد هذا الشهر.'),
 badkey:L('AI چابی درست نہیں۔ AI کی ترتیبات میں چابی دوبارہ دیکھیں۔','The AI key is not valid.','المفتاح غير صالح.'),
 offline:L('انٹرنیٹ نہیں ہے۔ AI کے لیے انٹرنیٹ ضروری ہے۔','No internet.','لا يوجد اتصال.'),
 busy:L('AI اس وقت مصروف ہے، تھوڑی دیر بعد دوبارہ کوشش کریں۔','AI is busy, try again shortly.','الخدمة مشغولة.'),
 timeout:L('AI نے وقت پر جواب نہیں دیا، دوبارہ کوشش کریں۔','AI timed out.','انتهت المهلة.'),
 empty:L('اس تصویر میں کوئی پیکج یا ہوٹل نہیں ملا۔ صاف تصویر ڈالیں۔','No package or hotel was found in this picture. Use a clearer picture.','لم يُعثر على باقات في الصورة.'),
 rate_limited:L('AI کی حد پوری ہو گئی یا بہت درخواستیں ہو گئیں۔ کچھ دیر بعد دوبارہ کوشش کریں۔','AI limit reached or too many requests. Try again later.','تم بلوغ الحد. حاول لاحقًا.'),
 invalid_json:L('AI کا جواب پورا نہیں آیا (لسٹ بہت لمبی تھی)۔ تصویر کو دو حصوں میں کاٹ کر الگ الگ پڑھوائیں۔','The AI answer was incomplete (list too long). Split the picture in two and read each part.','الإجابة غير مكتملة.'),
 session_expired:L('دوبارہ لاگ اِن کریں، پھر کوشش کریں۔','Sign in again and retry.','سجّل الدخول مجددًا.'),
 sampling_disabled:L('اس اکاؤنٹ پر AI بند ہے۔','AI is turned off for this account.','الذكاء الاصطناعي معطّل.'),
 refused:L('AI نے یہ تصویر نہیں پڑھی۔ صاف سکرین شاٹ کے ساتھ دوبارہ کوشش کریں۔','AI declined this picture. Try a clear screenshot.','رُفضت الصورة.')};
 return (m[c]||L('پڑھنے میں مسئلہ آیا۔ دوبارہ کوشش کریں یا صاف تصویر ڈالیں۔','There was a problem reading. Try again or use a clearer picture.','حدثت مشكلة.'))+(c&&!m[c]?' ['+c+']':'')+(c&&m[c]?'':((e&&e.message)?' ('+String(e.message).slice(0,200)+')':''))}
window.ZH={only:function(k){onlyKeys=k;render()},setActive:function(k){cur=k;render()},setBell:function(n){if(n!==bell){bell=n;render()}},setUser:function(n,r){who={n:n||'',r:r||''};render()},lang:function(){return UL},icon:function(k){return ic(k)},img:zhImg,aiErr:zhAiErr};
if(document.body)init();else document.addEventListener('DOMContentLoaded',init);
})();
