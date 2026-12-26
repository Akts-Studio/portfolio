import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from kit import *
KARTON='#c98f56'
def koli(w,d,h,yer,rot=0,renk=KARTON,p=None,bant='#e9d3ae',logo=True):
    g=bos(yer,(0,0,rot)); 
    if p:g.parent=p
    kutu(w,d,h,mat(renk,.85,bump=.25),g,(0,0,h/2),r=.015); b=mat(bant,.4)
    kutu(.17,d+.004,.004,b,g,(0,0,h),r=.001); kutu(.17,.004,h*.28,b,g,(0,-d/2,h*.86),r=.001)
    kutu(w-.02,.003,.006,mat('#7d5530',.9),g,(0,0,h+.001),r=.0005)
    if logo: kutu(min(.5,w*.4),.004,min(.34,h*.4),mat('#fffaf3',.6),g,(-w*.22,-d/2,h*.34),r=.001); kutu(min(.34,w*.28),.004,.035,mat('#1b1b1b',.6),g,(-w*.22,-d/2-.002,h*.38),r=.001); kutu(min(.24,w*.2),.004,.03,mat('#1b1b1b',.6),g,(-w*.25,-d/2-.002,h*.3),r=.001)
    return g
def isiklar(t=(0,0,1),k=1,sicak='#fff1e0',soguk='#e6efff'):
    isik((-6,-4.5,7),t,900*k,3.2,renk=sicak); isik((7,-5,3.5),t,240*k,5,renk=soguk); isik((2.5,3.4,7.5),t,420*k,2.5)
def fener(yer,s=1,p=None):
    g=bos(yer,(0,0,0),s); 
    if p:g.parent=p
    pr=mat('#d6a64a',.25,1); cam=mat('#ffd98a',.3,emis=2.6)
    silindir(.17,.36,cam,g,(0,0,0),n=6,bev=0); 
    for z in(-.2,.2): silindir(.21,.04,pr,g,(0,0,z),n=6,bev=.008)
    for i in range(6): a=math.radians(60*i); silindir(.012,.4,pr,g,(.19*math.cos(a),.19*math.sin(a),0),bev=0,n=12)
    silindir(.2,.18,pr,g,(0,0,.31),n=6,r2=.03,bev=0); halka(.045,.01,pr,g,(0,0,.44),(90,0,0)); return g
def kemer(w,h,d,ic,m,yer,p=None):
    """sivri kemerli duvar levhası: dış dikdörtgen, içi boş"""
    def yay(w,h,n=40):
        r=w*1.0; P=[(-w/2,0)]; y0=h-math.sqrt(r*r-(w/2)**2)
        for i in range(n+1):
            x=-w/2+w/2*i/n; P.append((x,y0+math.sqrt(max(0,r*r-(w/2-x)**2))))
        return P+[(-x,y) for x,y in P[::-1][1:]]
    cu=bpy.data.curves.new('k','CURVE'); cu.dimensions='2D'; cu.fill_mode='BOTH'; cu.extrude=d/2; cu.bevel_depth=.025; cu.bevel_resolution=4
    for P in(yay(w,h),yay(w-2*ic,h-ic*1.4)):
        s=cu.splines.new('POLY'); s.points.add(len(P)-1); s.use_cyclic_u=True
        for i,(x,y) in enumerate(P): s.points[i].co=(x,y,0,1)
    o=bpy.data.objects.new('k',cu); bpy.context.collection.objects.link(o); o.location=yer; o.rotation_euler=(math.pi/2,0,0); return koy(o,m,p)
def hilal(yer,r,m,p=None):
    P=[]; d=.22*r; r2=.86*r; x=(r*r-r2*r2+d*d)/(2*d); a=math.acos(x/r); b=math.acos((x-d)/r2)
    for i in range(61): t=a+(2*math.pi-2*a)*i/60; P.append((r*math.cos(t),r*math.sin(t)))
    for i in range(61): t=(2*math.pi-b)-(2*math.pi-2*b)*i/60; P.append((d+r2*math.cos(t),r2*math.sin(t)))
    cu=bpy.data.curves.new('h','CURVE'); cu.dimensions='2D'; cu.fill_mode='BOTH'; cu.extrude=.03; cu.bevel_depth=.012; sp=cu.splines.new('POLY'); sp.points.add(len(P)-1); sp.use_cyclic_u=True
    for i,(x,y) in enumerate(P): sp.points[i].co=(x,y,0,1)
    o=bpy.data.objects.new('h',cu); bpy.context.collection.objects.link(o); o.location=yer; o.rotation_euler=(math.pi/2,math.radians(-35),0); return koy(o,m,p)
