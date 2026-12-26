from lib import *
def frontend():
    box(0,0,.05,2.3,.3,1.8,'W',.16); box(0,-.03,.75,2.3,.32,.42,'B',.14)
    for i,c in enumerate('RYW'): sph(-.88+i*.24,-.2,.76,.075,c)
    box(-.42,-.2,-.05,1.1,.14,.7,'Y',.08); box(.72,-.18,.18,.6,.1,.13,'P',.05); box(.72,-.18,-.1,.6,.1,.13,'P',.05); box(0,-.18,-.62,1.95,.1,.13,'P',.05)
    plate([(.45,.1),(.45,-.78),(.66,-.6),(.8,-.92),(.97,-.84),(.83,-.53),(1.12,-.5)],.26,'D',-.5,.05); group((0,0,-4))
def backend():
    for i,z in enumerate((-.78,0,.78)):
        box(0,0,z,2.1,1.3,.66,'B' if i!=1 else 'W',.16); sph(-.75,-.66,z,.1,'Y',emit=1.2); sph(-.45,-.66,z,.1,'G' if i==1 else 'W',emit=.4)
        for k in range(4): box(.25+k*.2,-.65,z,.09,.08,.3,'D' if i==1 else 'N',.03)
def fullstack():
    for z,c in ((-.72,'B'),(0,'W'),(.72,'Y')): box(0,0,z,1.9,1.9,.36,c,.16,(0,0,45))
def software():
    tube([(-.62,0,.62),(-1.22,0,0),(-.62,0,-.62)],.2,'B'); tube([(.62,0,.62),(1.22,0,0),(.62,0,-.62)],.2,'B'); tube([(.24,0,.85),(-.24,0,-.85)],.2,'Y')
def ai():
    plate(star(4,1.28,.44,-.24,-.14),.62,'Y',0,.13); plate(star(4,.66,.23,.88,.8),.42,'B',-.15,.08); plate(star(4,.46,.16,.84,-.84),.34,'P',-.15,.06)
def agentic():
    box(0,0,-.1,1.95,1.35,1.5,'W',.42); box(0,-.58,-.06,1.5,.36,.85,'D',.26)
    for s in(-1,1): sph(s*.36,-.77,-.02,.15,'Y',(1,.5,1.25),emit=1.5); cyl(s*1.06,0,-.1,.3,.3,'B','x')
    cyl(0,0,.85,.07,.5,'S'); sph(0,0,1.15,.2,'Y')
def harness():
    a=.98
    for x in(-a,a):
        for y in(-a,a): tube([(x,y,-a),(x,y,a)],.1,'B')
    for z in(-a,a): 
        for s in(-a,a): tube([(-a,s,z),(a,s,z)],.1,'B'); tube([(s,-a,z),(s,a,z)],.1,'B')
    box(0,0,0,1.02,1.02,1.02,'Y',.2,(0,0,20)); group((0,0,8),scale=.95)
def evals():
    box(0,.05,-.05,1.8,.2,2.3,'B',.16); box(0,-.08,-.1,1.5,.12,1.95,'W',.08); box(0,-.13,1.02,.8,.24,.3,'D',.1); cyl(0,-.13,1.2,.16,.2,'D','y')
    for i,z in enumerate((.5,-.1,-.7)):
        c='Y' if i<2 else 'S'; tube([(-.55,-.22,z+.02),(-.42,-.22,z-.12),(-.18,-.22,z+.17)],.065,'G' if i<2 else 'S'); box(.32,-.16,z,.62,.08,.15,'P',.05)
    group((0,0,-6))
def rl():
    def arc(a,b,c):
        p=[(1.02*math.cos(math.radians(t)),0,1.02*math.sin(math.radians(t))) for t in range(a,b+1,8)]; tube(p,.17,c)
        t=math.radians(b+14); o=cyl(1.02*math.cos(t),0,1.02*math.sin(t),.36,.5,c,r2=.02,rot=(0,-(b+14)-0,0),b=.04)
    arc(20,140,'B'); arc(200,320,'B'); plate(star(5,.6,.29),.4,'Y',0,.08)
