#!/usr/bin/env python3
"""يبني ملف باوربوينت قابل للتعديل من وصف العرض (deck.json) الناتج عن extract.js:
نصوص وأشكال وجداول وفيديو أصلية، حركة ظهور وترانزيشن مثل الويب، وخطوط مضمّنة داخل الملف."""
import sys, json, io, os, struct, subprocess, hashlib, copy, re
from urllib.parse import urlparse, unquote
from PIL import Image
from lxml import etree
from pptx import Presentation
from pptx.util import Emu
from pptx.opc.package import Part
from pptx.opc.packuri import PackURI
from pptx.media import Video
from fontTools.ttLib import TTFont
HERE=os.path.dirname(os.path.abspath(__file__))
E=7620                       # 1px (مسرح 1600×900) = 7620 EMU على شريحة 13.33×7.5 إنش
A='http://schemas.openxmlformats.org/drawingml/2006/main'; PN='http://schemas.openxmlformats.org/presentationml/2006/main'
RN='http://schemas.openxmlformats.org/officeDocument/2006/relationships'; P14='http://schemas.microsoft.com/office/powerpoint/2010/main'
NS=f'xmlns:a="{A}" xmlns:p="{PN}" xmlns:r="{RN}" xmlns:p14="{P14}" xmlns:mc="http://schemas.openxmlformats.org/markup-compatibility/2006"'
esc=lambda s:re.sub('[\x00-\x08\x0b\x0c\x0e-\x1f]','',str(s)).replace('&','&amp;').replace('<','&lt;').replace('>','&gt;').replace('"','&quot;')
X=lambda s:etree.fromstring(re.sub(r'^<([\w:]+)',lambda m:f'<{m[1]} {NS}',s,count=1))
e=lambda v:int(round(v*E))
def clr(c,a=1): return f'<a:srgbClr val="{c}">'+(f'<a:alpha val="{max(0,int(a*100000))}"/>' if a<.995 else '')+'</a:srgbClr>'
fill=lambda c,a=1: f'<a:solidFill>{clr(c,a)}</a:solidFill>'

# ---------- الخطوط ----------
FACES=[('Alexandria','regular','Alexandria-Regular'),('Alexandria','bold','Alexandria-Bold'),('Alexandria Medium','regular','Alexandria-Medium'),('Alexandria SemiBold','bold','Alexandria-SemiBold'),('Alexandria ExtraBold','bold','Alexandria-ExtraBold'),
 ('IBM Plex Sans Arabic','regular','IBMPlexSansArabic-Regular'),('IBM Plex Sans Arabic','bold','IBMPlexSansArabic-Bold'),('IBM Plex Sans Arabic Medium','regular','IBMPlexSansArabic-Medium'),('IBM Plex Sans Arabic SemiBold','regular','IBMPlexSansArabic-SemiBold'),('Noto Kufi Arabic','bold','NotoKufiArabic-Bold')]
def face(f,w):
    w=int(round(w/100)*100) if w else 400
    if f=='Alexandria': return {500:('Alexandria Medium',0),600:('Alexandria SemiBold',1),700:('Alexandria',1),800:('Alexandria ExtraBold',1),900:('Alexandria ExtraBold',1)}.get(w,('Alexandria',0))
    if f=='Noto Kufi Arabic': return ('Noto Kufi Arabic',1)
    return {500:('IBM Plex Sans Arabic Medium',0),600:('IBM Plex Sans Arabic SemiBold',0),700:('IBM Plex Sans Arabic',1),800:('IBM Plex Sans Arabic',1),900:('IBM Plex Sans Arabic',1)}.get(w,('IBM Plex Sans Arabic',0))
def eot(path):
    d=open(path,'rb').read(); t=TTFont(path); o=t['OS/2']; n=t['name']; pn=o.panose
    pan=bytes([pn.bFamilyType,pn.bSerifStyle,pn.bWeight,pn.bProportion,pn.bContrast,pn.bStrokeVariation,pn.bArmStyle,pn.bLetterForm,pn.bMidline,pn.bXHeight])
    s=lambda i:(n.getDebugName(i) or '').encode('utf-16-le'); st=lambda b:struct.pack('<H',len(b))+b
    body=pan+struct.pack('<BBIHH',1,1 if o.fsSelection&1 else 0,o.usWeightClass,0,0x504C)
    body+=struct.pack('<6I',o.ulUnicodeRange1,o.ulUnicodeRange2,o.ulUnicodeRange3,o.ulUnicodeRange4,getattr(o,'ulCodePageRange1',0),getattr(o,'ulCodePageRange2',0))
    body+=struct.pack('<I',t['head'].checkSumAdjustment)+b'\0'*16+b'\0\0'+st(s(1))+b'\0\0'+st(s(2))+b'\0\0'+st(s(5))+b'\0\0'+st(s(4))+b'\0\0'+st(b'')
    size=16+len(body)+len(d); return struct.pack('<IIII',size,len(d),0x00020001,0)+body+d
def embed_fonts(prs,used):
    lst=etree.SubElement(etree.Element('x'),f'{{{PN}}}embeddedFontLst'); fam={}; k=0
    for f,kind,fn in FACES:
        if (f,kind) not in used and not (f in('Alexandria','IBM Plex Sans Arabic')): continue
        k+=1; part=Part(PackURI(f'/ppt/fonts/font{k}.fntdata'),'application/x-fontdata',prs.part.package,eot(f'{HERE}/fonts/{fn}.ttf'))
        rid=prs.part.relate_to(part,RN+'/font')
        if f not in fam:
            fam[f]=etree.SubElement(lst,f'{{{PN}}}embeddedFont'); fo=etree.SubElement(fam[f],f'{{{PN}}}font'); fo.set('typeface',f); fo.set('pitchFamily','2'); fo.set('charset','-78')
        etree.SubElement(fam[f],f'{{{PN}}}{kind}').set(f'{{{RN}}}id',rid)
    root=prs.part._element; root.find(f'{{{PN}}}notesSz').addnext(lst); root.set('embedTrueTypeFonts','1'); root.set('saveSubsetFonts','1')