def dambil(yer,rot=(0,0,0),s=1,renk='#17181a'):
    g=bos(yer,rot,s); k=mat('#b9bcc2',.22,1); silindir(.075,1.1,k,g,rot=(0,90,0),bev=.01)
    for sg in(1,-1):
        silindir(.44,.4,mat(renk,.5,coat=.3),g,(sg*.62,0,0),(0,90,0),bev=.07,n=6); silindir(.24,.42,k,g,(sg*.62,0,0),(0,90,0),bev=.02)
    return g
def kitap(yer,w,d,h,renk,rot=0):
    g=bos(yer,(0,0,rot)); m=mat(renk,.6,bump=.1); kutu(w,d,.035,m,g,(0,0,.018),r=.012); kutu(w,d,.035,m,g,(0,0,h-.018),r=.012); kutu(w-.05,d-.06,h-.05,mat('#f7f3e8',.9),g,(.0,.0,h/2),r=.005); kutu(w,.04,h,m,g,(0,-d/2+.01,h/2),r=.015); return g
def makara(yer,rot,R,m,s=1):
    g=bos(yer,rot,s); 
    for z in(-.14,.14):
        cu=bpy.data.curves.new('k','CURVE'); cu.dimensions='2D'; cu.fill_mode='BOTH'; cu.extrude=.02; cu.bevel_depth=.012; cu.bevel_resolution=3
        D=[(0,0,R)]+[(R*.58*math.cos(math.radians(72*i+18)),R*.58*math.sin(math.radians(72*i+18)),R*.24) for i in range(5)]+[(0,0,R*.09)]
        for cx,cy,r in D:
            sp=cu.splines.new('POLY'); sp.points.add(63); sp.use_cyclic_u=True
            for i in range(64): a=2*math.pi*i/64; sp.points[i].co=(cx+r*math.cos(a),cy+r*math.sin(a),0,1)
        o=bpy.data.objects.new('k',cu); bpy.context.collection.objects.link(o); o.location=(0,0,z); koy(o,m,g)
    silindir(R*.84,.24,mat('#141414',.25,coat=.6),g,bev=.01); return g
def ada(yer,s=1,p=None,degirmen=True):
    g=bos(yer,(0,0,0),s); 
    random.seed(4)
    cim=mat('#5fbf4a',.8); toprak=mat('#a97a4e',.9); tas=mat('#8d6a48',.9)
    silindir(1.5,.16,cim,g,(0,0,0),n=18,bev=.05); o=silindir(.35,1.5,toprak,g,(0,0,-.82),n=11,r2=1.42,bev=0); o.modifiers.clear()
    for q in o.data.polygons:q.use_smooth=False
    for a,r,h in((40,1.05,.9),(75,1.15,.65),(150,1.1,.75)):
        x,y=r*math.cos(math.radians(a)),r*math.sin(math.radians(a)); silindir(.05,.3,tas,g,(x,y,.2),bev=0,n=8)
        for i in range(3):
            o=silindir(.32-.07*i,h*.5,mat(['#2f8f5b','#38a268','#49b877'][i],.8),g,(x,y,.35+h*.26*i+.12),n=7,r2=.02,bev=0); o.modifiers.clear()
            for q in o.data.polygons:q.use_smooth=False
    if degirmen:
        k=mat('#fff4dd',.7); silindir(.36,1.25,k,g,(-.35,.25,.68),n=8,r2=.25,bev=.01); silindir(.34,.35,mat('#e8623a',.6),g,(-.35,.25,1.46),n=8,r2=.02,bev=0)
        c=bos((-.35,-.1,1.25),(0,22,0)); c.parent=g; silindir(.06,.16,mat('#f4b93e',.5),c,rot=(90,0,0))
        for i in range(4): kk=bos((0,-.04,0),(0,90*i,0)); kk.parent=c; kutu(.03,.03,.85,mat('#7a5331',.8),kk,(0,0,.42),r=.005); kutu(.2,.015,.6,mat('#fffaf0',.8),kk,(.1,0,.52),r=.005)
    return g
