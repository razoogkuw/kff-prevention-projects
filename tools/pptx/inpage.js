window.X=(()=>{
const $$=(s,r=document)=>[...r.querySelectorAll(s)], stage=()=>document.querySelector('#stage'), sc=()=>document.querySelector('.sc.on');
/* أدوات تحكم الويب التي لا معنى لها داخل باوربوينت */
const SKIP='#ctl,#home,#hint,.prog,.mute,.fs,.media .big,.zoom,.reset,.expand,.wopen,noscript,script,style';
let nid=0;
const P=s=>parseFloat(s)||0;
const col=s=>{ if(!s||s==='transparent') return null; let m=/^rgba?\(([^)]+)\)/.exec(s); if(m){ const v=m[1].split(/[\s,\/]+/).map(Number); return v[3]===0?null:{c:v.slice(0,3).map(x=>Math.round(x).toString(16).padStart(2,'0')).join('').toUpperCase(),a:v[3]===undefined?1:v[3]}; }
  m=/^color\(srgb ([^)]+)\)/.exec(s); if(m){ const v=m[1].split(/[\s\/]+/).map(Number); return v[3]===0?null:{c:v.slice(0,3).map(x=>Math.round(x*255).toString(16).padStart(2,'0')).join('').toUpperCase(),a:v[3]===undefined?1:v[3]}; } return null; };
const splitTop=s=>{ const o=[]; let d=0,b=''; for(const ch of s){ if(ch==='(')d++; if(ch===')')d--; if(ch===','&&!d){o.push(b.trim());b='';} else b+=ch; } if(b.trim())o.push(b.trim()); return o; };
const grad=s=>{ const m=/^linear-gradient\((.*)\)$/.exec(s); if(!m) return null; const a=splitTop(m[1]); let ang=180; if(/deg$/.test(a[0])) ang=P(a.shift()); else if(/^to /.test(a[0])){ ang={'to top':0,'to right':90,'to bottom':180,'to left':270}[a.shift()]??180; }
  const st=a.map(x=>{ const c=/^(rgba?\([^)]*\)|color\([^)]*\)|transparent)\s*([\d.]+%)?/.exec(x); return {col:c&&col(c[1])||{c:'FFFFFF',a:0},p:c&&c[2]?P(c[2]):null}; });
  st.forEach((x,i)=>{ if(x.p===null) x.p=100*i/(st.length-1); }); return {ang,st}; };
const vis=(el,cs)=>cs.display!=='none'&&cs.visibility!=='hidden'&&+cs.opacity>0.01;
const R=el=>{ const r=el.getBoundingClientRect(); return {x:r.left,y:r.top,w:r.width,h:r.height}; };

function states(){ const s=sc(); const t=s.querySelectorAll('[data-tl]').length; if(t) return t; return s.querySelector('.lic2')?5:1; }
async function imgs(){ $$('.sc.on img').forEach(i=>i.loading='eager'); await Promise.all($$('.sc.on img, #stage>div img').map(i=>i.complete?0:new Promise(r=>{i.onload=i.onerror=r; setTimeout(r,4000);}))); }