# ---------- قالب نظيف ----------
def base(title):
    prs=Presentation(); prs.slide_width=Emu(12192000); prs.slide_height=Emu(6858000)
    m=prs.slide_masters[0]; keep={'Title Only','Blank'}
    for l in list(prs.slide_layouts):
        if l.name not in keep: prs.slide_layouts.remove(l)
    pos={'title':(72,92,1456,90),'body':(72,220,1456,560),'dt':(1160,834,360,48),'ftr':(530,834,540,48),'sldNum':(80,834,360,48)}
    for holder in [m,*prs.slide_layouts]:
        for sh in list(holder.placeholders):
            t=sh._element.xpath('.//p:ph')[0].get('type','body'); x,y,w,h=pos.get(t,pos['body']); sh.left,sh.top,sh.width,sh.height=[Emu(e(v)) for v in (x,y,w,h)]
    for l in prs.slide_layouts: l.name={'Title Only':'عنوان ومحتوى حر','Blank':'فارغ'}[l.name]
    th=next(r.target_part for r in m.part.rels.values() if r.reltype.endswith('/theme')); x=etree.fromstring(th.blob); q={'a':A}
    x.set('name','قطاع الوقاية')
    for tag,f in (('majorFont','Alexandria'),('minorFont','IBM Plex Sans Arabic')):
        n=x.find(f'.//a:{tag}',q); n.find('a:latin',q).set('typeface',f); n.find('a:cs',q).set('typeface',f)
        for s in n.findall('a:font',q):
            if s.get('script')=='Arab': s.set('typeface',f)
    for k,v in dict(dk1='0C1D38',lt1='FFFFFF',dk2='0F2459',lt2='F2F5FA',accent1='E2363B',accent2='0F2459',accent3='17A862',accent4='E89A10',accent5='2A5DB0',accent6='5A6A85',hlink='2A5DB0',folHlink='5A6A85').items():
        n=x.find(f'.//a:clrScheme/a:{k}',q)
        for c in list(n): n.remove(c)
        etree.SubElement(n,f'{{{A}}}srgbClr').set('val',v)
    th._blob=etree.tostring(x,xml_declaration=True,encoding='UTF-8',standalone=True)
    ts=m._element.find(f'.//{{{PN}}}titleStyle/{{{A}}}lvl1pPr'); ts.set('algn','r'); ts.set('rtl','1')
    for l in m._element.findall(f'.//{{{PN}}}bodyStyle/*'): l.set('algn','r'); l.set('rtl','1')
    cp=prs.core_properties; cp.title=title; cp.author='قطاع الوقاية — قوة الإطفاء العام'; cp.subject='عرض تقديمي'; cp.language='ar-KW'; cp.last_modified_by='قطاع الوقاية'
    return prs

class Slide:
    def __init__(s,deck,sl): s.d=deck; s.sl=sl; s.part=sl.part; s.tree=sl.shapes._spTree; s.id=10; s.anims=[]; s.media=[]; s.sphastext={}
    def nid(s): s.id+=1; return s.id

used=set()
def rpr(r,tag='a:rPr'):
    f,b=face(r['f'],r['w']); used.add((f,'bold' if b else 'regular')); c=r.get('c') or {'c':'0C1D38','a':1}
    sp=f' spc="{int(round(r["sp"]*60))}"' if r.get('sp') and not re.search('[\u0600-\u06ff]',r.get('t','')) else ''
    ar=re.search('[\u0600-\u06ff]',r.get('t','')); lang='ar-KW' if ar else 'en-US'
    return f'<{tag} lang="{lang}" sz="{max(100,int(round(r["z"]*60)))}" b="{b}" i="{int(bool(r.get("i")))}"{sp} dirty="0">{fill(c["c"],c["a"])}<a:latin typeface="{f}"/><a:ea typeface="{f}"/><a:cs typeface="{f}"/><a:sym typeface="{f}"/></{tag}>'
def paras(t):
    out=''; last=None; ls=f'<a:lnSpc><a:spcPts val="{int(round(t["lh"]*60))}"/></a:lnSpc>' if t['n']>1 else '<a:lnSpc><a:spcPct val="100000"/></a:lnSpc>'
    ppr=f'<a:pPr marL="0" indent="0" algn="{t["al"]}" rtl="{int(t["rtl"])}">{ls}<a:spcBef><a:spcPts val="0"/></a:spcBef><a:spcAft><a:spcPts val="0"/></a:spcAft><a:buNone/></a:pPr>'
    for r in t['runs']:
        if r.get('br'): out+=f'<a:br>{rpr(last)}</a:br>' if last else '<a:br/>'; continue
        out+=f'<a:r>{rpr(r)}<a:t>{esc(r["t"])}</a:t></a:r>'; last=r
    return f'<a:p>{ppr}{out}{rpr(last,"a:endParaRPr")}</a:p>'
def body(t,box=None):
    """box: مستطيل الشكل الحاوي؛ بدونه يُرجع مستطيل صندوق النص أيضًا"""
    n=t['n']; tw=t['tr']-t['tl']; x,w=t['x'],t['w']; wrap='square'
    shift=max(0,(t['lh']-1.25*max(r['z'] for r in t['runs'] if 'z' in r))/2*.8) if n>1 else 0
    if n==1: wrap='none'   # سطر واحد في الويب = سطر واحد في الباوربوينت، ما ينكسر لو اختلف قياس الخط
    else:
        s=4
        if t['al']=='r': x-=s; w+=s
        elif t['al']=='l': w+=s
        else: x-=s/2; w+=s
    y0,y1=t['top']-shift,t['bot']-shift
    if box: l,tp,r_,b=[max(0,v) for v in (x-box['x'],y0-box['y'],box['x']+box['w']-x-w,box['y']+box['h']-y1)]
    else: l=tp=r_=b=0
    vert=' vertOverflow="overflow" horzOverflow="overflow"'
    bp=f'<a:bodyPr{vert} wrap="{wrap}" lIns="{e(l)}" tIns="{e(tp)}" rIns="{e(r_)}" bIns="{e(b)}" rtlCol="1" anchor="{"ctr" if n==1 else "t"}" anchorCtr="0"><a:noAutofit/></a:bodyPr>'
    return bp+'<a:lstStyle/>'+paras(t), dict(x=x,y=y0,w=w,h=y1-y0)
