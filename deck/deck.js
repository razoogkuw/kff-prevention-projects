/* محرك العروض التفاعلية — يُبنى العرض من بيانات: DECK({title, brand, chapters, slides}) */
function DECK(D){
const $=s=>document.querySelector(s), $$=(s,r)=>[...(r||document).querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* نص مع **غامق** */
const tx=s=>esc(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\n/g,'<br>');
const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
let ri=0; const rv=(html,cls='',tag='div',st='')=>`<${tag} class="rv ${cls}" style="--i:${ri++};${st}">${html}</${tag}>`;
const C=c=>c?' c-'+c:'';
const numHTML=n=>{ const m=/^([^\d]*?)(\d[\d,]*(?:\.\d+)?)(.*)$/.exec(String(n)); if(!m) return esc(n);
  return `${esc(m[1])}<span data-count="${m[2]}">${m[2]}</span>${m[3]?`<small>${/^\s*[\u0600-\u06FF]/.test(m[3])?'&nbsp;':''}${esc(m[3].trim())}</small>`:''}`; };

const B={
 stats:s=>`<div class="stats${s.sm?' sm':''}" style="--n:${s.n||s.items.length}">`+s.items.map(([n,h,d,c])=>rv(`<div class="num">${numHTML(n)}</div>${h?`<h3>${tx(h)}</h3>`:''}${d?`<p>${tx(d)}</p>`:''}`,'stat'+C(c))).join('')+`</div>`,
 cards:s=>`<div class="cards${s.sm?' sm':''}${s.xs?' sm xs':''}" style="--n:${s.n||Math.min(3,s.items.length)}">`+s.items.map(([h,d,c,f],i)=>rv(`${s.num?`<span class="no">${i+1}</span>`:''}<div><h3>${tx(h)}</h3>${d?`<p>${tx(d)}</p>`:''}</div>`,'card'+C(c)+(f?' '+f:''))).join('')+`</div>`,
 groups:s=>{ let k=0; return `<div class="groups" style="--n:${s.groups.length}">`+s.groups.map(g=>rv(`<h3>${tx(g.h)}</h3>`+g.items.map(([h,d,f])=>`<div class="card${f?' '+f:''}">${s.num?`<span class="no">${++k}</span>`:''}<div><h3>${tx(h)}</h3>${d?`<p>${tx(d)}</p>`:''}</div></div>`).join(''),'grp'+C(g.c))).join('')+`</div>`; },
 flow:s=>`<div class="flow" style="--n:${s.items.length}">`+s.items.map(([h,d,c],i)=>rv(`<span class="no">${i+1}</span><h3>${tx(h)}</h3>${d?`<p>${tx(d)}</p>`:''}`,'step'+C(c)+(s.endLast&&i===s.items.length-1?' end':''))).join('')+`</div>`,
 table:s=>rv(`<table class="${s.sm?'sm':''}">${s.head?`<thead><tr>${s.head.map(h=>`<th>${tx(h)}</th>`).join('')}</tr></thead>`:''}<tbody>`+s.rows.map((r,i)=>`<tr class="${(s.hl||[]).includes(i)?'hl':''}${s.sum&&i===s.rows.length-1?' sum':''}">`+r.map(c=>`<td class="${c==='✓'?'ok':c==='—'?'no':''}">${tx(c)}</td>`).join('')+`</tr>`).join('')+`</tbody></table>`,'tw'),
 match:s=>`<div class="match">`+(s.head?`<div class="mrow mhead"><div>${tx(s.head[0])}</div><span></span><div>${tx(s.head[1])}</div></div>`:'')+s.rows.map(([a,b])=>rv(`<div class="a">${tx(a)}</div><i></i><div class="b">${tx(b)}</div>`,'mrow')).join('')+`</div>`,
 shot:(src,cap,i,cov)=>`<figure class="shot${cov?' cov':''}"><button type="button" data-zoom aria-label="تكبير الصورة"><img src="${src}" alt="${esc((cap||'').replace(/\*\*/g,''))}" loading="lazy"></button>${cap?`<figcaption>${i?`<span class="no">${i}</span>`:''}<span>${tx(cap)}</span></figcaption>`:''}</figure>`,
 shots:s=>`<div class="shots${s.phones?' phones':''}" style="--n:${s.n||s.items.length};${s.mh?'--mh:'+s.mh+'px':''}">`+s.items.map(([src,cap],i)=>rv(B.shot(src,cap,s.num?i+1:0,s.cov),'')).join('')+`</div>`,
 fig:s=>`<div class="fig${s.phones?' phones':''}" style="${s.gc?'--gc:'+s.gc+';':''}${s.mh?'--mh:'+s.mh+'px':''}">`+rv((s.imgs||[s.img]).length>1?`<div class="shots" style="--n:${s.imgs.length}">${s.imgs.map(([a,b])=>B.shot(a,b,0,s.cov)).join('')}</div>`:B.shot(s.img,s.cap,0,s.cov))+`<div class="pts">`+(s.html||'')+(s.pts||[]).map(([h,d,c,f],i)=>rv(`${s.num?`<span class="no">${i+1}</span>`:''}<div><h3>${tx(h)}</h3>${d?`<p>${tx(d)}</p>`:''}</div>`,'card'+C(c)+(f?' '+f:''))).join('')+`</div></div>`,
 bars:s=>`<div class="bars">`+s.items.map(([l,w,t,c])=>rv(`<b>${tx(l)}</b><i><u style="--w:${w}%"></u></i><span>${tx(t)}</span>`,'bar'+C(c))).join('')+`</div>`,
 tl:s=>rv(`<div class="tl" style="--n:${s.items.length}" role="tablist">`+s.items.map(([h,sm,d,c],i)=>`<button type="button" role="tab" data-tl="${i}" class="${C(c)}"><span class="dot">${i+1}</span><h3>${tx(h)}</h3>${sm?`<small>${tx(sm)}</small>`:''}</button>`).join('')+`</div>`)+rv(`<h3></h3><p></p>`,'tlinfo'),
 split:s=>`<div class="split" style="${s.gc?'--gc:'+s.gc:''}">`+s.panes.map(p=>rv(`${p.h?`<h3>${tx(p.h)}</h3>`:''}${p.big?`<div class="big">${numHTML(p.big)}</div><p>${tx(p.bigp||'')}</p>`:''}${p.items?`<ul>${p.items.map(x=>`<li><span>${tx(x)}</span></li>`).join('')}</ul>`:''}${p.html||''}`,'pane'+C(p.c)+(p.cls?' '+p.cls:''))).join('')+`</div>`,
 video:s=>rv(`<video controls playsinline preload="metadata" ${s.poster?`poster="${s.poster}"`:''} data-src="${s.src}"></video>`,'vid'),
 html:s=>s.html
};
const S=D.slides, CH=D.chapters;
const art=a=>(a||D.art||[]).map(x=>`<img src="${x}" alt="">`).join('');
function render(s){ ri=0;
  if(s.type==='cover'||s.type==='end') return `<div class="cv${s.team?' tm':''}"${s.team?` style="--n:${Math.max(4,s.team.length)}"`:''}><div>${s.org?rv(tx(s.org),'org'):''}${rv(tx(s.title),s.title.length>22?'long':'','h1')}${s.sub?rv(tx(s.sub),'','p'):''}${rv('','bar')}${s.team?rv(`${s.teamLabel?`<small>${tx(s.teamLabel)}</small>`:''}`+s.team.map(t=>`<span>${tx(t)}</span>`).join(''),'team'):''}</div>${rv(art(s.art),'cv-art')}</div>`;
  if(s.type==='sec') return `<div class="sec">${s.k?rv(tx(s.k),'k'):''}${rv(tx(s.t),'','h2')}${s.sub?rv(tx(s.sub),'','p'):''}${s.items?`<ul class="secl">${s.items.map(x=>rv(tx(x),'','li')).join('')}</ul>`:''}</div>`;
  const hd=(s.k?rv(tx(s.k),'eyebrow'):'')+rv(tx(s.t),'h','h2')+(s.lead?rv(tx(s.lead),'lead','p'):''); /* العنوان يظهر أولاً */
  const parts=(s.parts||[s]).map(p=>B[p.type](p)).join('');
  return `<div class="body">${hd}<div class="main">${parts}</div>${s.note?rv(tx(s.note),'note '+(s.noteCls||'')):''}${s.src&&s.type!=='video'?rv(tx(s.src),'src'):''}</div>`;
}
const dark=s=>['cover','end','sec'].includes(s.type);
const ic={dl:'<svg viewBox="0 0 24 24"><path d="M12 4v11M7 11l5 5 5-5M5 20h14"/></svg>',prev:'<svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>',next:'<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',ov:'<svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"/></svg>',fs:'<svg viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>'};
document.title=D.title;
document.body.innerHTML=`<div id="vp"><div id="stage" dir="rtl" lang="ar">
 <div id="top"><a id="brand" href="${D.back||'../../'}">${D.logo?`<img src="${D.logo}" alt="">`:''}<span>${esc(D.brand||D.title)}</span><small>قوة الإطفاء العام</small></a><div id="chapName"></div><a id="home" href="${D.back||'../../'}">كل المشاريع</a></div>
 <div id="scenes">${S.map((s,i)=>`<section class="sc ${dark(s)?'dark':''}" data-i="${i}" aria-label="${esc((s.t||s.title||'').replace(/\*\*/g,''))}">${render(s)}</section>`).join('')}</div>
 ${D.foot?`<div id="foot"><img src="${D.foot}" alt=""><span>قوة الإطفاء العام</span><i></i><img class="pm pmn" src="${D.foot.replace(/kff-emblem\.png$/,'mark-navy.png')}" alt="شعار مشاريع قطاع الوقاية"><img class="pm pmw" src="${D.foot.replace(/kff-emblem\.png$/,'mark-white.png')}" alt=""><b>${esc(D.brand||D.title)}</b></div>`:''}
 <div id="hint">اسحب أو استخدم الأسهم للتنقل</div>
 <div id="rail"><div id="chaps">${CH.map((c,i)=>`<button class="ch" data-ch="${i}"><span>${esc(c)}</span><i><b></b></i></button>`).join('')}</div>
 <div id="ctl"><button id="bNext" aria-label="التالي">${ic.prev}</button><button id="bPrev" aria-label="السابق">${ic.next}</button>${D.pptx?`<a id="bDl" href="${D.pptx}" download="${esc(D.pptxName||'')}" aria-label="تحميل باوربوينت" title="تحميل باوربوينت">${ic.dl}</a>`:''}<button id="bOv" aria-label="كل الشرائح">${ic.ov}</button><button id="bFs" aria-label="ملء الشاشة">${ic.fs}</button></div></div>
</div></div>
<div id="ov" dir="rtl" lang="ar" role="dialog" aria-label="كل الشرائح"><h2>كل الشرائح <button id="ovX" aria-label="إغلاق">✕</button></h2><div id="ovg"></div></div>
<div id="lb" role="dialog" aria-label="صورة مكبرة"><img alt=""></div><div id="blk"></div>`;
const stage=$('#stage'), els=$$('.sc');
if(D.foot) stage.classList.add('hasfoot'); if(D.big) stage.classList.add('big');
const chStart=CH.map((_,c)=>S.findIndex(s=>s.ch===c)), chCount=CH.map((_,c)=>S.filter(s=>s.ch===c).length);
$$('.ch').forEach((b,i)=>{ b.style.flex=Math.max(2,chCount[i]); b.addEventListener('click',()=>go(chStart[i])); });
$('#ovg').innerHTML=CH.map((c,ci)=>`<section><b>${esc(c)}</b>${S.map((s,i)=>s.ch===ci?`<button data-i="${i}">${i+1}. ${esc((s.t||s.title||'').replace(/\*\*/g,''))}</button>`:'').join('')}</section>`).join('');
$$('#ovg button').forEach(b=>b.addEventListener('click',()=>{ go(+b.dataset.i); ov(false); }));
function ov(v){ $('#ov').classList.toggle('show',v===undefined?!$('#ov').classList.contains('show'):v); }
$('#bOv').addEventListener('click',()=>ov()); $('#ovX').addEventListener('click',()=>ov(false));

/* fit: مسرح أفقي يتمدد مع الشاشة، وعمودي للجوال بالطول */
function fit(){ const vv=window.visualViewport, W=vv?vv.width:innerWidth, H=vv?vv.height:innerHeight, a=W/H;
  let SW=1600, SH=900; const pt=a<0.85; stage.classList.toggle('pt',pt);
  if(pt){ SW=Math.max(400,Math.min(560,W)); SH=Math.round(SW/a); }
  else if(a>16/9) SW=Math.min(2100,Math.round(900*a)); else SH=Math.min(1200,Math.round(1600/a));
  stage.style.width=SW+'px'; stage.style.height=SH+'px';
  stage.style.transform='translate(-50%,-50%) scale('+(Math.min(W/SW,H/SH)||.5)+')'; }
addEventListener('resize',fit); if(window.visualViewport) visualViewport.addEventListener('resize',fit);
addEventListener('orientationchange',()=>setTimeout(fit,250)); fit(); setTimeout(fit,300);

/* تفاعل: تكبير الصور، الخط الزمني */
$$('[data-zoom]').forEach(b=>b.addEventListener('click',e=>{ e.stopPropagation(); $('#lb img').src=b.querySelector('img').src; $('#lb').classList.add('show'); }));
$('#lb').addEventListener('click',()=>$('#lb').classList.remove('show'));
els.forEach((el,i)=>{ const s=S[i], t=(s.parts||[s]).find(p=>p.type==='tl'); if(!t) return;
  const info=el.querySelector('.tlinfo'), bs=$$('[data-tl]',el);
  const pick=k=>{ bs.forEach((b,j)=>b.classList.toggle('on',j===k)); const it=t.items[k]; info.className=info.className.replace(/ c-\w/,'')+(it[3]?' c-'+it[3]:''); info.querySelector('h3').textContent=it[0]+(it[1]?' · '+it[1]:''); info.querySelector('p').innerHTML=tx(it[2]||''); };
  bs.forEach((b,k)=>b.addEventListener('click',e=>{ e.stopPropagation(); pick(k); })); pick(0); el._tl={pick,n:bs.length,k:0}; bs.forEach((b,k)=>b.addEventListener('click',()=>el._tl.k=k)); });
function countUp(root){ $$('[data-count]',root).forEach(el=>{ const raw=el.dataset.count, to=parseFloat(raw.replace(/,/g,'')), dec=(raw.split('.')[1]||'').length, comma=raw.includes(','), t0=performance.now();
  const f=v=>{ let x=v.toFixed(dec); return comma?Number(x).toLocaleString('en-US',{minimumFractionDigits:dec}):x; };
  (function step(t){ const p=Math.min(1,(t-t0)/900); el.textContent=f(to*(1-Math.pow(1-p,3))); if(p<1) requestAnimationFrame(step); else el.textContent=raw; })(t0); }); }

let cur=-1;
function go(i){ i=Math.max(0,Math.min(S.length-1,i)); if(i===cur) return;
  const old=els[cur]; if(old){ old.classList.remove('on'); $$('video',old).forEach(v=>v.pause()); }
  cur=i; const el=els[i]; el.classList.add('on'); clearTimeout(stepT); if(S[i].steps){ el.dataset.step=0; runSteps(i); } stage.classList.toggle('dk',dark(S[i]));
  const b=el.querySelector('.body'); if(b) b.scrollTop=0;
  $$('video[data-src]',el).forEach(v=>{ if(!v.src) v.src=v.dataset.src; if(!rm) v.play().catch(()=>{}); });
  if(!rm) countUp(el);
  const c=S[i].ch;
  $$('.ch').forEach((x,k)=>{ x.classList.toggle('cur',k===c); x.classList.toggle('done',k<c); x.querySelector('b').style.width=k===c?(((i-chStart[k]+1)/chCount[k])*100)+'%':''; });
  $('#chapName').textContent=dark(S[i])?'':CH[c];
  $$('#ovg button').forEach(x=>x.classList.toggle('cur',+x.dataset.i===i));
  try{ history.replaceState(null,'','#s'+(i+1)); }catch(_){}
  if(i>0) $('#hint').classList.remove('show');
}
/* خطوات داخل الشريحة: تتقدم تلقائيًا، وزر «التالي» يقدّمها فورًا */
let stepT=null;
function runSteps(i){ clearTimeout(stepT); const s=S[i], el=els[i]; if(!s||!s.steps) return; const k=+el.dataset.step||0; if(k>=s.steps) return;
  stepT=setTimeout(()=>{ if(cur!==i) return; el.dataset.step=k+1; runSteps(i); }, (s.stepMs||[])[k]||3500); }
const next=()=>{ const s=S[cur], el=els[cur]; if(s&&s.steps&&(+el.dataset.step||0)<s.steps){ el.dataset.step=(+el.dataset.step||0)+1; runSteps(cur); return; } go(cur+1); }, prev=()=>go(cur-1);
$('#bNext').addEventListener('click',next); $('#bPrev').addEventListener('click',prev);
function fs(){ const d=document.documentElement, on=document.fullscreenElement||document.webkitFullscreenElement;
  try{ if(!on){ const f=d.requestFullscreen||d.webkitRequestFullscreen; const r=f&&f.call(d); if(r&&r.catch) r.catch(()=>{}); }
  else { const x=document.exitFullscreen||document.webkitExitFullscreen; const r=x&&x.call(document); if(r&&r.catch) r.catch(()=>{}); } }catch(_){} }
document.addEventListener('fullscreenchange',()=>setTimeout(fit,60)); $('#bFs').addEventListener('click',fs);
addEventListener('keydown',e=>{ const k=e.key;
  if($('#lb').classList.contains('show')){ $('#lb').classList.remove('show'); return; }
  if($('#blk').classList.contains('show')){ $('#blk').classList.remove('show'); return; }
  if(['ArrowRight','PageDown',' '].includes(k)||(k==='Enter'&&!e.target.closest('button,a,video'))){ if(e.target.tagName==='VIDEO') return; e.preventDefault(); next(); }
  else if(['ArrowLeft','PageUp','Backspace'].includes(k)){ e.preventDefault(); prev(); }
  else if(k==='Home') go(0); else if(k==='End') go(S.length-1);
  else if(k==='o'||k==='O') ov(); else if(k==='Escape') ov(false);
  else if(k==='f'||k==='F') fs(); else if(k==='b'||k==='B'||k==='.') $('#blk').classList.add('show'); });
$('#blk').addEventListener('click',()=>$('#blk').classList.remove('show'));
let px=null,py=0;
stage.addEventListener('pointerdown',e=>{ px=e.clientX; py=e.clientY; });
stage.addEventListener('pointerup',e=>{ if(px===null) return; const dx=e.clientX-px, dy=e.clientY-py; px=null;
  if(e.target.closest('button,a,video,.tw,.tl,#rail,#top')) return;
  if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.3){ dx>0?next():prev(); return; }
  if(Math.abs(dx)<8&&Math.abs(dy)<8&&e.pointerType==='mouse') next(); });
const m=/^#s(\d+)$/.exec(location.hash); go(m?+m[1]-1:0);
addEventListener('hashchange',()=>{ const m=/^#s(\d+)$/.exec(location.hash); if(m&&+m[1]-1!==cur) go(+m[1]-1); });
if(cur===0) setTimeout(()=>{ $('#hint').classList.add('show'); setTimeout(()=>$('#hint').classList.remove('show'),4200); },1400);
}
