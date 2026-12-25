/* عرض فحص التكسيات: الرسومات والتنسيق الخاص في theme.css. مجلد app نسخة من البرنامج نفسه (نفس المواد والبنود والقواعد) بمثال توضيحي */
/* رسم واجهة المبنى التوضيحي: نفس مواد المثال داخل البرنامج. t من 0 إلى 1 للمسح، وt=null رسم ثابت بالألوان */
const F=(()=>{
const box=(x,y,w,h,f,s='',r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${s}/>`;
const P={ // مواد: [اسم, لون الحكم]
 stone:{x:640,y:120,w:200,h:460,v:'ok'}, acp:{x:60,y:170,w:170,h:410,v:'ok'}, alu:{x:230,y:90,w:410,h:250,v:'inc',i:[435,140]}, fabric:{x:262,y:196,w:346,h:46,v:'app',i:[262,219]}, sign:{x:300,y:346,w:270,h:58,v:'inc',i:[534,375]}, wood:{x:214,y:416,w:442,h:26,v:'vio',i:[250,429]}};
const V={ok:'#17a862',app:'#3b82f6',inc:'#f0a020',vio:'#e2363b'};
function building(C){ let s='';
 /* البرج الأيمن: حجر */ s+=box(640,120,200,460,C.stone); for(let r=0;r<12;r++) for(let c=0;c<3;c++){ const o=r%2?-33:0,x=640+c*67+o; s+=`<path d="M${Math.max(640,x)} ${120+r*38.4}H${Math.min(840,x+67)}V${158.4+r*38.4}H${Math.max(640,x)}" fill="none" stroke="${C.l}" stroke-width="2"/>`; } s+=`<path d="M640 120h200v460H640z" fill="none" stroke="${C.l}" stroke-width="3"/>`;
 /* البرج الأيسر: ألواح ACP */ s+=box(60,170,170,410,C.acp); for(let r=0;r<5;r++) for(let c=0;c<2;c++) s+=box(60+c*85+3,170+r*82+3,79,76,C.acp2,`stroke="${C.l}" stroke-width="2"`,2);
 /* الوسط: شرائح ألمنيوم */ s+=box(230,90,410,490,C.alu); for(let y=106;y<340;y+=16) s+=`<path d="M230 ${y}H640" stroke="${C.l}" stroke-width="2"/>`; s+=`<path d="M230 90h410v490H230z" fill="none" stroke="${C.l}" stroke-width="3"/>`;
 /* نوافذ علوية ومظلات */ for(const x of [268,392,516]){ s+=box(x+4,232,86,88,C.win,`stroke="${C.l}" stroke-width="3"`,3)+`<path d="M${x+47} 232v88" stroke="${C.l}" stroke-width="2"/>`; s+=`<path d="M${x+6} 196h82l8 46H${x-2}z" fill="${C.fab}"/>`+[0,1,2].map(i=>`<path d="M${x+20+i*27} 196l${-3+i*3} 46" stroke="${C.fab2}" stroke-width="7"/>`).join(''); }
 /* لوحة */ s+=box(300,346,270,58,C.sign,'',8)+box(326,364,120,10,C.sign2,'',5)+box(326,382,78,8,C.sign2,'opacity=".7"',4)+`<circle cx="534" cy="375" r="16" fill="${C.sign2}"/>`;
 /* مدخل */ s+=box(252,442,366,138,C.win,`stroke="${C.l}" stroke-width="3"`)+[343,435,527].map(x=>`<path d="M${x} 442v138" stroke="${C.l}" stroke-width="3"/>`).join('');
 /* بروز خشبي */ s+=box(214,416,442,26,C.wood,'',3)+Array.from({length:21},(_,i)=>`<path d="M${230+i*20.6} 416v26" stroke="${C.wood2}" stroke-width="3"/>`).join('');
 s+=`<path d="M20 581H880" stroke="${C.l}" stroke-width="5" stroke-linecap="round"/>`; return s; }
const DAY={stone:'#d9cdb8',l:'#8d9ab2',acp:'#b9c6da',acp2:'#cfd9e8',alu:'#f4f6fa',win:'#5b7fb5',fab:'#c8323a',fab2:'#e9a7ab',sign:'#0f2459',sign2:'#fff',wood:'#a9703a',wood2:'#855427'};
const NIGHT={stone:'#223f83',l:'#5676b8',acp:'#1c3672',acp2:'#264589',alu:'#1a3370',win:'#0d1f4e',fab:'#3b5ba3',fab2:'#2b4a92',sign:'#0b1a42',sign2:'#7d9ad6',wood:'#30508f',wood2:'#203c78'};
const icon=(v,x,y,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})"><circle r="24" fill="${V[v]}" stroke="#fff" stroke-width="4"/>${{ok:'<path d="M-10 1l7 7 13-14" fill="none" stroke="#fff" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>',vio:'<path d="M-8-8l16 16M8-8l-16 16" stroke="#fff" stroke-width="5.5" stroke-linecap="round"/>',inc:'<path d="M0-11v12" stroke="#fff" stroke-width="5.5" stroke-linecap="round"/><circle cy="10" r="3.4" fill="#fff"/>',app:'<path d="M-9-9h18v18h-18z" fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="round"/><path d="M-4 0l3 3 6-6" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'}[v]}</g>`;
return {P,V,building,DAY,NIGHT,icon,box};
})();
(()=>{
const num=s=>`<span dir="ltr">${s}</span>`;
const AR=()=>`<svg data-arrow viewBox="0 0 46 22" aria-hidden="true"><path fill="currentColor" d="M0 11 19.4 0v6H46v10H19.4v6z"/></svg>`;
/* ---- رسومات ---- */
const N='#0f2459',G='#17a862',R='#e2363b',A='#f0a020',Bl='#3b82f6',L='#c9d2e1',W='#fff',B='#dfe8f5',Gy='#8d9ab2',St='#d9cdb8';
const S=(c,w=140,h=110)=>`<svg viewBox="0 0 ${w} ${h}" aria-hidden="true" focusable="false">${c}</svg>`;
const flame=(x,y,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M0-30C4-12 22-8 22 14A22 22 0 0 1-22 14C-22 0-11-4-10-16-3-13 0-8 0-30Z" fill="${R}"/><path d="M1 2C4 10 11 11 11 21A11 11 0 0 1-11 21C-11 13-3 12 1 2Z" fill="${A}"/></g>`;
const ok=(x,y,k=.8)=>F.icon('ok',x,y,k), no=(x,y,k=.8)=>F.icon('vio',x,y,k);
const sheet=(x,y,w,h,r=0,c=L)=>`<g transform="translate(${x} ${y}) rotate(${r})"><rect width="${w}" height="${h}" rx="4" fill="${W}" stroke="${c}" stroke-width="2"/>${[.2,.38,.56,.74].map((v,i)=>`<rect x="${w*.16}" y="${h*v}" width="${w*(i%2?.5:.68)}" height="4" rx="2" fill="${L}"/>`).join('')}</g>`;
const book=(x,y,w,h,c)=>`<g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${c}"/><rect x="${x+7}" y="${y+10}" width="${w-14}" height="${h*.26}" rx="2" fill="${W}" opacity=".92"/><rect x="${x+7}" y="${y+h-14}" width="${w-14}" height="4" rx="2" fill="${W}" opacity=".6"/></g>`;
const lens=(x,y,k=1,c=N)=>`<g transform="translate(${x} ${y}) scale(${k})" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round"><circle cx="24" cy="24" r="20" fill="rgba(255,255,255,.55)"/><path d="M39 39 58 58"/></g>`;
const phone=(x,y,w,h,inr='')=>`<g transform="translate(${x} ${y})"><rect width="${w}" height="${h}" rx="9" fill="${N}"/><rect x="5" y="8" width="${w-10}" height="${h-16}" rx="3" fill="${W}"/>${inr}</g>`;
const bricks=(x,y,w,h,f,l,rw=22,rh=13)=>{ let s=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"/>`; for(let r=0;r*rh<h;r++) for(let c=-1;c*rw<w;c++){ const a=x+c*rw+(r%2?rw/2:0), x1=Math.max(x,a), x2=Math.min(x+w,a+rw), y1=y+r*rh, y2=Math.min(y+h,y1+rh); if(x2>x1) s+=`<path d="M${x1} ${y1}H${x2}V${y2}H${x1}Z" fill="none" stroke="${l}" stroke-width="1.6"/>`; } return s; };
const books=(k=1)=>[['#6f7f9b',0],[N,26],['#8d9ab2',52],[R,78],['#3f5f9f',104],['#6f7f9b',130]].map(([c,x],i)=>book(x*k,i%2?8:0,23*k,86*k-(i%2?8:0),c)).join('');
const D={
 /* المقارنة */
 books:S(`<g transform="translate(4 14)">${books(.86)}</g>`), code:S(phone(40,2,60,106,`<rect x="12" y="18" width="36" height="7" rx="3.5" fill="${R}"/><rect x="12" y="32" width="36" height="5" rx="2.5" fill="${L}"/><rect x="12" y="42" width="28" height="5" rx="2.5" fill="${L}"/><rect x="12" y="52" width="36" height="5" rx="2.5" fill="${L}"/><rect x="12" y="68" width="36" height="20" rx="5" fill="${B}"/>`)),
 mats:S(bricks(8,20,42,42,St,Gy,18,11)+`<rect x="58" y="20" width="34" height="42" rx="3" fill="#b9c6da" stroke="${Gy}" stroke-width="2"/><path d="M58 28h34M58 36h34M58 44h34M58 52h34" stroke="${Gy}" stroke-width="1.6"/><rect x="100" y="20" width="32" height="42" rx="3" fill="#a9703a"/><path d="M110 20v42M121 20v42" stroke="#855427" stroke-width="2"/><text x="70" y="98" text-anchor="middle" font-family="Alexandria" font-weight="800" font-size="30" fill="${R}">؟</text>`),
 lib:S([0,1,2].map(r=>[0,1,2,3].map(c=>`<rect x="${10+c*31}" y="${8+r*33}" width="27" height="27" rx="5" fill="${[[G,G,A,R],[G,A,G,G],[R,G,A,G]][r][c]}" opacity=".9"/>`).join('')).join('')),
 man:S(`<circle cx="44" cy="30" r="17" fill="#8d9ab2"/><path d="M14 92c0-24 13-36 30-36s30 12 30 36z" fill="#8d9ab2"/><path d="M27 26a17 17 0 0 1 34 0z" fill="${N}"/><rect x="22" y="24" width="44" height="6" rx="3" fill="${N}"/>${sheet(84,34,40,54,6)}`),
 rule:S(`<rect x="8" y="16" width="46" height="24" rx="7" fill="${B}"/><rect x="8" y="66" width="46" height="24" rx="7" fill="${B}"/><path d="M54 28h18v25h12M54 78h18V53" fill="none" stroke="${N}" stroke-width="4" stroke-linejoin="round"/>${ok(108,53,1)}`),
 write:S(sheet(24,8,66,92,0)+`<g transform="translate(76 70) rotate(-45)"><rect width="52" height="12" rx="3" fill="${A}"/><path d="M0 0-14 6 0 12z" fill="${N}"/></g>`),
 list:S(`<rect x="28" y="6" width="84" height="98" rx="9" fill="${W}" stroke="${N}" stroke-width="4"/>${[26,50,74].map(y=>`<path d="M42 ${y}l5 5 9-10" fill="none" stroke="${G}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><rect x="66" y="${y-2}" width="34" height="6" rx="3" fill="${L}"/>`).join('')}`),
 /* مثال */
 l1:S(`<g transform="translate(34 16)">${books(1)}</g>`,220,120), l2:S(sheet(38,16,58,84,-10)+sheet(72,12,58,84,2)+lens(122,42,1,R),220,120),
 l3:S(sheet(42,18,64,84,0,N)+`<circle cx="92" cy="86" r="15" fill="${A}"/><path d="M84 97l-4 18 12-7 12 7-4-18" fill="${A}"/>`+`<path d="M122 54h26M140 44l10 10-10 10" fill="none" stroke="${Gy}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`+book(160,20,40,78,'#6f7f9b'),220,120),
 l4:S(`<path d="M150 34A48 48 0 1 0 158 74" fill="none" stroke="${R}" stroke-width="9" stroke-linecap="round"/><path d="M160 12 158 46 128 32z" fill="${R}"/>`+book(94,38,32,46,'#6f7f9b'),220,120),
 r1:S(phone(80,2,62,116,`<rect x="11" y="18" width="40" height="17" rx="5" fill="${N}"/><text x="31" y="31" text-anchor="middle" font-family="Alexandria" font-weight="700" font-size="12" fill="${W}" direction="ltr">ACP</text>${[43,60,77].map(y=>`<rect x="11" y="${y}" width="40" height="12" rx="4" fill="${B}"/>`).join('')}`),220,120),
 r2:S(`<rect x="58" y="14" width="104" height="92" rx="12" fill="${W}" stroke="${N}" stroke-width="4"/><text x="110" y="44" text-anchor="middle" font-family="Alexandria" font-weight="700" font-size="15" fill="${N}" direction="ltr">EN 13501-1</text><rect x="80" y="56" width="60" height="36" rx="9" fill="${G}"/><text x="110" y="82" text-anchor="middle" font-family="Alexandria" font-weight="800" font-size="23" fill="${W}" direction="ltr">A2</text>`,220,120),
 r3:S(`<rect x="42" y="16" width="136" height="88" rx="12" fill="${W}" stroke="${L}" stroke-width="2"/>${ok(76,46,.95)}<rect x="104" y="36" width="58" height="8" rx="4" fill="${N}"/><rect x="104" y="51" width="42" height="7" rx="3.5" fill="${L}"/><rect x="58" y="78" width="104" height="13" rx="6.5" fill="${B}"/>`,220,120),
 r4:S(`<path d="M122 4 78 66h28l-8 50 46-64h-29z" fill="${W}"/>`,220,120),
 /* بطاقات كود قوة الإطفاء */
 nc:S(bricks(14,14,92,80,St,Gy,31,16)+ok(108,84,.9)), comb:S(`<rect x="18" y="16" width="70" height="80" rx="4" fill="#b9c6da" stroke="${Gy}" stroke-width="2"/><path d="M53 16v80M18 56h70" stroke="${Gy}" stroke-width="2"/>${flame(98,68,1.15)}`),
 lab:S(sheet(20,8,68,92,0,N)+`<circle cx="98" cy="64" r="24" fill="${N}"/><circle cx="98" cy="64" r="16" fill="none" stroke="${W}" stroke-width="3" stroke-dasharray="5 4"/><path d="M90 64l6 6 11-12" fill="none" stroke="${W}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M84 84l-5 22 19-9 19 9-5-22z" fill="${R}"/>`),
 hgt:S(`<rect x="14" y="58" width="38" height="44" fill="#b9c6da"/><rect x="70" y="10" width="46" height="92" fill="${N}"/>${[0,1].map(c=>[0,1].map(r=>`<rect x="${20+c*15}" y="${66+r*17}" width="10" height="10" fill="${W}"/>`).join('')).join('')}${[0,1,2].map(c=>[0,1,2,3].map(r=>`<rect x="${75+c*13}" y="${18+r*20}" width="9" height="11" fill="${B}"/>`).join('')).join('')}<path d="M4 46H132" stroke="${R}" stroke-width="4" stroke-dasharray="9 6"/><path d="M4 103H132" stroke="${Gy}" stroke-width="4"/>`),
 prj:S(`<rect x="64" y="6" width="58" height="98" fill="#b9c6da"/><rect x="74" y="16" width="38" height="24" fill="#5b7fb5"/><rect x="74" y="70" width="38" height="34" fill="#5b7fb5"/><rect x="12" y="48" width="112" height="14" rx="2" fill="#a9703a"/>${[24,38,52,66,80,94,108].map(x=>`<path d="M${x} 48v14" stroke="#855427" stroke-width="2.5"/>`).join('')}${no(28,55,.85)}`),
 gap:S(`<rect x="50" y="44" width="86" height="20" fill="${Gy}"/><path d="M58 44l-10 20M76 44l-10 20M94 44l-10 20M112 44l-10 20M130 44l-10 20" stroke="${W}" stroke-width="2" opacity=".5"/><rect x="8" y="4" width="13" height="102" fill="${N}"/><rect x="21" y="44" width="29" height="20" fill="${R}"/><path d="M27 44v20M35 44v20M43 44v20" stroke="${W}" stroke-width="2.5" opacity=".7"/>${flame(94,90,.55)}<path d="M34 100V74M28 80l6-7 6 7" fill="none" stroke="${Gy}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`),
 /* بطاقات IBC */
 ten:S([0,1,2,3].map(r=>[0,1,2,3,4].map(c=>`<rect x="${11+c*24}" y="${8+r*24}" width="21" height="21" rx="3" fill="${r===0&&c<2?R:B}"/>`).join('')).join('')),
 acp:S(`<path d="M10 78 96 78 130 50 44 50Z" fill="#cfd9e8"/><path d="M10 78H96V84H10Z" fill="${Gy}"/><path d="M96 78 130 50V56L96 84Z" fill="#6f7f9b"/><path d="M10 84H96V96H10Z" fill="#2b2f38"/><path d="M96 84 130 56V68L96 96Z" fill="#15181e"/><path d="M10 96H96V102H10Z" fill="${Gy}"/><path d="M96 96 130 68V74L96 102Z" fill="#6f7f9b"/><path d="M24 40V14M18 20l6-7 6 7" fill="none" stroke="${R}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`),
 foam:S(bricks(80,6,50,98,St,Gy,25,14)+`<rect x="38" y="6" width="42" height="98" fill="#f8e08e"/>${Array.from({length:28},(_,i)=>`<circle cx="${44+(i%4)*10+(Math.floor(i/4)%2?4:0)}" cy="${14+Math.floor(i/4)*14}" r="3" fill="#e2bd3c"/>`).join('')}<rect x="26" y="6" width="12" height="98" fill="${N}"/>`),
 awn:S(`<rect x="24" y="16" width="92" height="8" rx="2" fill="${N}"/><path d="M28 24h84l14 42H14z" fill="#c8323a"/><path d="M42 24 33 66h15L55 24zM70 24v42h15l-2-42zM97 24l10 42h13l-13-42z" fill="${W}" opacity=".8"/><path d="M14 66q8 14 16 0 8 14 16 0 8 14 16 0 8 14 16 0 8 14 16 0 8 14 16 0 8 14 16 0" fill="#c8323a"/><path d="M28 78v26M112 78v26" stroke="${Gy}" stroke-width="5"/>`),
 sgn:S(`<rect x="10" y="22" width="120" height="50" rx="9" fill="${N}"/><rect x="24" y="38" width="58" height="8" rx="4" fill="${W}"/><rect x="24" y="52" width="38" height="6" rx="3" fill="#7d9ad6"/><circle cx="108" cy="47" r="12" fill="${A}"/><path d="M36 72v26M104 72v26" stroke="${Gy}" stroke-width="5"/><path d="M20 14l-4-8M46 12V3M94 12V3M120 14l4-8" stroke="${A}" stroke-width="4" stroke-linecap="round"/>`),
 info:S(sheet(26,8,70,92,0,W)+`<circle cx="100" cy="76" r="24" fill="${A}"/><path d="M100 74v14" stroke="${W}" stroke-width="6" stroke-linecap="round"/><circle cx="100" cy="64" r="4" fill="${W}"/>`),
 /* مقاطع الألمنيوم */
 cs:S(`<path d="M20 78H190L250 38H80Z" fill="#dfe6f0"/><path d="M20 78H190V90H20Z" fill="${Gy}"/><path d="M190 78 250 38V50L190 90Z" fill="#6f7f9b"/>`,270,130),
 cc:S(`<path d="M20 60H190L250 20H80Z" fill="#dfe6f0"/><path d="M20 60H190V68H20Z" fill="${Gy}"/><path d="M190 60 250 20V28L190 68Z" fill="#6f7f9b"/><path d="M20 68H190V94H20Z" fill="#2b2f38"/><path d="M190 68 250 28V54L190 94Z" fill="#15181e"/><path d="M20 94H190V102H20Z" fill="${Gy}"/><path d="M190 94 250 54V62L190 102Z" fill="#6f7f9b"/>`,270,130),
 ch:S(`<path d="M20 50H190L250 10H80Z" fill="#dfe6f0"/><path d="M20 50H190V57H20Z" fill="${Gy}"/><path d="M190 50 250 10V17L190 57Z" fill="#6f7f9b"/><path d="M20 57H190V107H20Z" fill="${W}"/><path d="M190 57 250 17V67L190 107Z" fill="${B}"/>${[0,1].map(r=>Array.from({length:7},(_,i)=>{const x=32+i*24+(r?12:0),y=70+r*21;return x>182?'':`<path d="M${x-12} ${y-7}l12-7 12 7v14l-12 7-12-7z" fill="none" stroke="${Gy}" stroke-width="2.5"/>`;}).join('')).join('')}<path d="M20 107H190V114H20Z" fill="${Gy}"/><path d="M190 107 250 67V74L190 114Z" fill="#6f7f9b"/>`,270,130)
};
/* المباني الثلاثة: 17 بكسل لكل متر، وخطا 12.2 م و15 م على نفس المقياس */
const Hs=(()=>{ const g=322,m=17,col=c=>1456-242.7-c*485.3; let s=''; [[9,'#8fa6cc'],[13.5,'#3f5f9f'],[18,N]].forEach(([h,f],i)=>{ const H=h*m,x=col(i)-95,n=Math.round(h/3); s+=`<rect x="${x}" y="${g-H}" width="190" height="${H}" fill="${f}"/>`; for(let r=0;r<n;r++) for(let c=0;c<4;c++) s+=`<rect x="${x+16+c*42}" y="${g-H+14+r*(H/n)}" width="32" height="${H/n-24}" rx="2" fill="${W}" opacity=".85"/>`; });
 for(const [v,c] of [[15,R],[12.2,A]]) s+=`<path d="M0 ${g-v*m}H1456" stroke="${c}" stroke-width="4" stroke-dasharray="14 9"/>`; return S(s+`<path d="M0 ${g+2}H1456" stroke="${Gy}" stroke-width="5"/>`,1456,328); })();
/* الواجهة: نفس مواد المثال في البرنامج وبنفس أحكامه */
const FM=[['stone','حجر طبيعي','غير قابل للاشتعال، ولا يحتاج شهادات','ok','مطابق'],['acp','ألواح ACP','شهادة A2 من مختبر مسجل، وعليها ختمه','ok','مطابق'],['fabric','مظلات قماش','لها شهادة، وتلزم موافقة الإطفاء','app','يحتاج موافقة'],['alu','ألواح ألمنيوم','النوع غير محدد: مصمت أو مركّب','inc','ناقص'],['sign','لوحة إعلانية','بلا شهادة، وبلا نتيجة ASTM D635','inc','ناقص'],['wood','بروز خشبي','بروز إنشائي من مادة قابلة للاشتعال','vio','مخالف']];
const facade=`<svg viewBox="10 70 880 520" aria-hidden="true" focusable="false">${F.building(F.DAY)}${FM.map(([k,,,v],i)=>{const p=F.P[k],[x,y]=p.i||[p.x+p.w/2,p.y+p.h/2];return `<rect x="${p.x}" y="${p.y}" width="${p.w}" height="${p.h}" fill="none" stroke="${F.V[v]}" stroke-width="5" rx="4"/><circle cx="${x}" cy="${y}" r="27" fill="${F.V[v]}" stroke="#fff" stroke-width="4"/><text x="${x}" y="${y+9.5}" text-anchor="middle" font-family="Alexandria" font-weight="800" font-size="27" fill="#fff" direction="ltr">${i+1}</text>`;}).join('')}</svg>`;

const ph=(inner,cls='',i=3)=>`<div class="ph ${cls} rv" style="--i:${i}">${inner}</div>`;
const pim=(n,alt)=>ph(`<button type="button" data-zoom aria-label="تكبير الصورة"><img src="img/${n}.webp" alt="${alt}"></button>`);
const st=(i,d,h,c='')=>`<div class="stp rv ${c}" style="--k:${i}">${d}<p><span>${h}</span></p></div>`;
const lane=(cls,name,sub,items)=>`<div class="lane ${cls}"><div class="ln rv"><b>${name}</b><small>${sub}</small></div>${items.map((x,i)=>(i?`<div class="aw rv" style="--k:${i}">${AR()}</div>`:'')+st(i,D[x[0]],x[1],x[2])).join('')}</div>`;
const vs=(t,p,pt,d,dt,i)=>`<div class="vr rv" style="--i:${i}"><div class="vp">${D[p]}<p>${pt}</p></div><b>${t}</b><div class="vd">${D[d]}<p>${dt}</p></div></div>`;
const ic=(a)=>`<div class="ics">${a.map(([d,h,p,ref,c],i)=>`<div class="ic rv ${c||''}" style="--i:${i+2}">${D[d]}<div><h3>${h}</h3><p>${p}</p><small>${ref}</small></div></div>`).join('')}</div>`;
const VI={ok:F.icon('ok',0,0,1),app:F.icon('app',0,0,1),inc:F.icon('inc',0,0,1),vio:F.icon('vio',0,0,1)}, vi=v=>`<svg class="vi" viewBox="-28 -28 56 56" aria-hidden="true">${VI[v]}</svg>`;

const CLAD={
title:'نظام فحص التكسيات الخارجية — العرض التفاعلي', brand:'فحص التكسيات', logo:'../../assets/mark-navy.png', back:'../../#cladding', pptx:'../../pptx/cladding.pptx', pptxName:'فحص التكسيات الخارجية.pptx',
foot:'../../assets/kff-emblem.png',
art:['../../assets/mark-white.png'],
chapters:['اليدوي والبرنامج','الاشتراطات','البرنامج'],
slides:[
{by:['ملازم/ عمر الوهيب','هندسة مدنية'],ch:0,type:'cover',cls:'vcov',bg:['scan.mp4','img/scan.webp'],art:[],org:'قوة الإطفاء العام · قطاع الوقاية · ديسمبر 2026',title:'نظام فحص\nالتكسيات الخارجية',sub:'برنامج على الهاتف يفحص مواد الواجهة ببنود كودات قوة الإطفاء 2020 واشتراطات IBC 2021 المكمّلة',teamLabel:'إعداد',team:['ملازم **عبدالرزاق العبدالرزاق** هندسة كهربائية']},

{ch:0,k:'المقارنة',t:'الفرق بين الفحص اليدوي والبرنامج',type:'html',html:`<div class="vs"><div class="vh rv" style="--i:2"><span>الفحص اليدوي</span><i></i><span>الفحص بالبرنامج</span></div>
${vs('المرجع','books','البحث في ستة كتب، 1,790 صفحة','code','البند ونصه ورقم صفحته مع كل حكم',3)}
${vs('المواد','mats','البحث عن تصنيف كل مادة على حدة','lib','مكتبة جاهزة من 38 مادة مصنّفة',5)}
${vs('الحكم','man','يعتمد على خبرة المفتش','rule','قواعد ثابتة: نفس المدخلات تعطي نفس الحكم',7)}
${vs('المطلوب','write','كتابة نواقص المقاول يدويًا','list','قائمة جاهزة بالمطلوب من المقاول',9)}</div>`},

{ch:0,k:'مثال',t:'هل تُقبل ألواح الألمنيوم المركّبة؟',type:'html',html:`<div class="lanes">
${lane('lp','يدوي','بحث في الكتب',[['l1','تحديد الكتاب المناسب'],['l2','البحث عن البند'],['l3','مطابقة الشهادة بالبند'],['l4','مادة أخرى؟ إعادة البحث','bad']])}
${lane('ld','البرنامج','على الهاتف',[['r1','اختيار المادة'],['r2','إدخال درجة الشهادة'],['r3','ظهور الحكم ورقم البند'],['r4','حكم فوري','ok']])}</div>`},

{ch:1,k:'كودات قوة الإطفاء 2020',t:'اشتراطات التكسيات الخارجية',type:'html',html:ic([
 ['nc','غير قابلة للاشتعال','مسموحة ولا تحتاج شهادات، مثل الحجر والخرسانة والطابوق والزجاج والمعدن المصمت.','الكتاب 01 · ثاني عشر'],
 ['comb','قابلة للاشتعال','تحتاج موافقة قوة الإطفاء، وشهادة EN 13501-1 بدرجة A1 أو A2.','الكتاب 01 · ثاني عشر، والكتاب 05 · 1/2'],
 ['lab','المختبر والختم','الشهادة من مختبر مسجل لدى قوة الإطفاء، وختمه ظاهر على الألواح.','الكتاب 05 · 1/1/2 و1/4/3'],
 ['hgt','الارتفاع','حتى 15 م يكفي فحص المنتج، وفوق 15 م يلزم فحص النظام كاملًا.','الكتاب 05 · 1/4'],
 ['prj','البروزات','لا يُسمح ببروز إنشائي من مادة قابلة للاشتعال.','الكتاب 01 · ص 42'],
 ['gap','سد الفراغات','يُسد الفراغ بين بلاطة كل دور والتكسية بنظام مختبر.','الكتاب 05 · ص 313']])},

{ch:1,k:'الارتفاع',t:'ارتفاع المبنى يحدد نوع الاختبار',type:'html',html:`<div class="hg"><div class="hgd rv" style="--i:2">${Hs}<b class="h15">15 م</b><b class="h12">12.2 م</b></div>
<div class="hgc">${[['حتى 12.2 م','يكفي اختبار كل منتج بشكل منفرد.','الكتاب 05 · 1/4/1'],['من 12.2 إلى 15 م','الكود الكويتي يكتفي باختبار المنتج، وتضيف IBC اختبار النظام لألواح ACP.','IBC 1406'],['أعلى من 15 م','يلزم نجاح النظام كاملًا في اختبار مثل BS 8414 أو NFPA 285.','الكتاب 05 · 1/4/2']].map(([h,p,r],i)=>`<div class="hc3 rv" style="--i:${i*2+4}"><h3>${h}</h3><p>${p}</p><small>${r}</small></div>`).join('')}</div></div>`},

{ch:1,k:'IBC 2021 · مكمّل للكود الكويتي',t:'اشتراطات إضافية من IBC',type:'html',html:ic([
 ['ten','حد الـ 10%','لا تتجاوز التكسيات القابلة للاشتعال 10% من مساحة الجدار، عند مسافة فصل للحريق 1.52 م أو أقل.','IBC 1405.1.1'],
 ['acp','ألواح ACP','فوق 12.2 م يلزم اختبار النظام NFPA 285.','IBC 1406'],
 ['foam','العوازل الرغوية','عوازل PU وPIR وEPS يلزمها NFPA 285 في أي ارتفاع.','IBC 2603.5'],
 ['awn','المظلات القماشية','القماش يجتاز NFPA 701، والإطار غير قابل للاشتعال.','IBC 3105'],
 ['sgn','اللوحات الإعلانية','البلاستيك يجتاز ASTM D635، ولا يزيد الوجه الواحد على 18.6 م².','IBC H107'],
 ['info','ملاحظة','اشتراطات IBC غير ملزمة في الكويت إلا إذا اعتمدتها قوة الإطفاء.','قرار الإدارة','solid']])},

{ch:2,k:'الفكرة',t:'واجهة واحدة، ولكل مادة حكمها',type:'html',html:`<div class="fac"><div class="fd rv" style="--i:2">${facade}</div><ol class="fl">${FM.map(([,n,d,v,s],i)=>`<li class="rv v-${v}" style="--i:${i*2+4}"><span class="no">${i+1}</span><div><h3>${n}</h3><p>${d}</p></div><em>${s}</em></li>`).join('')}</ol></div>`,src:'مبنى توضيحي، والأحكام ناتجة من البرنامج نفسه'},

{ch:2,k:'الخطوات',t:'الفحص بثلاث خطوات من الهاتف',type:'html',html:`<div class="p3">${[['step1','بيانات المبنى','الارتفاع والأدوار والارتداد'],['step2','المواد والشهادات','حكم فوري لكل مادة'],['step3','النتيجة','الحكم والمطلوب من المقاول']].map(([n,h,d],i)=>(i?`<div class="aw rv" style="--i:${i*4+2}">${AR()}</div>`:'')+`<figure class="rv" style="--i:${i*4+3}"><div class="ph sm"><button type="button" data-zoom aria-label="تكبير الصورة"><img src="img/${n}.webp" alt="${h}"></button></div><figcaption><span class="no">${i+1}</span><div><h3>${h}</h3><p>${d}</p></div></figcaption></figure>`).join('')}</div>`},

{ch:2,cls:'phs',k:'البرنامج',t:'جرّب البرنامج من داخل العرض',lead:'يعمل على الهاتف، وقواعده وبنوده محفوظة داخله',type:'html',html:ph(`<div class="scr"><iframe src="app/" title="نموذج فحص التكسيات" loading="eager"></iframe></div>`)+`<div class="pts">${[['ابدأ بالمثال','مبنى تجاري فيه ست مواد، والحكم ظاهر لكل مادة.'],['غيّر أي معلومة','مثل درجة الشهادة أو المختبر، ويتغير الحكم مباشرة.'],['أو أنشئ فحصًا جديدًا','بيانات المبنى، ثم المواد، ثم النتيجة.']].map(([h,d],i)=>`<div class="card rv" style="--i:${i*2+5}"><span class="no">${i+1}</span><div><h3>${h}</h3><p>${d}</p></div></div>`).join('')}</div>`,src:'نموذج توضيحي لا يحفظ أي بيانات، اضغط عليه للتجربة'},

{ch:2,cls:'phs',k:'النتيجة',t:'حكم واضح، والمطلوب من المقاول جاهز',type:'html',html:pim('need','قائمة المطلوب من المقاول في البرنامج')+`<div class="vds">${[['ok','مطابق','مادة غير قابلة للاشتعال، أو شهادة A1 أو A2 من مختبر مسجل وعليها ختمه.'],['app','يحتاج موافقة','مادة قابلة للاشتعال معها شهادة.'],['inc','ناقص','شهادة أو ختم أو معلومة غير مكتملة.'],['vio','مخالف','مختبر غير مسجل، أو بروز قابل للاشتعال، أو تجاوز حد الـ 10%.']].map(([v,h,d],i)=>`<div class="vd1 v-${v} rv" style="--i:${i*2+4}">${vi(v)}<div><h3>${h}</h3><p>${d}</p></div></div>`).join('')}</div>`,note:'حكم المبنى هو أشد حكم بين مواده، والتقرير يُنسخ كنص'},

{ch:2,cls:'phs',k:'المرجعية',t:'مع كل حكم رقم البند ونصه',lead:'الضغط على أي بند يفتح نصه ورقم صفحته في الكتاب',type:'html',html:pim('clause','نص البند داخل البرنامج')+`<div class="nums">${[['24','بندًا','من كودات قوة الإطفاء 2020'],['14','بندًا','مكمّلًا من IBC 2021، ومعلّمًا بكلمة IBC'],['38','مادة','مصنّفة في مكتبة المواد']].map(([n,u,d],i)=>`<div class="rv" style="--i:${i*2+4}"><b data-count="${n}">${n}</b><h3>${u}</h3><p>${d}</p></div>`).join('')}</div>`,note:'القواعد ثابتة داخل البرنامج: نفس المدخلات تعطي نفس الحكم',noteCls:'soft'},

{ch:2,cls:'phs',k:'في الموقع بدون شهادات',t:'التعرف على نوع الألمنيوم',lead:'من حافة اللوح ولون القلب والسماكة وصوت الطرق',type:'html',html:pim('alu','التعرف على الألمنيوم داخل البرنامج')+`<div class="als">${[['cs','مصمت','طبقة واحدة، وصوت الطرق رنين معدني.','غير قابل للاشتعال','ok'],['cc','مركّب ACP','طبقتان بينهما قلب، والقلب الغامق غالبًا PE قابل للاشتعال.','يحتاج شهادة','inc'],['ch','خلايا سداسية','وجهان بينهما خلايا ألمنيوم، والسماكة أكبر.','يحتاج شهادة','inc']].map(([d,h,p,e,v],i)=>`<div class="al v-${v} rv" style="--i:${i*2+4}">${D[d]}<h3>${h}</h3><p>${p}</p><em>${e}</em></div>`).join('')}</div>`,note:'إلى أن يُحسم النوع يُعامل كقابل للاشتعال، وتُطلب الشهادات',noteCls:'warn'},

{ch:2,type:'end',title:'فحص موحّد لكل واجهة، وحكم مبني على الكود',sub:'بيانات المبنى، ثم المواد والشهادات، ثم الحكم والمطلوب من المقاول',org:'النتيجة'}
]};
DECK(CLAD);
/* اسم مقدّم كل شريحة وتخصصه أعلى اليسار: الحقل by على أول شريحة لكل مقدّم، ويستمر حتى المقدّم التالي (طلب عبدالرزاق 25 ديسمبر) */
{ let by=null; document.querySelectorAll('.sc').forEach((el,i)=>{ by=CLAD.slides[i].by||by;
  if(by){ const b=document.createElement('div'); b.className='by'; ['b','small'].forEach((t,k)=>{ const x=document.createElement(t); x.textContent=by[k]; b.append(x); }); el.prepend(b); } }); }

/* فيديو الخلفية يعمل والشريحة معروضة فقط، ونموذج البرنامج يبدأ عند فتح شريحته */
const els=[...document.querySelectorAll('.sc')];
els.forEach((el,i)=>{ const s=CLAD.slides[i]; if(s.cls) el.classList.add(s.cls); if(!s.bg) return;
  const b=document.createElement('div'); b.className='vbg'; b.innerHTML=`<video muted loop playsinline preload="metadata" poster="${s.bg[1]}" src="${s.bg[0]}" aria-hidden="true" tabindex="-1"></video><i class="sh1"></i><i class="sh2"></i>`; el.prepend(b); });
const sync=el=>{ const on=el.classList.contains('on'); el.querySelectorAll('.vbg video').forEach(v=>{ v.muted=true; on?v.play().catch(()=>{}):v.pause(); });
  const f=el.querySelector('.scr iframe'); if(f&&on){ const go=()=>{ try{ f.contentWindow.demo&&f.contentWindow.demo(); }catch(_){} }; f.contentDocument&&f.contentDocument.readyState==='complete'&&f.contentWindow.demo?go():f.addEventListener('load',go,{once:true}); } };
els.forEach(el=>{ let was=el.classList.contains('on'); if(was) sync(el); new MutationObserver(()=>{ const on=el.classList.contains('on'); if(on!==was){ was=on; sync(el); } }).observe(el,{attributes:true,attributeFilter:['class']}); });
})();