function settle(st){ const s=sc();
  /* توقيت الحركة من الويب نفسه */
  $$('.rv',s).forEach(e=>{ const c=getComputedStyle(e); e.dataset.dl=Math.round(P(c.animationDelay)*1000); e.dataset.du=Math.round(P(c.animationDuration)*1000)||750; });
  $$('.drw,.lab',s).forEach(e=>{ const c=getComputedStyle(e); e.dataset.dl=Math.round(P(c.animationDelay)*1000); e.dataset.du=Math.round(P(c.animationDuration)*1000)||600; });
  if(s.dataset.step!==undefined||s.querySelector('.lic2')) { s.dataset.step=st; }
  else if(st){ const b=$$('[data-tl]',s)[st]; if(b) b.click(); }
  const hi=setTimeout(()=>{},0); for(let i=0;i<=hi;i++) clearTimeout(i);
  const css=document.createElement('style'); css.textContent='*{transition:none!important;caret-color:transparent}#hint{display:none!important}#ctl,#home{display:none!important}.media .prog,.media .mute,.media .fs,.media .big,.media .zoom,.phone .reset,.phone .expand,.wopen{display:none!important}'+
   '.__iso,.__iso body{background:transparent!important}.__iso *{visibility:hidden!important}.__iso [data-r="on"],.__iso [data-r="on"].deep *{visibility:visible!important}.__iso.__iso.__iso.__iso [data-notx]{visibility:hidden!important}[data-nb]::before{content:none!important}[data-na]::after{content:none!important}';
  document.head.append(css);
  document.getAnimations().forEach(a=>{ try{ a.finish(); }catch(_){ a.cancel(); } });
  $$('.drw',s).forEach(e=>{ e.style.animation='none'; e.style.strokeDashoffset='0'; }); $$('.lab',s).forEach(e=>{ e.style.animation='none'; e.style.opacity='1'; });
  $$('video',s).forEach(v=>{ v.pause(); });
  $$('[data-count]',s).forEach(e=>e.textContent=e.dataset.count);
}
function materialize(root){ const L=[];
  for(const el of [root,...$$('*',root)]){ if(el.closest('svg')) continue; for(const p of ['::before','::after']){ const c=getComputedStyle(el,p); if(c.content==='none'||c.content==='normal'||c.display==='none') continue; let t=''; for(const k of c) t+=k+':'+c.getPropertyValue(k)+';'; L.push([el,p,t,/^"(.*)"$/.exec(c.content)?.[1]||'']); } }
  for(const [el,p,t,txt] of L){ const s=document.createElement('x-t'); s.style.cssText=t+'transition:none;animation:none;content:normal'; if(txt) s.textContent=txt; if(p==='::before'){ el.dataset.nb=1; el.prepend(s);} else { el.dataset.na=1; el.append(s);} }
  for(const el of $$('*',root)){ if(el.closest('svg')) continue; const d=getComputedStyle(el).display; if(!/flex|grid/.test(d)) continue; if(el.childNodes.length===1&&el.firstChild.nodeType===3) continue; for(const n of [...el.childNodes]) if(n.nodeType===3&&n.textContent.trim()){ const s=document.createElement('x-t'); n.replaceWith(s); s.append(n); } }
}
/* ---- نص ---- */
const inlineOnly=el=>[...el.children].every(c=>{ if(c.tagName==='BR') return true; if(/^(IMG|SVG|VIDEO|IFRAME|svg)$/.test(c.tagName)) return false; const cs=getComputedStyle(c); return cs.display==='inline'&&!col(cs.backgroundColor)&&inlineOnly(c); });
const solo=el=>el.childNodes.length===1&&el.firstChild.nodeType===3;
const isTB=el=>el.textContent.trim()&&(solo(el)||!/flex|grid|table/.test(getComputedStyle(el).display.replace('table-cell','cell')))&&inlineOnly(el);
const font=cs=>({f:cs.fontFamily.split(',')[0].replace(/["']/g,'').trim(),z:P(cs.fontSize),w:+cs.fontWeight,i:cs.fontStyle==='italic',c:col(cs.color),sp:P(cs.letterSpacing)});
function textOf(el,alpha){ const cs=getComputedStyle(el); let dir=cs.direction; const full=el.textContent;
  if(/plaintext/.test(cs.unicodeBidi)){ const m=/[A-Za-z\u0590-\u08FF]/.exec(full); dir=m&&/[\u0590-\u08FF]/.test(m[0])?'rtl':'ltr'; }
  const runs=[]; let space=true; const chars=[]; /* chars: لكل كلمة موضعها لمعرفة نهاية السطر */
  const rng=document.createRange();
  const go=(n,pcs)=>{ for(const c of n.childNodes){ if(c.nodeType===3){ let t=''; const s=c.textContent; const parts=s.split(/([ \t\n\r]+)/); let off=0; for(const w of parts){ if(!w){continue;} if(/^[ \t\n\r]+$/.test(w)){ if(!space){ t+=' '; space=true; } } else { rng.setStart(c,off); rng.setEnd(c,off+w.length); let r=[...rng.getClientRects()].filter(q=>q.width>0||q.height>0);
        /* كلمة انكسرت على سطرين (مثل صمامات/محابس): نحدد حرف الكسر */
        if(r.length>1&&Math.max(...r.map(q=>q.top))-Math.min(...r.map(q=>q.top))>P(pcs.fontSize)*.6){ let last=null; for(let k=0;k<w.length;k++){ rng.setStart(c,off+k); rng.setEnd(c,off+k+1); const q=rng.getClientRects()[0]; if(!q||!q.height) continue; if(last!==null&&Math.abs(q.top-last)>P(pcs.fontSize)*.6||last===null) chars.push({run:runs.length,pos:t.length+k,mid:q.top+q.height/2,top:q.top,bot:q.bottom,l:q.left,r:q.right,z:P(pcs.fontSize)}); else { const L=chars[chars.length-1]; L.l=Math.min(L.l,q.left); L.r=Math.max(L.r,q.right); } last=q.top; } }
        else if(r.length) chars.push({run:runs.length,pos:t.length,mid:r[0].top+r[0].height/2,top:r[0].top,bot:r[0].bottom,l:Math.min(...r.map(q=>q.left)),r:Math.max(...r.map(q=>q.right)),z:P(pcs.fontSize)}); t+=w; space=false; } off+=w.length; }
      if(t){ const f=font(pcs); if(f.c) f.c={c:f.c.c,a:f.c.a*alpha}; if(pcs.direction==='ltr'&&dir==='rtl') t='\u200E'+t.replace(/^\u200E|\u200E$/g,'')+'\u200E'; runs.push({t,...f}); } }
    else if(c.nodeType===1){ if(c.tagName==='BR'){ if(runs.length){ const l=runs[runs.length-1]; if(l.t) l.t=l.t.replace(/ $/,''); } runs.push({br:1}); space=true; continue; }
      const cc=getComputedStyle(c); if(cc.display==='none') continue; const ms=dir==='rtl'?P(cc.marginRight):P(cc.marginLeft), me=dir==='rtl'?P(cc.marginLeft):P(cc.marginRight);
      const gap=()=>{ if(!space&&runs.length){ const f=font(cc); if(f.c) f.c={c:f.c.c,a:f.c.a*alpha}; runs.push({t:' ',...f}); space=true; } };
      if(ms>2) gap(); go(c,cc); if(me>2) gap(); } } };
  go(el,cs); while(runs.length&&(runs[runs.length-1].br||!runs[runs.length-1].t.trim())) runs.pop(); if(runs.length) { const l=runs[runs.length-1]; l.t=l.t.replace(/ +$/,''); }
  if(!runs.length||!chars.length) return null;
  const lines=[]; for(const q of chars){ const L=lines[lines.length-1]; if(L&&Math.abs(q.mid-L.mid)<Math.max(q.z,L.z)*.62){ L.l=Math.min(L.l,q.l); L.r=Math.max(L.r,q.r); if(q.z>L.z){L.z=q.z;L.mid=q.mid;} } else lines.push({...q}); }
  let lh=cs.lineHeight==='normal'?0:P(cs.lineHeight); if(!lh) lh=lines.length>1?(lines[lines.length-1].mid-lines[0].mid)/(lines.length-1):(lines[0].bot-lines[0].top);
  /* نص مقصوص (line-clamp) */
  let cut=false; const br=el.getBoundingClientRect(); if(/hidden|clip/.test(cs.overflowY)&&el.scrollHeight>el.clientHeight+3){ const k=lines.findIndex(L=>L.mid>br.bottom); if(k>0){ const q=lines[k]; runs.length=q.run+1; runs[q.run].t=runs[q.run].t.slice(0,q.pos).trimEnd(); if(!runs[q.run].t) runs.pop(); runs[runs.length-1].t+='…'; lines.length=k; cut=true; } }
  let al=cs.textAlign; const rtl=dir==='rtl'; al=al==='center'||al==='-webkit-center'?'ctr':al==='justify'||al==='start'||al==='-webkit-auto'?(rtl?'r':'l'):al==='end'?(rtl?'l':'r'):al==='left'?'l':'r';
  if(/flex|grid/.test(cs.display)){ const c=(Math.min(...lines.map(q=>q.l))+Math.max(...lines.map(q=>q.r)))/2; if(Math.abs(c-(br.left+br.right)/2)<2.5) al='ctr'; }
  const bal=cs.textWrapStyle==='balance'||cs.textWrap==='balance';
  if(lines.length>1&&(bal||cut)&&!runs.some(r=>r.br)){ for(let k=lines.length-1;k>0;k--){ const q=lines[k], r=runs[q.run]; const a=r.t.startsWith('\u200E')?q.pos+1:q.pos; const L=r.t.slice(0,a).replace(/ $/,''), Rr=r.t.slice(a); const seg=[]; if(L) seg.push({...r,t:L}); seg.push({br:1}); seg.push({...r,t:Rr}); if(!L&&q.run>0&&runs[q.run-1].t) runs[q.run-1].t=runs[q.run-1].t.replace(/ $/,''); runs.splice(q.run,1,...seg); } }
  const c0=lines[0].mid, c1=lines[lines.length-1].mid, pl=P(cs.paddingLeft)+P(cs.borderLeftWidth), pr=P(cs.paddingRight)+P(cs.borderRightWidth);
  const inl=cs.display==='inline'; const bx=inl?{x:lines[0].l,w:lines[0].r-lines[0].l}:{x:br.left+pl,w:br.width-pl-pr};
  return {runs,rtl,al,lh,n:lines.length,top:c0-lh/2,bot:c1+lh/2,x:bx.x,w:bx.w,tl:Math.min(...lines.map(q=>q.l)),tr:Math.max(...lines.map(q=>q.r)),brk:runs.some(r=>r.br)&&(bal||cut)};
}
/* ---- أشكال ---- */
function boxOf(el,cs,r,ctx){ const al=ctx.al*(+cs.opacity); const o={k:'box',...r};
  const bg=col(cs.backgroundColor); if(bg) o.fill={c:bg.c,a:bg.a*al};
  if(cs.backgroundImage.startsWith('linear-gradient')){ const g=grad(cs.backgroundImage); if(g){ g.st.forEach(s=>s.col.a*=al); o.grad=g; } }
  const B={}; for(const [k,s] of [['t','Top'],['r','Right'],['b','Bottom'],['l','Left']]){ const w=P(cs['border'+s+'Width']), c=col(cs['border'+s+'Color']); if(w&&c&&cs['border'+s+'Style']!=='none') B[k]={w,c:c.c,a:c.a*al,d:cs['border'+s+'Style']}; }
  if(Object.keys(B).length) o.bd=B;
  const rr=['TopLeft','TopRight','BottomRight','BottomLeft'].map(k=>{ const v=String(cs['border'+k+'Radius']).split(' '); return Math.min(/%/.test(v[0])?P(v[0])/100*r.w:P(v[0]),Math.min(r.w,r.h)/2); }); 
  if(ctx.clip){ const c=ctx.clip, q=1.6, nl=Math.abs(r.x-c.x)<q, nr=Math.abs(r.x+r.w-c.x-c.w)<q, nt=Math.abs(r.y-c.y)<q, nb=Math.abs(r.y+r.h-c.y-c.h)<q;
    if(nl&&nt) rr[0]=Math.max(rr[0],c.rr[0]); if(nr&&nt) rr[1]=Math.max(rr[1],c.rr[1]); if(nr&&nb) rr[2]=Math.max(rr[2],c.rr[2]); if(nl&&nb) rr[3]=Math.max(rr[3],c.rr[3]); }
  if(ctx.clip&&r.w<14&&(rr[1]>r.w&&rr[2]>r.w||rr[0]>r.w&&rr[3]>r.w)&&r.h>40&&Math.max(...ctx.clip.rr)>r.w){ o.strip=rr[1]>r.w?'r':'l'; o.sr=Math.max(...ctx.clip.rr); }
  if(rr.some(x=>x>0)) o.rr=rr;
  if(cs.boxShadow!=='none'){ const s=splitTop(cs.boxShadow).filter(x=>!/inset/.test(x)).map(x=>{ const c=col(/^(rgba?\([^)]*\)|color\([^)]*\))/.exec(x)?.[1]); const v=x.replace(/^(rgba?|color)\([^)]*\)/,'').trim().split(/\s+/).map(P); return c&&{c:c.c,a:c.a*al,x:v[0],y:v[1],b:v[2],s:v[3]}; }).filter(Boolean); if(s.length) o.sh=s; }
  if(cs.borderCollapse!=='collapse'&&(o.fill||o.grad||o.bd)) { if(o.sh&&!o.fill&&!o.grad) o.fill={c:'FFFFFF',a:al}; return o; } return null; }
const zkey=(cs,par)=>{ const flex=/flex|grid/.test(par); const z=cs.zIndex==='auto'?null:+cs.zIndex; if(cs.position==='static'&&!flex) return 0; if(z===null) return cs.position==='static'?0:.5; return z<0?z:z===0?.5:z; };
let items, title;
const dropSh=f=>{ const m=/drop-shadow\((rgba?\([^)]*\)) ([-\d.]+)px ([-\d.]+)px ([-\d.]+)px\)/.exec(f); if(!m) return null; const c=col(m[1]); return c&&{c:c.c,a:c.a,x:+m[2],y:+m[3],b:+m[4]*2,s:0}; };
function push(o,ctx){ o.g=ctx.g; o.an=ctx.an; if(ctx.sp){ o.sp=ctx.sp; } items.push(o); }
function raster(el,ctx,mode,pad=0,extra={}){ const r=R(el); const id='q'+(++nid); RM.set(id,el); const c={x:Math.max(0,r.x-pad),y:Math.max(0,r.y-pad)}; c.w=Math.min(1600,r.x+r.w+pad)-c.x; c.h=Math.min(900,r.y+r.h+pad)-c.y; if(c.w<1||c.h<1) return; const o={raster:id,mode,...c,al:ctx.al,...extra}; 
  if(ctx.clip&&mode==='opaque'){ const b=boxOf(el,getComputedStyle(el),r,ctx); const cl=ctx.clip; o.rr=cl.rr; } push(o,ctx); return o; }
