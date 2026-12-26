import bpy, math, os, sys, random
from mathutils import Vector, Euler
K=os.path.dirname(os.path.abspath(__file__)); TEX=K+'/tex/'
def srgb(h):
    h=h.lstrip('#'); c=[int(h[i:i+2],16)/255 for i in(0,2,4)]
    return tuple((x/12.92 if x<=.04045 else((x+.055)/1.055)**2.4) for x in c)+(1,)
_m={}
def mat(renk,r=.5,metal=0,coat=0,sheen=0,emis=0,trans=0,bump=0):
    k=(renk,r,metal,coat,sheen,emis,trans,bump)
    if k in _m:return _m[k]
    m=bpy.data.materials.new(str(k)); m.use_nodes=True; n=m.node_tree; b=n.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value=srgb(renk); b.inputs['Roughness'].default_value=r; b.inputs['Metallic'].default_value=metal
    b.inputs['Coat Weight'].default_value=coat; b.inputs['Coat Roughness'].default_value=.08; b.inputs['Sheen Weight'].default_value=sheen
    b.inputs['Transmission Weight'].default_value=trans
    if emis: b.inputs['Emission Color'].default_value=srgb(renk); b.inputs['Emission Strength'].default_value=emis
    if bump:
        t=n.nodes.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value=90; t.inputs['Detail'].default_value=6
        u=n.nodes.new('ShaderNodeBump'); u.inputs['Strength'].default_value=bump; u.inputs['Distance'].default_value=.01
        n.links.new(t.outputs['Fac'],u.inputs['Height']); n.links.new(u.outputs['Normal'],b.inputs['Normal'])
    _m[k]=m; return m
def ekran_mat(f,guc=1.0):
    m=bpy.data.materials.new('E'+f); m.use_nodes=True; n=m.node_tree; b=n.nodes['Principled BSDF']
    t=n.nodes.new('ShaderNodeTexImage'); t.image=bpy.data.images.load(TEX+f,check_existing=True); t.interpolation='Cubic'; t.extension='EXTEND'
    b.inputs['Base Color'].default_value=(0,0,0,1); b.inputs['Roughness'].default_value=.3; b.inputs['Specular IOR Level'].default_value=.08
    n.links.new(t.outputs['Color'],b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value=guc; return m
def koy(o,m=None,p=None):
    if m: o.data.materials.clear(); o.data.materials.append(m)
    if p: o.parent=p
    return o
def bos(yer=(0,0,0),rot=(0,0,0),s=1):
    e=bpy.data.objects.new('g',None); bpy.context.collection.objects.link(e); e.location=yer; e.rotation_euler=[math.radians(a) for a in rot]; e.scale=(s,)*3; return e
def yuvarlak(w,h,r,n=14):
    P=[]
    for cx,cy,a0 in((w/2-r,h/2-r,0),(-w/2+r,h/2-r,90),(-w/2+r,-h/2+r,180),(w/2-r,-h/2+r,270)):
        for i in range(n+1):
            a=math.radians(a0+90*i/n); P.append((cx+r*math.cos(a),cy+r*math.sin(a)))
    return P
def sekil(P,d,m,p=None,bevel=.02,seg=4,yer=(0,0,0),rot=(0,0,0)):
    """XY'de çokgen, Z'de d kalınlık, kenarı yumuşak"""
    n=len(P); v=[(x,y,-d/2) for x,y in P]+[(x,y,d/2) for x,y in P]
    f=[tuple(range(n))[::-1],tuple(range(n,2*n))]+[(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n)]
    me=bpy.data.meshes.new('s'); me.from_pydata(v,[],f); me.update(); o=bpy.data.objects.new('s',me); bpy.context.collection.objects.link(o)
    if bevel:
        b=o.modifiers.new('b','BEVEL'); b.width=bevel; b.segments=seg; b.limit_method='ANGLE'; b.angle_limit=math.radians(40); b.harden_normals=False
    for q in me.polygons:q.use_smooth=True
    e=o.modifiers.new('n','WEIGHTED_NORMAL'); e.keep_sharp=True
    o.location=yer; o.rotation_euler=[math.radians(a) for a in rot]; return koy(o,m,p)
def levha(w,h,r,m,p,yer,rot=(0,0,0),kirp=None):
    """UV'li yuvarlak köşeli düz ekran (XY)"""
    P=yuvarlak(w,h,r); me=bpy.data.meshes.new('e'); me.from_pydata([(x,y,0) for x,y in P],[],[tuple(range(len(P)))]); uv=me.uv_layers.new()
    a,b,c,d=kirp or(0,0,1,1)
    for i,l in enumerate(me.loops): x,y=P[l.vertex_index]; uv.data[i].uv=(a+(x/w+.5)*(c-a),b+(y/h+.5)*(d-b))
    o=bpy.data.objects.new('e',me); bpy.context.collection.objects.link(o); o.location=yer; o.rotation_euler=[math.radians(a) for a in rot]; return koy(o,m,p)
def kutu(w,d,h,m,p=None,yer=(0,0,0),rot=(0,0,0),r=.03):
    bpy.ops.mesh.primitive_cube_add(size=1); o=bpy.context.object; o.scale=(w,d,h); bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    b=o.modifiers.new('b','BEVEL'); b.width=r; b.segments=4
    for q in o.data.polygons:q.use_smooth=True
    o.modifiers.new('n','WEIGHTED_NORMAL'); o.location=yer; o.rotation_euler=[math.radians(a) for a in rot]; return koy(o,m,p)
def silindir(r,h,m,p=None,yer=(0,0,0),rot=(0,0,0),bev=.03,n=96,r2=None):
    if r2 is None: bpy.ops.mesh.primitive_cylinder_add(radius=r,depth=h,vertices=n)
    else: bpy.ops.mesh.primitive_cone_add(radius1=r,radius2=r2,depth=h,vertices=n)
    o=bpy.context.object
    if bev: b=o.modifiers.new('b','BEVEL'); b.width=bev; b.segments=5; b.limit_method='ANGLE'
    for q in o.data.polygons:q.use_smooth=True
    o.modifiers.new('n','WEIGHTED_NORMAL'); o.location=yer; o.rotation_euler=[math.radians(a) for a in rot]; return koy(o,m,p)
def kure(r,m,p=None,yer=(0,0,0),s=(1,1,1)):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r,segments=64,ring_count=32); o=bpy.context.object; o.scale=s; o.location=yer
    for q in o.data.polygons:q.use_smooth=True
    return koy(o,m,p)