def pilot(yer,rot=0,s=1):
    once=set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=os.path.expanduser('~/Developer/yorunge/public/yorunge/pilot.glb')); yeni=[o for o in bpy.data.objects if o not in once]
    g=bos(yer,(0,0,rot),s)
    for o in yeni:
        if o.parent is None:o.parent=g
    return g
def anahtar(yer,w=1.6,acik=True,govde='#f4f4f2',top='#ffffff',rot=(0,0,0),p=None):
    g=bos(yer,rot); 
    if p:g.parent=p
    h=w*.56; sekil(yuvarlak(w,h,h/2*.999,24),.26,mat(govde,.35,coat=.4),g,.06,6,(0,0,.13)); silindir(h*.4,.2,mat(top,.25,coat=.7),g,((w-h)/2*(1 if acik else -1),0,.3),bev=.06); return g
# ───────── sahneler
def paketsoft():
    basla(); studyo('#c2501a'); isiklar((0,0,1.3)); 
    koli(3.9,2.7,1.25,(-.35,.3,0),-6); d=dizustu('paketsoft-d.png',(-.35,.12,1.255),-10,16)
    koli(1.5,1.4,1.5,(2.75,.5,0),14); koli(1.05,1.0,.8,(2.65,.55,1.5),-9); koli(1.0,.9,.62,(3.0,-1.35,0),-20)
    telefon('paketsoft-m.png',(1.95,-1.5,.0),10,9,s=1.0,oran=844/390,ust=1); koli(1.35,1.2,.95,(-3.35,.9,0),18); koli(.7,.6,.45,(-3.15,-1.1,0),-14)
    kamera((-1.1,-11.5,3.3),(-.1,0,1.6),57,(0,-.3,1.6),4)
def avantaj():
    basla(); studyo('#1d4f86'); isiklar((0,0,1.7),1.15); mv=mat('#123f73',.35,coat=.4); tu=mat('#ff6a00',.35,coat=.5)
    for x in(-3.2,3.2):
        for y in(.2,1.7):
            kutu(.16,.13,5.2,mv,None,(x,y,2.6),r=.01)
        for z in(.7,1.7,2.7,3.7): kutu(.06,1.4,.06,mv,None,(x,.95,z),(28,0,0),r=.01)
    for z in(.35,2.62,4.75):
        for y in(.12,1.78): kutu(6.3,.09,.24,tu,None,(0,y,z+(.3 if z>2 and z<4 else 0)),r=.012)
        kutu(6.2,1.6,.05,mat('#d9b483',.8,bump=.2),None,(0,.95,z+.14+(.3 if z>2 and z<4 else 0)),r=.005)
    dizustu('avantaj-d.png',(-1.0,.75,.52),-8,14,s=.98)
    koli(1.15,1.1,1.0,(2.35,.95,.52),6); koli(.8,.8,.5,(2.3,.9,1.52),-12); koli(.62,.9,.7,(-2.8,.9,.52),4)
    random.seed(2); x=-2.95
    for w,h in((1.0,1.2),(.7,.8),(1.25,1.05),(.9,1.45),(1.2,.85)): koli(w,1.15,h,(x+w/2,.95,3.09),random.uniform(-4,4)); x+=w+.09
    telefon('avantaj-m.png',(1.25,.0,.0),-6,0,s=1.0,oran=844/390).location=(1.3,.3,.52)
    kamera((-1.6,-10.8,2.75),(0,.6,2.1),60,(0,.4,1.6),4)
