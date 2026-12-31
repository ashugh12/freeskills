import * as T from "three"; import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js"; import { RGBELoader } from "three/addons/loaders/RGBELoader.js"; import { UltraHDRLoader } from "three/addons/loaders/UltraHDRLoader.js"; import { DRACOLoader } from "three/addons/loaders/DRACOLoader.js"; import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js"; import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
export const W = 960, H = 600;
const r = new T.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true, powerPreference: "high-performance" }); r.setSize(W, H, false); r.shadowMap.enabled = true; r.shadowMap.type = T.PCFShadowMap; document.body.append(r.domElement); r.toneMapping = T.NoToneMapping;
const gl = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder), pm = new T.PMREMGenerator(r), hold = {};
export const model = async (id) => { const url = id === "bust" ? "/a3/bust/b.gltf" : `/a3/gltf/Models/${id}/glTF-Binary/${id}.glb`; hold[url] ??= gl.loadAsync(url); const g = (await hold[url]).scene.clone(true); g.traverse((o) => { if (o.isMesh) { if (o.material.transmission > 0) { o.material = o.material.clone(); o.material.transmission = 0; o.material.thickness = 0; if (/glass|window|windshield/i.test(o.name + o.material.name)) { o.material.transparent = true; o.material.opacity = .28; o.material.roughness = .05; } } o.castShadow = o.receiveShadow = true; if (o.material.map) o.material.map.anisotropy = 8; } }); return g; };
/** Puts a model on the floor, centred, with this height. */
export const sit = (g, height) => { const box = new T.Box3().setFromObject(g), s = height / (box.max.y - box.min.y), w = new T.Group(); g.scale.multiplyScalar(s); const b2 = new T.Box3().setFromObject(g); g.position.sub(new T.Vector3((b2.min.x + b2.max.x) / 2, b2.min.y, (b2.min.z + b2.max.z) / 2)); w.add(g); return w; };
export const sky = async (name) => { const k = `sky${name}`; hold[k] ??= (async () => { const jpg = name.endsWith("jpg"), t = await (jpg ? new UltraHDRLoader() : new RGBELoader()).loadAsync(`/a3/three/examples/textures/equirectangular/${name}`); t.mapping = T.EquirectangularReflectionMapping; return { t, env: pm.fromEquirectangular(t).texture }; })(); return hold[k]; };
// Several exposures of one moment, averaged in light and not in colour: soft shadows, lens blur, motion blur and smooth edges come from this.
const rt = new T.WebGLRenderTarget(W, H, { type: T.HalfFloatType }), sum = [0, 1].map(() => new T.WebGLRenderTarget(W, H, { type: T.FloatType, depthBuffer: false })), quad = new T.Mesh(new T.PlaneGeometry(2, 2)), qs = new T.Scene().add(quad), qc = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
const vs = "varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}";
const add = new T.ShaderMaterial({ uniforms: { a: { value: null }, b: { value: null }, k: { value: 1 } }, vertexShader: vs, fragmentShader: "uniform sampler2D a,b;uniform float k;varying vec2 u;void main(){gl_FragColor=vec4(min(texture2D(a,u).rgb,vec3(7.))*k+texture2D(b,u).rgb,1.);}" });
const show = new T.ShaderMaterial({ uniforms: { a: { value: null }, e: { value: 1 }, grain: { value: 0 }, vig: { value: 0.18 }, seed: { value: 0 } }, vertexShader: vs, fragmentShader: `uniform sampler2D a;uniform float e,grain,vig,seed;vec3 s2(vec3 c){return mix(c*12.92,1.055*pow(max(c,vec3(.0031)),vec3(1./2.4))-.055,step(.0031,c));}varying vec2 u;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233))+seed)*43758.5453);}
vec3 bloom(){vec3 s=vec3(0.);float n=0.;for(int i=0;i<40;i++){float f=float(i),r=sqrt((f+.5)/40.)*.05,t=f*2.39996;vec3 c=texture2D(a,u+vec2(cos(t),sin(t)*1.6)*r).rgb;s+=clamp(c-1.6,0.,3.);n+=1.;}return s/n;}
vec3 aces(vec3 v){v*=.6;return clamp((v*(2.51*v+.03))/(v*(2.43*v+.59)+.14),0.,1.);}
void main(){gl_FragColor=vec4(s2(clamp(texture2D(a,u).rgb,0.,1.)),1.);}` });
const hal = (i, b) => { let f = 1, x = 0; while (i > 0) { f /= b; x += f * (i % b); i = Math.floor(i / b); } return x; };
/** scene: {root, cam, focus?, blur?, lights:[{l,size}], tick(t), exposure} */
window.shot = (s, t, n = 12, shutter = 0.5 / 24) => {
  for (const x of sum) { r.setRenderTarget(x); r.setClearColor(0, 1); r.clear(); }
  let cur = 0;
  for (let i = 0; i < n; i++) {
    const a = hal(i + 1, 2), b = hal(i + 1, 3), c = hal(i + 1, 5), ang = hal(i + 1, 7) * 6.2832; s.tick(t + (i / n) * (s.shutter ?? shutter));
    const cam = s.cam; cam.updateMatrixWorld(); const keep = cam.matrixWorld.clone(), pos = cam.position.clone(), q = cam.quaternion.clone();
    for (const k of s.lights ?? []) { if (k.dome) { const th = a * 6.2832, h = Math.sqrt(b) * .94, y = Math.sqrt(1 - h * h); k.l.position.set(Math.cos(th) * h * 14, y * 14, Math.sin(th) * h * 14).add(k.l.target.position); continue; } k.home ??= k.l.position.clone(); k.l.position.copy(k.home).add(new T.Vector3((a - .5) * k.size, (b - .5) * k.size, (c - .5) * k.size)); }
    if (s.blur) { const right = new T.Vector3().setFromMatrixColumn(keep, 0), up = new T.Vector3().setFromMatrixColumn(keep, 1), dir = cam.getWorldDirection(new T.Vector3()), p = pos.clone().addScaledVector(dir, s.focus), rr = Math.sqrt((i + .5) / n) * s.blur; cam.position.addScaledVector(right, Math.cos(i * 2.39996) * rr).addScaledVector(up, Math.sin(i * 2.39996) * rr); cam.lookAt(p); if (s.roll) cam.rotateZ(s.roll); }
    cam.setViewOffset(W, H, a - .5, b - .5, W, H); r.setRenderTarget(rt); r.render(s.root, cam); cam.clearViewOffset(); cam.position.copy(pos); cam.quaternion.copy(q);
    quad.material = add; add.uniforms.a.value = rt.texture; add.uniforms.b.value = sum[cur].texture; add.uniforms.k.value = 1 / n; r.setRenderTarget(sum[1 - cur]); r.render(qs, qc); cur = 1 - cur;
  }
  quad.material = show; show.uniforms.a.value = sum[cur].texture; show.uniforms.e.value = s.exposure ?? 1; show.uniforms.grain.value = s.grain ?? 0; show.uniforms.vig.value = s.vig ?? 0.18; show.uniforms.seed.value = Math.floor(t * 24) % 97; r.setRenderTarget(null); r.render(qs, qc);
};
window.T3 = T; window.K = { model, sit, sky, RoundedBoxGeometry, r, W, H }; 
const f1 = new FontFace("Sans", "url(/nm/@fontsource-variable/instrument-sans/files/instrument-sans-latin-wght-normal.woff2)", { weight: "400 700" }), f2 = new FontFace("Hand", "url(/nm/@fontsource-variable/caveat/files/caveat-latin-wght-normal.woff2)", { weight: "400 700" }); await Promise.allSettled([f1.load().then((f) => document.fonts.add(f)), f2.load().then((f) => document.fonts.add(f))]);
/** Draws the finished frame on a flat sheet, for captions and cuts. */
const flat = document.createElement("canvas"); flat.width = W; flat.height = H; const g2 = flat.getContext("2d", { willReadFrequently: true });
window.OVER = async (s, t, n) => { const g = g2; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = "source-over"; g.filter = "none"; await s.over(g, t, (scene, u = t) => { shot(scene, u, n); return r.domElement; }); return flat.toDataURL("image/png"); };
window.ready = true;
