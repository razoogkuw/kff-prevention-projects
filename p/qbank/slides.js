/* عرض بنك الأسئلة: الرسومات والتنسيق الخاص في theme.css. مجلد exam نموذج توضيحي لتجهيز نسخة الاختبار.
   الموقع عام: لا تُضاف أسئلة حقيقية من البنك ولا مفاتيح إجابات */
(()=>{
const AR=()=>`<svg data-arrow viewBox="0 0 46 22" aria-hidden="true"><path fill="currentColor" d="M0 11 19.4 0v6H46v10H19.4v6z"/></svg>`;
/* ---- رسومات ---- */
const N='#0f2459',G='#17a862',R='#e2363b',A='#f0a020',L='#c9d2e1',W='#fff',B='#dfe8f5',Gy='#8d9ab2',P='#5b3fa6',Pl='#b7a7e0';
const S=(c,w=140,h=110)=>`<svg viewBox="0 0 ${w} ${h}" aria-hidden="true" focusable="false">${c}</svg>`;
const T=(x,y,t,z,c=N,w=800)=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="Alexandria" font-weight="${w}" font-size="${z}" fill="${c}">${t}</text>`;
const ok=(x,y,k=.8,c=G)=>`<g transform="translate(${x} ${y}) scale(${k})"><circle r="24" fill="${c}" stroke="#fff" stroke-width="4"/><path d="M-10 1l7 7 13-15" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g>`;
const sheet=(x,y,w,h,r=0,c=L,inn)=>`<g transform="translate(${x} ${y}) rotate(${r})"><rect width="${w}" height="${h}" rx="5" fill="${W}" stroke="${c}" stroke-width="2.5"/>${inn===undefined?[.2,.38,.56,.74].map((v,i)=>`<rect x="${w*(i%2?.34:.16)}" y="${h*v}" width="${w*(i%2?.5:.68)}" height="4.5" rx="2" fill="${L}"/>`).join(''):inn}</g>`;
const book=(x,y,w,h,c,n)=>`<g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${c}"/><rect x="${x+w*.14}" y="${y+h*.14}" width="${w*.72}" height="${h*.34}" rx="2.5" fill="${W}"/>${n?T(x+w/2,y+h*.405,n,h*.2):''}<rect x="${x+w*.14}" y="${y+h*.72}" width="${w*.72}" height="4" rx="2" fill="${W}" opacity=".6"/></g>`;
const bubbles=(x,y,k,on,g=11,r=4)=>[0,1,2,3].map(i=>`<circle cx="${x+i*g}" cy="${y}" r="${r}" fill="${i===on?G:W}" stroke="${i===on?G:Gy}" stroke-width="1.6"/>`).join('');
const pen=(x,y,k=1)=>`<g transform="translate(${x} ${y}) rotate(-45) scale(${k})"><rect width="50" height="12" rx="3" fill="${A}"/><path d="M0 0-14 6 0 12z" fill="${N}"/></g>`;
const lens=(x,y,k=1,c=N)=>`<g transform="translate(${x} ${y}) scale(${k})" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round"><circle cx="24" cy="24" r="20" fill="rgba(255,255,255,.55)"/><path d="M39 39 58 58"/></g>`;
const man=(x,y,k,c,cap)=>`<g transform="translate(${x} ${y}) scale(${k})"><circle cx="30" cy="22" r="17" fill="${c}"/><path d="M0 84c0-24 13-36 30-36s30 12 30 36z" fill="${c}"/>${cap?`<path d="M12 18a18 18 0 0 1 36 0z" fill="${N}"/><rect x="7" y="16" width="46" height="6" rx="3" fill="${N}"/>`:''}</g>`;
const books=(k,x0,y0)=>[[P,0],[N,24],['#8d9ab2',48],[R,72],['#3f5f9f',96],['#6f7f9b',120]].map(([c,x],i)=>`<g><rect x="${x0+x*k}" y="${y0+(i%2?7:0)}" width="${21*k}" height="${84*k-(i%2?7:0)}" rx="3" fill="${c}"/><rect x="${x0+(x+4)*k}" y="${y0+(i%2?7:0)+10*k}" width="${13*k}" height="${20*k}" rx="2" fill="${W}" opacity=".9"/></g>`).join('');
const qrow=(y,on,w=104)=>`<circle cx="${w-11}" cy="${y}" r="5" fill="${N}"/><rect x="${w-60}" y="${y-2.5}" width="42" height="5" rx="2.5" fill="${L}"/>${bubbles(12,y,1,on,10.5,3.6)}`;
const exam=(x,y,w,h,ons,c=N)=>`<g transform="translate(${x} ${y})"><rect width="${w}" height="${h}" rx="6" fill="${W}" stroke="${c}" stroke-width="3"/><rect x="${w-46}" y="11" width="34" height="6" rx="3" fill="${c}"/>${ons.map((o,i)=>qrow(31+i*16,o,w)).join('')}</g>`;
const D={
 /* المقارنة */
 read:S(books(.9,4,18)), bank:S(`<path d="M14 40 70 10l56 30z" fill="${P}"/><rect x="20" y="44" width="100" height="8" rx="2" fill="${N}"/>${[28,52,76,100].map(x=>`<rect x="${x}" y="56" width="12" height="34" fill="${Pl}"/>`).join('')}<rect x="14" y="93" width="112" height="10" rx="2" fill="${N}"/>${T(70,36,'؟',20,W)}`),
 tr1:S(sheet(10,14,50,70)+sheet(80,30,50,70)+`<path d="M62 40h18M72 32l9 8-9 8" fill="none" stroke="${Gy}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`),
 tr2:S(`<rect x="12" y="10" width="116" height="90" rx="7" fill="${W}" stroke="${P}" stroke-width="3"/><path d="M70 10v90" stroke="${P}" stroke-width="2.5"/>${T(99,34,'ع',21,P)}${T(41,33,'EN',17,P)}${[48,62,76].map(y=>`<rect x="82" y="${y}" width="36" height="5" rx="2.5" fill="${L}"/><rect x="22" y="${y}" width="36" height="5" rx="2.5" fill="${L}"/>`).join('')}${ok(70,86,.5)}`),
 pick:S(sheet(18,20,38,52,-12)+sheet(50,12,38,52,3)+sheet(82,22,38,52,12)+T(70,100,'؟',28,R)),
 cat4:S([[16,28],[45,46],[74,64],[103,84]].map(([x,h],i)=>`<rect x="${x}" y="${100-h}" width="23" height="${h}" rx="3" fill="${['#a897d6','#8a72cf','#6f55bb','#4a3190'][i]}"/>`).join('')+`<path d="M10 101h122" stroke="${Gy}" stroke-width="4" stroke-linecap="round"/>`),
 fmt:S(sheet(24,8,66,92)+pen(76,72)), one:S(exam(30,8,82,94,[2,0,3,1])+ok(112,90,.72)),
 /* الإعداد والتحقق */
 f1:S(book(48,10,60,92,N,'01')+book(112,10,60,92,P,'05')+lens(148,58,.8,R),220,112), f2:S(`<rect x="52" y="8" width="116" height="96" rx="11" fill="${W}" stroke="${P}" stroke-width="3"/>${T(144,42,'؟',34,P)}<rect x="66" y="24" width="60" height="7" rx="3.5" fill="${L}"/><rect x="80" y="38" width="46" height="7" rx="3.5" fill="${L}"/>${[58,74].map((y,j)=>[0,1].map(k=>`<circle cx="${152-k*48}" cy="${y+4}" r="6" fill="${j&&!k?G:W}" stroke="${j&&!k?G:Gy}" stroke-width="2"/><rect x="${116-k*48}" y="${y+1}" width="28" height="6" rx="3" fill="${L}"/>`).join('')).join('')}`,220,112),
 f3:S(`<rect x="122" y="14" width="62" height="84" rx="7" fill="${W}" stroke="${N}" stroke-width="3"/>${T(153,48,'ع',32)}<rect x="36" y="14" width="62" height="84" rx="7" fill="${W}" stroke="${P}" stroke-width="3"/>${T(67,46,'EN',25,P)}${[62,76].map(y=>`<rect x="134" y="${y}" width="38" height="6" rx="3" fill="${L}"/><rect x="48" y="${y}" width="38" height="6" rx="3" fill="${L}"/>`).join('')}<path d="M118 56h-14M109 48l-8 8 8 8" fill="none" stroke="${R}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`,220,112),
 f4:S(man(48,18,.92,'#6f86b8',1)+man(116,18,.92,'#8d9ab2',1)+ok(114,86,.72),220,112), f5:S(man(48,14,1.02,W)+`<rect x="122" y="16" width="58" height="78" rx="6" fill="${W}"/><rect x="132" y="28" width="38" height="6" rx="3" fill="${L}"/><rect x="132" y="42" width="38" height="6" rx="3" fill="${L}"/><circle cx="151" cy="70" r="15" fill="${G}"/><path d="M144 71l5 5 9-10" fill="none" stroke="${W}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`,220,112),
 /* النسخ الثلاث */
 v1:S(`<rect x="62" y="6" width="146" height="164" rx="10" fill="${W}" stroke="${N}" stroke-width="3"/>${T(186,40,'ع',27)}${[0,1,2].map(i=>`<circle cx="190" cy="${64+i*36}" r="8" fill="${N}"/><rect x="92" y="${60+i*36}" width="84" height="7" rx="3.5" fill="${Gy}"/><rect x="118" y="${75+i*36}" width="58" height="6" rx="3" fill="${L}"/>`).join('')}`,270,176),
 v2:S(`<rect x="62" y="6" width="146" height="164" rx="10" fill="${W}" stroke="${P}" stroke-width="3"/>${T(88,39,'EN',22,P)}${[0,1,2].map(i=>`<circle cx="80" cy="${64+i*36}" r="8" fill="${P}"/><rect x="94" y="${60+i*36}" width="84" height="7" rx="3.5" fill="${Gy}"/><rect x="94" y="${75+i*36}" width="58" height="6" rx="3" fill="${L}"/>`).join('')}`,270,176),
 v3:S(`<rect x="22" y="6" width="226" height="164" rx="10" fill="${W}" stroke="${G}" stroke-width="3"/><path d="M135 6v164M22 50h226" stroke="${L}" stroke-width="2.5"/>${T(191,38,'ع',26)}${T(79,37,'EN',22,P)}${[0,1,2].map(i=>`<circle cx="230" cy="${70+i*34}" r="7" fill="${N}"/><rect x="150" y="${66+i*34}" width="68" height="7" rx="3.5" fill="${Gy}"/><circle cx="40" cy="${70+i*34}" r="7" fill="${P}"/><rect x="52" y="${66+i*34}" width="68" height="7" rx="3.5" fill="${Gy}"/>`).join('')}${ok(135,104,.62)}`,270,176),
 /* المراجعات الخمس */
 c1:S(book(14,12,52,84,N,'01')+sheet(78,14,50,80)+`<path d="M58 88h30M50 80l-9 8 9 8" fill="none" stroke="${G}" stroke-width="0"/>`+ok(70,84,.74)), c2:S(`<rect x="22" y="8" width="96" height="94" rx="8" fill="${W}" stroke="${N}" stroke-width="3"/>${[26,45,64,83].map((y,i)=>bubbles(44,y+3,1,[2,0,3,1][i],18,6)).join('')}`),
 c3:S([1,2,3,4].map((n,i)=>`<circle cx="112" cy="${16+i*26}" r="11" fill="${P}"/>${T(112,20.5+i*26,n,13,W)}<rect x="24" y="${12+i*26}" width="70" height="8" rx="4" fill="${L}"/>`).join('')), c4:S(['a','b','c','d'].map((n,i)=>`<rect x="26" y="${8+i*26}" width="66" height="18" rx="6" fill="${i===2?G:B}"/>${T(110,22+i*26,n,17)}`).join('')),
 c5:S(sheet(30,8,62,88)+`<path d="M40 30l42 0M44 47h38" stroke="${R}" stroke-width="4" stroke-linecap="round"/><circle cx="100" cy="80" r="21" fill="${R}"/><path d="M92 72l16 16M108 72 92 88" stroke="${W}" stroke-width="5.5" stroke-linecap="round"/>`),
 /* جاهز للاختبار */
 r1:S(exam(46,8,82,94,[-1,-1,-1,-1])+`<rect x="6" y="56" width="62" height="34" rx="9" fill="${W}" stroke="${R}" stroke-width="3"/>${T(37,80,'ص 17',17,R)}<path d="M2 96 72 50" stroke="${R}" stroke-width="5" stroke-linecap="round"/>`), r2:S(`<rect x="76" y="14" width="52" height="76" rx="6" fill="${W}" stroke="${N}" stroke-width="3"/>${T(102,48,'ع',27)}<rect x="12" y="24" width="52" height="76" rx="6" fill="${W}" stroke="${P}" stroke-width="3"/>${T(38,56,'EN',21,P)}`),
 r3:S([[1,0],[2,0],[3,0]].map(([n],i)=>`<circle cx="112" cy="${22+i*32}" r="14" fill="${N}"/>${T(112,28+i*32,n,17,W)}<rect x="24" y="${17+i*32}" width="66" height="10" rx="5" fill="${i<2?B:Pl}"/>`).join('')), r4:S(exam(26,8,82,94,[2,0,3,1],G)+pen(98,78,.86)),
 /* الاستمرارية */
 g1:S(book(34,6,72,98,P)+`<rect x="50" y="62" width="40" height="5" rx="2.5" fill="${W}" opacity=".7"/>`), g2:S(`<g transform="translate(58 54)"><circle r="27" fill="${N}"/>${[0,45,90,135,180,225,270,315].map(a=>`<rect x="-6" y="-38" width="12" height="16" rx="3" fill="${N}" transform="rotate(${a})"/>`).join('')}<circle r="11" fill="${W}"/></g>${ok(108,84,.78)}`), g3:S(`<path d="M12 28h40l10 12h66v58a7 7 0 0 1-7 7H19a7 7 0 0 1-7-7z" fill="${Pl}"/><rect x="26" y="16" width="84" height="54" rx="5" fill="${W}" stroke="${L}" stroke-width="2.5"/>${[28,41,54].map(y=>`<rect x="38" y="${y}" width="60" height="5" rx="2.5" fill="${L}"/>`).join('')}<path d="M12 52h116v46a7 7 0 0 1-7 7H19a7 7 0 0 1-7-7z" fill="${P}"/>`)
};
const vs=(t,p,pt,d,dt,i)=>`<div class="vr rv" style="--i:${i}"><div class="vp">${D[p]}<p>${pt}</p></div><b>${t}</b><div class="vd">${D[d]}<p>${dt}</p></div></div>`;
const ic=(a,n,cls='',k=3)=>`<div class="ics ${cls}" style="--k:${n}">${a.map(([d,h,p],i)=>`<div class="ic rv" style="--i:${i*2+k}">${D[d]}<div><h3>${h}</h3><p>${p}</p></div></div>`).join('')}</div>`;

/* ---- التوزيع: الأعداد نفسها، والشريط بمقياس 364 سؤالاً ---- */
const BK=[['01','المتطلبات المعمارية وسبل الهروب',190,100],['02','أنظمة مكافحة الحريق',287,77],['03','أنظمة إنذار الحريق وإنارة الطوارئ والمخارج',168,50],['04','متطلبات المواد الخطرة (شاملة الغاز المسال)',266,48],['05','الخدمات الهندسية: التهوية وسحب الدخان',175,46],['05','الخدمات الهندسية: المصاعد والسلالم المتحركة',173,48],['05','الخدمات الهندسية: حماية الهياكل الحديدية',47,17],['05','الخدمات الهندسية: سد الفراغات',27,11],['05','الخدمات الهندسية: الأبواب المقاومة للحريق',38,12],['06','الدليل الموحد',70,30]];
const f=n=>n.toLocaleString('en-US'), sum=k=>BK.reduce((a,b)=>a+b[k],0);
const dist=`<div class="ds"><div class="dr dh rv" style="--i:2"><span></span><span>الكتاب / البنك</span><span></span><span>الإجمالي</span><span class="m">اختيار متعدد</span><span class="t">صح / خطأ</span></div>${BK.map(([n,h,m,t],i)=>`<div class="dr rv" style="--i:${i+3}"><span class="bn" dir="ltr">${n}</span><b>${h}</b><div class="br"><i class="m" style="width:${m/364*100}%"></i><i class="t" style="width:${t/364*100}%"></i></div><strong>${f(m+t)}</strong><span>${f(m)}</span><span>${f(t)}</span></div>`).join('')}<div class="dr ds2 rv" style="--i:14"><span></span><b>الإجمالي</b><div></div><strong>${f(sum(2)+sum(3))}</strong><span>${f(sum(2))}</span><span>${f(sum(3))}</span></div></div>`;

/* ---- تشريح السؤال ---- */
const bdg=n=>`<span class="bd">${n}</span>`;
const anat=`<div class="an"><div class="qc rv" style="--i:2"><div class="qa"><h3>العربية</h3><p class="qt">ما الحد الأدنى للعرض الصافي لمسار آليات الإطفاء في المباني التي يزيد ارتفاعها عن 9 م فوق منسوب شارع الخدمة؟ <em>(ص 17)</em></p><ul><li><span dir="ltr">a)</span>&rlm; 6 م</li><li><span dir="ltr">b)</span>&rlm; 4.5 م</li><li><span dir="ltr">c)</span>&rlm; 10 م</li><li class="ok"><span dir="ltr">d)</span>&rlm; 8 م</li></ul></div><div class="qa en" dir="ltr" lang="en"><h3>English</h3><p class="qt">What is the minimum net width of the path of fire trucks in buildings with height over 9 m above the level of access road? <em>(p. 17)</em></p><ul><li><span>a)</span> 6 m</li><li><span>b)</span> 4.5 m</li><li><span>c)</span> 10 m</li><li class="ok"><span>d)</span> 8 m</li></ul></div></div>
<div class="rules">${[['أربعة بدائل متقاربة','متقاربة الشكل والطول، فلا تكشف الصياغة الإجابة'],['إجابة صحيحة واحدة','تطابق مفتاح الإجابات في اللغتين'],['رقم صفحة المصدر','بعد كل سؤال في كل طبعة، ويُحذف كله بخطوة واحدة'],['مصطلحات الكتاب','الترجمة بمصطلحات الطبعة الإنجليزية من الكتاب نفسه']].map(([h,p],i)=>`<div class="ru rv" style="--i:${i*2+4}"><span class="no">${i+1}</span><div><h3>${h}</h3><p>${p}</p></div></div>`).join('')}</div></div>`;

/* ---- الفئات التراكمية: الارتفاع بمقياس عدد الأسئلة ---- */
const LV=[['الرابعة',56,'لا تزيد عن 1.00 م/ث'],['الثالثة',62,'لا تزيد عن 1.75 م/ث'],['الثانية',40,'لا تزيد عن 2.50 م/ث'],['الأولى',63,'جميع السرعات']];
const stairs=`<div class="sts">${LV.map(([n,,sp],i)=>{const a=LV.slice(0,i+1),t=a.reduce((x,y)=>x+y[1],0);return `<div class="sc4 rv" style="--i:${i*4+2}"><div class="clm"><b class="tt">${t}</b>${a.map(([m,q],k)=>`<div class="bl k${k}${k===i?' me':''}" style="height:${q*1.5}px"><span>${q}</span></div>`).reverse().join('')}</div><h3>الفئة ${n}</h3><p>${sp}</p></div>`;}).join('')}</div>`;

/* ---- صفحتا الملف: مرسومتان، والأسئلة والإجابات محجوبة ---- */
const hid=(w,c='')=>`<i class="hd ${c}" style="width:${w}%"></i>`;
const fhead=`<div class="fh"><img src="../../assets/kff-emblem.png" alt=""><span>قوة الإطفاء العام | قطاع الوقاية</span></div><h4>بنك الأسئلة - أنظمة مكافحة الحريق 02</h4>`;
const fq=(n,e,a)=>`<div class="fq"><div dir="rtl"><b>${n}.</b>${hid(82)}${hid(56)}${[0,1,2,3].map(k=>hid(26+k*4,k===a?'a':'s')).join('')}</div><div dir="ltr"><b>${n}.</b>${hid(82)}${hid(62)}${[0,1,2,3].map(k=>hid(24+k*5,k===a?'a':'s')).join('')}</div></div>`;
const file=`<div class="fl2"><figure class="rv" style="--i:3"><div class="fp">${fhead}<p class="fc">الفئة الرابعة</p>${fq(1,0,0)}${fq(2,0,2)}</div><figcaption>صفحة الأسئلة · الفئة الرابعة</figcaption></figure><figure class="rv" style="--i:6"><div class="fp">${fhead}<p class="fc">مفتاح الإجابات (الفئة الرابعة)</p><div class="fk">${Array.from({length:4},(_,c)=>`<div><span class="kh">رقم</span><span class="kh">الإجابة</span>${Array.from({length:9},(_,r)=>`<span>${c*36+r+1}</span><span>•</span>`).join('')}</div>`).join('')}</div></div><figcaption>مفتاح الإجابات</figcaption></figure></div>
<div class="pts">${[['وصف نطاق الفئة','يبدأ به كل قسم كما في جدول التصنيف'],['الأسئلة باللغتين','العربية والإنجليزية جنباً إلى جنب'],['مفاتيح الإجابات','في آخر الملف لكل فئة']].map(([h,p],i)=>`<div class="card rv" style="--i:${i*2+5}"><span class="no">${i+1}</span><div><h3>${h}</h3><p>${p}</p></div></div>`).join('')}</div>`;

const QB={
title:'بنك الأسئلة — العرض التفاعلي', brand:'بنك الأسئلة', logo:'../../assets/mark-navy.png', back:'../../#qbank', pptx:'../../pptx/qbank.pptx', pptxName:'بنك الأسئلة.pptx',
foot:'../../assets/kff-emblem.png',
art:['../../assets/mark-white.png'],
chapters:['البنك','الإعداد والجودة','الاختبارات','الملحق'],
slides:[
{by:['ملازم/ ضاري الزنكي','هندسة مدنية'],ch:0,type:'cover',cls:'vcov',bg:['exam.mp4','img/exam.webp'],art:[],org:'قوة الإطفاء العام · قطاع الوقاية',title:'بنك الأسئلة',sub:'بنك أسئلة بالعربية والإنجليزية لاختبارات الاعتماد، مبني على كتب اشتراطات السلامة والوقاية من الحريق',teamLabel:'مدير المشروع',team:['ملازم **ضاري حسن الزنكي** هندسة مدنية']},

{ch:0,k:'المقارنة',t:'الفرق بين إعداد الاختبار من الصفر ومن البنك',type:'html',html:`<div class="vs"><div class="vh rv" style="--i:2"><span>من الصفر</span><i></i><span>من البنك</span></div>
${vs('الأسئلة','read','قراءة الكتب لصياغة الأسئلة','bank','1,880 سؤالاً، ومع كل سؤال رقم صفحته',3)}
${vs('اللغة','tr1','ترجمة كل اختبار على حدة','tr2','عربي وإنجليزي بمفتاح إجابات واحد',5)}
${vs('الفئات','pick','اختيار أسئلة كل فئة يدوياً','cat4','الأسئلة موزعة على فئات المقاولين',7)}
${vs('النسخة','fmt','تنسيق وترقيم كل نسخة يدوياً','one','نسخة الاختبار من أي فئة بخطوة واحدة',9)}</div>`},

{ch:0,k:'حجم البنك',t:'البنك بالأرقام',
 note:'كتاب الخدمات الهندسية (05) وحده فيه خمسة بنوك: التهوية، المصاعد، حماية الهياكل الحديدية، سد الفراغات، والأبواب المقاومة للحريق.',
 parts:[{type:'stats',n:5,items:[['6','كتب من سلسلة الاشتراطات'],['10','بنوك أسئلة'],['1,880','سؤالاً بالعربية والإنجليزية','','r'],['1,441','اختيار متعدد'],['439','صح أو خطأ']]},
  {type:'html',html:`<div class="mx rv" style="--i:9"><div class="a" style="width:${1441/1880*100}%">اختيار متعدد ${Math.round(1441/1880*100)}%</div><div class="b" style="width:${439/1880*100}%">صح أو خطأ ${Math.round(439/1880*100)}%</div></div>`}]},

{ch:0,cls:'dsl',k:'التوزيع',t:'توزيع الأسئلة على البنوك العشرة',type:'html',html:dist,src:'الرقم قبل كل اسم هو رقم الكتاب في سلسلة اشتراطات السلامة والوقاية من الحريق. عمود الاختيار المتعدد يشمل الأسئلة الاحتياطية.'},

{ch:1,k:'الإعداد والتحقق',t:'من صفحة الكتاب إلى سؤال معتمد',type:'html',html:`<div class="fw"><div class="fg g1 rv" style="--i:2">الإعداد: ثلاث خطوات</div><div class="fg g2 rv" style="--i:9">التحقق: مراجعتان</div>${[['f1','قراءة الكتب','الأسئلة من نص الكتب الرسمية'],['f2','صياغة الأسئلة','معلومة محددة وأربعة بدائل'],['f3','الترجمة','بمصطلحات الطبعة الإنجليزية'],['f4','مراجعة الملازمين','المراجعة الأولى لكل ملف'],['f5','مراجعة المختصين','مكتب اعتماد مقاولي وتجار معدات الإطفاء','ok']].map(([d,h,p,c],i)=>(i?`<div class="aw rv" style="--i:${i*3+1}">${AR()}</div>`:'')+`<div class="fcd rv ${c||''}" style="--i:${i*3+3}">${D[d]}<h3>${h}</h3><p>${p}</p></div>`).join('')}</div>`},

{ch:1,k:'طريقة الإعداد',t:'كيف يُكتب السؤال',type:'html',html:anat,src:'مثال من بنك المتطلبات المعمارية وسبل الهروب بنسختيه العربية والإنجليزية. رقم الصفحة يتبع كل طبعة.'},

{ch:1,k:'ثنائي اللغة',t:'ثلاث نسخ لكل كتاب',type:'html',html:`<div class="v3">${[['v1','النسخة العربية','الأسئلة بالعربية مع رقم الصفحة في الكتاب العربي'],['v2','النسخة الإنجليزية','بمصطلحات الطبعة الإنجليزية من الكتاب نفسه، مع رقم صفحتها'],['v3','النسخة المتقابلة','العربي والإنجليزي جنباً إلى جنب، بمفتاح إجابات موحّد']].map(([d,h,p],i)=>`<div class="vc rv" style="--i:${i*3+2}">${D[d]}<h3>${h}</h3><p>${p}</p></div>`).join('')}</div>`,
 note:'النسخة المتقابلة تسهّل المراجعة: أي فرق بين العربي والإنجليزي يظهر مباشرة.',noteCls:'soft'},

{ch:1,k:'ضبط الجودة',t:'خمس مراجعات قبل اعتماد أي ملف',type:'html',html:ic([['c1','مطابقة المصدر','كل إجابة تُراجع على صفحتها في الطبعتين، والأرقام على صورة الصفحة عند الشك'],['c2','مفتاح الإجابات','إجابة صحيحة واحدة لكل سؤال، متطابقة في اللغتين ومع المفتاح'],['c3','الترقيم','ترقيم متصل للأسئلة دون فراغات أو تكرار'],['c4','توازن البدائل','الإجابة الصحيحة لا تطول البدائل الأخرى فتلمّح إليها'],['c5','مستوى الأسئلة','حذف البديهي والمكرر وما يكشف إجابة سؤال آخر']],5,'up'),
 note:'بعد المراجعات الخمس يُحوَّل الملف إلى PDF وتُراجع صفحاته بالعين.'},

{ch:2,k:'التقسيم على الفئات',t:'الاختبار تراكمي: كل فئة تشمل ما قبلها',lead:'مثال: اختبار مقاولي المصاعد حسب الفئة وسرعات المصاعد المصرح بها',type:'html',html:stairs,src:'التقسيم يتبع جدول (5) لمقاولي المصاعد والسلالم المتحركة: كلما ارتفعت الفئة اتسعت السرعات المصرح بها وزادت الأسئلة.'},

{ch:2,cls:'exs',k:'نموذج توضيحي',t:'جرّب تجهيز نسخة الاختبار من داخل العرض',type:'html',html:`<div class="scr rv" style="--i:3"><iframe src="exam/" title="نموذج تجهيز نسخة الاختبار" loading="eager"></iframe></div>`,src:'اختر التخصص والفئة واللغة والنسخة. أعداد الأسئلة من البنك، والأسئلة المعروضة توضيحية وليست منه.'},

{ch:2,k:'من ملفات البنك',t:'مثال: ملف مقاولي مكافحة الحريق',type:'html',html:`<div class="fil">${file}</div>`,src:'أربعة أقسام حسب الجدول (1)، قسم لكل فئة. نصوص الأسئلة والإجابات محجوبة لأن العرض متاح للجميع.'},

{ch:2,k:'جاهز للاختبار',t:'نسخة الاختبار من أي فئة بخطوة واحدة',type:'html',html:ic([['r1','بلا مراجع ولا جداول','تُحذف أرقام الصفحات والعناوين والجدول المتقابل، فتبقى الأسئلة فقط'],['r2','عربي وإنجليزي','ملفان منفصلان، أو ملف واحد: العربي ثم الإنجليزي'],['r3','ترقيم جديد','الاختيار المتعدد أولاً ثم الصح والخطأ، مرقمة من 1'],['r4','نسخة المصحح','تبقى الإجابات الصحيحة بالخط العريض في نسخة المصحح']],2),
 note:'جُهزت نسخ اختبار فعلية: الفئتان الأولى والثانية للتهوية، والفئة الأولى لمكافحة الحريق، والفئة الأولى للمصاعد.'},

{ch:2,k:'الاستمرارية',t:'طريقة موثقة يستطيع أي فريق تكرارها',type:'html',html:ic([['g1','دليل التسليم','قواعد العمل وخطواته في مستند واحد'],['g2','أدوات جاهزة','تبني الملفات وتتحقق منها'],['g3','سجل الملفات','قائمة بكل البنوك وملفاتها']],3,'up'),
 note:'يمكن إضافة كتب جديدة أو تحديث البنوك عند صدور طبعات جديدة بنفس المعايير.'},

{ch:3,k:'ملحق',t:'اختبار لكل فئة في جداول المقاولين الستة',type:'table',sm:1,
 head:['الجدول','المقاولون','الرابعة','الثالثة','الثانية','الأولى'],
 rows:[['1','مكافحة الحريق','175','205','228','364'],['2','إنذار الحريق وإنارة الطوارئ','140','171','192','194'],['3','التهوية وسحب الدخان','—','—','145','191'],['4','شبكات الغاز المسال','—','—','63','96'],['5','المصاعد والسلالم المتحركة','56','118','158','221']],
 note:'الجدول (6) — الحماية وسد الفراغات والأبواب: حماية الهياكل الحديدية 64 · سد الفراغات 38 · الأبواب المقاومة للحريق 50',
 src:'عدد الأسئلة في اختبار كل فئة. الجدول (6) ثلاثة أعمال لكل منها اختبار مستقل، وليست فئات. في الجدول (3) والجدول (4) فئتان فقط.'},

{ch:3,type:'end',title:'بنك واحد موثّق لكل اختبارات الاعتماد',sub:'نتطلع إلى اعتماد بنك الأسئلة وبدء استخدامه في اختبارات الاعتماد',org:'النتيجة'}
]};
DECK(QB);
/* اسم مقدّم كل شريحة وتخصصه أعلى اليسار: الحقل by على أول شريحة لكل مقدّم، ويستمر حتى المقدّم التالي (طلب عبدالرزاق 25 ديسمبر) */
{ let by=null; document.querySelectorAll('.sc').forEach((el,i)=>{ by=QB.slides[i].by||by;
  if(by){ const b=document.createElement('div'); b.className='by'; ['b','small'].forEach((t,k)=>{ const x=document.createElement(t); x.textContent=by[k]; b.append(x); }); el.prepend(b); } }); }

/* فيديو الخلفية يعمل والشريحة معروضة فقط، والنموذج يبدأ عند فتح شريحته */
const els=[...document.querySelectorAll('.sc')];
els.forEach((el,i)=>{ const s=QB.slides[i]; if(s.cls) el.classList.add(s.cls); if(!s.bg) return;
  const b=document.createElement('div'); b.className='vbg'; b.innerHTML=`<video muted loop playsinline preload="metadata" poster="${s.bg[1]}" src="${s.bg[0]}" aria-hidden="true" tabindex="-1"></video><i class="sh1"></i><i class="sh2"></i>`; el.prepend(b); });
const sync=el=>{ const on=el.classList.contains('on'); el.querySelectorAll('.vbg video').forEach(v=>{ v.muted=true; on?v.play().catch(()=>{}):v.pause(); });
  const f=el.querySelector('.scr iframe'); if(f&&on){ const go=()=>{ try{ f.contentWindow.demo&&f.contentWindow.demo(); }catch(_){} }; f.contentDocument&&f.contentDocument.readyState==='complete'&&f.contentWindow.demo?go():f.addEventListener('load',go,{once:true}); } };
els.forEach(el=>{ let was=el.classList.contains('on'); if(was) sync(el); new MutationObserver(()=>{ const on=el.classList.contains('on'); if(on!==was){ was=on; sync(el); } }).observe(el,{attributes:true,attributeFilter:['class']}); });
})();
