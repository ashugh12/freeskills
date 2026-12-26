import sys,time; sys.path.insert(0,'.')
from lib import *; from models import ALL
size,sam=int(sys.argv[1]),int(sys.argv[2])
for n in (sys.argv[3:] or ALL):
    t=time.time(); reset(size,sam)
    try: ALL[n](); bpy.context.scene.render.filepath=f'r/{n}.png'; bpy.ops.render.render(write_still=True); print('OK',n,round(time.time()-t,1),flush=True)
    except Exception as e: print('BAD',n,repr(e)[:300],flush=True)
