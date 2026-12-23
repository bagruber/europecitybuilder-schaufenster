import{Cr as e,Gr as t,Jn as n,L as r,M as i,Or as a,Qr as o,Sa as s,Xn as c,b as l,br as u,dn as d,n as f,un as p,ut as m,x as h,xa as g}from"./figuren-SdOKd2Ak.js";function _(e){let t=new l(e*7919+6151,1),n=t.add.bind(t);return t.vteil=0,t.add=(e,r,i)=>{n(e,r,i);let a=t.liste[t.liste.length-1];a.setAttribute(`vteil`,new d(new Float32Array(a.attributes.position.count).fill(t.vteil),1))},t}function v(e,t,n,i,a,o,s,c,l){let u=.006,d=(e,i)=>[r(e,n+u,t*i),r(e,n-u,t*i)];e.add(m([...d(o,i),...d(s,i),...d(o*.4,a*.75),...d(s*.9,a*.7)]),c,{streu:.04}),e.add(m([...d(o*.4,a*.75),...d(s*.9,a*.7),...d(s*.3,a)]),l)}function y({seed:e=1}={}){let t=_(e),n=t.r,a=9409955,o=10462642,s=3948616;t.add(h(r(-.01,.14,0),.15,.085,.085,n,10,{unten:.8}),a,{streu:.04}),t.add(h(r(.085,.2,0),.07,.085,.062,n,8),7176058,{streu:.05}),t.add(m([r(-.1,.165,.04),r(-.1,.165,-.04),r(-.1,.125,0),r(-.21,.12,.048),r(-.21,.12,-.048),r(-.21,.1,0)]),a),t.add(m([r(-.2,.122,.05),r(-.2,.122,-.05),r(-.23,.115,.05),r(-.23,.115,-.05),r(-.22,.1,0)]),s);for(let e of[.03,-.03])i(t,[r(.01,.07,e),r(.02,0,e)],.008,.007,4,12608110);t.vteil=1,t.add(h(r(.125,.27,0),.05,.046,.042,n,8),a,{streu:.03}),t.add(m([r(.168,.275,.008),r(.168,.275,-.008),r(.168,.26,0),r(.205,.263,0)]),s),t.vteil=2;for(let e of[-1,1]){t.add(h(r(-.03,.16,e*.068),.12,.05,.028,n,8),o,{streu:.04});for(let n of[-.04,-.09])t.add(new p(.018,.03,.01).translate(n,.17,e*.094),s)}for(let[e,n]of[[1,3],[-1,4]])t.vteil=n,v(t,e,.17,.05,.34,.05,-.11,o,s);return t.fertig()}function b({seed:e=1}={}){let t=_(e),n=t.r,a=9070150,o=3813416;t.add(h(r(0,.065,0),.065,.042,.04,n,8,{unten:.75}),11840148,{streu:.05}),t.add(h(r(-.005,.078,0),.06,.03,.038,n,8),a,{streu:.07,flecken:[o,.25]}),t.add(m([r(-.05,.08,.02),r(-.05,.08,-.02),r(-.11,.075,.026),r(-.11,.075,-.026),r(-.1,.068,0)]),o);for(let e of[.014,-.014])i(t,[r(.005,.03,e),r(.01,0,e)],.004,.003,3,10517082);t.vteil=1,t.add(h(r(.055,.1,0),.026,.025,.023,n,8),9077880,{streu:.04}),t.add(m([r(.075,.1,.006),r(.075,.1,-.006),r(.075,.09,0),r(.093,.095,0)]),o),t.vteil=2;for(let e of[-1,1])t.add(h(r(-.015,.08,e*.034),.05,.022,.012,n,6),a,{streu:.06,flecken:[o,.3]});for(let[e,n]of[[1,3],[-1,4]])t.vteil=n,v(t,e,.085,.025,.12,.025,-.05,a,o);return t.fertig()}var x={taube:{name:`Taube`,bau:y,flug:[7,5,8,15],picken:!1},spatz:{name:`Spatz`,bau:b,flug:[2.5,1.6,3.5,32],picken:!0}},S=`attribute float vteil;
attribute float vStart;
attribute float vZufall;
uniform float uVgZeit, uVgPicken;
uniform vec4 uVgFlug;
float vgHash(float n) { return fract(sin(n) * 43758.5453); }
vec3 vgDrehY(vec3 p, float a) { float c = cos(a), s = sin(a); return vec3(c * p.x - s * p.z, p.y, s * p.x + c * p.z); }`,C=`{
  float z = vZufall, t = uVgZeit - vStart - 0.6 * vgHash(z * 3.7);
  float dauer = uVgFlug.z * (0.85 + 0.3 * vgHash(z * 7.31)), u = clamp(t / dauer, 0.0, 1.0);
  bool fliegt = t > 0.0 && u < 1.0;
  vec3 p = transformed;
  if (vteil > 2.5) {
    float a = 0.25 + 0.75 * sin(uVgZeit * uVgFlug.w + z * 40.0);
    p = fliegt ? vec3(p.x, p.y + abs(p.z) * sin(a), p.z * cos(a)) : vec3(0.0, 0.1, 0.0);
  } else if (vteil > 1.5 && fliegt) {
    p = vec3(0.0, 0.1, 0.0);
  }
  if (fliegt) {
    float e = u * u * (3.0 - 2.0 * u), R = uVgFlug.x * (0.7 + 0.6 * vgHash(z * 5.13)), H = uVgFlug.y * (0.7 + 0.6 * vgHash(z * 2.71));
    float dir = vgHash(z * 9.1) < 0.5 ? 1.0 : -1.0, th0 = 6.2831853 * vgHash(z * 1.9), th = dir * 6.2831853 * e;
    vec2 bahn = R * (vec2(cos(th0 + th), sin(th0 + th)) - vec2(cos(th0), sin(th0)));
    float blick = th0 + th + dir * 1.5707963;
    blick -= 6.2831853 * floor((blick + 3.1415927) / 6.2831853);
    p = vgDrehY(p, blick * smoothstep(0.0, 0.12, u) * (1.0 - smoothstep(0.88, 1.0, u)));
    p += vec3(bahn.x, H * sin(3.1415927 * e), bahn.y);
  } else if (uVgPicken < 0.5) {
    p = vgDrehY(p, 0.6 * sin(uVgZeit * 0.31 + z * 20.0) * step(0.2, sin(uVgZeit * 0.13 + z * 7.0)));
    if (vteil > 0.5 && vteil < 1.5) p.x += 0.018 * sin(uVgZeit * 7.0 + z * 10.0) * step(0.5, sin(uVgZeit * 0.9 + z * 13.0));
  } else {
    float takt = uVgZeit * 0.6 + z * 5.0, n = floor(takt), f = fract(takt), h = smoothstep(0.0, 0.15, f);
    vec2 von = (vec2(vgHash(n - 1.0 + z), vgHash(n - 1.0 + z * 2.3)) - 0.5) * 0.9, nach = (vec2(vgHash(n + z), vgHash(n + z * 2.3)) - 0.5) * 0.9;
    float pick = 0.8 * max(0.0, sin(uVgZeit * 11.0 + z * 20.0)) * step(0.15, f) * step(0.0, sin(takt * 4.0));
    p = vec3(cos(pick) * p.x + sin(pick) * p.y, -sin(pick) * p.x + cos(pick) * p.y, p.z);
    p = vgDrehY(p, atan(nach.y - von.y, nach.x - von.x));
    vec2 hier = mix(von, nach, h);
    p += vec3(hier.x, 0.06 * sin(3.1415927 * clamp(f / 0.15, 0.0, 1.0)), hier.y);
  }
  transformed = p;
}`,w=new WeakMap;function T(t,n){if(n&&w.has(n)){let e=w.get(n);if(e.art!==t)throw Error(`schwarm: basis bewegt schon ${e.art}, ${t} braucht ein eigenes Material`);return e}let r=x[t],i={uVgZeit:f.zeit,uVgPicken:{value:+!!r.picken},uVgFlug:{value:new s(...r.flug)}},c=e=>{Object.assign(e.uniforms,i),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\n${S}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>\n${C}`)},l=n??new a({vertexColors:!0,flatShading:!0}),u=l.onBeforeCompile,d=l.customProgramCacheKey;l.onBeforeCompile=function(e,t){u.call(this,e,t),c(e)},l.customProgramCacheKey=function(){return d.call(this)+`|vogel`};let p=new e({depthPacking:o});return p.onBeforeCompile=c,p.customProgramCacheKey=()=>`vogel-tiefe`,w.set(l,{art:t,stoff:l,tiefe:p}),{stoff:l,tiefe:p}}function E(e,r,{seed:i=1,basis:a=null}={}){let o=x[e],s=r.length,l=o.bau({seed:i}),d=new u,f=new t,p=new g(0,1,0);l.setAttribute(`vStart`,new n(new Float32Array(s).fill(-1e5),1)),l.setAttribute(`vZufall`,new n(Float32Array.from(r,(e,t)=>(i*97+t*31.7)%100/100+t*.013),1));let{stoff:m,tiefe:h}=T(e,a),_=new c(l,m,s);return r.forEach((e,t)=>_.setMatrixAt(t,d.compose(new g(e.x,e.y??0,e.z),f.setFromAxisAngle(p,e.richtung??0),new g().setScalar(e.mass??1)))),_.customDepthMaterial=h,_.castShadow=!0,_.frustumCulled=!1,_.userData={art:e,plaetze:r},_}function D(e,{ort:t=null,radius:n=1/0,zeit:r=f.zeit.value}={}){let i=e.geometry.getAttribute(`vStart`),{art:a,plaetze:o}=e.userData,s=x[a].flug[2]*1.15+.6;o.forEach((e,a)=>{t&&Math.hypot(e.x-t[0],e.z-t[1])>n||r-i.getX(a)<s&&r>=i.getX(a)||i.setX(a,r)}),i.needsUpdate=!0}export{E as n,D as t};