xfrm=lambda b,tag='a:xfrm':f'<{tag}><a:off x="{e(b["x"])}" y="{e(b["y"])}"/><a:ext cx="{max(1,e(b["w"]))}" cy="{max(1,e(b["h"]))}"/></{tag}>'
def geom(b,rr):
    if not rr or max(rr)<.6: return '<a:prstGeom prst="rect"><a:avLst/></a:prstGeom>'
    w,h=b['w'],b['h']; m=min(w,h); a=lambda r:int(min(50000,max(0,r)/m*100000)); eq=lambda p,q:abs(p-q)<.8
    if all(eq(r,rr[0]) for r in rr):
        if rr[0]>=m/2-.6: return '<a:prstGeom prst="ellipse"><a:avLst/></a:prstGeom>' if abs(w-h)<1 else '<a:prstGeom prst="roundRect"><a:avLst><a:gd name="adj" fmla="val 50000"/></a:avLst></a:prstGeom>'
        return f'<a:prstGeom prst="roundRect"><a:avLst><a:gd name="adj" fmla="val {a(rr[0])}"/></a:avLst></a:prstGeom>'
    if eq(rr[0],rr[1]) and eq(rr[2],rr[3]): return f'<a:prstGeom prst="round2SameRect"><a:avLst><a:gd name="adj1" fmla="val {a(rr[0])}"/><a:gd name="adj2" fmla="val {a(rr[2])}"/></a:avLst></a:prstGeom>'
    W,H=e(w),e(h); q=[e(r) for r in rr]
    return cust(W,H,f'<a:moveTo><a:pt x="{q[0]}" y="0"/></a:moveTo>'+ln(W-q[1],0)+arc(q[1],q[1],270)+ln(W,H-q[2])+arc(q[2],q[2],0)+ln(q[3],H)+arc(q[3],q[3],90)+ln(0,q[0])+arc(q[0],q[0],180)+'<a:close/>')
ln=lambda x,y:f'<a:lnTo><a:pt x="{int(x)}" y="{int(y)}"/></a:lnTo>'
arc=lambda rx,ry,st,sw=90:f'<a:arcTo wR="{int(rx)}" hR="{int(ry)}" stAng="{st*60000}" swAng="{sw*60000}"/>' if rx>0 and ry>0 else ''
cust=lambda W,H,p:f'<a:custGeom><a:avLst/><a:gdLst/><a:ahLst/><a:cxnLst/><a:rect l="0" t="0" r="r" b="b"/><a:pathLst><a:path w="{W}" h="{H}">{p}</a:path></a:pathLst></a:custGeom>'
def side(b,rr,k,w):
    """حد من جهة واحدة يتبع انحناء الزاوية كما في الويب"""
    x,y,W,H=b['x'],b['y'],b['w'],b['h']; r1,r2={'t':(0,1),'r':(1,2),'b':(3,2),'l':(0,3)}[k]; r1,r2=(rr or [0]*4)[r1],(rr or [0]*4)[r2]
    if max(r1,r2)<1: return {'t':dict(x=x,y=y,w=W,h=w),'b':dict(x=x,y=y+H-w,w=W,h=w),'l':dict(x=x,y=y,w=w,h=H),'r':dict(x=x+W-w,y=y,w=w,h=H)}[k],'<a:prstGeom prst="rect"><a:avLst/></a:prstGeom>'
    R=max(r1,r2,w); a,c,t=e(r1),e(r2),e(w); mv=lambda px,py:f'<a:moveTo><a:pt x="{int(px)}" y="{int(py)}"/></a:moveTo>'; D=e(R)
    if k=='t': WW=e(W); return dict(x=x,y=y,w=W,h=R),cust(WW,D,mv(0,a)+arc(a,a,180)+ln(WW-c,0)+arc(c,c,270)+(ln(WW,t) if c<t else '')+arc(c,c-t,0,-90)+ln(a,t)+arc(a,a-t,270,-90)+'<a:close/>')
    if k=='b': WW=e(W); return dict(x=x,y=y+H-R,w=W,h=R),cust(WW,D,mv(0,D-a)+arc(a,a,180,-90)+ln(WW-c,D)+arc(c,c,90,-90)+arc(c,c-t,0,90)+ln(a,D-t)+arc(a,a-t,90,90)+'<a:close/>')
    HH=e(H)
    if k=='r': return dict(x=x+W-R,y=y,w=R,h=H),cust(D,HH,mv(D-a,0)+arc(a,a,270)+ln(D,HH-c)+arc(c,c,0)+arc(c-t,c,90,-90)+ln(D-t,a)+arc(a-t,a,0,-90)+'<a:close/>')
    return dict(x=x,y=y,w=R,h=H),cust(D,HH,mv(a,0)+arc(a,a,270,-90)+ln(0,HH-c)+arc(c,c,180,-90)+arc(c-t,c,90,90)+ln(t,a)+arc(a-t,a,180,90)+'<a:close/>')
def shadow(s):
    import math
    d=math.hypot(s['x'],s['y']); ang=(math.degrees(math.atan2(s['y'],s['x']))%360) if d else 0
    return f'<a:effectLst><a:outerShdw blurRad="{e(s["b"])}" dist="{e(d)}" dir="{int(ang*60000)}" algn="ctr" rotWithShape="0">{clr(s["c"],s["a"])}</a:outerShdw></a:effectLst>'
def sp(S,b,g,fl='<a:noFill/>',line='<a:ln><a:noFill/></a:ln>',eff='',tx=None,name='شكل',title=False,tbox=False,hl=''):
    i=S.nid(); ph='<p:ph type="title"/>' if title else ''; S.sphastext[i]=bool(tx)
    tb=tx or '<a:bodyPr rtlCol="1" anchor="ctr"/><a:lstStyle/><a:p><a:endParaRPr lang="ar-KW" sz="1200"/></a:p>'
    x=X(f'<p:sp><p:nvSpPr><p:cNvPr id="{i}" name="{esc(name)[:60]} {i}">{hl}</p:cNvPr><p:cNvSpPr{" txBox=%s1%s"%(chr(34),chr(34)) if tbox else ""}>{"<a:spLocks noGrp=%s1%s/>"%(chr(34),chr(34)) if title else ""}</p:cNvSpPr><p:nvPr>{ph}</p:nvPr></p:nvSpPr><p:spPr>{xfrm(b)}{g}{fl}{line}{eff}</p:spPr><p:txBody>{tb}</p:txBody></p:sp>'); return x,i
