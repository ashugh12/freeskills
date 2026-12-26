"""Shrinks the renders for the site: soft shadow edges, WebP, and the mascot frames as one film."""
import glob,os,sys
import numpy as np
from PIL import Image
out=sys.argv[1]; os.makedirs(out,exist_ok=True)
def soft(f,size):
    a=np.asarray(Image.open(f).convert('RGBA')).astype('float32'); h=a.shape[0]
    d=np.minimum(np.arange(h),np.arange(h)[::-1])/(h*.2); e=np.clip(np.minimum.outer(d,d),0,1); e=e*e*(3-2*e)
    shadow=(a[...,3]<200)&(a[...,:3].max(-1)<90); a[...,3]=np.where(shadow,a[...,3]*e*.62,a[...,3])
    # shadow in the blue of the page, not grey
    a[...,:3]=np.where(shadow[...,None],np.array([22,46,104],'float32'),a[...,:3])
    return Image.fromarray(a.astype('uint8')).resize((size,size),Image.LANCZOS)
if '--mascot' not in sys.argv:
    for f in glob.glob('r/*.png'): soft(f,256).save(f'{out}/{os.path.basename(f)[:-4]}.webp',quality=86,method=6)
for k in ('hop','juggle'):
    F=[soft(f,300) for f in sorted(glob.glob(f'm/{k}-*.png'))]
    if len(F)==24:
        F[0].save(f'{out}/mascot-{k}.webp',save_all=True,append_images=F[1:],duration=58 if k=='hop' else 75,loop=0,quality=52,alpha_quality=100,method=6); F[3].save(f'{out}/mascot-{k}-still.webp',quality=86)