def blankreel():
    basla(); studyo('#f2b705'); isiklar((0,0,1.3)); sy=mat('#1a1a1a',.35,coat=.5); by=mat('#f7f4ea',.35,coat=.5)
    dizustu('blankreel-d.png',(-.75,.1,0),-9,17); 
    makara((2.75,1.1,1.32),(90,0,12),1.32,by); makara((-3.35,1.35,1.02),(90,0,-14),1.02,sy); makara((3.35,-.95,.18),(0,0,20),.72,by)
    telefon('blankreel-m.png',(1.75,-.85,0),9,8,s=1.2,oran=844/390)
    kamera((-1.0,-11.2,3.0),(-.05,0,1.3),54,(0,-.4,1.2),4)
def mehtapp():
    basla(); studyo('#0f5240'); isiklar((0,0,1.6),1.0); a=mat('#14614c',.6,bump=.05); pr=mat('#d6a64a',.22,1)
    kutu(9,3.2,.22,a,None,(0,.6,.11),r=.03); kutu(5.4,2.4,.22,a,None,(0,.7,.33),r=.03)
    kemer(3.1,4.1,.5,.36,a,(0,1.25,.44)); kemer(2.2,3.2,.5,.05,pr,(0,1.0,.44))
    for sg in(-1,1): kemer(1.9,2.6,.4,.24,a,(sg*3.05,1.35,.22))
    telefon('mehtapp.png',(0,.15,.44),0,5,s=1.35,renk='#0c1a15')
    hilal((0,1.25,4.98),.3,pr); fener((-1.25,.0,.68)); fener((1.42,-.3,.63),.8); fener((-3.05,1.3,1.9),.9); fener((3.05,1.3,1.9),.9)
    for sg in(-1,1): silindir(.008,.6,pr,None,(sg*3.05,1.3,2.55),bev=0)
    isik((0,.9,3.4),(0,0,1.4),30,.6,renk='#ffd28a'); kamera((-1.9,-11.5,2.6),(0,.5,2.62),48,(0,0,1.6),4)
def studytrack():
    basla(); studyo('#a9d3bb'); isiklar((0,0,1.2),.92)
    kitap((-.2,.4,0),3.6,2.4,.42,'#1c6b4f',-6); kitap((-.05,.45,.42),3.2,2.2,.34,'#f3efe2',4); kitap((-.25,.4,.76),2.9,2.0,.3,'#e8674a',-3)
    telefon('study1.png',(-.75,-.15,1.06),12,12,s=1.25,oran=2340/1080,renk='#26332c'); telefon('study2.png',(.65,.35,1.06),-10,8,s=1.25,oran=2340/1080,renk='#26332c')
    g=bos((2.6,.2,0)); silindir(.45,1.15,mat('#f3efe2',.5),g,(0,0,.575)); silindir(.4,.02,mat('#20382d',.9),g,(0,0,1.15))
    for i,(r,x,y,a,b) in enumerate((('#e8674a',.1,.05,8,-10),('#1c6b4f',-.12,.1,-7,-8),('#f0b83c',.05,-.12,4,9))):
        k=bos((x,y,.35),(a,b,0)); k.parent=g; silindir(.055,1.6,mat(r,.4,coat=.4),k,(0,0,.8),n=6,bev=0); silindir(.055,.17,mat('#e9cfa2',.8),k,(0,0,1.685),n=6,r2=.012,bev=0)
    silindir(.62,.34,mat('#f3efe2',.5),None,(-2.95,-.1,.17)); saat('saat.png',(-2.95,-.38,.92),(72,0,8),1.55)
    kamera((-.7,-11,3.1),(-.1,0,1.5),56,(0,-.2,1.6),4)
def fit():
    basla(); studyo('#8f1717'); isiklar((0,0,1.1),1.1)
    silindir(1.75,.3,mat('#a81d1d',.55),None,(0,.3,.15)); silindir(1.25,.3,mat('#a81d1d',.55),None,(0,.3,.45)); telefon('fit.png',(0,.15,.6),0,6,s=1.5,renk='#141414')
    dambil((-2.55,-.35,.39),(0,0,28)); dambil((2.75,.9,.39),(0,0,-35)); dambil((2.3,-.9,.39),(0,0,12))
    for i,(r,c) in enumerate(((1.25,'#17181a'),(1.0,'#17181a'))): 
        g=bos((-2.7,1.9-.32*i,r),(80,0,16)); silindir(r,.26,mat(c,.5,coat=.2),g,bev=.08); halka(r*.72,.05,mat('#c62a2a',.4),g,(0,0,.13)); silindir(.18,.3,mat('#b9bcc2',.22,1),g)
    kamera((-1.2,-11,2.7),(0,.2,1.7),55,(0,0,1.8),4)