def halka(R,r,m,p=None,yer=(0,0,0),rot=(0,0,0)):
    bpy.ops.mesh.primitive_torus_add(major_radius=R,minor_radius=r,major_segments=96,minor_segments=24); o=bpy.context.object; o.location=yer; o.rotation_euler=[math.radians(a) for a in rot]
    for q in o.data.polygons:q.use_smooth=True
    return koy(o,m,p)
# ── cihazlar: yerel düzlem XY, yüz +Z; g'yi 90° X döndürünce dik durur, alt kenarı y=0
def telefon(f,yer=(0,0,0),yon=0,egim=0,renk='#1b1c1f',s=1,oran=20/9,kirp=None,guc=1,ust=None):
    g=bos(yer,(0,0,yon),s); i=bos((0,0,0),(90-egim,0,0)); i.parent=g
    w=.75; h=w*oran+.02; 
    sekil(yuvarlak(w,h,.115),.08,mat(renk,.28,1),i,.022,5,(0,h/2,0))
    levha(w-.022,h-.022,.106,mat('#050506',.1,coat=1),i,(0,h/2,.0405))
    levha(w-.05,h-.05,.094,ekran_mat(f,guc),i,(0,h/2,.0412),kirp=kirp)
    k=silindir(.017,.002,mat('#020203',.1,coat=1),i,(0,h-.075,.0425),bev=0)
    kutu(.012,.16,.03,mat(renk,.28,1),i,(w/2+.003,h*.66,0),r=.005); kutu(.012,.28,.03,mat(renk,.28,1),i,(w/2+.003,h*.8,0),r=.005)
    return g
def dizustu(f,yer=(0,0,0),yon=0,aci=18,renk='#c9ccd1',s=1,guc=1):
    g=bos(yer,(0,0,yon),s); w,d=3.1,2.15; al=mat(renk,.32,1); koyu=mat('#17181a',.55)
    sekil(yuvarlak(w,d,.13),.085,al,g,.03,5,(0,0,.0425))
    kutu(2.66,.98,.006,mat('#0e0f11',.6),g,(0,.36,.0845),r=.002)
    for sat in range(5):
        n=[14,14,13,12,9][sat]; x=-1.31
        for j in range(n):
            gw=2.62/n
            if sat==4: gw=[.2,.2,.2,.24,1.0,.24,.2,.17,.17][j]
            kutu(gw-.025,.165,.018,koyu,g,(x+gw/2,.75-.195*sat,.093),r=.008); x+=gw
    levha(1.05,.66,.05,mat(renk,.24,1),g,(0,-.62,.0862))
    kapak=bos((0,d/2-.02,.085),(90-aci,0,0)); kapak.parent=g; h=2.03
    sekil(yuvarlak(w,h,.13),.05,al,kapak,.02,5,(0,h/2,-.02)); 
    levha(w-.03,h-.03,.12,mat('#050506',.12,coat=1),kapak,(0,h/2,.0056)); levha(w-.13,(w-.13)/1.6,.05,ekran_mat(f,guc),kapak,(0,h/2+.02,.0066))
    return g
