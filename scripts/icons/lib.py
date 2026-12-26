import bpy, math, sys
from mathutils import Vector
def lin(h):
    f=lambda c: c/12.92 if c<=.04045 else ((c+.055)/1.055)**2.4
    return tuple(f(int(h[i:i+2],16)/255) for i in (0,2,4))+(1,)
COL=dict(Y='ffc61a',B='2a66f0',D='1f2230',W='f7f8fc',P='a9c6ff',R='ff5b45',G='1fae7a',S='c4c9d6',O='e89500',N='17408f')
def reset(size=384,samples=56):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s=bpy.context.scene; s.render.engine='CYCLES'; c=s.cycles; c.device='CPU'; c.samples=samples; c.use_adaptive_sampling=True; c.adaptive_threshold=.03; c.use_denoising=True; c.denoiser='OPENIMAGEDENOISE'; c.max_bounces=6
    s.render.resolution_x=s.render.resolution_y=size; s.render.film_transparent=True; s.render.image_settings.file_format='PNG'; s.render.image_settings.color_mode='RGBA'; s.render.use_persistent_data=True; s.render.threads_mode='AUTO'
    s.view_settings.view_transform='Khronos PBR Neutral'
    w=bpy.data.worlds.new('w'); s.world=w; w.use_nodes=True; n=w.node_tree.nodes['Background']; n.inputs[0].default_value=(.86,.91,1,1); n.inputs[1].default_value=.62
    cam=bpy.data.objects.new('cam',bpy.data.cameras.new('cam')); s.collection.objects.link(cam); s.camera=cam; cam.data.lens=85
    cam.location=(4.6,-9.6,4.7); cam.rotation_euler=(Vector((0,0,-.05))-cam.location).to_track_quat('-Z','Y').to_euler(); cam.data.lens=108
    def area(loc,e,sz,col=(1,1,1)):
        l=bpy.data.lights.new('l','AREA'); l.energy=e; l.size=sz; l.color=col; o=bpy.data.objects.new('l',l); o.location=loc; o.rotation_euler=(-Vector(loc)).to_track_quat('-Z','Y').to_euler(); s.collection.objects.link(o)
    area((-2.6,-4.6,9),760,6,(1,.98,.94)); area((6,-3,2.5),130,5,(.8,.88,1)); area((2,5,6),260,4)
    bpy.ops.mesh.primitive_plane_add(size=40,location=(0,0,-1.32)); p=bpy.context.object; p.is_shadow_catcher=True; p.name='floor'
    MAT.clear()
MAT={}
def mat(c,rough=.3,emit=0,alpha=1):
    k=(c,rough,emit,alpha)
    if k in MAT: return MAT[k]
    m=bpy.data.materials.new(str(k)); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']; v=lin(COL[c])
    b.inputs['Base Color'].default_value=v; b.inputs['Roughness'].default_value=rough; b.inputs['Coat Weight'].default_value=.35; b.inputs['Coat Roughness'].default_value=.12
    if emit: b.inputs['Emission Color'].default_value=v; b.inputs['Emission Strength'].default_value=emit
    if alpha<1: b.inputs['Alpha'].default_value=alpha; b.inputs['Roughness'].default_value=.05
    MAT[k]=m; return m
def fin(o,c,bev=0,seg=5,smooth=True,**k):
    o.data.materials.clear(); o.data.materials.append(mat(c,**k))
    if bev: m=o.modifiers.new('b','BEVEL'); m.width=bev; m.segments=seg; m.limit_method='ANGLE'; m.angle_limit=math.radians(40)
    if smooth and o.type=='MESH':
        for p in o.data.polygons: p.use_smooth=True
        if bev: n=o.modifiers.new('w','WEIGHTED_NORMAL'); n.keep_sharp=False
    return o
R=lambda r: tuple(math.radians(a) for a in r)
def box(x,y,z,a,b,h,c,r=.12,rot=(0,0,0),**k):
    bpy.ops.mesh.primitive_cube_add(size=1,location=(x,y,z),rotation=R(rot)); o=bpy.context.object; o.scale=(a,b,h); bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    return fin(o,c,min(r,.499*min(a,b,h)),**k)