def yorunge():
    basla(); studyo('#5cb7ea'); isiklar((0,0,1.6),1.1); b=mat('#ffffff',.95)
    ada((2.25,.9,2.15),1.0); ada((-3.3,1.7,2.9),.55,degirmen=False)
    for x,y,z,s in((-3.0,-.2,.35,1),(3.5,-.9,.4,.9),(1.2,2.6,.6,1.3)):
        for dx,dz,r in((0,0,.5),(.5,-.08,.38),(-.48,-.1,.36),(.15,.25,.36)): kure(r*s,b,None,(x+dx*s,y,z+dz*s),(1,.8,.75))
    dizustu('yorunge-d.png',(-.8,-.1,0),-8,16); pilot((1.75,-.95,0),-14,.95)
    kamera((-1.0,-11.2,2.9),(0,0,1.8),53,(0,-.4,1.4),4.5)
def ui():
    basla(); studyo('#d9dbdf'); isiklar((0,0,1.2),.85); ak=mat('#fbfbfa',.3,coat=.5); si=mat('#131416',.3,coat=.6); ko=mat('#131416',.3,coat=.6)
    dizustu('ui-d.png',(-.55,.25,0),-9,17,renk='#3a3c40')
    anahtar((2.45,-1.15,0),1.7,govde='#131416',rot=(0,0,-14)); 
    g=bos((2.75,1.2,0),(0,0,-10)); sekil(yuvarlak(2.0,1.0,.49,24),.42,si,g,.09,6,(0,0,1.05),(78,0,0)); kutu(1.6,.7,.55,ak,g,(0,.25,.275),r=.08)
    yz=bos((0,0,1.05),(78,0,0)); yz.parent=g
    kutu(.62,.075,.05,ak,yz,(0,0,.21),r=.02); kutu(.3,.075,.05,ak,yz,(.225,.095,.21),(0,0,-42),r=.02); kutu(.3,.075,.05,ak,yz,(.225,-.095,.21),(0,0,42),r=.02)
    g=bos((-2.95,-1.05,0),(0,0,16)); sekil(yuvarlak(1.9,.22,.109,16),.14,ak,g,.04,4,(0,0,.12)); sekil(yuvarlak(1.0,.22,.109,16),.16,si,g,.04,4,(-.45,0,.13)); kure(.23,ko,g,(.1,0,.25))
    g=bos((-3.15,1.15,.95),(82,0,14)); halka(.72,.17,ak,g); 
    cu=bpy.data.curves.new('y','CURVE'); cu.dimensions='3D'; cu.bevel_depth=.175; cu.bevel_resolution=8; cu.use_fill_caps=True; sp=cu.splines.new('POLY'); sp.points.add(60)
    for i in range(61): a=math.radians(90-265*i/60); sp.points[i].co=(.72*math.cos(a),.72*math.sin(a),0,1)
    o=bpy.data.objects.new('y',cu); bpy.context.collection.objects.link(o); koy(o,si,g)
    kamera((-1.0,-11.2,3.3),(-.05,0,1.2),54,(0,-.2,1.2),4)

def yazi(t,yer,boy,d,m,rot=(90,0,0),ara=0):
    cu=bpy.data.curves.new('t','FONT'); cu.body=t; cu.font=bpy.data.fonts.load(K+'/font/fg700.ttf',check_existing=True); cu.size=boy; cu.extrude=d/2; cu.bevel_depth=.022; cu.bevel_resolution=4; cu.resolution_u=24; cu.space_character=1+ara
    o=bpy.data.objects.new('t',cu); bpy.context.collection.objects.link(o); bpy.context.view_layer.update(); b=[Vector(v) for v in o.bound_box]; x0=min(v.x for v in b); x1=max(v.x for v in b); o.location=(yer[0]-(x0+x1)/2,yer[1],yer[2]); o.rotation_euler=[math.radians(a) for a in rot]; return koy(o,m),x1-x0
