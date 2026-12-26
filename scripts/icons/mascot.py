import sys; sys.path.insert(0,'.')
from lib import *; from models import book
def body(kind,t):
    """t runs 0..1 and the last frame meets the first."""
    w=2*math.pi*t; s=math.sin; c=math.cos
    if kind=='hop':
        h=max(0,s(w))**.8*.5; sq=1-.13*max(0,-s(w))+.05*max(0,s(w)); tilt=6*s(w*1); al=70+22*s(2*w); ar=70+22*s(2*w+1)
    else:
        h=0; sq=1+.035*s(2*w); tilt=4*s(w); al=ar=0
    base=-.62+h
    o=[]
    o.append(box(0,0,base+.68*sq,1.4,1.12,1.36*sq,'Y',.36)); top=base+.68*sq
    for q in(-1,1):
        o.append(sph(q*.29,-.55,top+.14,.19,'W',(1,.45,1.25))); 
        lx=.05*s(w) if kind=='hop' else .07*c(w); lz=.04 if kind=='hop' else .07
        o.append(sph(q*.29+lx,-.63,top+.13+lz,.095,'D',(1,.35,1.1))); o.append(sph(q*.29+lx-.03,-.665,top+.18+lz,.032,'W',(1,.4,1)))
    m=[(.17*math.cos(a),-.565-.0,top-.2+.13*math.sin(a)) for a in [math.radians(180+i*18) for i in range(11)]]
    o.append(tube(m,.045,'D')); 
    for q in(-1,1):
        fz=-1.2+max(0,h-.12)*.9; o.append(tube([(q*.32,0,base+.12),(q*.32,0,(base+fz)/2),(q*.32,-.02,fz)],.11,'O')); o.append(sph(q*.32,-.1,fz,.17,'D',(1,1.35,.7)))
        sx,sz=q*.66,top-.05
        if kind=='hop': a=math.radians(al if q<0 else ar); e=(sx+q*.3,-.08,sz+.12*math.sin(a)); f=(sx+q*(.3+.38*math.cos(a)),-.12,sz+.1+.42*math.sin(a))
        else:
            k=s(w+ (0 if q>0 else math.pi)); e=(sx+q*.28,-.22,sz-.2); f=(sx+q*.32,-.45,sz+.2+.16*k)
        o.append(tube([(sx,0,sz),e,f],.1,'O',smooth=True)); o.append(sph(*f,.15,'Y'))
    return tilt
def scene(kind,t):
    w=2*math.pi*t; tilt=body(kind,t); g=group((0,tilt,0),(0,0,0),1)
    before=set(bpy.context.collection.objects)
    if kind=='juggle':
        for i in range(3):
            a=w+i*2*math.pi/3; x,z=.98*math.cos(a),1.02+.66*math.sin(a)
            if i==0: box(x,-.55,z,.34,.34,.34,'B',.08,(math.degrees(w),0,math.degrees(w)))
            elif i==1: o=plate(star(5,.27,.13),.16,'R',0,.04); o.location=(x,-.55,z); o.rotation_euler=(math.radians(90),math.radians(0),0); o.rotation_euler.rotate_axis('Z',w)
            else: sph(x,-.55,z,.2,'G')
def place(kind):
    s=bpy.context.scene; cam=s.camera; cam.data.lens=(108 if kind=='hop' else 96); cam.location=((3.4 if kind=='hop' else -3.4),-10.2,3.3); cam.rotation_euler=(Vector((0,0,(.0 if kind=='hop' else .16)))-cam.location).to_track_quat('-Z','Y').to_euler()
kind,n,size,sam=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4]); fr=range(n) if len(sys.argv)<6 else [int(sys.argv[5])]
for i in fr:
    reset(size,sam); place(kind); scene(kind,i/n); bpy.context.scene.render.filepath=f'm/{kind}-{i:02d}.png'; bpy.ops.render.render(write_still=True)