def strip(b,side_,R):
    import math
    w,h=b['w'],b['h']; pts=[]; y0=R-math.sqrt(max(0,R*R-(R-w)**2)); N=8
    for i in range(N+1): y=y0+(R-y0)*i/N; pts.append((w-(R-math.sqrt(max(0,R*R-(R-y)**2))),y))
    out=[(0,y0)]+pts+[(x,h-y) for x,y in reversed(pts)]+[(0,h-y0)]
    if side_=='l': out=[(w-x,y) for x,y in out]
    return cust(e(w),e(h),f'<a:moveTo><a:pt x="{e(out[0][0])}" y="{e(out[0][1])}"/></a:moveTo>'+''.join(ln(e(x),e(y)) for x,y in out[1:])+'<a:close/>')
def boxes(S,it):
    if it.get('strip'): return [sp(S,it,strip(it,it['strip'],it['sr']),fill(it['fill']['c'],it['fill']['a']),name='حد')]
    out=[]; b=it; rr=it.get('rr'); bd=it.get('bd') or {}; t=it.get('text'); sh=it.get('sh') or []
    for s in sh:
        if s['s']>0 and s['b']==0: q=dict(x=b['x']-s['s']+s['x'],y=b['y']-s['s']+s['y'],w=b['w']+2*s['s'],h=b['h']+2*s['s']); out.append(sp(S,q,geom(q,[r+s['s'] for r in rr] if rr else None),fill(s['c'],s['a']),name='إطار'))
    f='<a:noFill/>'
    if it.get('grad'):
        g=it['grad']; f='<a:gradFill rotWithShape="1"><a:gsLst>'+''.join(f'<a:gs pos="{int(s["p"]*1000)}">{clr(s["col"]["c"],s["col"]["a"])}</a:gs>' for s in g['st'])+f'</a:gsLst><a:lin ang="{int(((g["ang"]-90)%360)*60000)}" scaled="0"/></a:gradFill>'
    elif it.get('fill'): f=fill(it['fill']['c'],it['fill']['a'])
    vals=list(bd.values()); uni=len(vals)==4 and all((v['w'],v['c'],v['d'])==(vals[0]['w'],vals[0]['c'],vals[0]['d']) for v in vals)
    line='<a:ln><a:noFill/></a:ln>'; q=dict(x=b['x'],y=b['y'],w=b['w'],h=b['h']); r2=rr
    if uni:
        w=vals[0]['w']; q=dict(x=b['x']+w/2,y=b['y']+w/2,w=b['w']-w,h=b['h']-w); r2=[max(0,r-w/2) for r in rr] if rr else None
        dash={'dashed':'<a:prstDash val="dash"/>','dotted':'<a:prstDash val="sysDot"/>'}.get(vals[0]['d'],''); line=f'<a:ln w="{e(w)}">{fill(vals[0]["c"],vals[0]["a"])}{dash}</a:ln>'
    drop=next((s for s in sh if s['b']>0),None); eff=shadow(drop) if drop and f!='<a:noFill/>' else ''
    if f!='<a:noFill/>' or uni or t:
        tx=None
        if t: tx,_=body(t,q)
        out.append(sp(S,q,geom(q,r2),f,line,eff,tx,name=(''.join(r.get('t','') for r in t['runs'])[:34] if t else 'خلفية')))
    if not uni and len(bd)==3 and vals[0]['d']=='dashed' and 'b' not in bd:
        w=vals[0]['w']; W,H,r=e(b['w']-w),e(b['h']-w/2),e((rr or [0])[0]); p=f'<a:moveTo><a:pt x="0" y="{H}"/></a:moveTo>'+ln(0,r)+arc(r,r,180)+ln(W-r,0)+arc(r,r,270)+ln(W,H)
        out.append(sp(S,dict(x=b['x']+w/2,y=b['y']+w/2,w=b['w']-w,h=b['h']-w/2),cust(W,H,p),'<a:noFill/>',f'<a:ln w="{e(w)}">{fill(vals[0]["c"],vals[0]["a"])}<a:prstDash val="dash"/></a:ln>',name='إطار متقطع'))
    elif not uni:
        for k,v in bd.items():
            qb,g=side(b,rr,k,v['w']); out.append(sp(S,qb,g,fill(v['c'],v['a']),name='حد'))
    return out

# ---------- الصور ----------
cache={}
def local(root,url):
    p=unquote(urlparse(url).path) if url.startswith('http') else url; return os.path.join(root,p.lstrip('/'))
