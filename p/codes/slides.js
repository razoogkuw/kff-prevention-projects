(()=>{
/* التصميم في theme.css: نفس القالب المعتمد، بخلفية بيضاء. ترتيب الظهور --i. مجلد trace نموذج تتبع البنود بنصوص الفصل نفسها */
const I=(i,c,h)=>`<div class="${c} rv" style="--i:${i}">${h}</div>`;
const SV=`<svg data-arrow viewBox="0 0 46 22" aria-hidden="true"><path fill="currentColor" d="M0 11 19.4 0v6H46v10H19.4v6z"/></svg>`;
const AR=i=>`<div class="aro rv" style="--i:${i}">${SV}</div>`;
const X=s=>`<span class="x">${s}</span>`, L=s=>`<span dir="ltr">${s}</span>`;
const flow=(a,big)=>`<div class="fl${big?' big':''}">`+a.map(([h,p,d],k)=>I(k*2+2,'bx',`${d?Q[d]:''}${big?'':`<b>${k+1}</b>`}<h3>${h}</h3>${p?`<p>${p}</p>`:''}`)).join('\u0000').split('\u0000').map((b,k)=>(k?AR(k*2+1):'')+b).join('')+'</div>';
const row=(l,a,b,k,c='')=>`<div class="pr ${c} rv" style="--i:${k+2}">${l?`<div class="l">${l}</div>`:''}<div class="a">${a}</div><div class="aro">${SV}</div><div class="b">${b}</div></div>`;
const shot=(src,cap,p,k)=>`<figure class="shot rv" style="--i:${k}"><button type="button" data-zoom aria-label="تكبير الصورة"><img src="${src}" alt="${cap}"></button>${p?`<figcaption><b>${cap}</b><span>${p}</span></figcaption>`:''}</figure>`;
const pm='\u200e±';
/* ---- رسومات بألوان القالب ---- */
const N='#222e48',R='#97191d',P='#f5c4c8',G='#5b6478',B='#dcdbd9',W='#fff',O='#f6f5f3',Gy='#a9aeb9';
const S=(c,w=120,h=96,k='')=>`<svg ${k?`class="${k}"`:''} viewBox="0 0 ${w} ${h}" aria-hidden="true" focusable="false">${c}</svg>`;
const T=(x,y,t,z,c=N,a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-family="Noto Kufi Arabic" font-weight="700" font-size="${z}" fill="${c}" direction="ltr">${t}</text>`;
const TA=(x,y,t,z,c=N)=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="Noto Kufi Arabic" font-weight="700" font-size="${z}" fill="${c}" direction="rtl">${t}</text>`;
const ln=(x,y,w,c=B,h=5)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;
const pg=(x,y,w,h,t,c=G,inn)=>`<g transform="translate(${x} ${y})"><rect width="${w}" height="${h}" fill="${W}" stroke="${c}" stroke-width="2.5"/><rect width="${w}" height="6" fill="${c}"/>${inn||[.34,.5,.66,.82].map((v,i)=>ln(w*.14,h*v,w*(i%2?.5:.72),B,4)).join('')}${t||''}</g>`;
const chk=(x,y,k=1,c=R)=>`<g transform="translate(${x} ${y}) scale(${k})"><rect x="-15" y="-15" width="30" height="30" fill="${c}"/><path d="M-7 0l5 6 9-11" fill="none" stroke="${W}" stroke-width="4.5"/></g>`;
const D={
 a1:S(pg(6,18,34,50)+pg(44,8,34,50)+pg(82,20,34,50)+`<path d="M22 80h76" stroke="${Gy}" stroke-width="3" stroke-dasharray="6 5"/>`), b1:S(`<rect x="8" y="10" width="104" height="76" fill="${W}" stroke="${N}" stroke-width="2.5"/><rect x="8" y="10" width="104" height="15" fill="${N}"/>${[39,54,69].map((y,i)=>`<path d="M8 ${y+3}h104" stroke="${B}" stroke-width="2"/>`+ln(80,y-7,24,Gy)+ln(48,y-7,24,Gy)+ln(16,y-7,24,i===1?R:Gy)).join('')}<path d="M44 25v61M76 25v61" stroke="${B}" stroke-width="2"/>`),
 a2:S(`<rect x="34" y="34" width="52" height="28" fill="${O}" stroke="${G}" stroke-width="2.5"/>${ln(46,46,28,G)}<path d="M34 42 14 22M34 54 14 74M86 42l20-20M86 54l20 20" stroke="${Gy}" stroke-width="3"/>${[[2,12],[2,70],[96,12],[96,70]].map(([x,y])=>`<rect x="${x}" y="${y}" width="22" height="13" fill="${Gy}"/>`).join('')}`), b2:S(`<rect x="6" y="32" width="42" height="30" fill="${O}" stroke="${G}" stroke-width="2.5"/>${ln(15,45,24,G)}<rect x="72" y="26" width="44" height="42" fill="${R}"/>${ln(82,44,24,W,6)}<path d="M68 47H54M61 40l-7 7 7 7" fill="none" stroke="${N}" stroke-width="0"/><path d="M50 47h18" stroke="${N}" stroke-width="4"/>`),
 a3:S(pg(14,10,40,56)+pg(66,22,40,56,'',Gy,ln(4,18,24)+ln(12,28,24,Gy)+ln(4,38,30)+ln(8,47,18,Gy))), b3:S(pg(34,6,54,82,'',N,ln(14,15,26,R,5)+[28,42,56].map(y=>`<rect x="38" y="${y}" width="9" height="6" fill="${P}"/>`+ln(8,y,26,Gy,6)).join('')+`<rect x="0" y="72" width="54" height="10" fill="${Gy}"/>`)),
 a4:S(pg(20,10,50,72)+`<g fill="none" stroke="${G}" stroke-width="5"><circle cx="82" cy="56" r="17" fill="rgba(255,255,255,.7)"/><path d="M94 68l16 16"/></g>`), b4:S(`<rect x="4" y="30" width="44" height="34" fill="${N}"/>${T(26,53,'5/1/4',14,P)}<path d="M48 47h22" stroke="${R}" stroke-width="4"/>${pg(70,14,44,64,'',R)}`),
 /* مثال البند */
 e1:S(pg(8,12,66,84,T(33,58,'±6',25,G),G,' ')+pg(92,12,66,84,T(33,58,'±3',25,G),G,' ')+pg(176,12,66,84,T(33,58,'±10',25,G),G,' '),250,108),
 e2:S(`<rect x="30" y="8" width="190" height="92" fill="${W}" stroke="${N}" stroke-width="3"/><rect x="30" y="8" width="190" height="18" fill="${N}"/><rect x="31.5" y="48" width="187" height="26" fill="${P}"/>${[34,57,82].map((y,i)=>ln(150,y,52,i===1?R:B,7)+ln(98,y,40,i===1?R:B,7)+ln(44,y,40,i===1?R:B,7)).join('')}`,250,108),
 e3:S(`<rect x="52" y="14" width="146" height="80" fill="${W}" stroke="${R}" stroke-width="4"/>${T(125,70,'±10',42,R)}`,250,108),
 e4:S(`<rect x="74" y="4" width="102" height="102" fill="${W}"/>${ln(100,16,50,R,7)}${[34,50,66,82].map((y,i)=>`<rect x="148" y="${y}" width="16" height="7" fill="${i===2?R:Gy}"/>`+ln(86,y,54,i===2?R:B,7)).join('')}`,250,108),
 q:S(`<circle cx="75" cy="75" r="58" fill="none" stroke="#3a4765" stroke-width="20"/><circle cx="75" cy="75" r="58" fill="none" stroke="${P}" stroke-width="20" stroke-dasharray="${(2*Math.PI*58*.82).toFixed(1)} 400" transform="rotate(-90 75 75)"/>`,150,150,'ring'),
 /* ضوابط الجودة */
 k1:S(`<rect x="8" y="10" width="104" height="76" fill="${W}" stroke="${N}" stroke-width="2.5"/><rect x="8" y="10" width="104" height="15" fill="${N}"/>${[37,53,69].map(y=>`<rect x="86" y="${y}" width="18" height="7" fill="${R}"/>`+ln(18,y,58,Gy,7)).join('')}`), k2:S(`<rect x="10" y="12" width="60" height="60" fill="${N}"/><rect x="50" y="26" width="60" height="60" fill="${W}" stroke="${R}" stroke-width="3"/>${chk(80,56,1.1)}`), k3:S([14,42,70].map((y,i)=>chk(98,y+6,.72,i<3?R:N)+ln(18,y+2,60,Gy,8)).join('')), k4:S(pg(28,6,64,84,'',N,[22,38,54,70].map((y,i)=>`<circle cx="50" cy="${y+3}" r="5" fill="${R}"/>`+ln(12,y,30,Gy,6)).join('')))
};
/* أيقونات الخطوات فوق المربعات الكحلية */
const Q={s1:S(`<rect x="4" y="8" width="26" height="60" fill="none" stroke="${P}" stroke-width="4"/><rect x="38" y="8" width="26" height="60" fill="${P}"/>`,68,76,'qi'),s2:S(`<circle cx="28" cy="30" r="20" fill="none" stroke="${P}" stroke-width="5"/><path d="M43 45l20 22" stroke="${P}" stroke-width="7"/>`,68,76,'qi'),s3:S(`<path d="M10 66l5-19L49 9l13 12-34 38z" fill="none" stroke="${P}" stroke-width="5" stroke-linejoin="round"/>`,68,76,'qi'),s4:S(`<rect x="8" y="8" width="52" height="60" fill="none" stroke="${P}" stroke-width="4"/><path d="M20 38l10 11 18-23" fill="none" stroke="${P}" stroke-width="6"/>`,68,76,'qi')};
const cmp=(l,a,at,b,bt,k)=>`<div class="pr ic rv" style="--i:${k}"><div class="l">${l}</div><div class="a">${D[a]}<p>${at}</p></div><div class="aro">${SV}</div><div class="b"><span class="w">${D[b]}</span><p>${bt}</p></div></div>`;

/* ---- مقطع مصعد السيارات: 44 وحدة لكل متر (الكابينة 6.0 م، الحفرة 1.8 م) ---- */
const car=(x,y)=>`<g transform="translate(${x} ${y})"><path d="M3 60V45q0-7 9-9l40-6 25-22q5-4 13-4h85q11 0 16 8l14 20q11 3 11 12v16q0 5-6 5H9q-6 0-6-5z" fill="${W}" stroke="${N}" stroke-width="3.5" stroke-linejoin="round"/><path d="M62 30 83 12h36v18zM126 12h47q8 0 11 6l7 12h-65z" fill="#cfd5e0" stroke="${N}" stroke-width="2"/><path d="M122 32v31M70 33l-4 30M186 34v14" stroke="${Gy}" stroke-width="2"/><path d="M130 40h12M86 40h12" stroke="${N}" stroke-width="3"/><rect x="4" y="42" width="13" height="8" fill="${P}"/><rect x="205" y="42" width="10" height="9" fill="${R}"/><circle cx="99" cy="22" r="6" fill="${N}"/>${[47,172].map(c=>`<circle cx="${c}" cy="64" r="18" fill="${N}"/><circle cx="${c}" cy="64" r="9.5" fill="${B}"/><circle cx="${c}" cy="64" r="3" fill="${N}"/>`).join('')}</g>`;
const bg=(n,x,y)=>`<g transform="translate(${x} ${y})"><rect x="-17" y="-17" width="34" height="34" fill="${R}" stroke="${W}" stroke-width="3"/>${T(0,7,n,18,W)}</g>`;
const dim=(x1,y1,x2,y2)=>`<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${R}" stroke-width="2.5"/>${x1===x2?`<path d="M${x1-8} ${y1}h16M${x1-8} ${y2}h16" stroke="${R}" stroke-width="2.5"/>`:`<path d="M${x1} ${y1-8}v16M${x2} ${y2-8}v16" stroke="${R}" stroke-width="2.5"/>`}`;
const GF=272,BS=413,PB=492;
const lift=S(`<rect x="0" y="0" width="760" height="560" fill="${W}"/>
<rect x="0" y="${GF}" width="212" height="13" fill="${Gy}"/><rect x="548" y="${GF}" width="212" height="13" fill="${Gy}"/><rect x="0" y="${BS}" width="212" height="13" fill="${Gy}"/><rect x="548" y="${BS}" width="212" height="13" fill="${Gy}"/><rect x="0" y="118" width="212" height="11" fill="${B}"/><rect x="548" y="118" width="212" height="11" fill="${B}"/>
<path d="M212 62h336v446H212z" fill="${N}"/><path d="M230 80h300v${PB-80}H230z" fill="${O}"/>
<rect x="212" y="${GF-101}" width="18" height="101" fill="${W}" stroke="${N}" stroke-width="2"/><rect x="212" y="${BS-101}" width="18" height="101" fill="${W}" stroke="${N}" stroke-width="2"/><rect x="530" y="${GF-101}" width="18" height="101" fill="${W}" stroke="${N}" stroke-width="2"/>
<path d="M238 ${BS}h284" stroke="${Gy}" stroke-width="2.5" stroke-dasharray="9 7"/>
<rect x="366" y="${GF+12}" width="28" height="${PB-GF-12}" fill="${B}" stroke="${N}" stroke-width="2.5"/><rect x="354" y="${BS-16}" width="52" height="${PB-BS+16}" fill="${G}"/>
<rect x="248" y="${GF-92}" width="264" height="92" fill="${W}" stroke="${N}" stroke-width="5"/><rect x="246" y="${GF}" width="268" height="12" fill="${N}"/>${car(271,GF-85)}
${dim(248,GF-114,512,GF-114)}<rect x="345" y="${GF-131}" width="70" height="32" fill="${O}"/>${TA(380,GF-107,'6.0 م',21,R)}
${dim(262,BS,262,PB)}${TA(318,BS+47,'1.8 م',21,R)}
<circle cx="478" cy="106" r="17" fill="${W}" stroke="${N}" stroke-width="3"/>${[0,90,180,270].map(a=>`<ellipse cx="478" cy="98" rx="4" ry="7" fill="${N}" transform="rotate(${a+20} 478 106)"/>`).join('')}<path d="M478 84V26M466 39l12-15 12 15" fill="none" stroke="${R}" stroke-width="5"/>
<path d="M36 ${GF-7}h142" stroke="${R}" stroke-width="5"/><path d="M112 ${GF-32}h58M154 ${GF-45}l18 13-18 13" fill="none" stroke="${R}" stroke-width="5"/>
${bg(1,248,GF-114)}<path d="M480 ${GF+30}v34M469 ${GF+52}l11 14 11-14" fill="none" stroke="${R}" stroke-width="5"/>${bg(2,446,GF+46)}${bg(3,262,BS+39)}${bg(4,539,330)}${bg(5,440,50)}${bg(6,58,GF-34)}`,760,560,'lift').replace('viewBox="0 0 760 560"','viewBox="24 14 712 502"');
const VAL=[
 [`3.0 ${X('×')} 6.0 ${X('×')} 2.1 م`,'أقل أبعاد للكابينة','CIBSE ق5.7.3'],
 ['5000 · 10700 كغم','حمل أدنى: هيدروليكي · جر','(1/2/2) · EN 81-20 جدول 7 وجدول 6'],
 ['1.8 م','عمق الحفرة','CIBSE جدول 5.3'],
 ['2 ساعة','مقاومة البئر (4 أدوار فأكثر)','(4/1/3) · IBC 2018 ق713.4'],
 [`5.1 لتر/ث لكل م${X('²')}`,'شفط العوادم','(3/1/8) · IMC 2024 جدول 403.3.1.1'],
 ['الدور الأرضي','عودة المصعد عند الإنذار','(1/1/9) · الجزء 05 (6/1) + الجزء 03']];
const name=(r,n,s)=>`<div><small>${r}</small><b>${n}</b><span>${s}</span></div>`;

const CD={
title:'آلية استحداث الكودات — العرض التفاعلي', brand:'آلية استحداث الكودات', logo:'../../assets/mark-navy.png', back:'../../#codes', pptx:'../../pptx/codes.pptx', pptxName:'آلية استحداث الكودات.pptx',
foot:'../../assets/kff-emblem.png',
chapters:['الآلية','مثال: مصاعد السيارات','الجودة والمخرجات'],
slides:[
{by:['ملازم/ أحمد العليوي','هندسة معمارية'],ch:0,cls:'cv0',type:'html',t:'آلية استحداث الكودات',html:`<div class="side"></div><div class="cvr"><div>${I(1,'o','دولة الكويت – قوة الإطفاء العام')}${I(2,'s','اشتراطات السلامة والوقاية من الحريق')}${I(3,'ln','')}<h1 class="rv" style="--i:4">آلية استحداث الكودات</h1><div class="nm rv" style="--i:6">${name('ملازم','ضاري الزنكي','هندسة مدنية')}${name('ملازم','عبدالرزاق العبدالرزاق','هندسة كهربائية')}${name('ملازم','أحمد العليوي','هندسة معمارية')}</div></div><div class="film rv" style="--i:3"><video muted loop playsinline preload="metadata" poster="img/books.webp" src="books.mp4" aria-hidden="true" tabindex="-1"></video></div></div>`},

{ch:0,k:'المقارنة',t:'الفرق بين الكتابة اليدوية والآلية',type:'html',
 html:`<div class="prs cmp"><div class="pr hd rv" style="--i:1"><div class="l"></div><div class="a">الكتابة اليدوية</div><div class="aro"></div><div class="b">الكتابة بالآلية</div></div>${cmp('المصادر','a1','مقارنة المصادر يدوياً','b1','جدول اختلافات، وسبب كل قرار',3)}${cmp('المصطلح','a2','قد يختلف من كاتب إلى آخر','b2','مصطلح واحد معتمد لكل مفهوم',5)}${cmp('الصيغة','a3','تنسيق كل فصل يدوياً','b3','قالب الجزء نفسه من الكود الكويتي',7)}${cmp('المرجع','a4','البحث عن مصدر البند عند السؤال','b4','جدول تتبع فيه مرجع كل بند',9)}</div>`},

{ch:0,k:'الهدف وخطوات الآلية',t:'استحداث كودات جديدة بصيغة الكود الكويتي',lead:'مصدر عالمي (NFPA، IBC) ← تحويل وتكييف ← فصل أو قسم أو بنود بصيغة الكود',type:'html',note:'لا كتابة قبل موافقة المستخدم',
 html:flow([['التحديد','الجزء والموقع','s1'],['المصادر والمصطلحات','واعتمادها','s2'],['الكتابة','بالتكييف والقالب','s3'],['التحقق والتسليم','جدول التتبع','s4']])},

{ch:0,k:'نتائج الاختبار',t:'كيف نقيس الجودة؟',type:'html',
 html:flow([['مصدر عالمي'],['إضافة بالآلية'],['مقارنة بالأصل']],1)+I(8,'pct',`<div class="v">~82%</div><div class="tx"><h3>تطابق الصيغة</h3><p>متوسط 4 تجارب: الشكل والأسلوب والمصطلحات</p></div>${D.q}`)},

{ch:0,k:'المصطلحات',t:'مصطلح واحد لكل مفهوم',type:'html',
 html:flow([['استخراج'],['اقتراح'],['فحص التعارض'],['اعتماد']])+row('','Travel Distance','مسافة الانتقال باتجاهين',7,'c')},

{ch:0,k:'التكييف المحلي',t:'من المصدر إلى الكويت',type:'html',
 html:'<div class="prs">'+row('الوحدات','44 بوصة','1.2 م',0)+row('الجهة','Fire Department','قوة الإطفاء العام',1)+row('غير المحلي','الخشب، الثلوج','يُحذف',2)+'</div>'},

{ch:0,k:'مثال',t:'بند واحد من المصادر إلى الكود',lead:'دقة تسوية كابينة مصعد السيارات مع أرضية الدور',type:'html',
 html:`<div class="ex">${[['e1','ثلاث قيم في المصادر'],['e2','مقارنتها في جدول الاختلافات، الصف 10'],['e3','اعتماد قيمة EN 81-20'],['e4','كتابة البند بصيغة الكود','n']].map(([d,h,c],k)=>(k?AR(k*3+1):'')+I(k*3+2,'exb '+(c||''),`${D[d]}<p>${h}</p>`)).join('')}</div>${I(14,'cla',`<b>${L('5/1/4')}</b><p>يجب ألا تزيد دقة التسوية عند الوقوف عن (${L('±10')} مم)، وإذا تجاوز الفرق (${L('±20')} مم) أثناء دخول السيارة أو خروجها يجب أن يعيد المصعد التسوية تلقائياً إلى (${L('±10')} مم).</p>`)}`,src:'نص البند من الفصل التاسع، ص 8'},

{ch:1,cls:'ch9',k:'مثال تطبيقي',t:'الفصل التاسع: مصاعد السيارات',lead:'الجزء 05 · فصل جديد كامل · Car Lifts',type:'html',src:'المصدر: الفصل التاسع – مسودة v10 (المحتويات ص 2، الجداول ص 29–37)',
 html:`<div class="tl4">${[['10','أقسام'],['10','أشكال توضيحية'],['23','موضع اختلاف بين المصادر'],['67','بنداً في جدول التتبع']].map(([n,p],k)=>I(k+3,'',`<b data-count="${n}">${n}</b><p>${p}</p>`)).join('')}</div>${I(7,'ss','المصادر: EN 81-20 · EN 81-28 · CIBSE Guide D · IBC 2018 · NFPA 101 · IMC 2024')}<div class="bkimg">${shot('img/2ac0f5fd.webp','غلاف الفصل التاسع: مصاعد السيارات','',2)}</div>`},

{ch:1,cls:'sec9',k:'مثال تطبيقي – مصاعد السيارات',t:'أهم القيم المعتمدة',type:'html',note:'مصعد الجر إلزامي إذا زاد المشوار عن 12 م · CIBSE قسم 5.7.5',
 html:`<div class="vl"><div class="vls">${VAL.map(([v,l,r],k)=>I(k*2+4,'vi',`<b>${k+1}</b><div class="v">${v}</div><div class="d"><h3>${l}</h3><p>${r}</p></div>`)).join('')}</div>${I(2,'lf',lift)}</div>`},

{ch:1,k:'مثال تطبيقي – مصاعد السيارات',t:'كيف حُسم اختلاف المصادر؟',type:'html',note:'23 موضع اختلاف، وكل قرار موثق بسببه · جدول الاختلافات ص 29–32',
 html:'<div class="prs">'+row('دقة التسوية<small>الصف 10</small>',`${pm}6\u200f · ${pm}3\u200f · ${pm}10\u200f مم`,`${pm}10\u200f مم (EN 81-20)`,0)+row('إنذار الكابينة<small>الصف 19</small>','جرس (الجزء 05)','اتصال صوتي (EN 81-28)',1)+row('مقاومة البئر<small>الصف 11</small>','بدون مدة (التقرير)','2 ساعة / 1 ساعة (IBC)',2)+'</div>'},

{ch:2,k:'ضوابط الجودة',t:'كل بند قابل للتتبع',type:'html',
 html:'<div class="cd two" style="--k:2">'+[['k1','جدول التتبع','مرجع كل بند'],['k2','فحص الكود','لا تكرار ولا تعارض'],['k3','قائمة التحقق','قبل التسليم'],['k4','سجل القرارات','سبب كل قرار']].map(([d,h,p],k)=>I(k+2,'',`${D[d]}<div><h3>${h}</h3><p>${p}</p></div>`)).join('')+'</div>'},

{ch:2,cls:'trc',k:'نموذج تفاعلي',t:'اضغط على البند يظهر مرجعه',type:'html',html:`<div class="scr rv" style="--i:3"><iframe src="trace/" title="نموذج تتبع البنود" loading="eager"></iframe></div>`,src:'النصوص والمراجع من الفصل التاسع: ص 1، وجدول تتبع المصادر ص 18'},

{ch:2,cls:'outp',k:'المخرجات',t:'ما تستلمه اللجنة:\nالفصل',type:'html',
 html:`<div class="outs">${shot('img/90e716ee.webp','ملف Word بقالب الجزء','الفصل، ص 1',2)}${shot('img/e1e14be6.webp','الأشكال والأمثلة الحسابية','الفصل، ص 8',3)}</div>`},

{ch:2,cls:'outp',k:'المخرجات',t:'ما تستلمه اللجنة:\nجداول المراجعة',type:'html',
 html:`<div class="outs">${shot('img/c2d71d0b.webp','جدول الاختلافات بين المصادر','الفصل، ص 15',2)}${shot('img/985ba186.webp','جدول تتبع المصادر','الفصل، ص 18',3)}</div>`},

{ch:2,cls:'cv0 endp',type:'html',t:'من مصدر عالمي إلى بند بصيغة الكود الكويتي',html:`<div class="side"></div><div class="cvr"><div>${I(1,'s','النتيجة')}${I(2,'ln','')}<h1 class="rv" style="--i:3">من مصدر عالمي<br>إلى بند بصيغة الكود الكويتي</h1>${I(5,'o','كل بند له مرجع، وكل قرار له سبب')}</div><div class="bk">${['01','02','03','04','05','06'].map((n,k)=>I(k+3,k===4?'on':'',n)).join('')}</div></div>`}
]};
DECK(CD);
/* اسم مقدّم كل شريحة وتخصصه أعلى اليسار: الحقل by على أول شريحة لكل مقدّم، ويستمر حتى المقدّم التالي (طلب عبدالرزاق 25 ديسمبر) */
{ let by=null; document.querySelectorAll('.sc').forEach((el,i)=>{ by=CD.slides[i].by||by;
  if(by){ const b=document.createElement('div'); b.className='by'; ['b','small'].forEach((t,k)=>{ const x=document.createElement(t); x.textContent=by[k]; b.append(x); }); el.prepend(b); } }); }

/* فيديو الغلاف يعمل والشريحة معروضة فقط، والنموذج يبدأ عند فتح شريحته */
const els=[...document.querySelectorAll('.sc')];
els.forEach((el,i)=>{ const c=CD.slides[i].cls; if(c) el.classList.add(...c.split(' ')); });
const sync=el=>{ const on=el.classList.contains('on'); el.querySelectorAll('.film video').forEach(v=>{ v.muted=true; on?v.play().catch(()=>{}):v.pause(); });
  const f=el.querySelector('.scr iframe'); if(f&&on){ const go=()=>{ try{ f.contentWindow.demo&&f.contentWindow.demo(); }catch(_){} }; f.contentDocument&&f.contentDocument.readyState==='complete'&&f.contentWindow.demo?go():f.addEventListener('load',go,{once:true}); } };
els.forEach(el=>{ let was=el.classList.contains('on'); if(was) sync(el); new MutationObserver(()=>{ const on=el.classList.contains('on'); if(on!==was){ was=on; sync(el); } }).observe(el,{attributes:true,attributeFilter:['class']}); });
})();