def zarf(yer,rot,s=1,renk='#ffffff',ic='#dbe6fb'):
    g=bos(yer,rot,s); m=mat(renk,.6); sekil(yuvarlak(2,1.3,.06),.05,m,g,.015,3)
    P=[(-.97,.62),(.97,.62),(.08,-.1),(0,-.13),(-.08,-.1)]; sekil(P[::-1],.02,mat(ic,.6),g,.008,3,(0,0,.036)); silindir(.13,.03,mat('#1f63e0',.35,coat=.5),g,(0,-.09,.055),bev=.01); return g
def mail():
    basla(); studyo('#2a66dd'); isiklar((0,0,1.3)); dizustu('mail-d.png',(-.35,.15,0),-9,16)
    zarf((2.5,.9,.95),(76,0,-14),1.35); zarf((2.95,-.75,.62),(74,8,-20),.8); zarf((-3.1,1.0,1.0),(76,-6,16),1.25); zarf((-2.95,-1.2,.05),(0,0,24),.8); zarf((.9,2.9,3.9),(80,14,-6),.9); zarf((-2.2,2.9,4.2),(80,-18,8),.7)
    kamera((-1.0,-11.2,3.0),(-.05,0,1.5),54,(0,-.4,1.2),4)
NOKTA={}
def nokta(k,x,y,z): NOKTA[k]=(x,y,z)
def dus(x,y,z=9):
    dg=bpy.context.evaluated_depsgraph_get(); ok,l,*_=bpy.context.scene.ray_cast(dg,Vector((x,y,z)),Vector((0,0,-1))); return l.z if ok else 0
def genislik(t,boy):
    o,w=yazi(t,(0,0,0),boy,.1,None) if False else (None,0)
    cu=bpy.data.curves.new('t','FONT'); cu.body=t; cu.font=bpy.data.fonts.load(K+'/font/fg700.ttf',check_existing=True); cu.size=boy; o=bpy.data.objects.new('t',cu); bpy.context.collection.objects.link(o); bpy.context.view_layer.update()
    b=[v[0] for v in o.bound_box]; r=(min(b),max(b)); bpy.data.objects.remove(o); return r
def harf(t,i,boy,cx=0):
    """t[i] harfinin dünya x ortası (yazı cx'te ortalı)"""
    T=genislik(t,boy); w=(T[0]+T[1])/2; e=genislik(t[:i+1],boy)[1]; c=genislik(t[i],boy); return cx+e-(c[1]-c[0])/2-w
def ad_isik():
    isik((-7,-6,9),(0,0,1.2),1050,3.2,renk='#fff4e8'); isik((9,-7,4.5),(0,0,1.2),420,6,renk='#eaf0ff'); isik((1.5,1.5,13),(0,0,1),480,5)
def ad_genis(kx=0.0):
    basla(); NOKTA.clear(); studyo('#dfe3ea',arka=6.5); ad_isik(); h=mat('#f1711f',.32,coat=.6); B=3.9; T='Eymen Aktaş'
    zb=.86; yazi(T,(0,0,zb),B,.95,h); kutu(15.4,.62,zb,mat('#eef0f4',.55),None,(0,.05,zb/2),r=.04); bpy.context.view_layer.update()
    X=lambda i:harf(T,i,B)
    z=dus(X(0),0); koli(1.05,.8,.72,(X(0),0,z),12); koli(.6,.55,.42,(X(0)-.1,0,z+.72),-14); 
    x=X(1); telefon('mehtapp.png',(x+.05,.0,dus(x-.32,0)-.02),12,6,s=.92,renk='#0c1a15'); nokta('mehtapp',x,0,zb+3.3)
    x=(X(2)+X(3))/2-.05; z=dus(X(2),0); dizustu('paketsoft-d.png',(x,-.1,z),-7,15,s=.8); nokta('paketsoft',x,0,z+1.0)
    pilot(((X(4)+X(6))/2-.05,-.42,0.0) if False else ((X(4)+X(6))/2+.0,-.05,zb),-6,.98); nokta('yorunge',(X(4)+X(6))/2,0,zb+1.3)
    z=dus(X(6),0); fener((X(6),0,z+.27),1.15)
    x=X(8)+.05; telefon('study1.png',(X(8)+.62,.0,dus(X(9)-.2,0)-.02),-8,6,s=.92,oran=2340/1080,renk='#26332c'); nokta('studytrack',X(8)+.62,0,zb+3.1)
    x=X(10); z=dus(x,0); makara((x+.15,0,z+.78),(84,0,-14),.78,mat('#f2b705',.35,coat=.5)); nokta('blankreel',x+.15,0,z+.8)
    dambil((8.0,-1.0,.33),(0,0,-24),.86); nokta('fit',8.0,-1.0,.45)
    koli(.8,.7,.55,(-8.55,-.6,0),18); koli(.5,.45,.34,(-7.8,-1.25,0),-12)
    kamera((kx,-19,4.1),(0,0,2.75),33.5,(0,-.3,2),5.6)
