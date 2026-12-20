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
 <circle cx="242" cy="54" r="13" fill="${N}"/>
 <circle cx="242" cy="49" r="3.2" fill="#fff"/>
 <path d="M235 54l6 6 8-9" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
 <rect x="160" y="46" width="66" height="6" rx="3" fill="${N}"/>
 <rect x="186" y="57" width="40" height="5" rx="2.5" fill="${M}"/>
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
 <text x="252" y="86" text-anchor="end" class="t1" fill="${N}">إخطار جديد</text>
 <text x="252" y="103" text-anchor="end" class="t2" fill="${A}">أُرسل عبر «سهل»</text>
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

let uid=0;
window.SCENE=(p)=>{if(!p.theme||!S[p.theme.scene])return "";const n=++uid;return S[p.theme.scene](p.theme.acc,p.theme.tint).replace(/(bl-map|lf-cab|lf-in|lf-dr)/g,"$1-"+n)};
})();