def inference():
    cyl(0,0,-.1,1.15,.5,'B','y',.14); cyl(0,-.24,-.1,.95,.12,'W','y',.04)
    for a in range(-30,211,40): t=math.radians(a); sph(.72*math.cos(t),-.32,-.1+.72*math.sin(t),.065,'D' if a>30 else 'R')
    tube([(0,-.38,-.1),(.42,-.38,.34)],.075,'Y'); sph(0,-.4,-.1,.16,'D'); cyl(0,0,1.18,.16,.3,'D'); box(0,0,1.32,.55,.3,.2,'Y',.08)
def infra():
    box(0,0,0,2.5,.5,1.35,'D',.18); box(0,-.24,0,2.3,.08,1.15,'B',.04)
    for x in(-.58,.58):
        cyl(x,-.27,0,.5,.12,'W','y',.04)
        for k in range(7): t=math.radians(k*51.4); box(x+.25*math.cos(t),-.36,.25*math.sin(t),.36,.05,.16,'D',.02,(25,-math.degrees(t),0))
        sph(x,-.36,0,.13,'Y')
    box(-.2,0,-.76,1.5,.14,.22,'Y',.03); box(1.32,0,-.05,.1,.6,1.6,'S',.04)
def data():
    for z,c in ((-.76,'B'),(0,'W'),(.76,'Y')): cyl(0,0,z,1.02,.6,c,b=.16)
    for z in(-.76,0): sph(.35,-.97,z,.075,'Y' if z else 'B',emit=.5)
def cloud():
    melt([sph(-.72,0,-.25,.56,'W'),sph(-.12,0,.2,.74,'W'),sph(.62,0,-.08,.58,'W'),box(-.03,0,-.5,1.7,.8,.58,'W',.27)],'W',.05,10)
    sph(.72,.55,.62,.52,'Y'); o=tube([(-.02,-.86,-.45),(-.02,-.86,.12)],.1,'B'); tube([(-.26,-.86,-.08),(-.02,-.86,.18),(.22,-.86,-.08)],.1,'B')
def security():
    box(0,0,-.35,1.9,.95,1.5,'Y',.28); tube([(-.56,0,.3),(-.56,0,.72)]+[(.56*math.cos(math.radians(t)),0,.72+.56*math.sin(math.radians(t))) for t in range(168,0,-12)]+[(.56,0,.72),(.56,0,.3)],.16,'S',rough=.15)
    cyl(0,-.48,-.24,.2,.08,'D','y',.02); box(0,-.48,-.55,.15,.08,.5,'D',.04)
def quant():
    for i,(h,c) in enumerate(((.7,'P'),(1.15,'B'),(1.6,'B'),(2.15,'Y'))): box(-.96+i*.64,0,-1.2+h/2,.48,.6,h,c,.12)
    p=[(-1.0,-.2,-.05),(-.3,-.2,.5),(.25,-.2,.38),(.95,-.2,1.35)]; tube([(x,-.45,z) for x,_,z in p],.075,'R')
def embedded():
    box(0,0,-.1,2.3,2.3,.2,'B',.09); box(0,0,.16,1.3,1.3,.36,'D',.1); box(0,0,.36,.7,.7,.06,'Y',.03)
    for i in range(5):
        for s in(-1,1): box(-.48+i*.24,s*.78,.06,.11,.34,.12,'Y',.03); box(s*.78,-.48+i*.24,.06,.34,.11,.12,'Y',.03)
    for x in(-.93,.93):
        for y in(-.93,.93): cyl(x,y,.02,.09,.06,'W',b=.02)
    group((38,0,20),(0,0,.0))
def electronics():
    melt([sph(0,0,.42,.66,'R'),cyl(0,0,.0,.66,.86,'R',b=.02)],'R',.04,3); cyl(0,0,-.46,.82,.24,'R',b=.08)
    tube([(-.26,0,-.5),(-.26,0,-1.25)],.07,'S',rough=.15); tube([(.26,0,-.5),(.26,0,-.8),(.44,0,-.95),(.44,0,-1.25)],.07,'S',rough=.15); tube([(-.42,-.56,.25),(-.42,-.56,.55)],.07,'W')