def image(S,path,dispw,mx=2400):
    key=(path,mx)
    if key not in cache:
        im=Image.open(path); im.load(); im.info={}
        if im.mode in('P','LA','PA'): im=im.convert('RGBA')
        if min(im.size)<900 and os.path.basename(path)=='qr.png': k=max(1,1000//min(im.size)); im=im.resize((im.width*k,im.height*k),Image.NEAREST)
        if max(im.size)>mx: k=mx/max(im.size); im=im.resize((round(im.width*k),round(im.height*k)),Image.LANCZOS)
        al=im.mode=='RGBA' and im.getchannel('A').getextrema()[0]<250
        if al: bio=io.BytesIO(); im.save(bio,'PNG',compress_level=9,dpi=(96,96))
        else:
            im=im.convert('RGB'); bio=io.BytesIO(); im.save(bio,'JPEG',quality=91,subsampling=0,dpi=(96,96)); p=io.BytesIO(); im.save(p,'PNG',compress_level=9,dpi=(96,96))
            if p.tell()<bio.tell()*1.35: bio=p
        cache[key]=(bio.getvalue(),im.size)
    blob,size=cache[key]; return S.part.get_or_add_image_part(io.BytesIO(blob))[1],size
def trim(path):
    im=Image.open(path).convert('RGBA'); bb=im.getchannel('A').point(lambda v:255 if v>2 else 0).getbbox(); W,H=im.size
    if not bb: return None
    if bb==(0,0,W,H): return path,(0,0,1,1)
    p=path.replace('.png','_t.png'); im.crop(bb).save(p,compress_level=6); return p,(bb[0]/W,bb[1]/H,bb[2]/W,bb[3]/H)
def fit(it,nw,nh):
    x,y,w,h=it['x'],it['y'],it['w'],it['h']; f=it.get('fit','fill')
    pos=[float(v[:-1])/100 if v.endswith('%') else .5 for v in (it.get('op') or '50% 50%').split()[:2]]+[.5]
    if f in('contain','cover','scale-down'):
        k=(min if f!='cover' else max)(w/nw,h/nh); 
        if f=='scale-down': k=min(1,k)
        dw,dh=nw*k,nh*k; x+=(w-dw)*pos[0]; y+=(h-dh)*pos[1]
        full=dict(x=x,y=y,w=dw,h=dh); vis=dict(it) if f=='cover' else dict(full)
    else: full=dict(x=x,y=y,w=w,h=h); vis=dict(full)
    c=it.get('clip'); l,t,r,b=vis['x'],vis['y'],vis['x']+vis['w'],vis['y']+vis['h']
    if c: l,t,r,b=max(l,c['x']),max(t,c['y']),min(r,c['x']+c['w']),min(b,c['y']+c['h'])
    if r-l<1 or b-t<1: return None
    src=[max(0,int(round(v*100000))) for v in ((l-full['x'])/full['w'],(t-full['y'])/full['h'],(full['x']+full['w']-r)/full['w'],(full['y']+full['h']-b)/full['h'])]
    return dict(x=l,y=t,w=r-l,h=b-t),src
def pic(S,it,root,out):
    if it.get('raster'):
        path=os.path.join(out,it['src']); b=dict(x=it['x'],y=it['y'],w=it['w'],h=it['h']); src=[0]*4
        if it['mode']!='opaque':
            t=trim(path)
            if not t: return None
            path,(l,tp,r,bt)=t; b=dict(x=it['x']+l*it['w'],y=it['y']+tp*it['h'],w=(r-l)*it['w'],h=(bt-tp)*it['h'])
        rid,_=image(S,path,b['w'])
    else:
        path=local(root,it['src'] if it['src'].startswith('http') else os.path.join(S.d['url'],it['src'])); rid,(iw,ih)=image(S,path,it['w']); q=fit(it,iw,ih)
        if not q: return None
        b,src=q
    rr=it.get('rr')
    if rr and not it.get('raster') and (abs(b['w']-it['w'])>3 or abs(b['h']-it['h'])>3) and not it.get('clip'): rr=None
    if rr and it.get('fit')=='contain' and (abs(b['w']-it['w'])>12 or abs(b['h']-it['h'])>12): rr=None
    al=it.get('al',1); am=f'<a:alphaModFix amt="{int(al*100000)}"/>' if al<.99 else ''; i=S.nid(); alt=esc(it.get('alt') or '')
    sr=f'<a:srcRect l="{src[0]}" t="{src[1]}" r="{src[2]}" b="{src[3]}"/>' if any(src) else ''
    return X(f'<p:pic><p:nvPicPr><p:cNvPr id="{i}" name="صورة {i}" descr="{alt}"/><p:cNvPicPr><a:picLocks noChangeAspect="1"/></p:cNvPicPr><p:nvPr/></p:nvPicPr><p:blipFill><a:blip r:embed="{rid}">{am}</a:blip>{sr}<a:stretch><a:fillRect/></a:stretch></p:blipFill><p:spPr>{xfrm(b)}{geom(b,rr)}{shadow(it["sh"]) if it.get("sh") else ""}</p:spPr></p:pic>'),i
def video(S,it,root,out):
    path=local(root,it['src'] if it['src'].startswith('http') else os.path.join(S.d['url'],it['src']))
    pr=json.loads(subprocess.check_output(['ffprobe','-v','error','-select_streams','v:0','-show_entries','stream=width,height:format=duration','-of','json',path])); vw,vh=pr['streams'][0]['width'],pr['streams'][0]['height']; dur=int(float(pr['format']['duration'])*1000)
    ps=None
    if it.get('poster'):
        ps=local(root,os.path.join(S.d['url'],it['poster'])); im=Image.open(ps)
        if abs(im.width/im.height-vw/vh)>.02: ps=None
    if not ps:
        ps=f'{out}/r/{os.path.basename(path)}.jpg'
        if not os.path.exists(ps): # أوضح لقطة من الفيديو تكون الغلاف
            best=0; fx={'cover_1003_1_.mp4':1.7,'cover_1029.mp4':1.9,'cover_KFFm6a7in.mp4':.2,'cover_AlSahab_Inspection.mp4':.2}.get(os.path.basename(path))
            for t in ([fx] if fx is not None else range(0,min(9,max(1,dur//1000)))):
                q=f'{ps}.{t}.jpg'; subprocess.check_call(['ffmpeg','-v','error','-y','-ss',str(t+.5),'-i',path,'-frames:v','1','-q:v','3',q])
                if os.path.exists(q):
                    g=Image.open(q).convert('L').resize((480,270)); from PIL import ImageChops,ImageStat; d=[ImageStat.Stat(ImageChops.difference(g,ImageChops.offset(g,*o))).mean[0] for o in ((2,0),(0,2))]
                    if min(d)>best: best=min(d); os.replace(q,ps)  # وضوح بالاتجاهين: يستبعد لقطات الانتقال المهزوزة
    if it['bgv']: # بداية كل موضوع: الباوربوينت بصورة ثابتة بدون فيديو (طلب عبدالرزاق 22 ديسمبر)، والفيديو يبقى في التفاعلي فقط
        b,src=fit(it,vw,vh); prid,_=image(S,ps,b['w']); i=S.nid(); sr=f'<a:srcRect l="{src[0]}" t="{src[1]}" r="{src[2]}" b="{src[3]}"/>' if any(src) else ''
        return X(f'<p:pic><p:nvPicPr><p:cNvPr id="{i}" name="خلفية {i}" descr="صورة من الميدان"/><p:cNvPicPr><a:picLocks noChangeAspect="1"/></p:cNvPicPr><p:nvPr/></p:nvPicPr><p:blipFill><a:blip r:embed="{prid}"/>{sr}<a:stretch><a:fillRect/></a:stretch></p:blipFill><p:spPr><a:xfrm><a:off x="{e(b["x"])}" y="{e(b["y"])}"/><a:ext cx="{e(b["w"])}" cy="{e(b["h"])}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></p:spPr></p:pic>'),i
    b,src=fit(it,vw,vh); prid,_=image(S,ps,b['w']); mrid,vrid=S.part.get_or_add_video_media_part(Video.from_path_or_file_like(path,'video/mp4')); i=S.nid()
    sr=f'<a:srcRect l="{src[0]}" t="{src[1]}" r="{src[2]}" b="{src[3]}"/>' if any(src) else ''
    S.media.append(dict(id=i,dur=dur,mute=it['bgv'] or it.get('mute'),loop=it['bgv'] or it.get('loop')))
    return X(f'<p:pic><p:nvPicPr><p:cNvPr id="{i}" name="فيديو {i}"><a:hlinkClick r:id="" action="ppaction://media"/></p:cNvPr><p:cNvPicPr><a:picLocks noChangeAspect="1"/></p:cNvPicPr><p:nvPr><a:videoFile r:link="{vrid}"/><p:extLst><p:ext uri="{{DAA4B4D4-6D71-4841-9C94-3DE7FCFB9230}}"><p14:media r:embed="{mrid}"/></p:ext></p:extLst></p:nvPr></p:nvPicPr><p:blipFill><a:blip r:embed="{prid}"/>{sr}<a:stretch><a:fillRect/></a:stretch></p:blipFill><p:spPr>{xfrm(b)}{geom(b,it.get("rr"))}</p:spPr></p:pic>'),i

# ---------- الجداول: أصلية وقابلة للتعديل، والأعمدة مرتبة من اليمين بصريًا على أي جهاز ----------
def mix(q):
    if not q or q.get('a',1)>.995: return q
    v=[round(int(q['c'][i:i+2],16)*q['a']+255*(1-q['a'])) for i in (0,2,4)]; return {**q,'c':'%02X%02X%02X'%tuple(v),'a':1}
def table(S,it):
    xs=sorted({round(v) for r in it['rows'] for c in r['cells'] for v in (c['x'],c['x']+c['w'])}); u=[]
    for v in xs:
        if not u or v-u[-1]>3: u.append(v)
    ix=lambda v:min(range(len(u)),key=lambda k:abs(u[k]-v)); nc=len(u)-1; nr=len(it['rows']); G=[[None]*nc for _ in range(nr)]
    for ri,r in enumerate(it['rows']):
        for c in r['cells']:
            a,b=ix(c['x']),ix(c['x']+c['w'])
            for rr in range(ri,min(nr,ri+c['rs'])):
                for k in range(a,b): G[rr][k]=(c,rr==ri and k==a,b-a,c['rs'],rr>ri,k>a)
    rows=''; no='<a:noFill/>'
    for ri,r in enumerate(it['rows']):
        rows+=f'<a:tr h="{e(r["h"])}">'
        for k in range(nc):
            g=G[ri][k]
            if g is None: rows+='<a:tc><a:txBody><a:bodyPr/><a:lstStyle/><a:p><a:endParaRPr sz="800"/></a:p></a:txBody><a:tcPr/></a:tc>'; continue
            c,head,cs,rs,vm,hm=g; at=(f' gridSpan="{cs}"' if cs>1 and not hm else '')+(f' rowSpan="{rs}"' if rs>1 and not vm else '')+(' hMerge="1"' if hm else '')+(' vMerge="1"' if vm else '')
            tx=paras(c['t']) if head and c.get('t') else '<a:p><a:endParaRPr lang="ar-KW" sz="800"/></a:p>'
            L=lambda tag,q,w=1:f'<a:{tag} w="{e(w)}">{fill(mix(q)["c"])}</a:{tag}>' if q else f'<a:{tag} w="0">{no}</a:{tag}>'
            br=c.get('bs'); bot=it['rows'][ri+1]['cells'][0].get('bt') if ri+1<nr and it['rows'][ri+1]['cells'] else {'c':'0C1D38','a':.13}
            mv=max(0,min(3,(c["h"]-c["t"]["lh"]*c["t"]["n"])/2)) if c.get("t") else 3
            if mv<3 and c.get("t"): tx=tx.replace('<a:spcPct val="100000"/>',f'<a:spcPts val="{int(round(c["t"]["lh"]*60))}"/>')  # صفوف متراصّة: ارتفاع سطر ثابت مثل الويب
            pr=f'<a:tcPr marL="{e(c["pl"]*.45)}" marR="{e(c["pr"]*.7)}" marT="{e(mv)}" marB="{e(mv)}" anchor="ctr">{L("lnL",{"c":"0C1D38","a":.13} if k==0 else None)}{L("lnR",br if br and br.get("c") else ({"c":"0C1D38","a":.13} if k+cs>=nc else None),(br or {}).get("w",1) if br and br.get("c") else 1)}{L("lnT",c.get("bt"))}{L("lnB",bot)}{fill(mix(c["bg"])["c"]) if c.get("bg") else no}</a:tcPr>'
            rows+=f'<a:tc{at}><a:txBody><a:bodyPr/><a:lstStyle/>{tx}</a:txBody>{pr}</a:tc>'
        rows+='</a:tr>'
    i=S.nid(); b=dict(x=u[0],y=it['y'],w=u[-1]-u[0],h=it['h'])
    return X(f'<p:graphicFrame><p:nvGraphicFramePr><p:cNvPr id="{i}" name="جدول {i}"/><p:cNvGraphicFramePr><a:graphicFrameLocks noGrp="1"/></p:cNvGraphicFramePr><p:nvPr/></p:nvGraphicFramePr>{xfrm(b,"p:xfrm")}<a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/table"><a:tbl><a:tblPr firstRow="1"><a:tableStyleId>{{2D5ABB26-0587-4C30-8999-92F81FD0307C}}</a:tableStyleId></a:tblPr><a:tblGrid>{"".join(f"<a:gridCol w={chr(34)}{e(u[k+1]-u[k])}{chr(34)}/>" for k in range(nc))}</a:tblGrid>{rows}</a:tbl></a:graphicData></a:graphic></p:graphicFrame>'),i

def group(S,els,name):
    bb=[]
    for x,_ in els:
        o=x.find(f'.//{{{A}}}off'); s=x.find(f'.//{{{A}}}ext[@cx]'); bb.append((int(o.get('x')),int(o.get('y')),int(o.get('x'))+int(s.get('cx')),int(o.get('y'))+int(s.get('cy'))))
    l,t,r,b=min(q[0] for q in bb),min(q[1] for q in bb),max(q[2] for q in bb),max(q[3] for q in bb); i=S.nid()
    g=X(f'<p:grpSp><p:nvGrpSpPr><p:cNvPr id="{i}" name="{esc(name)} {i}"/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr><a:xfrm><a:off x="{l}" y="{t}"/><a:ext cx="{r-l}" cy="{b-t}"/><a:chOff x="{l}" y="{t}"/><a:chExt cx="{r-l}" cy="{b-t}"/></a:xfrm></p:grpSpPr></p:grpSp>')
    for x,_ in els: g.append(x)
    return g,i

# ---------- الحركة ----------
def timing(S):
    if not S.anims and not S.media: return None
    k=[2]; 
    def n(): k[0]+=1; return k[0]
    tgt=lambda i:f'<p:tgtEl><p:spTgt spid="{i}"/></p:tgtEl>'; cond=lambda d:f'<p:stCondLst><p:cond delay="{d}"/></p:stCondLst>'
    def beh(i,attr,u,dec=''): return f'<p:cBhvr additive="base"><p:cTn id="{n()}" dur="{u}"{dec} fill="hold"/>{tgt(i)}<p:attrNameLst><p:attrName>{attr}</p:attrName></p:attrNameLst></p:cBhvr>'
    def anim(i,attr,a,b,u): return f'<p:anim calcmode="lin" valueType="num">{beh(i,attr,u," decel=%s100000%s"%(chr(34),chr(34)))}<p:tavLst><p:tav tm="0"><p:val><p:strVal val="{a}"/></p:val></p:tav><p:tav tm="100000"><p:val><p:strVal val="{b}"/></p:val></p:tav></p:tavLst></p:anim>'
    fx=''; bld=''; outer,inner=n(),n()
    for m in S.media: fx+=f'<p:par><p:cTn id="{n()}" presetID="1" presetClass="mediacall" presetSubtype="0" fill="hold" nodeType="withEffect">{cond(0)}<p:childTnLst><p:cmd type="call" cmd="playFrom(0.0)"><p:cBhvr><p:cTn id="{n()}" dur="{m["dur"]}" fill="hold"/>{tgt(m["id"])}</p:cBhvr></p:cmd></p:childTnLst></p:cTn></p:par>'
    for a in sorted(S.anims,key=lambda a:a['d']):
        i,u=a['id'],a['u']; pid,sub,flt={'rise':(42,0,'fade'),'fade':(10,0,'fade'),'zoom':(53,0,'fade'),'wipe':(22,{'r':2,'l':8,'b':4}.get(a.get('from'),2),{'r':'wipe(right)','l':'wipe(left)','b':'wipe(down)'}.get(a.get('from'),'wipe(right)'))}[a['t']]
        isp=i in S.sphastext; grp=' grpId="0"' if isp else ''
        c=n(); body_=f'<p:set><p:cBhvr><p:cTn id="{n()}" dur="1" fill="hold">{cond(0)}</p:cTn>{tgt(i)}<p:attrNameLst><p:attrName>style.visibility</p:attrName></p:attrNameLst></p:cBhvr><p:to><p:strVal val="visible"/></p:to></p:set>'
        if a['t']=='zoom': body_+=anim(i,'ppt_w','#ppt_w*0.2','#ppt_w',u)+anim(i,'ppt_h','#ppt_h*0.2','#ppt_h',u)
        body_+=f'<p:animEffect transition="in" filter="{flt}"><p:cBhvr><p:cTn id="{n()}" dur="{u}"/>{tgt(i)}</p:cBhvr></p:animEffect>'
        if a['t']=='rise': body_+=anim(i,'ppt_x','#ppt_x','#ppt_x',u)+anim(i,'ppt_y','#ppt_y+.023','#ppt_y',u)
        fx+=f'<p:par><p:cTn id="{c}" presetID="{pid}" presetClass="entr" presetSubtype="{sub}" fill="hold"{grp} nodeType="withEffect">{cond(a["d"])}<p:childTnLst>{body_}</p:childTnLst></p:cTn></p:par>'
        if isp: bld+=f'<p:bldP spid="{i}" grpId="0"{"" if S.sphastext[i] else " animBg=%s1%s"%(chr(34),chr(34))}/>'
    med=''.join(f'<p:video><p:cMediaNode vol="80000"{" mute=%s1%s"%(chr(34),chr(34)) if m["mute"] else ""}><p:cTn id="{n()}"{" repeatCount=%sindefinite%s"%(chr(34),chr(34)) if m["loop"] else ""} fill="hold" display="0"><p:stCondLst><p:cond delay="indefinite"/></p:stCondLst></p:cTn>{tgt(m["id"])}</p:cMediaNode></p:video>' for m in S.media)
    return X(f'<p:timing><p:tnLst><p:par><p:cTn id="1" dur="indefinite" restart="never" nodeType="tmRoot"><p:childTnLst><p:seq concurrent="1" nextAc="seek"><p:cTn id="2" dur="indefinite" nodeType="mainSeq"><p:childTnLst><p:par><p:cTn id="{outer}" fill="hold"><p:stCondLst><p:cond delay="indefinite"/><p:cond evt="onBegin" delay="0"><p:tn val="2"/></p:cond></p:stCondLst><p:childTnLst><p:par><p:cTn id="{inner}" fill="hold">{cond(0)}<p:childTnLst>{fx}</p:childTnLst></p:cTn></p:par></p:childTnLst></p:cTn></p:par></p:childTnLst></p:cTn><p:prevCondLst><p:cond evt="onPrev" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:prevCondLst><p:nextCondLst><p:cond evt="onNext" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:nextCondLst></p:seq>{med}</p:childTnLst></p:cTn></p:par></p:tnLst>{"<p:bldLst>"+bld+"</p:bldLst>" if bld else ""}</p:timing>')
def transition(adv=None):
    at=f' advTm="{adv}"' if adv else ''
    return X(f'<mc:AlternateContent><mc:Choice Requires="p14"><p:transition spd="med" p14:dur="550"{at}><p:fade/></p:transition></mc:Choice><mc:Fallback><p:transition spd="med"{at}><p:fade/></p:transition></mc:Fallback></mc:AlternateContent>')
STEP=[1600,4200,4200,4600]

def main(root,out,dst):
    d=json.load(open(out+'/deck.json')); prs=base(d['title'].split(' — ')[0]); L={l.name:l for l in prs.slide_layouts}; first={}; slides=[]; hits=[]
    for n,s in enumerate(d['slides']): first.setdefault(s['web'],n)
    for s in d['slides']:
        sl=prs.slides.add_slide(L['عنوان ومحتوى حر']); 
        for p in list(sl.placeholders): p._element.getparent().remove(p._element)
        S=Slide(d,sl); slides.append(S); c=sl._element.find(f'{{{PN}}}cSld'); c.insert(0,X(f'<p:bg><p:bgPr>{fill(s["bg"])}<a:effectLst/></p:bgPr></p:bg>'))
        buf=[]; cur=None; hast=False
        def flush():
            nonlocal buf,cur
            if not buf: cur=None; return
            if len(buf)==1: el,i=buf[0]
            else: el,i=group(S,buf,'عنصر' if cur[0]!='chrome' else 'شريط العرض')
            S.tree.append(el)
            if cur[1]: S.anims.append({**cur[1],'id':i})
            buf=[]; cur=None
        for it in s['items']:
            k=it['k']; g=(it.get('g') or ('chrome' if it.get('chrome') else None)); an=it.get('an'); solo=k in('table','video') or (g is None and an) or (it.get('title') and not hast)
            if k=='box': els=boxes(S,it)
            elif k=='text':
                tx,b=body(it['text']); ti=bool(it.get('title')) and not hast; els=[sp(S,b,'<a:prstGeom prst="rect"><a:avLst/></a:prstGeom>',tx=tx,name='عنوان' if ti else ''.join(r.get('t','') for r in it['text']['runs'])[:34],title=ti,tbox=not ti)]; hast=hast or ti
            elif k=='arrow': els=[sp(S,it,f'<a:prstGeom prst="{"rightArrow" if it.get("d")=="r" else "leftArrow"}"><a:avLst><a:gd name="adj1" fmla="val 46000"/><a:gd name="adj2" fmla="val 88000"/></a:avLst></a:prstGeom>',fill(it['c']),name='سهم')]
            elif k=='pic': els=[pic(S,it,root,out)]
            elif k=='video': els=[video(S,it,root,out)]
            elif k=='table': els=[table(S,it)]
            els=[x for x in els if x is not None]
            if not els: continue
            if solo:
                flush()
                for el,i in els:
                    S.tree.append(el)
                    if an: S.anims.append({**an,'id':i})
                continue
            key=(g,an)
            if cur is None or cur[0]!=g or g is None: flush(); cur=key
            buf+=els
            if g is None: flush()
        flush()
        if not hast: # عنوان خارج الشريحة لقارئ الشاشة وقائمة الشرائح
            pass
        for h in s['hits']: hits.append((S,h,s))
        adv=STEP[s['step']] if s.get('step') is not None and s['step']<4 else None
        cm=sl._element.find(f'{{{PN}}}clrMapOvr'); tr=transition(adv); cm.addnext(tr); tm=timing(S)
        if tm is not None: tr.addnext(tm)
    days={s2.get('day'):0 for s2 in d['slides']}
    chs={}
    for n,s in enumerate(d['slides']): chs.setdefault(s['ch'],n)
    nav=d.get('nav',{})
    for S,h,s in hits:
        to=None; hl=None
        if h.get('link'):
            u=h['link']; m=re.match(r'http://127\.0\.0\.1:\d+(/.*)',u); u='https://razoogkuw.github.io'+m[1] if m else u
            if h.get('name','').startswith('كل المشاريع') or u.rstrip('/').endswith('kff-prevention-projects') : continue
            rid=S.part.relate_to(u,RN+'/hyperlink',is_external=True); hl=f'<a:hlinkClick r:id="{rid}" tooltip="{esc(u)}"/>'
        else:
            if h.get('ch') is not None: to=chs.get(int(h['ch']))
            elif h.get('tl') is not None: to=first[s['web']]+int(h['tl'])
            elif h.get('day'): to=first.get(nav['day'].get(h['day']))
            elif h.get('feat'): to=first.get(nav['feat'].get(h['feat']))
            if to is None or slides[to] is S: continue
            rid=S.part.relate_to(slides[to].part,RN+'/slide'); hl=f'<a:hlinkClick r:id="{rid}" action="ppaction://hlinksldjump"/>'
        el,_=sp(S,h,'<a:prstGeom prst="rect"><a:avLst/></a:prstGeom>',fill('FFFFFF',0),name='رابط: '+h.get('name','')[:30],hl=hl); S.tree.append(el)
    # أقسام باوربوينت = فصول العرض
    ids=[x.get('id') for x in prs.part._element.find(f'{{{PN}}}sldIdLst')]; sec=''
    import uuid
    for c,nm in enumerate(d['chapters']):
        m=[ids[n] for n,s in enumerate(d['slides']) if s['ch']==c]
        if m: sec+=f'<p14:section name="{esc(nm)}" id="{{{str(uuid.uuid5(uuid.NAMESPACE_URL,d["url"]+nm)).upper()}}}"><p14:sldIdLst>'+''.join(f'<p14:sldId id="{i}"/>' for i in m)+'</p14:sldIdLst></p14:section>'
    root_=prs.part._element; ext=root_.find(f'{{{PN}}}extLst')
    if ext is None: ext=etree.SubElement(root_,f'{{{PN}}}extLst')
    ext.append(X(f'<p:ext uri="{{521415D9-36F7-43E2-AB2F-B90AF26B5E84}}"><p14:sectionLst>{sec}</p14:sectionLst></p:ext>'))
    embed_fonts(prs,used); prs.save(dst); print(os.path.basename(dst),len(slides),'slides',round(os.path.getsize(dst)/1e6,1),'MB')
if __name__=='__main__': main(*sys.argv[1:4])