AX=dict(z=(0,0,0),y=(90,0,0),x=(0,90,0))
def cyl(x,y,z,r,h,c,ax='z',b=.06,rot=None,r2=None,**k):
    if r2 is None: bpy.ops.mesh.primitive_cylinder_add(vertices=72,radius=r,depth=h,location=(x,y,z),rotation=R(rot or AX[ax]))
    else: bpy.ops.mesh.primitive_cone_add(vertices=72,radius1=r,radius2=r2,depth=h,location=(x,y,z),rotation=R(rot or AX[ax]))
    return fin(bpy.context.object,c,b,**k)
def sph(x,y,z,r,c,s=(1,1,1),**k):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=48,ring_count=24,radius=r,location=(x,y,z)); o=bpy.context.object; o.scale=s; return fin(o,c,**k)
def tor(x,y,z,a,r,c,ax='y',**k):
    bpy.ops.mesh.primitive_torus_add(major_segments=72,minor_segments=20,major_radius=a,minor_radius=r,location=(x,y,z),rotation=R(AX[ax])); return fin(bpy.context.object,c,**k)
def tube(pts,r,c,smooth=False,cyc=False,**k):
    cu=bpy.data.curves.new('t','CURVE'); cu.dimensions='3D'; cu.bevel_depth=r; cu.bevel_resolution=8; cu.use_fill_caps=True; cu.resolution_u=24
    sp=cu.splines.new('NURBS' if smooth else 'POLY'); sp.points.add(len(pts)-1)
    for p,q in zip(sp.points,pts): p.co=(*q,1)
    if smooth: sp.use_endpoint_u=True; sp.order_u=4 if len(pts)>3 else 3
    sp.use_cyclic_u=cyc; o=bpy.data.objects.new('t',cu); bpy.context.collection.objects.link(o); cu.materials.append(mat(c,**k))
    if not cyc:
        for q in (pts[0],pts[-1]): sph(*q,r,c,**k)
    if not smooth:
        for q in pts[1:-1]: sph(*q,r,c,**k)
    return o
def plate(pts,d,c,y=0,b=.07,res=1,**k):
    """A 2D outline in the XZ plane, given a thickness."""
    cu=bpy.data.curves.new('p','CURVE'); cu.dimensions='2D'; cu.fill_mode='BOTH'; cu.extrude=d/2-b if d/2>b else .01; cu.bevel_depth=b; cu.bevel_resolution=5; cu.offset=-b*.6
    sp=cu.splines.new('POLY'); sp.points.add(len(pts)-1)
    for p,q in zip(sp.points,pts): p.co=(*q,0,1)
    sp.use_cyclic_u=True; o=bpy.data.objects.new('p',cu); bpy.context.collection.objects.link(o); o.rotation_euler=R((90,0,0)); o.location=(0,y,0); cu.materials.append(mat(c,**k)); return o
def melt(objs,c,vox=.05,it=8,**k):
    """Join shapes into one soft body."""
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs: o.select_set(True)
    bpy.context.view_layer.objects.active=objs[0]; bpy.ops.object.convert(target='MESH'); bpy.ops.object.join(); o=bpy.context.object; o.modifiers.clear()
    m=o.modifiers.new('r','REMESH'); m.mode='VOXEL'; m.voxel_size=vox; m.use_smooth_shade=True; s=o.modifiers.new('s','SMOOTH'); s.iterations=it; s.factor=.6
    o.data.materials.clear(); o.data.materials.append(mat(c,**k)); return o
def group(rot=(0,0,0),loc=(0,0,0),scale=1,skip=()):
    e=bpy.data.objects.new('g',None); bpy.context.collection.objects.link(e)
    for o in list(bpy.context.collection.objects):
        if o.type in('MESH','CURVE') and o.name!='floor' and o.parent is None and o not in skip: o.parent=e
    e.rotation_euler=R(rot); e.location=loc; e.scale=(scale,)*3; return e
def star(n,a,b,cx=0,cz=0,ph=90): return [(cx+(a if i%2==0 else b)*math.cos(math.radians(ph+i*180/n)),cz+(a if i%2==0 else b)*math.sin(math.radians(ph+i*180/n))) for i in range(2*n)]
def spark(s,cx,cz,n=14):
    p=[]
    for q in range(4):
        for i in range(n):
            t=i/n*math.pi/2; e=3; x,z=abs(math.cos(t))**e*s,abs(math.sin(t))**e*s
            a=q*math.pi/2; p.append((cx+x*math.cos(a)-z*math.sin(a),cz+x*math.sin(a)+z*math.cos(a)))
    return p