def blockchain():
    P=[(-.72,0,-.55,'B'),(.75,0,-.55,'W'),(0,0,.72,'Y')]
    for a in range(3): p,q=P[a],P[(a+1)%3]; tube([p[:3],q[:3]],.11,'D')
    for x,y,z,c in P: box(x,y,z,.86,.86,.86,c,.18)
def civil():
    box(0,0,-.55,2.7,.7,.2,'W',.07)
    for x in(-.72,.72):
        for y in(-.32,.32): box(x,y,-.05,.18,.18,2.3,'B',.06)
        box(x,0,.92,.18,.75,.16,'B',.05); box(x,0,-1.15,.5,.95,.26,'D',.08)
    for y in(-.32,.32):
        tube([(-1.32,y,-.42),(-.72,y,1.0)],.05,'Y'); tube([(1.32,y,-.42),(.72,y,1.0)],.05,'Y'); tube([(-.72,y,1.0),(-.4,y,.1),(0,y,-.12),(.4,y,.1),(.72,y,1.0)],.05,'Y',smooth=True)
        for x in(-.36,-.12,.12,.36): tube([(x,y,-.5),(x,y,.02+x*x*2)],.028,'Y')
def gear(cx,cz,r,n,d,c,y=0,ph=0):
    pts=[]
    for i in range(n):
        for a,k in((-.32,1),(-.2,1.24),(.2,1.24),(.32,1)): t=math.radians(ph)+(i+a)*2*math.pi/n; pts.append((cx+r*k*math.cos(t),cz+r*k*math.sin(t)))
    plate(pts,d,c,y,.05)
def mechanical():
    gear(-.3,.2,.82,9,.5,'B'); cyl(-.3,-.26,.2,.42,.1,'W','y',.04); cyl(-.3,-.32,.2,.17,.1,'D','y',.03); gear(.82,-.68,.42,7,.42,'Y',-.05,18); cyl(.82,-.28,-.68,.16,.08,'D','y',.02)
def electrical():
    plate([(.32,1.28),(-.82,-.18),(-.1,-.18),(-.34,-1.25),(.84,.3),(.12,.3)],.62,'Y',0,.12)
def robotics():
    cyl(-.55,0,-1.12,.68,.3,'D',b=.1); cyl(-.55,0,-.85,.4,.3,'S',b=.08); tube([(-.55,0,-.7),(-.75,0,.35)],.21,'B'); tube([(-.75,0,.35),(.42,0,.92)],.18,'B'); tube([(.42,0,.92),(.78,0,.2)],.14,'W')
    for x,z,r in((-.55,-.68,.31),(-.75,.35,.31),(.42,.92,.27)): cyl(x,0,z,r,.62,'Y','y',.08)
    cyl(.8,0,.12,.17,.3,'D','y',.05)
    for s in(-1,1): tube([(.8,0,.1),(.8+s*.3,0,-.14),(.8+s*.22,0,-.46)],.075,'D')
def aerospace():
    pr=[(0,1.35),(.16,1.2),(.36,.85),(.5,.4),(.54,-.1),(.48,-.55),(.36,-.8),(0,-.8)]
    me=bpy.data.meshes.new('r'); N=64; vs=[];fs=[]
    for r,z in pr:
        for i in range(N): t=2*math.pi*i/N; vs.append((r*math.cos(t),r*math.sin(t),z))
    for j in range(len(pr)-1):
        for i in range(N): fs.append((j*N+i,(j+1)*N+i,(j+1)*N+(i+1)%N,j*N+(i+1)%N))
    me.from_pydata(vs,[],fs); o=bpy.data.objects.new('r',me); bpy.context.collection.objects.link(o); fin(o,'W'); o.modifiers.new('s','SUBSURF').render_levels=2
    cyl(0,0,1.02,.33,.5,'R',r2=.03,b=.04); tor(0,-.5,.28,.23,.06,'B'); cyl(0,-.49,.28,.2,.08,'D','y',.02); cyl(0,0,-.88,.3,.2,'D',b=.05)
    for a in(0,120,240): 
        o=plate([(.36,-.2),(.92,-.72),(.92,-1.1),(.36,-.76)],.16,'B',0,.05); o.rotation_euler=R((90,0,a-30))
    cyl(0,0,-1.22,.24,.55,'Y',r2=.02,rot=(180,0,0),b=.03,emit=1); group((0,22,0),(0,0,.05),.93)