def ad_dar():
    basla(); NOKTA.clear(); studyo('#dfe3ea',arka=6.5); ad_isik(); h=mat('#f1711f',.32,coat=.6); B=3.3; b=mat('#eef0f4',.55)
    zb=.75; z2=3.55; kutu(7.6,.6,zb,b,None,(0,.05,zb/2),r=.04); kutu(7.6,1.3,z2,b,None,(0,1.5,z2/2),r=.04)
    yazi('Aktaş',(0,0,zb),B,.85,h); yazi('Eymen',(0,1.22,z2),B,.85,h); bpy.context.view_layer.update()
    X=lambda i:harf('Eymen',i,B); Y=lambda i:harf('Aktaş',i,B)
    x=(X(2)+X(3))/2; dizustu('paketsoft-d.png',(x,1.1,dus(X(2),1.2)),-7,15,s=.82); z=dus(X(0),1.2); koli(.95,.75,.65,(X(0),1.2,z),12); telefon('mehtapp.png',(X(1)-.1,1.2,dus(X(1)-.3,1.2)),12,6,s=.8,renk='#0c1a15')
    pilot((Y(3),-.05,dus(Y(3),0)),-8,.72); fener((2.95,-1.15,.27),1.2); koli(.85,.75,.58,(-2.9,-1.3,0),14); dambil((.6,-1.35,.25),(0,0,-16),.62)
    kamera((0,-19,5.0),(0,.4,3.05),52,(0,0,2.4),5.6)
def a_isareti(yer,m,s=.185):
    """akts işareti: resmî SVG'deki iki çizgi, aynı kontrol noktalarıyla boru olarak"""
    Y1=[(40,27.5),(37.8,24.5),(34.4,22.5),(30.5,22.5),(24,22.5),(19,27.8),(19,34.5),(19,41.2),(24,46.5),(30.5,46.5),(34.4,46.5),(37.8,44.5),(40,41.5)]
    Y2=[(40,22.5),(40,28),(40,35),(40,40.5),(40,44),(42,46.5),(45.5,46.5)]
    f=lambda q:Vector(((q[0]-32.2)*s,0,(49.3-q[1])*s))
    for Y in(Y1,Y2):
        cu=bpy.data.curves.new('a','CURVE'); cu.dimensions='3D'; cu.bevel_depth=2.8*s; cu.bevel_resolution=14; cu.resolution_u=40; sp=cu.splines.new('BEZIER'); n=(len(Y)-1)//3+1; sp.bezier_points.add(n-1)
        for i in range(n):
            bp=sp.bezier_points[i]; bp.handle_left_type=bp.handle_right_type='FREE'; bp.co=f(Y[3*i]); bp.handle_left=f(Y[3*i-1]) if i else bp.co; bp.handle_right=f(Y[3*i+1]) if i<n-1 else bp.co
        o=bpy.data.objects.new('a',cu); bpy.context.collection.objects.link(o); o.location=yer; koy(o,m)
        for e in(Y[0],Y[-1]): kure(2.8*s,m,None,Vector(yer)+f(e))
