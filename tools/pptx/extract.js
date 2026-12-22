/* يقرأ العرض التفاعلي شريحة شريحة من المتصفح ويحفظ وصفها (نصوص، أشكال، صور، جداول، حركة) في JSON ليبنيه build.py */
const {chromium}=require('playwright'), fs=require('fs'), path=require('path'), http=require('http');
const [,, root, urlPath, out, only]=process.argv;
const MIME={html:'text/html',js:'text/javascript',css:'text/css',json:'application/json',png:'image/png',jpg:'image/jpeg',webp:'image/webp',svg:'image/svg+xml',mp4:'video/mp4',ttf:'font/ttf',webmanifest:'application/json'};
const srv=http.createServer((q,r)=>{ let p=decodeURIComponent(q.url.split(/[?#]/)[0]); if(p.endsWith('/')) p+='index.html';
  const f=path.join(root,path.normalize(p)); if(!f.startsWith(path.resolve(root))||!fs.existsSync(f)||fs.statSync(f).isDirectory()){ r.writeHead(404); return r.end(); }
  const b=fs.readFileSync(f), h={'content-type':MIME[f.split('.').pop()]||'application/octet-stream','accept-ranges':'bytes'}; const m=/bytes=(\d+)-(\d*)/.exec(q.headers.range||'');
  if(m){ const s=+m[1],e=m[2]?+m[2]:b.length-1; r.writeHead(206,{...h,'content-range':`bytes ${s}-${e}/${b.length}`,'content-length':e-s+1}); return r.end(b.subarray(s,e+1)); }
  r.writeHead(200,{...h,'content-length':b.length}); r.end(b); });
const FD=path.join(__dirname,'fonts');
const face=(fam,w,f)=>`@font-face{font-family:"${fam}";font-weight:${w};src:url(data:font/ttf;base64,${fs.readFileSync(path.join(FD,f)).toString('base64')})}`;
const FCSS=[['Alexandria',400,'Alexandria-Regular.ttf'],['Alexandria',500,'Alexandria-Medium.ttf'],['Alexandria',600,'Alexandria-SemiBold.ttf'],['Alexandria',700,'Alexandria-Bold.ttf'],['Alexandria',800,'Alexandria-ExtraBold.ttf'],
 ['IBM Plex Sans Arabic',400,'IBMPlexSansArabic-Regular.ttf'],['IBM Plex Sans Arabic',500,'IBMPlexSansArabic-Medium.ttf'],['IBM Plex Sans Arabic',600,'IBMPlexSansArabic-SemiBold.ttf'],['IBM Plex Sans Arabic',700,'IBMPlexSansArabic-Bold.ttf'],['Noto Kufi Arabic',700,'NotoKufiArabic-Bold.ttf']].map(a=>face(...a)).join('\n');
const LIB=fs.readFileSync(path.join(__dirname,'inpage.js'),'utf8');
(async()=>{
  await new Promise(r=>srv.listen(0,'127.0.0.1',r)); const base=`http://127.0.0.1:${srv.address().port}`;
  fs.mkdirSync(out+'/r',{recursive:true}); fs.mkdirSync(out+'/web',{recursive:true});
  const br=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox','--autoplay-policy=no-user-gesture-required']});
  const cx=await br.newContext({viewport:{width:1600,height:900},deviceScaleFactor:2});
  await cx.route('**/*',r=>{ const u=r.request().url(); if(u.startsWith(base)||u.startsWith('data:')) return r.continue(); if(u.includes('fonts.googleapis.com')) return r.fulfill({contentType:'text/css',body:FCSS}); return r.abort(); });
  /* إيقاف العد التصاعدي للأرقام: نقرأ القيمة النهائية دائمًا */
  await cx.addInitScript(()=>{ const o=window.matchMedia.bind(window); window.matchMedia=q=>/prefers-reduced-motion/.test(q)?{matches:true,media:q,addEventListener(){},removeEventListener(){},addListener(){},removeListener(){}}:o(q); });
  const pg=await cx.newPage(); pg.on('pageerror',e=>console.error('pageerror',e.message));
  await pg.goto(base+urlPath,{waitUntil:'load'}); await pg.evaluate(()=>document.fonts.ready);
  const n=await pg.evaluate(()=>document.querySelectorAll('.sc').length), title=await pg.title();
  const chapters=await pg.evaluate(()=>[...document.querySelectorAll('.ch span')].map(x=>x.textContent));
  const nav=await pg.evaluate(async()=>{ const o={day:{},feat:{}}; for(const [a,k] of [['goDay','day'],['goFeat','feat']]) for(const v of new Set([...document.querySelectorAll('[data-go-'+k+']')].map(e=>e.dataset[a]))){ document.querySelector(`[data-go-${k}="${v}"]`).click(); o[k][v]=+location.hash.slice(2)-1; } return o; });
  const deck={nav,title,chapters,url:urlPath,slides:[]}; let rid=0;
  for(let i=0;i<n;i++){ if(only&&!only.split(',').includes(String(i+1))) continue;
    let states=1;
    for(let st=0;st<states;st++){
      await pg.goto('about:blank'); await pg.goto(base+urlPath+'#s'+(i+1),{waitUntil:'load'});
      await pg.evaluate(()=>document.fonts.ready); await pg.addScriptTag({content:LIB});
      states=await pg.evaluate(()=>X.states());
      const fr=await pg.evaluate(()=>!!document.querySelector('.sc.on iframe'));
      await pg.evaluate(()=>X.imgs()); if(fr) await pg.waitForTimeout(2600); else await pg.waitForTimeout(120);
      await pg.evaluate(s=>X.settle(s),st);
      const f=`s${String(i+1).padStart(2,'0')}_${st}`; await pg.waitForTimeout(80);
      await pg.screenshot({path:`${out}/web/${f}.jpg`,type:'jpeg',quality:85,scale:'css'});
      const s=await pg.evaluate(()=>X.extract()); s.web=i; s.state=st; s.file=f;
      for(const it of s.items) if(it.raster){ const nm=`r/${++rid}.png`; const c=it.cap||it;
        await pg.evaluate(([id,m])=>X.iso(id,m),[it.raster,it.mode]);
        await pg.screenshot({path:out+'/'+nm,clip:{x:c.x,y:c.y,width:c.w,height:c.h},omitBackground:it.mode!=='opaque'});
        await pg.evaluate(()=>X.iso(null)); it.src=nm; it.k='pic'; }
      deck.slides.push(s);
    }
    process.stdout.write(`${i+1}/${n} `);
  }
  fs.writeFileSync(out+'/deck.json',JSON.stringify(deck,null,1)); console.log('\nstates',deck.slides.length); await br.close(); srv.close();
})().catch(e=>{ console.error(e); process.exit(1); });