def chemical():
    cyl(0,0,-.52,.92,1.1,'B',r2=.55,b=.12); cyl(0,0,-.28,1.02,1.55,'P',r2=.26,b=.12,alpha=.28); cyl(0,0,.75,.27,.7,'P',alpha=.35); tor(0,0,1.1,.29,.08,'W','z')
    for x,z,r in((-.2,.25,.12),(.14,.55,.09),(.02,.95,.07)): sph(x,-.05,z,r,'Y')
    for x,z,r in((-.4,-.5,.1),(.25,-.75,.13),(.3,-.25,.08)): sph(x,-.66-z*.15,z,r,'W')
def biotech():
    n=13
    for i in range(n):
        t=i*.5+.3; z=-1.2+i*.2; x,y=.66*math.cos(t),.66*math.sin(t); tube([(x,y,z),(-x,-y,z)],.045,'S'); sph(x,y,z,.17,'B'); sph(-x,-y,z,.17,'Y')
    group((0,14,0))
def energy():
    sph(0,0,0,.66,'Y')
    for k in range(8): t=k*math.pi/4; tube([(.92*math.cos(t),0,.92*math.sin(t)),(1.18*math.cos(t),0,1.18*math.sin(t))],.12,'O' if k%2 else 'Y')
def business():
    box(0,0,-.2,2.2,.8,1.5,'B',.24); tube([(-.42,0,.5),(-.42,0,.85),(.42,0,.85),(.42,0,.5)],.1,'D'); box(0,-.02,-.02,2.24,.84,.12,'N',.05); box(0,-.44,-.06,.36,.12,.36,'Y',.08)
def book(c='B'):
    for s in(-1,1):
        box(s*.64,.02,-.05,1.26,.16,1.75,c,.07,(0,0,s*14)); box(s*.6,-.14,-.02,1.12,.22,1.55,'W',.06,(0,0,s*14))
        for i in range(3): box(s*.62,-.28,.42-i*.3,.7,.03,.07,'P',.01,(0,0,s*14))
    plate([(.72,.86),(.72,-.1),(.88,.06),(1.04,-.1),(1.04,.86)],.1,'Y',-.42,.02); group((-14,0,0))
def humanities(): book()
def law():
    cyl(0,0,.42,.36,1.15,'D','x',.08); 
    for x in(-.62,.62): cyl(x,0,.42,.43,.24,'Y','x',.07)
    tube([(0,0,.2),(0,0,-1.0)],.12,'B'); group((0,-38,0),(.05,0,.2),.95); 
    n=bpy.context.collection.objects; before=set(n); cyl(-.5,.1,-1.13,.78,.26,'B',b=.09)
def medicine():
    box(0,0,0,2.05,.8,2.05,'R',.42); a,b=.2,.62; plate([(-a,b),(a,b),(a,a),(b,a),(b,-a),(a,-a),(a,-b),(-a,-b),(-a,-a),(-b,-a),(-b,a),(-a,a)],.26,'W',-.42,.06)
def certificate():
    for s in(-1,1): o=plate([(s*.08,.0),(s*.5,.0),(s*.78,-1.2),(s*.5,-1.02),(s*.3,-1.24)][::s],.14,'B',.12,.03)
    gear(0,.32,.78,14,.32,'Y'); cyl(0,-.17,.32,.62,.1,'O','y',.03); tube([(-.26,-.27,.32),(-.06,-.27,.12),(.3,-.27,.56)],.085,'W')