def studyo_akts(kx=0.0,dar=False):
    basla(); NOKTA.clear(); studyo('#2b2c30',arka=6.5); isik((-7,-6,9),(0,0,1.2),2100,3.4,renk='#fff6ec'); isik((9,-7,4.5),(0,0,1.2),620,6,renk='#e4ecff'); isik((1.5,1.5,13),(0,0,1),900,5)
    k=mat('#34363a',.45,coat=.15); a_isareti((0,1.3,.35),mat('#f3f3f0',.3,coat=.6))
    def kaide(x,y,r,h): silindir(r,h,k,None,(x,y,h/2))
    kutu(5.0,3.0,.35,k,None,(0,1.1,.175),r=.05)
    kaide(-1.95,-1.15,.7,.6); telefon('study1.png',(-1.95,-1.15,.6),8,8,s=1.05,oran=2340/1080,renk='#26332c'); nokta('studytrack',-1.95,-1.15,1.8)
    dizustu('ui-d.png',(.35,-1.75,0),-4,16,s=.84,renk='#c9ccd1'); nokta('ui',.35,-1,1.0); pilot((2.4,-1.45,0),-10,.86); nokta('yorunge',2.4,-1.45,1.0)
    kaide(-3.4,-.1,.8,1.25); telefon('mehtapp.png',(-3.4,-.1,1.25),12,8,s=1.12,renk='#0c1a15'); fener((-2.85,-.5,1.47),.6); nokta('mehtapp',-3.4,-.1,2.4)
    kaide(3.5,-.1,.8,1.25); telefon('fit.png',(3.5,-.1,1.25),-12,8,s=1.12,renk='#141414'); nokta('fit',3.5,-.1,2.4)
    if dar: kamera((0,-19,4.4),(0,0,2.55),60,(0,-1.2,1.3),5.6); return
    ada((5.75,1.4,3.6),.78); dambil((4.95,-1.2,.3),(0,0,-22),.75); makara((6.1,.3,.95),(84,0,-16),.95,mat('#f2b705',.35,coat=.5)); nokta('blankreel',6.1,.3,.95)
    kamera((kx-1.2,-19,3.5),(-1.75,0,2.7),38.8,(0,-.9,1.4),5.6)
H=dict(paketsoft=paketsoft,avantaj=avantaj,blankreel=blankreel,mehtapp=mehtapp,studytrack=studytrack,fit=fit,yorunge=yorunge,ui=ui,mail=mail,ad=ad_genis,ad_dar=ad_dar,studyo=studyo_akts,studyo_dar=lambda:studyo_akts(dar=True))
def sekans(sn,n=17,yay=1.5):
    import json
    from bpy_extras.object_utils import world_to_camera_view as wv
    H[sn](); c=bpy.context.scene.camera; x0=c.location.x; hd=Vector((0,0,2.75)) if sn=='ad' else Vector((-1.75,0,2.7)); J=[]
    A,B=[int(v) for v in os.environ.get('ARA','0,%d'%n).split(',')]
    for i in range(n):
        c.location.x=x0+yay*(2*i/(n-1)-1); c.rotation_euler=(hd-c.location).to_track_quat('-Z','Y').to_euler(); bpy.context.view_layer.update()
        w,h=(2560,1520) if sn=='ad' else(2560,1600); bpy.context.scene.render.resolution_x=w; bpy.context.scene.render.resolution_y=h
        J.append({k:[round(q,4) for q in (wv(bpy.context.scene,c,Vector(v))[0],1-wv(bpy.context.scene,c,Vector(v))[1])] for k,v in NOKTA.items()})
        if A<=i<B: ciz('sk/%s-%02d'%(sn,i),w,h,orn=int(os.environ.get('ORN','64')))
    json.dump(J,open(K+'/cikti/sk/'+sn+'.json','w'))
if __name__=='__main__':
    if os.environ.get('SEKANS'): sekans(os.environ['SEKANS']); sys.exit()
    for sn in sys.argv[sys.argv.index('--')+1:]:
        H[sn](); w,h={'ad':(2560,1520),'studyo':(2560,1600),'ad_dar':(1200,1440),'studyo_dar':(1200,1200)}.get(sn,(2000,1250)); ciz(sn,w,h,orn=int(os.environ.get('ORN','96')))