def saat(f,yer=(0,0,0),rot=(90,0,0),s=1,renk='#2a2c30',kayis='#1f3b30'):
    g=bos(yer,rot,s); silindir(.24,.1,mat(renk,.25,1),g,bev=.025); levha(.42,.42,.2099,mat('#030303',.1,coat=1),g,(0,0,.0505)); levha(.385,.385,.192,ekran_mat(f),g,(0,0,.0512)); 
    silindir(.025,.05,mat(renk,.25,1),g,(.255,.06,0),(0,90,0),bev=.01)
    for sg in(1,-1):
        for i in range(9):
            a=i/8; y=sg*(.24+.33*math.sin(a*1.35)); z=-.01-.5*(1-math.cos(a*1.6)); kutu(.23,.1,.04,mat(kayis,.7),g,(0,y,z),(-sg*a*85,0,0),r=.018)
    return g
def studyo(zemin,duvar=None,egri=2.2,arka=4.5):
    """Kesintisiz fon: zemin arkaya kıvrılır"""
    P=[(-14,0)]; 
    for i in range(33): a=math.radians(90*i/32); P.append((arka-egri+egri*math.sin(a),egri-egri*math.cos(a)))
    P.append((arka,14)); v=[];f=[]
    for y,z in P: v+= [(-22,y,z),(22,y,z)]
    for i in range(len(P)-1): f.append((2*i,2*i+1,2*i+3,2*i+2))
    me=bpy.data.meshes.new('fon'); me.from_pydata(v,[],f); o=bpy.data.objects.new('fon',me); bpy.context.collection.objects.link(o)
    for q in me.polygons:q.use_smooth=True
    return koy(o,mat(zemin,.75,bump=.05))
def isik(yer,hedef,guc,boy=3,boy2=None,renk='#ffffff'):
    l=bpy.data.lights.new('l','AREA'); l.energy=guc; l.size=boy; l.color=srgb(renk)[:3]
    if boy2: l.shape='RECTANGLE'; l.size_y=boy2
    o=bpy.data.objects.new('l',l); bpy.context.collection.objects.link(o); o.location=yer; o.rotation_euler=(Vector(hedef)-Vector(yer)).to_track_quat('-Z','Y').to_euler(); return o
def basla():
    bpy.ops.wm.read_factory_settings(use_empty=True); _m.clear()
def kamera(yer,hedef,mm=70,odak=None,f=5.6):
    c=bpy.data.cameras.new('c'); o=bpy.data.objects.new('c',c); bpy.context.collection.objects.link(o); o.location=yer; o.rotation_euler=(Vector(hedef)-Vector(yer)).to_track_quat('-Z','Y').to_euler(); c.lens=mm
    if odak: c.dof.use_dof=True; c.dof.focus_distance=(Vector(odak)-Vector(yer)).length; c.dof.aperture_fstop=f
    bpy.context.scene.camera=o; return o
def ciz(ad,w=2000,h=1250,orn=96,dunya='#ffffff',dg=.35,poz=0):
    s=bpy.context.scene; s.render.engine='CYCLES'; W=bpy.data.worlds.new('w'); s.world=W; W.use_nodes=True; W.node_tree.nodes['Background'].inputs[0].default_value=srgb(dunya); W.node_tree.nodes['Background'].inputs[1].default_value=dg
    pr=bpy.context.preferences.addons['cycles'].preferences; pr.compute_device_type='METAL'; pr.get_devices(); 
    for d in pr.devices: d.use=d.type=='METAL'
    s.cycles.device='GPU'; s.cycles.samples=orn; s.cycles.use_denoising=True; s.cycles.denoiser='OPENIMAGEDENOISE'; s.cycles.max_bounces=8; s.cycles.sample_clamp_indirect=6
    o=float(os.environ.get('OLCEK','1')); s.render.resolution_x=int(w*o); s.render.resolution_y=int(h*o); s.render.resolution_percentage=100
    s.view_settings.view_transform='Khronos PBR Neutral'; s.view_settings.exposure=poz
    s.render.image_settings.file_format='PNG'; s.render.filepath=K+'/cikti/'+ad+'.png'; bpy.ops.render.render(write_still=True)