def hackathon():
    cyl(0,0,.45,.44,1.05,'Y',r2=.74,b=.1); cyl(0,0,.95,.6,.1,'O',b=.03); 
    for s in(-1,1): tube([(s*.6,0,.78),(s*1.05,0,.82),(s*1.05,0,.2),(s*.46,0,.12)],.09,'Y',smooth=True)
    cyl(0,0,-.3,.13,.5,'Y'); cyl(0,0,-.55,.36,.14,'O',b=.05); box(0,0,-.92,1.15,.85,.6,'B',.12); plate(star(5,.24,.11,0,.46),.12,'W',-.62,.02)
def role():
    box(-.25,.25,-.2,1.85,.7,1.3,'B',.22); tube([(-.6,.25,.42),(-.6,.25,.72),(.1,.25,.72),(.1,.25,.42)],.09,'D'); box(-.25,-.12,-.05,.3,.1,.3,'Y',.06)
    for i in range(4): cyl(.72+(i%2)*.05,-.55,-1.18+i*.2,.42,.17,'Y' if i%2==0 else 'O',b=.05)
    cyl(.62,-.62,.0,.4,.15,'Y',rot=(68,0,-20),b=.05)
def trust():
    h=[(0,1.2),(.3,1.06),(.62,.96),(1.0,.9),(1.02,.45),(.98,.05),(.88,-.32),(.72,-.63),(.5,-.9),(.26,-1.1),(0,-1.25)]; p=h+[(-x,z) for x,z in h[-2:0:-1]]
    plate(p,.5,'B',0,.12); plate([(x*.74,z*.74) for x,z in p],.3,'W',-.18,.05); tube([(-.36,-.42,.02),(-.1,-.42,-.26),(.4,-.42,.34)],.12,'G')
def advice():
    box(-.25,.25,.35,1.9,.5,1.2,'B',.36); plate([(-.9,-.1),(-.4,-.1),(-.95,-.62)],.36,'B',.25,.06); box(.42,-.3,-.35,1.4,.5,.95,'Y',.34); plate([(.5,-.7),(.95,-.7),(1.0,-1.15)],.34,'Y',-.3,.05)
    for x in(.1,.42,.74): sph(x,-.57,-.35,.085,'D')
    for z,w in((.62,1.1),(.36,.7)): box(-.38-(1.1-w)/2,-.02,z,w,.06,.12,'W',.04)
def repo():
    tube([(-.6,0,-1),(-.6,0,1)],.11,'S'); tube([(-.6,0,-.45),(.0,0,-.3),(.62,0,-.1),(.64,0,.5)],.11,'S',smooth=True)
    sph(-.6,0,.98,.33,'B'); sph(-.6,0,-.95,.33,'B'); sph(.64,0,.62,.4,'Y')
def path():
    for i,h in enumerate((.5,1.0,1.5)): box(-.82+i*.82,0,-1.25+h/2,.8,.95,h,('P','B','B')[i],.12)
    tube([(.82,0,.2),(.82,0,1.35)],.055,'D'); plate([(.85,1.32),(.85,.75),(.2,.98)],.1,'Y',0,.03); sph(-.82,0,-.5,.26,'Y'); 
ALL={'frontend':frontend,'backend':backend,'full-stack':fullstack,'software':software,'ai':ai,'agentic-engineer':agentic,'harness-engineer':harness,'eval-engineer':evals,'rl-engineer':rl,'ai-inference':inference,'ai-infra':infra,'data-engineer':data,'cloud':cloud,'security':security,'quant':quant,'embedded':embedded,'electronics':electronics,'blockchain':blockchain,'civil':civil,'mechanical':mechanical,'electrical':electrical,'robotics':robotics,'aerospace':aerospace,'chemical':chemical,'biotech':biotech,'energy':energy,'business':business,'humanities':humanities,'law':law,'medicine':medicine,'certificate':certificate,'hackathon':hackathon,'role':role,'trust':trust,'advice':advice,'repo':repo,'path':path}
