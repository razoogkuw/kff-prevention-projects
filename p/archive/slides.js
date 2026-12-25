/* عرض الأرشيف: الخلفيات المصوّرة والرسومات في theme.css، وشريحة البحث نسخة من واجهة razoogkuw/kff-archive ببيانات توضيحية (مجلد search) */
(()=>{
const num=s=>`<span dir="ltr">${s}</span>`;
const AR=(st='')=>`<svg data-arrow viewBox="0 0 46 22" style="${st}" aria-hidden="true"><path fill="currentColor" d="M0 11 19.4 0v6H46v10H19.4v6z"/></svg>`;
/* ---- رسومات: الورق بالأصفر والرمادي (أكياس الصورة)، والرقمي بالكحلي والأخضر ---- */
const N='#0f2459',Y='#f2c230',Y2='#d9a514',G='#17a862',R='#c8222a',L='#c9d2e1',W='#fff',B='#dfe8f5';
const bag=(x,y,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M30 26 46 6l14 16z" fill="${W}" stroke="${L}" stroke-width="2"/><path d="M42 20 62 2l10 20z" fill="${B}" stroke="${L}" stroke-width="2"/><path d="M16 30Q50 14 84 30Q100 62 90 92Q50 104 10 92Q0 62 16 30Z" fill="${Y}"/><path d="M16 30Q50 40 84 30Q50 14 16 30Z" fill="${Y2}"/><path d="M30 48Q24 68 30 86M66 46Q74 66 68 88" fill="none" stroke="${Y2}" stroke-width="3" stroke-linecap="round"/></g>`;
const sheet=(x,y,w,h,r=0,c=L)=>`<g transform="translate(${x} ${y}) rotate(${r})"><rect width="${w}" height="${h}" rx="4" fill="${W}" stroke="${c}" stroke-width="2"/>${[.2,.38,.56,.74].map((v,i)=>`<rect x="${w*.16}" y="${h*v}" width="${w*(i%2?.5:.68)}" height="4" rx="2" fill="${L}"/>`).join('')}</g>`;
const binder=(x,y,c)=>`<g><rect x="${x}" y="${y}" width="30" height="84" rx="4" fill="${c}"/><rect x="${x+6}" y="${y+12}" width="18" height="24" rx="2" fill="${W}"/><circle cx="${x+15}" cy="${y+66}" r="5" fill="none" stroke="${W}" stroke-width="3"/></g>`;
const lens=(x,y,k=1,c=N)=>`<g transform="translate(${x} ${y}) scale(${k})" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round"><circle cx="24" cy="24" r="20" fill="rgba(255,255,255,.55)"/><path d="M39 39 58 58"/></g>`;
const S=(c,w=220,h=120)=>`<svg viewBox="0 0 ${w} ${h}" aria-hidden="true" focusable="false">${c}</svg>`;
const D={
 bags:S(bag(4,18,.86)+bag(128,20,.84)+bag(64,8,1.02)),
 binders:S(binder(20,18,'#6f7f9b')+binder(54,18,Y2)+binder(88,18,'#8d9ab2')+`<g transform="rotate(14 150 60)">${binder(128,16,N)}</g>`+sheet(158,34,42,58,16)),
 pages:S(sheet(28,22,58,78,-14)+sheet(60,14,58,82,-4)+sheet(96,16,58,82,7)+lens(132,44,1,R)),
 again:S(`<path d="M150 34A48 48 0 1 0 158 74" fill="none" stroke="${R}" stroke-width="9" stroke-linecap="round"/><path d="M160 12 158 46 128 32z" fill="${R}"/>`+sheet(90,34,40,52,0)),
 type:S(`<rect x="8" y="32" width="204" height="56" rx="28" fill="${W}" stroke="${N}" stroke-width="4"/>${lens(158,40,.62,N)}<text x="98" y="69" text-anchor="middle" fill="${N}" font-family="Alexandria" font-weight="700" font-size="28" direction="ltr">03-06</text><rect x="46" y="46" width="4" height="28" rx="2" fill="${G}"/>`),
 list:S(`<rect x="22" y="8" width="176" height="104" rx="12" fill="${W}" stroke="${L}" stroke-width="2"/><rect x="32" y="18" width="156" height="26" rx="7" fill="${G}"/><rect x="104" y="28" width="74" height="6" rx="3" fill="${W}"/><rect x="42" y="28" width="30" height="6" rx="3" fill="rgba(255,255,255,.7)"/>${[52,82].map(y=>`<rect x="32" y="${y}" width="156" height="24" rx="7" fill="${B}"/><rect x="112" y="${y+9}" width="66" height="6" rx="3" fill="#8d9ab2"/><rect x="42" y="${y+9}" width="30" height="6" rx="3" fill="${L}"/>`).join('')}`),
 file:S(`<path d="M74 6h52l28 28v72a8 8 0 0 1-8 8H74a8 8 0 0 1-8-8V14a8 8 0 0 1 8-8z" fill="${W}" stroke="${N}" stroke-width="4"/><path d="M126 6v28h28" fill="none" stroke="${N}" stroke-width="4" stroke-linejoin="round"/><rect x="82" y="46" width="54" height="6" rx="3" fill="${L}"/><rect x="82" y="60" width="40" height="6" rx="3" fill="${L}"/><rect x="82" y="74" width="48" height="6" rx="3" fill="${L}"/><circle cx="154" cy="92" r="22" fill="${G}"/><path d="M144 92l8 8 14-15" fill="none" stroke="${W}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`),
 done:S(`<circle cx="110" cy="62" r="46" fill="none" stroke="${W}" stroke-width="8"/><path d="M110 34v28l20 14" fill="none" stroke="${W}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><rect x="98" y="0" width="24" height="10" rx="4" fill="${W}"/>`),
 /* أيقونات المقارنة */
 cloud:S(`<path d="M34 92a26 26 0 0 1 2-52 36 36 0 0 1 68-8 30 30 0 0 1 8 60z" fill="${N}"/><path d="M50 52h14l5 6h22v24H50z" fill="${W}"/>`,140,110),
 bag1:S(bag(20,4,1),140,110), flip:S(sheet(20,16,50,72,-10)+sheet(48,12,50,74,5)+lens(76,46,.86,R),140,110),
 find:S(`<rect x="10" y="22" width="120" height="66" rx="12" fill="${W}" stroke="${N}" stroke-width="4"/><rect x="22" y="34" width="96" height="16" rx="8" fill="${B}"/><rect x="22" y="58" width="96" height="8" rx="4" fill="${G}"/><rect x="22" y="72" width="66" height="6" rx="3" fill="${L}"/>${lens(84,30,.5,N)}`,140,110),
 room:S(`<rect x="22" y="12" width="60" height="86" rx="4" fill="#8d9ab2"/><rect x="28" y="18" width="48" height="80" fill="${W}"/><path d="M28 18l34 12v80l-34-12z" fill="#6f7f9b"/><circle cx="55" cy="66" r="4" fill="${Y}"/>${sheet(92,46,32,44,8)}`,140,115),
 dev:S(`<rect x="8" y="18" width="92" height="60" rx="7" fill="${N}"/><rect x="15" y="25" width="78" height="46" rx="2" fill="${B}"/><rect x="42" y="78" width="24" height="10" fill="${N}"/><rect x="30" y="87" width="48" height="7" rx="3.5" fill="${N}"/><rect x="92" y="36" width="38" height="62" rx="7" fill="${W}" stroke="${N}" stroke-width="4"/><rect x="100" y="48" width="22" height="6" rx="3" fill="${G}"/><rect x="100" y="60" width="22" height="5" rx="2.5" fill="${L}"/><rect x="100" y="70" width="15" height="5" rx="2.5" fill="${L}"/>`,140,110),
 hand:S(sheet(16,14,52,76,-6)+sheet(56,14,52,76,4)+`<circle cx="106" cy="78" r="22" fill="${R}"/><path d="M98 71a8 8 0 1 1 11 8c-3 1.5-3 3-3 5" fill="none" stroke="${W}" stroke-width="5" stroke-linecap="round"/><circle cx="106" cy="91" r="3" fill="${W}"/>`,140,110),
 audit:S(`<rect x="18" y="10" width="78" height="90" rx="8" fill="${W}" stroke="${N}" stroke-width="4"/>${[28,50,72].map((y,i)=>`<circle cx="80" cy="${y+3}" r="7" fill="${i===1?Y:G}"/><rect x="32" y="${y}" width="36" height="6" rx="3" fill="${L}"/>`).join('')}${lens(74,46,.95,N)}`,140,110)
};
const st=(i,d,h,c='')=>`<div class="stp rv ${c}" style="--k:${i}">${d}<p><span>${h}</span></p></div>`;
const lane=(cls,name,sub,items)=>`<div class="lane ${cls}"><div class="ln rv"><b>${name}</b><small>${sub}</small></div>${items.map((x,i)=>(i?`<div class="aw rv" style="--k:${i}">${AR()}</div>`:'')+st(i,D[x[0]],x[1],x[2])).join('')}</div>`;
const vs=(t,p,pt,d,dt,i)=>`<div class="vr rv" style="--i:${i}"><div class="vp">${D[p]}<p>${pt}</p></div><b>${t}</b><div class="vd">${D[d]}<p>${dt}</p></div></div>`;

const ARCH={
title:'نظام أرشفة المعاملات — العرض التفاعلي', brand:'الأرشفة الإلكترونية', logo:'../../assets/mark-navy.png', back:'../../#archive', pptx:'../../pptx/archive.pptx', pptxName:'نظام أرشفة المعاملات.pptx',
foot:'../../assets/kff-emblem.png',
art:['../../assets/mark-white.png'],
chapters:['الورقي والرقمي','فريقا العمل','الترقيم والأكواد','البحث'],
slides:[
{by:['ملازم/ عبدالرزاق العبدالرزاق','هندسة كهربائية'],ch:0,type:'cover',cls:'vcov',bg:['team.mp4','img/team.webp'],art:[],org:'مشروع الأرشفة الإلكترونية',title:'نظام أرشفة\nالمعاملات',sub:'من الملفات الورقية إلى أرشيف رقمي مصنّف وسهل البحث',teamLabel:'مدير المشروع',team:['ملازم **عبدالرزاق العبدالرزاق** هندسة كهربائية']},

{ch:0,cls:'sbs',k:'قبل وبعد',t:'من أكياس الورق إلى أرشيف رقمي',type:'html',html:`<div class="ba">
 <figure class="bf rv" style="--i:3"><button type="button" data-zoom aria-label="تكبير الصورة"><img src="img/bags.webp" alt="ملفات ورقية محفوظة في أكياس"></button><figcaption><b>قبل</b><span>ملفات ورقية وبحث يدوي</span></figcaption></figure>
 <div class="aw rv" style="--i:7">${AR()}</div>
 <figure class="af rv" style="--i:9"><button type="button" data-zoom aria-label="تكبير الصورة"><img src="img/search.webp" alt="تبويب البحث في نظام أرشفة المعاملات"></button><figcaption><b>بعد</b><span>كل معاملة برقمها ومكانها، وتظهر بالبحث خلال ثوانٍ</span></figcaption></figure></div>`,src:'صورة النظام للتوضيح: أسماء الشركات والأرقام غير حقيقية'},

{ch:0,k:'المقارنة',t:'الفرق بين الورقي والرقمي',type:'html',html:`<div class="vs"><div class="vh rv" style="--i:2"><span>الأرشيف الورقي</span><i></i><span>الأرشيف الرقمي</span></div>
${vs('المكان','bag1','أكياس وملفات متفرقة','cloud','مجلد واحد مرتّب حسب الشركة والقسم',3)}
${vs('البحث','flip','تقليب الملفات واحدًا واحدًا','find','بالشركة أو المعدة أو الرقم، خلال ثوانٍ',5)}
${vs('الوصول','room','يلزم الحضور إلى مكان الملف','dev','من الكمبيوتر أو الهاتف، للمصرّح لهم فقط',7)}
${vs('المراجعة','hand','النقص والتكرار لا يظهران إلا بفحص كل ملف','audit','فحص تلقائي يكشف المكرر والناقص',9)}</div>`},

{ch:0,k:'مثال',t:'البحث عن معاملة اعتماد رؤوس مرشات',type:'html',html:`<div class="lanes">
${lane('lp','ورقي','بحث يدوي',[['bags','تحديد الكيس أو الملف المحتمل'],['binders','فتح الملفات واحدًا واحدًا'],['pages','تقليب الأوراق'],['again','لم تظهر؟ إعادة البحث من البداية','bad']])}
${lane('ld','رقمي','بحث في النظام',[['type',`كتابة رقم المعدة ${num('03-06')}`],['list','ظهور المعاملات المطابقة'],['file','فتح ملف المعاملة'],['done','خلال ثوانٍ','ok']])}</div>`},

{ch:1,k:'الهيكل',t:'فريقان ونظام واحد',type:'html',html:`<div class="org2"><div class="mgr rv" style="--i:2"><small>مدير المشروع</small><b>ملازم عبدالرزاق العبدالرزاق</b><span>هندسة كهربائية</span></div>
<div class="wire rv" style="--i:4"><i class="w1"></i><i class="w2"></i><i class="w3"></i><i class="w4"></i></div>
<div class="tmc rv" style="--i:6"><span class="no">1</span><h3>فريق الإدخال</h3><p>فرز المعاملات القديمة حسب الشركة ونوع المعاملة وإدخالها</p></div>
<div class="tmc rv" style="--i:8"><span class="no">2</span><h3>فريق التصنيف</h3><p>تصنيف آلي للمعاملة الجديدة فور إدخالها</p></div></div>`},

{ch:1,cls:'vside',bg:['sort.mp4','img/sort.webp'],k:'الفريق 1',t:'فريق الإدخال',lead:'فرز المعاملات حسب الشركة ونوع المعاملة',type:'html',html:`<ol class="stl">${['حصر معاملات آخر 3 سنوات','الفرز حسب الشركة: ملف رئيسي لكل شركة','الفرز حسب نوع المعاملة: ملف فرعي لكل نوع','إدخال كل معاملة في ملف نوعها داخل شركتها'].map((x,i)=>`<li class="rv" style="--i:${i+4}"><span class="no">${i+1}</span><p>${x}</p></li>`).join('')}</ol>
<div class="tree rv" style="--i:9"><small>هيكل الملفات</small><div><b>الشركة</b>${AR()}<b>نوع المعاملة</b>${AR()}<b>المعاملات</b></div></div>`},

{ch:1,k:'الفريق 2',t:'فريق التصنيف',lead:'تصنيف آلي للمعاملة فور إدخالها',type:'split',gc:'1.4fr .6fr',
 panes:[{items:['**1.** رفع المعاملة على النظام','**2.** توليد رقم تسلسلي خاص لكل معاملة','**3.** الذكاء الاصطناعي يقرأ المعاملة ويحدد شركتها ونوعها','**4.** حفظ المعاملة تلقائيًا في ملفها المخصص']},
  {h:'الاحتياج',items:['نماذج لكل نوع معاملة','ربط الذكاء الاصطناعي بالأرشيف','**الشروط:** خبرة في الذكاء الاصطناعي']}]},

{ch:2,k:'الترقيم',t:'رقم مميز لكل معاملة',lead:'من الرقم وحده تعرف الشركة والقسم ونوع المعدة والخدمة والسنة',parts:[
 {type:'html',html:`<div class="cards" style="--n:6" dir="ltr">${[['050','الشركة','رقم الشركة'],['03','القسم','المجلد الرئيسي'],['06','النوع','نوع المعدة'],['01','الخدمة','نوع الطلب','c-g solid'],['26','السنة','سنة التقديم'],['000012','التسلسل','لا يتكرر']].map(([n,a,b,c],i)=>`<div class="card rv ${c||''}" style="--i:${i+3}"><div><h3 style="font-size:40px">${n}</h3><p><b>${a}</b> · ${b}</p></div></div>`).join('')}</div>`},
 {type:'cards',n:1,sm:1,items:[['050-03-06-01-26-000012','الشركة 050، قسم معدات الإطفاء، رؤوس المرشات، اعتماد منتج جديد، سنة 2026، المعاملة رقم 12','g']]}]},

{ch:2,k:'الأكواد 1',t:'أكواد الأقسام',lead:'نوع المعدة يكمل رقم الأقسام 03 و04 و05، وباقي الأقسام تأخذ 00',type:'cards',n:4,xs:1,
 src:'المصدر: ملف تصنيف المعاملات، ومبني على تصنيف الأقسام ودليل خدمات قوة الإطفاء العام',
 items:[['00 · ملف الشركة الأساسي'],['01 · ترخيص نشاط مقاول الإطفاء'],['02 · الجهاز الفني'],['03 · معدات الإطفاء','24 نوع','a'],['04 · الخدمات الهندسية','12 نوع','a'],['05 · المواد الكيميائية والخطرة','17 نوع','a'],['06 · تصاريح الإفراج الجمركي'],['07 · اعتماد منتج لمشروع'],['08 · تقارير التركيب والتشغيل'],['09 · تراخيص واعتمادات خاصة'],['10 · تعديل البيانات'],['11 · المراسلات والمخالفات']]},

{ch:2,k:'القسم 03 · 24 نوع',t:'معدات الإطفاء',type:'cards',n:5,xs:1,
 src:'المصدر: ورقة أنواع المعدات في ملف تصنيف المعاملات',
 items:[['01 · طفايات الحريق'],['02 · ورش طفايات الحريق'],['03 · خراطيم الحريق'],['04 · خراطيم الحريق مع البكرات'],['05 · صناديق الحريق'],['06 · رؤوس المرشات'],['07 · صمامات/محابس/قوافف'],['08 · أنابيب ووصلاتها'],['09 · مضخات الحريق وملحقاتها'],['10 · فوهات الحريق الداخلية والخارجية'],['11 · أنظمة الغمر المائي'],['12 · أنظمة الضباب المائي'],['13 · أنظمة إنذار الحريق'],['14 · أجهزة إنذار الحريق'],['15 · لوحات التحكم'],['16 · كاشفات الحريق'],['17 · نقاط النداء اليدوية'],['18 · أجهزة تنبيه الحريق (مرئية/صوتية)'],['19 · إنارة الطوارئ والمخارج'],['20 · أنظمة إنارة الطوارئ والمخارج'],['21 · أجهزة قياس/تشغيل'],['22 · معدات ملحقة لأنظمة'],['23 · أنظمة إطفاء مستحدثة'],['24 · معدات أو مواد إطفاء مستحدثة']]},

{ch:2,k:'القسم 04 · 12 نوع',t:'الخدمات الهندسية',type:'cards',n:4,xs:1,
 src:'المصدر: ورقة أنواع المعدات في ملف تصنيف المعاملات',
 items:[['01 · مصاعد'],['02 · سلالم وممرات متحركة'],['03 · مراوح سحب الدخان'],['04 · خوانق حريق/دخان'],['05 · أبواب مقاومة للحريق'],['06 · ستائر مقاومة وعازلة للحريق'],['07 · أسقف/قواطع/تكسيات/عوازل'],['08 · أسلاك كهربائية'],['09 · أجهزة قياس/تشغيل'],['10 · معدات ملحقة لأنظمة'],['11 · أنظمة إطفاء مستحدثة'],['12 · معدات أو مواد إطفاء مستحدثة']]},

{ch:2,k:'القسم 05 · 17 نوع',t:'المواد الكيميائية والخطرة',type:'cards',n:4,xs:1,
 src:'المصدر: ورقة أنواع المعدات في ملف تصنيف المعاملات',
 items:[['01 · مواد إطفاء'],['02 · مواد رغوة'],['03 · مواد حماية الهياكل الحديدية'],['04 · مواد سد الفراغات'],['05 · مواد مبطئة لانتشار اللهب'],['06 · أنظمة الرغوة'],['07 · أنظمة البودرة الجافة'],['08 · أنظمة البودرة الرطبة'],['09 · أنظمة الوسائط النظيفة'],['10 · أنظمة ثاني أكسيد الكربون'],['11 · صمامات/محابس/قوافف'],['12 · شبكات الغاز وملحقاتها'],['13 · خزانات السوائل القابلة للاشتعال'],['14 · أجهزة قياس/تشغيل'],['15 · معدات ملحقة لأنظمة'],['16 · أنظمة إطفاء مستحدثة'],['17 · معدات أو مواد إطفاء مستحدثة']]},

{ch:2,k:'الأكواد 2',t:'أكواد الخدمات',type:'cards',n:4,xs:1,
 src:'المصدر: ملف تصنيف المعاملات، ومبني على تصنيف الأقسام ودليل خدمات قوة الإطفاء العام',
 items:[['01 · اعتماد منتج جديد'],['02 · تجديد اعتماد (نموذج 3)'],['03 · اعتماد منتج لمشروع'],['04 · تصريح إفراج جمركي'],['05 · ترخيص نشاط مقاول جديد'],['06 · تجديد ترخيص نشاط مقاول'],['07 · رفع أو خفض التصنيف'],['08 · موافقة لمزاولة نشاط'],['09 · إضافة أو إلغاء جهاز فني'],['10 · تسجيل اختبار كفاءة'],['11 · هويات الجهاز الفني'],['12 · تعديل الاسم التجاري'],['13 · تعديل العنوان والتواصل'],['14 · ترخيص جهة فحص مصاعد'],['15 · تجديد جهة فحص مصاعد'],['16 · اعتماد ورشة مطفآت'],['17 · اعتماد موزع منتجات وطنية'],['18 · تسجيل مختبر'],['19 · تقرير إنجاز تركيب'],['20 · تقرير تشغيل'],['21 · تسجيل مستخدم (نموذج 22)']]},

{ch:3,cls:'srch',k:'تبويب البحث',t:'البحث عن أي معاملة من شاشة واحدة',type:'html',html:`<div class="sr"><div class="scr rv" style="--i:3"><iframe src="search/" title="نموذج البحث في الأرشيف" loading="eager"></iframe></div>
<div class="pts">${[['اكتب ما تعرفه',`اسم الشركة أو المعدة أو الرقم، مثل رؤوس المرشات ${num('03-06')}`],['حدّد النتائج','بالقسم أو النوع أو الخدمة أو السنة أو الحالة'],['افتح المعاملة','تظهر بياناتها ومكانها، ثم يُفتح ملفها']].map(([h,d],i)=>`<div class="card rv" style="--i:${i*2+6}"><span class="no">${i+1}</span><div><h3>${h}</h3><p>${d}</p></div></div>`).join('')}</div></div>`,src:'نموذج تفاعلي من واجهة النظام ببيانات توضيحية، اضغط عليه لتجربة البحث'},

{ch:3,type:'end',title:'أرشيف موحّد ومصنّف وبحث سريع عن أي معاملة',sub:'من الإدخال إلى التصنيف إلى الوصول، كله في نظام واحد',org:'النتيجة'}
]};
DECK(ARCH);
/* اسم مقدّم كل شريحة وتخصصه أعلى اليسار: الحقل by على أول شريحة لكل مقدّم، ويستمر حتى المقدّم التالي (طلب عبدالرزاق 25 ديسمبر) */
{ let by=null; document.querySelectorAll('.sc').forEach((el,i)=>{ by=ARCH.slides[i].by||by;
  if(by){ const b=document.createElement('div'); b.className='by'; ['b','small'].forEach((t,k)=>{ const x=document.createElement(t); x.textContent=by[k]; b.append(x); }); el.prepend(b); } }); }

/* فيديو الخلفية: يُضاف خلف محتوى الشريحة ويعمل وهي معروضة فقط */
const els=[...document.querySelectorAll('.sc')];
els.forEach((el,i)=>{ const s=ARCH.slides[i]; if(s.cls) el.classList.add(s.cls); if(!s.bg) return;
  const b=document.createElement('div'); b.className='vbg'; b.innerHTML=`<video muted loop playsinline preload="metadata" poster="${s.bg[1]}" src="${s.bg[0]}" aria-hidden="true" tabindex="-1"></video><i class="sh1"></i><i class="sh2"></i>`; el.prepend(b); });
const sync=el=>{ const on=el.classList.contains('on'); el.querySelectorAll('.vbg video').forEach(v=>{ v.muted=true; on?v.play().catch(()=>{}):v.pause(); });
  const f=el.querySelector('.srch iframe,.sr iframe'); if(f&&on){ const go=()=>{ try{ f.contentWindow.demo&&f.contentWindow.demo(); }catch(_){} }; f.contentDocument&&f.contentDocument.readyState==='complete'&&f.contentWindow.demo?go():f.addEventListener('load',go,{once:true}); } };
els.forEach(el=>{ let was=el.classList.contains('on'); if(was) sync(el); new MutationObserver(()=>{ const on=el.classList.contains('on'); if(on!==was){ was=on; sync(el); } }).observe(el,{attributes:true,attributeFilter:['class']}); });
})();