function cellRuns(td){ if(!inlineOnly(td)&&!td.textContent.trim()) return null; return textOf(td,1); }
function table(el,ctx){ const r=R(el), rows=$$('tr',el).map(tr=>({h:R(tr).h,cells:[...tr.children].map(td=>{ const cs=getComputedStyle(td); let bg=col(cs.backgroundColor)||col(getComputedStyle(tr).backgroundColor)||col(getComputedStyle(tr.parentNode).backgroundColor); const t=cellRuns(td); const q=R(td); return {...q,bg,cs:td.colSpan,rs:td.rowSpan,t,pl:P(cs.paddingLeft),pr:P(cs.paddingRight),bt:P(cs.borderTopWidth)?col(cs.borderTopColor):null,bs:P(cs.borderRightWidth)>0?{...col(cs.borderRightColor),w:P(cs.borderRightWidth)}:null}; })})); push({k:'table',...r,rows},ctx); }
function walk(el,ctx){ if(el.matches(SKIP)||(el.matches('figcaption')&&/لتكبيره/.test(el.textContent))) return; const cs=getComputedStyle(el); if(cs.display==='none'||+cs.opacity<=.01) return;
  const tag=el.tagName.toLowerCase(); ctx={...ctx};
  if(el.classList.contains('rv')&&!ctx.noan){ ctx.g='g'+(++nid); ctx.an={t:'rise',d:+el.dataset.dl||0,u:+el.dataset.du||750}; if(el.classList.contains('licp2')){} }
  if(ctx.st>0){ if(el.classList.contains('zp')){ ctx.g='g'+(++nid); ctx.an={t:'zoom',d:0,u:700}; } if(el.classList.contains('licp2')){ ctx.g='g'+(++nid); ctx.an={t:'rise',d:300,u:700}; } }
  if(cs.visibility==='hidden') return;
  /* عناصر تنمو: أعمدة وأشرطة */
  if((el.matches('.bar i u,.row .tr b')||el.matches('.stk i'))&&ctx.an){ const v=el.matches('.stk i'); ctx.an={t:'wipe',from:v?'b':'r',d:ctx.an.d+(v?300:250)+(el.matches('.rng')?800:0),u:1100}; ctx.g=null; }
  const r=R(el);
  const link=el.matches('a[href]')?el.href:null; const hit=link||el.dataset.goDay||el.dataset.goFeat||el.dataset.ch||el.dataset.tl;
  if(hit) hits.push({k:'hit',...r,link,day:el.dataset.goDay,feat:el.dataset.goFeat,ch:el.dataset.ch,tl:el.dataset.tl,name:el.textContent.trim().slice(0,60)});
  if(r.w<=0||r.h<=0) { if(!el.children.length) return; }
  if(el.dataset.arrow!==undefined){ push({k:'arrow',...r,c:col(cs.color).c,d:el.dataset.arrow},ctx); return; } /* سهم بين الخطوات: شكل أصلي في الباوربوينت */
  if(tag==='svg'){ svg(el,ctx,r); return; }
  if(tag==='iframe'){ const u=el.dataset.src||el.src; const q=R(el.closest('.scr,.vw')||el); hits.push({k:'hit',...q,link:new URL(u,location.href).href,name:el.title||'النموذج التفاعلي'}); return raster(el.closest('.scr,.vw')||el,ctx,'opaque'); }
  if(tag==='video'){ const c=ctx.clip&&!el.closest('.cover')?ctx.clip:null; push({k:'video',...r,src:el.dataset.src||el.currentSrc,poster:el.getAttribute('poster'),fit:cs.objectFit,op:cs.objectPosition,bgv:!!el.closest('.cover'),mute:el.muted,loop:el.loop||!!el.closest('[data-video]'),rr:c?c.rr:el.closest('.cover')?undefined:boxOf(el,{...pick(cs),backgroundColor:'rgb(0,0,0)'},r,ctx)?.rr,clip:c?{x:c.x,y:c.y,w:c.w,h:c.h}:null},ctx); return; }
  const rot=cs.transform!=='none'&&/matrix\(([^)]+)\)/.exec(cs.transform); if(rot){ const m=rot[1].split(',').map(Number); if(Math.abs(m[1])>.01||Math.abs(m[2])>.01) return raster(el,ctx,'deep',2); }
  if(cs.maskImage!=='none'&&cs.maskImage) return raster(el,ctx,'deep',cs.filter!=='none'?16:0);
  if(cs.filter!=='none'&&!/blur|drop-shadow/.test(cs.filter)) return raster(el,ctx,'deep');
  if(/conic-gradient|radial-gradient/.test(cs.backgroundImage)) { raster(el,ctx,'own',cs.filter!=='none'?26:0); }
  if(tag==='img'){ let rr=null; const bx=boxOf(el,cs,r,ctx); if(bx&&(bx.fill||bx.bd)) push(bx,ctx); rr=(bx&&bx.rr)||boxOf(el,{...pick(cs),backgroundColor:'rgb(0,0,0)'},r,ctx)?.rr;
    const pad=[P(cs.paddingLeft)+P(cs.borderLeftWidth),P(cs.paddingTop)+P(cs.borderTopWidth)]; const q={x:r.x+pad[0],y:r.y+pad[1],w:r.w-2*pad[0],h:r.h-2*pad[1]};
    push({k:'pic',...q,src:el.currentSrc||el.src,nw:el.naturalWidth,nh:el.naturalHeight,fit:cs.objectFit,op:cs.objectPosition,alt:el.alt,al:ctx.al*(+cs.opacity),rr,sh:dropSh(cs.filter),clip:ctx.clip?{x:ctx.clip.x,y:ctx.clip.y,w:ctx.clip.w,h:ctx.clip.h}:null},ctx); return; }
  if(tag==='table'){ table(el,ctx); return; }
  const tb=isTB(el); let bx=null;
  if(!(el.children.length===1&&el.children[0].tagName==='TABLE')&&!(el===ctx.root)) bx=boxOf(el,cs,r,ctx);
  const m=/^url\("?(.*?)"?\)/.exec(cs.backgroundImage); 
  ctx.al*=+cs.opacity;
  if(tb){ const t=textOf(el,ctx.al); const isT=!title&&el.matches('h1,h2,.h,.open-t'); if(isT) title=el.textContent.trim().replace(/\s+/g,' ');
    if(bx&&t){ bx.text=t; if(isT) bx.title=1; push(bx,ctx); } else { if(bx) push(bx,ctx); if(t) push({k:'text',...r,text:t,title:isT?1:0},ctx); } return; }
  if(bx) push(bx,ctx);
  if(m){ const im=new Image(); im.src=m[1]; push({k:'pic',...r,src:m[1],bgi:1,fit:cs.backgroundSize==='contain'?'contain':'cover',op:'50% 50%',al:ctx.al,rr:bx?.rr,clip:null},ctx); }
  if(/hidden|auto|scroll|clip/.test(cs.overflowX+cs.overflowY)&&el!==ctx.root){ const b=boxOf(el,{...pick(cs),backgroundColor:'rgb(0,0,0)'},r,ctx); const bw=P(cs.borderTopWidth); const c={x:r.x+bw,y:r.y+bw,w:r.w-2*bw,h:r.h-2*bw,rr:(b?.rr||[0,0,0,0]).map(v=>Math.max(0,v-bw))}; if(ctx.clip){ const a=ctx.clip,x=Math.max(a.x,c.x),y=Math.max(a.y,c.y); c.w=Math.min(a.x+a.w,c.x+c.w)-x; c.h=Math.min(a.y+a.h,c.y+c.h)-y; c.x=x;c.y=y; if(!c.rr.some(v=>v)) c.rr=a.rr; } ctx.clip=c; }
  const kids=[...el.childNodes].filter(n=>n.nodeType===1||(n.nodeType===3&&n.textContent.trim())).map((n,i)=>({n,i,z:n.nodeType===1?zkey(getComputedStyle(n),cs.display):0})).sort((a,b)=>a.z-b.z||a.i-b.i);
  for(const {n} of kids){ if(n.nodeType===3){ const s=document.createElement('x-t'); n.replaceWith(s); s.append(n); const t=textOf(s,ctx.al); if(t) push({k:'text',...R(s),text:t},ctx); } else { if(ctx.clip&&n.getBoundingClientRect){ const q=R(n); if(q.y>=ctx.clip.y+ctx.clip.h||q.x>=ctx.clip.x+ctx.clip.w||q.y+q.h<=ctx.clip.y||q.x+q.w<=ctx.clip.x) if(q.h>0) continue; } walk(n,ctx); } }
}
const pick=cs=>{ const o={}; for(const k of ['opacity','backgroundImage','borderTopWidth','borderRightWidth','borderBottomWidth','borderLeftWidth','borderTopColor','borderRightColor','borderBottomColor','borderLeftColor','borderTopStyle','borderRightStyle','borderBottomStyle','borderLeftStyle','borderTopLeftRadius','borderTopRightRadius','borderBottomRightRadius','borderBottomLeftRadius','boxShadow','borderCollapse']) o[k]=cs[k]; return o; };
function svg(el,ctx,r){ const tx=$$('text',el), parts=$$('.drw,.lab',el).filter(e=>!e.closest('defs')); const masked=$$('[mask]',el);
  tx.forEach(t=>t.dataset.notx=1);
  if(!parts.length){ raster(el,ctx,'deep',1); }
  else { const base=raster(el,ctx,'deep',0); base.svgpart=0; const L=[...masked.map(m=>({e:m,d:$$('.d1',el)[0]})),...parts.map(p=>({e:p,d:p}))].sort((a,b)=>(+a.d.dataset.dl)-(+b.d.dataset.dl)); el.__parts=L.map(x=>x.e);
    L.forEach((x,i)=>{ const c={...ctx,g:null,an:{t:x.e.matches('.lab')?'fade':'wipe',from:'l',d:+x.d.dataset.dl,u:x.e.matches('.lab')?600:1400}}; const o=raster(el,c,'deep',0); o.svgpart=i+1; el.dataset.svgp=1; });
  }
  tx.forEach(t=>{ const q=R(t), cs=getComputedStyle(t), k=r.w/(el.viewBox.baseVal.width||r.w), z=P(cs.fontSize)*k, c=col(cs.fill), rtl=/[\u0600-\u06FF]/.test(t.textContent); const lab=t.closest('.lab'); const x2={...ctx}; if(lab){ x2.g=null; x2.an={t:'fade',d:+lab.dataset.dl,u:600}; }
    const f=font(cs); push({k:'text',...q,text:{runs:[{t:t.textContent.trim(),...f,z,c}],rtl,al:'ctr',lh:q.h,n:1,top:q.y,bot:q.y+q.h,x:q.x,w:q.w,tl:q.x,tr:q.x+q.w}},x2); });
}
let hits=[];
function extract(){ const s=sc(), st=stage(); items=[]; title=''; hits=[]; nid=0;
  materialize(st); const step=s.querySelector('.lic2')?+s.dataset.step:$$('[data-tl]',s).findIndex(b=>b.classList.contains('on')); const state=Math.max(0,step);
  const bg=col(getComputedStyle(s).backgroundColor)||{c:'FFFFFF',a:1};
  walk(s,{al:1,g:null,an:null,root:s,st:state,noan:state>0});
  const chrome=[]; const n=items.length; for(const q of ['#top','#rail','#foot']){ const e=document.querySelector(q); if(e) walk(e,{al:1,g:null,an:null,root:e,noan:1}); }
  items.slice(n).forEach(i=>i.chrome=1);
  const cur=$$('.ch').findIndex(c=>c.classList.contains('cur'));
  return {title:title||s.getAttribute('aria-label'),ch:cur,bg:bg.c,items,hits,step:s.querySelector('.lic2')?state:undefined}; }
const RM=new Map(); let undo=[];
function iso(id,mode){ undo.forEach(([e,d])=>e.style.display=d); undo=[]; $$('[data-r]').forEach(e=>{ delete e.dataset.r; e.classList.remove('deep'); });
  document.documentElement.classList.toggle('__iso',!!id&&mode!=='opaque'); if(!id||mode==='opaque') return;
  const el=RM.get(id), it=items.find(i=>i.raster===id); el.dataset.r='on'; if(mode==='deep') el.classList.add('deep');
  if(it.svgpart!==undefined){ const hide=e=>{ undo.push([e,e.style.display]); e.style.display='none'; };
    if(it.svgpart===0) el.__parts.forEach(hide); else [...el.children].filter(c=>c.tagName!=='defs'&&c!==el.__parts[it.svgpart-1]).forEach(hide); } }
return {states,imgs,settle,extract,iso};
})();
