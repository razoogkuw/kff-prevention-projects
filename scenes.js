/* مشاهد توضيحية لكل مشروع أساسي — SVG بسيط بلون المشروع */
(function(){
const N="#12235A", G="#E3E8F0", M="#C3CCDB";
const S={};

S.identity=(A,T)=>`<svg viewBox="0 0 400 260" class="sc sc-id" aria-hidden="true" focusable="false">
<rect width="400" height="260" fill="${T}"/>
<circle cx="200" cy="134" r="112" fill="#fff" opacity=".55"/>
<g class="ph">
 <rect x="138" y="16" width="124" height="236" rx="20" fill="#fff" stroke="${N}" stroke-width="3"/>
 <rect x="182" y="24" width="36" height="6" rx="3" fill="${N}"/>
 <circle cx="238" cy="56" r="16" fill="#fff" stroke="${A}" stroke-width="2.5"/>
 <circle cx="238" cy="56" r="12.5" fill="${N}"/>
 <image href="assets/mark-white.png" x="229.5" y="49" width="17" height="14"/>
 ${[0,1,2].map(i=>`<rect x="${150+i*23}" y="46" width="17" height="7" rx="3.5" fill="${N}"/><rect x="${152+i*23}" y="57" width="13" height="4" rx="2" fill="${M}"/>`).join("")}
 ${[N,A,G,A,G,N,G,N,A].map((c,i)=>`<rect class="tl" style="--d:${i}" x="${150+(i%3)*35}" y="${76+Math.floor(i/3)*35}" width="31" height="31" rx="6" fill="${c}"/>`).join("")}
 <line x1="146" y1="200" x2="254" y2="200" stroke="${G}" stroke-width="2"/>
 ${[166,190,214,238].map((x,i)=>`<circle cx="${x}" cy="222" r="4.5" fill="${i===3?A:M}"/>`).join("")}
</g>
<g class="bub b1"><rect x="272" y="70" width="100" height="42" rx="12" fill="#fff" stroke="${G}" stroke-width="1.6"/><circle cx="355" cy="91" r="10" fill="${A}"/><path d="M355 97l-5.6-5.4a3.4 3.4 0 0 1 5.6-4.3a3.4 3.4 0 0 1 5.6 4.3z" fill="#fff"/><rect x="284" y="85" width="56" height="6" rx="3" fill="${N}"/><rect x="300" y="96" width="40" height="5" rx="2.5" fill="${M}"/></g>
<g class="bub b2"><rect x="28" y="150" width="100" height="42" rx="12" fill="#fff" stroke="${G}" stroke-width="1.6"/><circle cx="111" cy="171" r="10" fill="${N}"/><path d="M106 171h10M111 166v10" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/><rect x="40" y="165" width="56" height="6" rx="3" fill="${N}"/><rect x="56" y="176" width="40" height="5" rx="2.5" fill="${M}"/></g>
</svg>`;

S.ikhtabar=(A,T)=>`<svg viewBox="0 0 400 260" class="sc sc-ik" aria-hidden="true" focusable="false">
<rect width="400" height="260" fill="${T}"/>
<g class="papers"><rect x="96" y="24" width="168" height="218" rx="14" fill="#fff" stroke="${G}" stroke-width="2" transform="rotate(-7 180 133)"/><rect x="96" y="24" width="168" height="218" rx="14" fill="#fff" stroke="${G}" stroke-width="2" transform="rotate(-3.5 180 133)"/></g>
<g class="sheet">
 <rect x="96" y="20" width="168" height="222" rx="14" fill="#fff" stroke="#D5DCE7" stroke-width="2"/>
 <rect x="218" y="34" width="32" height="28" rx="8" fill="${N}"/>
 <path d="M226 48l5 5 9-10" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
 <rect x="128" y="38" width="80" height="8" rx="4" fill="${N}"/>
 <rect x="156" y="52" width="52" height="5" rx="2.5" fill="${M}"/>
 ${[0,1,2,3].map(i=>{const y=84+i*40;return `<rect x="112" y="${y}" width="98" height="6" rx="3" fill="${N}" opacity=".85"/><rect x="146" y="${y+13}" width="64" height="5" rx="2.5" fill="${M}"/><circle cx="238" cy="${y+8}" r="11" fill="${T}" stroke="${A}" stroke-width="2"/><path class="ck" style="--d:${i}" pathLength="1" d="M232.5 ${y+8.5}l4 4 8-9" stroke="${A}" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`}).join("")}
</g>
<g class="ring" transform="translate(326 132)">
 <circle r="42" fill="#fff" stroke="${G}" stroke-width="9"/>
 <circle class="arc" r="42" fill="none" stroke="${A}" stroke-width="9" stroke-linecap="round" transform="rotate(-90)" pathLength="1"/>
 <text y="-2" text-anchor="middle" class="rt" fill="${N}">فورية</text>
 <text y="17" text-anchor="middle" class="rs" fill="#55617F">النتيجة</text>
</g>
</svg>`;

S.balagh=(A,T)=>`<svg viewBox="0 0 400 260" class="sc sc-bl" aria-hidden="true" focusable="false">
<defs><clipPath id="bl-map"><rect x="140" y="58" width="120" height="186" rx="12"/></clipPath></defs>
<rect width="400" height="260" fill="${T}"/>
<rect x="130" y="14" width="140" height="240" rx="22" fill="#fff" stroke="${N}" stroke-width="3"/>
<rect x="196" y="40" width="54" height="7" rx="3.5" fill="${N}"/>
<rect x="210" y="51" width="40" height="4" rx="2" fill="${M}"/>
<circle cx="156" cy="46" r="8" fill="${G}"/>
<g clip-path="url(#bl-map)">
 <rect x="140" y="58" width="120" height="186" fill="#EEF1F6"/>
 <rect x="146" y="66" width="48" height="60" rx="4" fill="#E2E7EF"/><rect x="214" y="66" width="40" height="70" rx="4" fill="#E2E7EF"/>
 <rect x="146" y="166" width="50" height="70" rx="4" fill="#E2E7EF"/><rect x="214" y="168" width="40" height="66" rx="4" fill="#E2E7EF"/>
 <path d="M140 150H260M204 58V244" stroke="#fff" stroke-width="12"/>
 <circle class="fence" cx="204" cy="150" r="40" fill="${A}" fill-opacity=".09" stroke="${A}" stroke-width="2" stroke-dasharray="5 5"/>
 <circle class="pul" cx="204" cy="150" r="12" fill="none" stroke="${A}" stroke-width="2"/>
 <circle cx="204" cy="150" r="5" fill="${N}" opacity=".25"/>
</g>
<g class="pin"><path d="M204 150c-11-13-17-21-17-29a17 17 0 0 1 34 0c0 8-6 16-17 29z" fill="#D9272E"/><circle cx="204" cy="121" r="6.5" fill="#fff"/></g>
<g class="nt">
 <rect x="90" y="66" width="208" height="48" rx="13" fill="${N}" opacity=".07" transform="translate(0 4)"/>
 <rect x="90" y="66" width="208" height="48" rx="13" fill="#fff" stroke="${G}" stroke-width="1.6"/>
 <rect x="262" y="78" width="24" height="24" rx="7" fill="${N}"/>
 <path d="M268 90l4 4 8-9" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
 <text x="252" y="87" direction="rtl" text-anchor="start" class="t1" fill="${N}">إخطار جديد</text>
 <text x="252" y="104" direction="rtl" text-anchor="start" class="t2" fill="${A}">أُرسل عبر «سهل»</text>
</g>
</svg>`;

S.lift=(A,T)=>`<svg viewBox="0 0 400 260" class="sc sc-lf" aria-hidden="true" focusable="false">
<defs>
 <clipPath id="lf-cab"><rect x="134" y="66" width="132" height="184"/></clipPath>
 <linearGradient id="lf-in" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF8E8"/><stop offset="1" stop-color="#EEF2F8"/></linearGradient>
 <linearGradient id="lf-dr" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#C9D3E1"/><stop offset=".5" stop-color="#DEE5EF"/><stop offset="1" stop-color="#C3CEDD"/></linearGradient>
</defs>
<rect width="400" height="260" fill="${T}"/>
<rect x="96" y="12" width="208" height="244" rx="8" fill="#fff" stroke="#D5DCE7" stroke-width="2"/>
<rect x="170" y="24" width="60" height="26" rx="7" fill="${N}"/>
<path class="ar" d="M184 42l6-8 6 8z" fill="#fff"/>
${[1,2,3,4,5].map(n=>`<text class="fl f${n}" style="--d:${n-1}" x="214" y="43" text-anchor="middle" fill="#fff">${n}</text>`).join("")}
<rect x="128" y="60" width="144" height="196" rx="3" fill="#B9C4D4"/>
<g clip-path="url(#lf-cab)">
 <rect x="134" y="66" width="132" height="184" fill="url(#lf-in)"/>
 <line x1="142" y1="172" x2="258" y2="172" stroke="${M}" stroke-width="4" stroke-linecap="round"/>
 <g transform="translate(222 104)"><rect width="30" height="30" rx="4" fill="#fff" stroke="${N}" stroke-width="2"/><rect x="5" y="5" width="8" height="8" fill="${N}"/><rect x="17" y="5" width="8" height="8" fill="${N}"/><rect x="5" y="17" width="8" height="8" fill="${N}"/><rect x="18" y="18" width="3" height="3" fill="${N}"/><rect x="22" y="22" width="3" height="3" fill="${N}"/></g>
 <rect class="dl" x="134" y="66" width="66" height="184" fill="url(#lf-dr)" stroke="#9FAEC4" stroke-width="1.5"/>
 <rect class="dr" x="200" y="66" width="66" height="184" fill="url(#lf-dr)" stroke="#9FAEC4" stroke-width="1.5"/>
</g>
<rect x="284" y="128" width="12" height="38" rx="5" fill="${G}"/>
<circle class="cb" cx="290" cy="139" r="3.8" fill="${A}"/>
<circle cx="290" cy="155" r="3.8" fill="${M}"/>
</svg>`;


S.qbank=(A,T)=>`<svg viewBox="0 0 400 260" class="sc sc-g" aria-hidden="true" focusable="false">
<rect width="400" height="260" fill="${T}"/>
<rect x="118" y="34" width="176" height="200" rx="14" fill="#fff" stroke="${G}" stroke-width="2" transform="rotate(6 206 134)"/>
<g class="hv"><rect x="112" y="28" width="176" height="204" rx="14" fill="#fff" stroke="#D5DCE7" stroke-width="2"/>
<rect x="164" y="46" width="70" height="8" rx="4" fill="${N}"/><rect x="188" y="60" width="46" height="5" rx="2.5" fill="${M}"/>
<circle cx="262" cy="54" r="14" fill="${A}"/><text x="262" y="60" text-anchor="middle" fill="#fff" style="font-size:17px">؟</text>
${[0,1,2,3].map(i=>{const y=86+i*34,on=i===1;return `<g class="pop" style="--d:${i}"><rect x="126" y="${y}" width="148" height="26" rx="8" fill="${on?T:"#fff"}" stroke="${on?A:G}" stroke-width="${on?2:1.5}"/><circle cx="258" cy="${y+13}" r="7" fill="${on?A:"#fff"}" stroke="${on?A:M}" stroke-width="1.8"/>${on?`<path d="M254.5 ${y+13.5}l2.6 2.6 4.6-5.4" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`:""}<rect x="${on?170:182}" y="${y+10}" width="${on?72:60}" height="6" rx="3" fill="${on?N:M}"/></g>`}).join("")}</g>
<g class="pop" style="--d:6"><rect x="34" y="170" width="92" height="50" rx="13" fill="#fff" stroke="${G}" stroke-width="1.6"/><text x="80" y="193" text-anchor="middle" fill="${A}" style="font-size:18px">1,880</text><text x="80" y="210" text-anchor="middle" fill="#55617F" class="sm">سؤالاً</text></g>
</svg>`;

S.codes=(A,T)=>`<svg viewBox="0 0 400 260" class="sc sc-g" aria-hidden="true" focusable="false">
<rect width="400" height="260" fill="${T}"/>
<g class="hv"><path d="M70 62q64-14 130 6q66-20 130-6v150q-64-14-130 6q-66-20-130-6z" fill="#fff" stroke="#D5DCE7" stroke-width="2" stroke-linejoin="round"/>
<line x1="200" y1="68" x2="200" y2="218" stroke="${G}" stroke-width="2"/>
${[0,1,2,3,4].map(i=>`<rect x="222" y="${84+i*22}" width="${i%2?70:88}" height="6" rx="3" fill="${i?M:N}"/>`).join("")}
${[0,1].map(i=>`<rect x="90" y="${84+i*22}" width="${i?64:88}" height="6" rx="3" fill="${i?M:N}"/>`).join("")}
<g class="pop" style="--d:3"><rect x="86" y="130" width="98" height="64" rx="8" fill="${T}" stroke="${A}" stroke-width="2" stroke-dasharray="6 5"/><rect x="100" y="146" width="70" height="6" rx="3" fill="${A}"/><rect x="118" y="160" width="52" height="5" rx="2.5" fill="${A}" opacity=".5"/><rect x="108" y="173" width="62" height="5" rx="2.5" fill="${A}" opacity=".5"/></g>
<g class="pop" style="--d:5"><circle cx="86" cy="130" r="14" fill="${A}"/><path d="M80 130h12M86 124v12" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g></g>
<g class="pop" style="--d:1"><rect x="40" y="26" width="64" height="26" rx="13" fill="#fff" stroke="${G}" stroke-width="1.6"/><text x="72" y="44" text-anchor="middle" fill="${N}" class="en">NFPA</text></g>
<g class="pop" style="--d:2"><rect x="112" y="18" width="50" height="26" rx="13" fill="#fff" stroke="${G}" stroke-width="1.6"/><text x="137" y="36" text-anchor="middle" fill="${N}" class="en">IBC</text></g>
</svg>`;

S.cladding=(A,T)=>`<svg viewBox="0 0 400 260" class="sc sc-g" aria-hidden="true" focusable="false">
<rect width="400" height="260" fill="${T}"/>
<rect x="60" y="236" width="280" height="4" rx="2" fill="${M}"/>
<g class="hv"><rect x="128" y="26" width="144" height="212" rx="6" fill="#fff" stroke="#D5DCE7" stroke-width="2"/>
${Array.from({length:24},(_,i)=>{const c=i%4,r=Math.floor(i/4),hot=[5,10,19].includes(i);return `<rect class="pop" style="--d:${r}" x="${138+c*32}" y="${36+r*31}" width="28" height="26" rx="3" fill="${hot?A:(i%3?G:"#EEF1F6")}"/>`}).join("")}
<rect x="184" y="212" width="32" height="26" fill="${N}"/></g>
<g class="pop" style="--d:8"><circle cx="216" cy="111" r="26" fill="none" stroke="${N}" stroke-width="4"/><line x1="235" y1="130" x2="252" y2="147" stroke="${N}" stroke-width="6" stroke-linecap="round"/></g>
<g class="pop" style="--d:10"><rect x="28" y="96" width="88" height="40" rx="12" fill="#fff" stroke="${G}" stroke-width="1.6"/><circle cx="98" cy="116" r="9" fill="#12805C"/><path d="M93.5 116.5l3 3 5.5-6.5" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><text x="82" y="121" direction="rtl" text-anchor="start" fill="${N}" class="sm b">مطابق</text></g>
</svg>`;

S.archive=(A,T)=>`<svg viewBox="0 0 400 260" class="sc sc-g" aria-hidden="true" focusable="false">
<rect width="400" height="260" fill="${T}"/>
<g class="hv"><path d="M96 96h74l14 16h120a10 10 0 0 1 10 10v102a10 10 0 0 1-10 10H96a10 10 0 0 1-10-10V106a10 10 0 0 1 10-10z" fill="${A}"/>
${[0,1,2].map(i=>`<g class="pop" style="--d:${i+1}"><rect x="${112+i*58}" y="${78+i*6}" width="56" height="78" rx="6" fill="#fff" stroke="${G}" stroke-width="1.6"/><rect x="${122+i*58}" y="${92+i*6}" width="36" height="5" rx="2.5" fill="${N}"/><rect x="${122+i*58}" y="${104+i*6}" width="28" height="4" rx="2" fill="${M}"/><rect x="${122+i*58}" y="${114+i*6}" width="32" height="4" rx="2" fill="${M}"/></g>`).join("")}
<path d="M86 150a10 10 0 0 1 10-10h208a10 10 0 0 1 10 10v74a10 10 0 0 1-10 10H96a10 10 0 0 1-10-10z" fill="${A}"/><path d="M86 150a10 10 0 0 1 10-10h208a10 10 0 0 1 10 10v74a10 10 0 0 1-10 10H96a10 10 0 0 1-10-10z" fill="#fff" opacity=".22"/>
<rect x="170" y="178" width="60" height="18" rx="5" fill="#fff"/><rect x="180" y="185" width="40" height="4" rx="2" fill="${A}"/></g>
<g class="pop" style="--d:5"><rect x="92" y="22" width="216" height="40" rx="20" fill="#fff" stroke="${G}" stroke-width="1.6"/><circle cx="284" cy="41" r="7" fill="none" stroke="${N}" stroke-width="2.6"/><line x1="279" y1="46" x2="274" y2="51" stroke="${N}" stroke-width="2.6" stroke-linecap="round"/><text x="184" y="47" text-anchor="middle" fill="${N}" class="en" direction="ltr">050-03-06-01-26</text></g>
</svg>`;

S.humat=(A,T)=>`<svg viewBox="0 0 400 260" class="sc sc-g" aria-hidden="true" focusable="false">
<rect width="400" height="260" fill="${T}"/>
<circle cx="200" cy="132" r="104" fill="#fff" opacity=".55"/>
<g class="hv"><path d="M200 38l72 24v62c0 46-30 78-72 98c-42-20-72-52-72-98V62z" fill="${N}"/>
<path d="M200 54l58 19v51c0 38-24 64-58 81c-34-17-58-43-58-81V73z" fill="none" stroke="${A}" stroke-width="3"/>
<path class="pop" style="--d:3" d="M200 86l11.5 23.4 25.8 3.7-18.7 18.2 4.4 25.7L200 144.9 176.9 157l4.4-25.7-18.7-18.2 25.8-3.7z" fill="#fff"/></g>
${[[92,70,9],[316,88,7],[84,180,6],[322,186,10]].map(([x,y,r],i)=>`<path class="pop tw" style="--d:${i+5}" d="M${x} ${y-r}l${r*.3} ${r*.7} ${r*.7} ${r*.3}-${r*.7} ${r*.3}-${r*.3} ${r*.7}-${r*.3}-${r*.7}-${r*.7}-${r*.3} ${r*.7}-${r*.3}z" fill="${A}"/>`).join("")}
</svg>`;

S.muejam=(A,T)=>`<svg viewBox="0 0 400 260" class="sc sc-g" aria-hidden="true" focusable="false">
<rect width="400" height="260" fill="${T}"/>
<g class="pop" style="--d:1"><path d="M196 36h132a14 14 0 0 1 14 14v40a14 14 0 0 1-14 14h-8l10 16-26-16H196a14 14 0 0 1-14-14V50a14 14 0 0 1 14-14z" fill="${N}"/><rect x="236" y="56" width="86" height="7" rx="3.5" fill="#fff"/><rect x="262" y="72" width="60" height="6" rx="3" fill="#fff" opacity=".55"/><text x="208" y="78" text-anchor="middle" fill="#fff" style="font-size:22px">؟</text></g>
<g class="hv"><g class="pop" style="--d:5"><path d="M70 122h170a14 14 0 0 1 14 14v72a14 14 0 0 1-14 14H104l-26 16 10-16H70a14 14 0 0 1-14-14v-72a14 14 0 0 1 14-14z" fill="#fff" stroke="${G}" stroke-width="1.8"/>
<rect x="198" y="138" width="40" height="46" rx="6" fill="${A}"/><path d="M206 150h24M206 160h24M206 170h16" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
<rect x="96" y="142" width="88" height="7" rx="3.5" fill="${N}"/><rect x="112" y="158" width="72" height="6" rx="3" fill="${M}"/><rect x="104" y="172" width="80" height="6" rx="3" fill="${M}"/>
<rect x="150" y="194" width="88" height="18" rx="9" fill="${T}"/><rect x="162" y="200" width="64" height="6" rx="3" fill="${A}"/></g></g>
<g class="dots">${[0,1,2].map(i=>`<circle style="--d:${i}" cx="${300+i*16}" cy="170" r="5" fill="${A}"/>`).join("")}</g>
</svg>`;

S.lithium=(A,T)=>`<svg viewBox="0 0 400 260" class="sc sc-g" aria-hidden="true" focusable="false">
<rect width="400" height="260" fill="${T}"/>
<rect x="60" y="236" width="280" height="4" rx="2" fill="${M}"/>
<g class="hv"><rect x="88" y="28" width="224" height="206" rx="10" fill="#fff" stroke="${N}" stroke-width="9"/>
<path d="M182 33h36v4a18 11 0 0 1-36 0z" fill="${N}"/><circle cx="200" cy="40" r="2.6" fill="#fff"/>
${[0,1].map(i=>`<path class="tw" style="--d:${i}" d="M${186-i*9} ${57+i*8}q${14+i*9} ${10+i*3} ${28+i*18} 0" fill="none" stroke="${A}" stroke-width="3" stroke-linecap="round" opacity="${i?.45:.9}"/>`).join("")}
<rect x="104" y="148" width="192" height="5" rx="2.5" fill="${N}"/><rect x="104" y="219" width="192" height="5" rx="2.5" fill="${N}"/>
${Array.from({length:8},(_,i)=>{const c=i%4,r=Math.floor(i/4),x=112+c*46,y=87+r*71,hot=i===5;return `<g class="pop" style="--d:${c+r*2}"><rect x="${x+12}" y="${y}" width="14" height="9" rx="2.5" fill="${hot?"#D9272E":A}"/><rect x="${x}" y="${y+5}" width="38" height="56" rx="7" fill="${hot?"#D9272E":"#fff"}" stroke="${hot?"#D9272E":A}" stroke-width="2.4"/>${hot?`<path d="M${x+20} ${y+15}c2 8 11 11 11 22a12 12 0 0 1-24 0c0-6 3-9 5-13 1 4 3 5 5 5 2-5 1-9 3-14z" fill="#fff"/>`:[0,1,2].map(k=>`<rect x="${x+7}" y="${y+14+k*14}" width="24" height="10" rx="3" fill="${A}" opacity="${k?.85-.1*(2-k):.3}"/>`).join("")}</g>`}).join("")}</g>
<g class="pop" style="--d:8"><rect x="8" y="104" width="96" height="52" rx="13" fill="#fff" stroke="${G}" stroke-width="1.6"/><text x="56" y="128" text-anchor="middle" fill="${A}" style="font-size:18px">ساعتان</text><text x="56" y="146" text-anchor="middle" fill="#55617F" class="sm">مقاومة الحريق</text></g>
</svg>`;

let uid=0;
window.SCENE=(p)=>{if(!p.theme||!S[p.theme.scene])return "";const n=++uid;return S[p.theme.scene](p.theme.acc,p.theme.tint).replace(/(bl-map|lf-cab|lf-in|lf-dr)/g,"$1-"+n)};
})();
