import{Hr as e,Jn as t,Rn as n,Sr as r,Tr as i,Ur as a,Xn as o,Yn as s,_n as c,ba as l,br as u,dn as d,fn as f,hn as p,vr as m,xa as h,xr as ee}from"./figuren-SdOKd2Ak.js";import{o as g}from"./natur-schau-buehne-gu8ACyLu.js";import{Z as _,m as v}from"./natur-schau-B06z9ED0.js";import{a as y,c as b,s as x}from"./buehne-D8r9iXmk.js";import{t as S}from"./wege-BcSaXEMN.js";import{A as C,R as w}from"./karte-DNgyMKcB.js";import{t as T}from"./skizze-BAUf5xOC.js";var E=e=>T.welt.has(`leben-${e}`),D=`float lebZufall(float a, float b) { return fract(sin(a * 12.9898 + b * 78.233) * 43758.5453); }`,O=(e,t)=>{let n=Math.sin(e*12.9898+t*78.233)*43758.5453;return n-Math.floor(n)},k=new l(.86,.51),A={uZeit:g.uZeit,uSchnee:g.uSchnee,uHerbst:g.uHerbst,uTag:{value:1},uNacht:{value:0},uDunkel:{value:0},uMitte:{value:new h},uNah:{value:1},uFenster:{value:0},uWasser:{value:0}};function j(){let e=[],t=[],r=(n,r,i,a=1,o=1,s=1)=>{e.push(...n,...r,...i),t.push(a,a,a,o,o,o,s,s,s)},i=(e,t,n)=>{for(let i=0;i<t.length-1;i++)r(e,t[i],t[i+1],1,n[i],n[i+1])};for(let e of[1,-1])i([.04,0,.02*e],[[.1,0,.02*e],[.17,0,.2*e],[.18,0,.4*e],[.04,0,.47*e],[-.05,0,.32*e],[-.04,0,.02*e]],[1,.9,.4,.5,.9,1]),i([-.06,0,.02*e],[[-.03,0,.02*e],[-.02,0,.3*e],[-.12,0,.35*e],[-.23,0,.24*e],[-.22,0,.08*e],[-.15,0,.02*e]],[1,.95,.9,.85,.95,1]);r([.12,.01,0],[-.2,.01,.015],[-.2,.01,-.015],.18,.18,.18);let a=new f;return a.setAttribute(`position`,new n(e,3)),a.setAttribute(`color`,new n(t,3)),a}var M=[[.95,.93,.86],[.95,.93,.86],[.98,.88,.3],[.98,.88,.3],[.9,.45,.16],[.48,.62,.95]];function te(){let e=new i({vertexColors:!0,side:2});return e.onBeforeCompile=e=>{Object.assign(e.uniforms,A),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 aHeim;
attribute float aLos;
attribute vec3 aFarbe;
uniform float uZeit, uSchnee, uHerbst, uTag, uNah;
uniform vec3 uMitte;
${D}
// Gaukeln um die Blumen: zwei Kreise uebereinander, dazu das Auf und Ab im Takt der Fluegel
vec3 falterBei(float t, float l, vec4 heim) {
  vec2 k = vec2(sin(t * 0.43 + l * 6.0) + 0.45 * sin(t * 1.27 + l * 3.0), sin(t * 0.31 + l * 2.0) + 0.45 * cos(t * 1.13 + l * 5.0)) * heim.w;
  return heim.xyz + vec3(k.x, 0.55 + 0.3 * sin(t * 0.9 + l) + 0.1 * sin(t * 7.3 + l * 7.0), k.y);
}`).replace(`#include <color_vertex>`,`#include <color_vertex>
vColor.rgb *= aFarbe;`).replace(`#include <beginnormal_vertex>`,`float sicht = uTag * uNah * (1.0 - uSchnee) * step(lebZufall(aLos, 9.0), 1.0 - 0.8 * uHerbst) * (1.0 - smoothstep(32.0, 42.0, distance(aHeim.xz, uMitte.xz)));
vec3 hier = falterBei(uZeit, aLos, aHeim), dort = falterBei(uZeit + 0.12, aLos, aHeim);
vec3 vorn = dort - hier;
vorn.y *= 0.3;
vorn = normalize(vorn + vec3(1e-4, 0.0, 0.0));
vec3 seite = normalize(cross(vorn, vec3(0.0, 1.0, 0.0)));
mat3 lage = mat3(vorn, cross(seite, vorn), seite);
vec3 objectNormal = lage * vec3(0.0, 1.0, 0.0);`).replace(`#include <begin_vertex>`,`vec3 p = position;
// Fluegelschlag um die Leibesachse, mit kurzem Gleiten, die Fluegel dabei halb oben
float schlag = 0.55 + 0.75 * sin(uZeit * 17.0 + aLos * 31.0) * (0.3 + 0.7 * smoothstep(-0.4, 0.2, sin(uZeit * 0.9 + aLos * 4.0)));
float aussen = step(0.025, abs(p.z));
p = vec3(p.x, p.y + abs(p.z) * sin(schlag) * aussen, mix(p.z, sign(p.z) * abs(p.z) * cos(schlag), aussen));
vec3 transformed = hier + lage * (p * sicht);`),e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
normal *= faceDirection;`)},e.customProgramCacheKey=()=>`leben-falter`,e}var N={n:45,weit:70,hoch:7};function P(){let e=new a({color:16773320,size:.32,transparent:!0,depthWrite:!1});return e.onBeforeCompile=e=>{Object.assign(e.uniforms,A),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float aLos;
uniform float uZeit, uSchnee, uHerbst, uTag, uNah;
uniform vec3 uMitte;
varying float vSicht;`).replace(`#include <begin_vertex>`,`vec3 transformed = position;
transformed.xz += vec2(${k.x}, ${k.y}) * uZeit * 0.8 + vec2(sin(uZeit * 0.41 + aLos * 7.0), cos(uZeit * 0.33 + aLos * 5.0)) * 0.7;
transformed.y += sin(uZeit * 0.55 + aLos * 11.0) * 0.6 + uZeit * 0.06;
vec2 rel = mod(transformed.xz - uMitte.xz + ${N.weit/2}.0, ${N.weit}.0);
float hoch = mod(transformed.y, ${N.hoch}.0);
transformed = vec3(uMitte.x + rel.x - ${N.weit/2}.0, uMitte.y + 0.4 + hoch, uMitte.z + rel.y - ${N.weit/2}.0);
vec2 rand = min(rel, ${N.weit}.0 - rel);
vSicht = uTag * uNah * (1.0 - uSchnee) * (1.0 - 0.85 * uHerbst) * smoothstep(0.0, 8.0, min(rand.x, rand.y)) * smoothstep(0.0, 1.0, hoch) * smoothstep(${N.hoch}.0, ${N.hoch-1}.0, hoch);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vSicht;`).replace(`#include <color_fragment>`,`#include <color_fragment>
vec2 pk = gl_PointCoord - 0.5;
diffuseColor.a *= vSicht * smoothstep(0.25, 0.04, dot(pk, pk)) * 0.8;
if (diffuseColor.a < 0.01) discard;`)},e.customProgramCacheKey=()=>`leben-samen`,e}function F(){let e=new a({color:new c(1.5,2,.55),size:1.1,transparent:!0,depthWrite:!1,blending:2});return e.onBeforeCompile=e=>{Object.assign(e.uniforms,A),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float aLos;
uniform float uZeit, uSchnee, uHerbst, uDunkel;
uniform vec3 uMitte;
varying float vSicht;
${D}`).replace(`#include <begin_vertex>`,`float l = aLos, t = uZeit;
vec3 transformed = position + vec3(sin(t * 0.23 + l * 5.0) * 1.3 + sin(t * 0.61 + l) * 0.4, sin(t * 0.37 + l * 3.0) * 0.35, cos(t * 0.19 + l * 7.0) * 1.3 + cos(t * 0.53 + l * 2.0) * 0.4);
// je eins in seinem Takt von 2,5 bis 5 s: schnell hell, langsamer dunkel, dazwischen ein Glimmen
float takt = fract(t / (2.5 + 2.5 * lebZufall(l, 3.0)) + lebZufall(l, 4.0));
float puls = smoothstep(0.0, 0.06, takt) * (1.0 - smoothstep(0.06, 0.32, takt));
vSicht = uDunkel * (1.0 - uSchnee) * (1.0 - uHerbst) * (0.12 + 0.88 * puls) * (1.0 - smoothstep(70.0, 85.0, distance(position.xz, uMitte.xz)));`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vSicht;`).replace(`#include <color_fragment>`,`#include <color_fragment>
vec2 pk = gl_PointCoord - 0.5;
float r2 = dot(pk, pk) * 4.0;
diffuseColor.a *= vSicht * (smoothstep(1.0, 0.0, r2) * 0.5 + smoothstep(0.12, 0.0, r2));
if (diffuseColor.a < 0.005) discard;`)},e.customProgramCacheKey=()=>`leben-glueh`,e}var I=`float hausLos(vec2 xz) { return fract(sin(dot(floor(xz * 0.5), vec2(12.9898, 78.233))) * 43758.5453); }
float hausAn(float los, float nacht) { return smoothstep(los * 0.7, los * 0.7 + 0.1, nacht); }`;function L(e){if(e.userData.leben)return;e.userData.leben=!0;let t=e.onBeforeCompile,n=e.customProgramCacheKey;e.onBeforeCompile=(n,r)=>{t.call(e,n,r),Object.assign(n.uniforms,{uLebenNacht:A.uNacht,uLebenFenster:A.uFenster,uLebenZeit:g.uZeit}),n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>\nvarying float vHausLos;\n${I}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vHausLos = hausLos(modelMatrix[3].xz);`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>\nvarying float vHausLos;\nuniform float uLebenNacht, uLebenFenster, uLebenZeit;\n${I}`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
float flackern = 0.88 + 0.12 * sin(uLebenZeit * 9.0 + vHausLos * 40.0) * sin(uLebenZeit * 3.7 + vHausLos * 17.0);
totalEmissiveRadiance *= mix(1.0, hausAn(vHausLos, uLebenNacht) / max(uLebenNacht, 0.001) * flackern, uLebenFenster);`)},e.customProgramCacheKey=()=>`${n.call(e)}|leben-fenster`,e.needsUpdate=!0}function R(){let e=new r({color:16758887,transparent:!0,depthWrite:!1,blending:2,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4});return e.onBeforeCompile=e=>{Object.assign(e.uniforms,{uLebenNacht:A.uNacht,uZeit:g.uZeit}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\nattribute vec3 aHaus;\nvarying float vHausLos, vHell;\nvarying vec2 vRund;\n${I}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vHausLos = hausLos(aHaus.xy);
vHell = aHaus.z;
vRund = position.xy;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>\nvarying float vHausLos, vHell;\nvarying vec2 vRund;\nuniform float uLebenNacht, uZeit;\n${I}`).replace(`#include <color_fragment>`,`#include <color_fragment>
float flackern = 0.88 + 0.12 * sin(uZeit * 9.0 + vHausLos * 40.0) * sin(uZeit * 3.7 + vHausLos * 17.0);
diffuseColor.a = pow(max(0.0, 1.0 - dot(vRund, vRund)), 2.5) * hausAn(vHausLos, uLebenNacht) * vHell * flackern * 0.4;`)},e.customProgramCacheKey=()=>`leben-schein`,e}var z=`float lebZ(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float lebRausch(vec2 p) {
  vec2 i = floor(p), f = fract(p), u = f * f * (3.0 - 2.0 * f);
  return mix(mix(lebZ(i), lebZ(i + vec2(1.0, 0.0)), u.x), mix(lebZ(i + vec2(0.0, 1.0)), lebZ(i + vec2(1.0, 1.0)), u.x), u.y);
}`,B=`if (uLebenWasser > 0.0) {
  // die Sonne nach ihrer Helligkeit, das Mondlicht kaum
  float sonne = 0.0;
  #if NUM_DIR_LIGHTS > 0
    sonne = smoothstep(1.2, 2.4, dot(directionalLights[0].color, vec3(0.3, 0.5, 0.2)));
  #endif
  vec2 gz = (vPos.xz - dir * uZeit * tempo * 1.5) / 0.6, gi = floor(gz), gf = fract(gz) - 0.5;
  float gw = fract(sin(dot(gi, vec2(127.1, 311.7))) * 43758.5453);
  vec2 gm = (vec2(fract(gw * 13.7), fract(gw * 71.3)) - 0.5) * 0.6;
  float funke = pow(max(0.0, sin(uZeit * (1.5 + gw * 2.5) + gw * 60.0)), 20.0) * smoothstep(0.15, 0.0, length(gf - gm));
  // in Flecken, die mit dem Wasser ziehen, wie dort, wo die kleinen Wellen gerade zur Sonne stehen
  float flecken = smoothstep(0.45, 0.8, lebRausch((vPos.xz - dir * uZeit * tempo) * 0.16 + vec2(uZeit * 0.07, -uZeit * 0.05)));
  funke *= flecken * sonne * (1.0 - uEis) * (1.0 - schaum) * (1.0 - smoothstep(60.0, 160.0, length(cameraPosition - vPos)));
  outgoingLight += vec3(1.0, 0.95, 0.82) * funke * 2.6;
  diffuseColor.a = max(diffuseColor.a, funke);
  vec2 rz = vPos.xz / 7.0, ri = floor(rz);
  float r1 = fract(sin(dot(ri, vec2(41.3, 289.1))) * 43758.5453), r2 = fract(r1 * 91.7), r3 = fract(r1 * 37.3);
  float periode = 6.0 + 7.0 * r2, alter = fract(uZeit / periode + r3) * periode;
  vec2 mitte = (ri + 0.5 + (vec2(r2, r3) - 0.5) * 0.4) * 7.0 + dir * tempo * 0.5 * alter;
  float d = length(vPos.xz - mitte), ring = 0.0;
  for (int i = 0; i < 2; i++) {
    float a = alter - float(i) * 0.45, r = 0.2 + a * 0.6, b = 0.05 + a * 0.03;
    ring += step(0.0, a) * smoothstep(b, 0.0, abs(d - r)) * pow(max(0.0, 1.0 - a / 3.0), 1.5);
  }
  ring *= step(r1, 0.55) * (1.0 - smoothstep(0.3, 0.8, tempo)) * (1.0 - uEis) * (1.0 - smoothstep(80.0, 200.0, length(cameraPosition - vPos)));
  outgoingLight = mix(outgoingLight, vec3(0.93, 0.97, 1.0) * (0.35 + 0.65 * sonne), ring * 0.5);
}`;function ne(e){if(e.userData.leben)return;e.userData.leben=!0;let t=e.onBeforeCompile,n=e.customProgramCacheKey;e.onBeforeCompile=(n,r)=>{t.call(e,n,r),n.uniforms.uLebenWasser=A.uWasser,n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>\nuniform float uLebenWasser;\n${z}`).replace(`#include <opaque_fragment>`,`${B}\n#include <opaque_fragment>`)},e.customProgramCacheKey=()=>`${n.call(e)}|leben-wasser`,e.needsUpdate=!0}function V(r){let{buehne:i,spiel:a}=r,c=i.szene,l=i.kamera,D=new h,k=new h,I=new ee(new s().copy(j()),te());for(let[e,n]of[[`aHeim`,4],[`aLos`,1],[`aFarbe`,3]])I.geometry.setAttribute(e,new t(new Float32Array(48*n),n));I.geometry.instanceCount=0,I.frustumCulled=!1;let z=new f,B=[],V=[];for(let e=0;e<N.n;e++)B.push(O(e,1)*N.weit,O(e,2)*N.hoch,O(e,3)*N.weit),V.push(O(e,4)*100);z.setAttribute(`position`,new n(B,3)),z.setAttribute(`aLos`,new n(V,1));let H=new e(z,P());H.frustumCulled=!1;let U=new f;U.setAttribute(`position`,new d(new Float32Array(600),3)),U.setAttribute(`aLos`,new d(new Float32Array(200),1)),U.setDrawRange(0,0);let W=new e(U,F());W.frustumCulled=!1;let G=new o(new p(1,28),R(),400);G.geometry.setAttribute(`aHaus`,new t(new Float32Array(1200),3)),G.count=0,G.frustumCulled=!1;let K=v({voegel:32,schwaden:1});c.add(I,H,W,G,K.gruppe);let q={x:1e9,z:1e9,stand:null,wasserBis:0,schwalbenStand:null};location.search.includes(`pruefe`)&&(window.leben={JAHR:g,SKIZZE:T,falter:I,samen:H,glueh:W,schein:G});let J=e=>_(a.stadt,e)&&!a.waldFelder.has(e)&&!C.has(e);function Y(e){let t=I.geometry.attributes,n=y(e.x,e.z),r=0;for(let e of b(4,n.split(`,`).map(Number))){let[n,i]=e.split(`,`).map(Number);if(r>=48||O(n*1.7,i*2.3)>.3||!J(e))continue;let a=x(e),o=n*3.1+i*7.7;t.aHeim.setXYZW(r,a.x+(O(n,i)-.5)*5,w(e),a.y+(O(i,n)-.5)*5,2.5+2*O(n+1,i)),t.aLos.setX(r,o),t.aFarbe.setXYZ(r,...M[Math.floor(O(o,5)*M.length)]),r++}I.geometry.instanceCount=r,t.aHeim.needsUpdate=t.aLos.needsUpdate=t.aFarbe.needsUpdate=!0}function X(e){let t=W.geometry.attributes.position,n=W.geometry.attributes.aLos,r=y(e.x,e.z),i=0;for(let e of b(7,r.split(`,`).map(Number))){let[r,o]=e.split(`,`).map(Number);if(!J(e)&&!a.waldFelder.has(e))continue;let s=S(e).some(t=>C.has(t)||a.waldFelder.has(t)!==a.waldFelder.has(e))?3:+(O(r*.7,o*1.9)<.15),c=x(e),l=w(e);for(let e=0;e<s&&i<200;e++,i++)t.setXYZ(i,c.x+(O(r+e,o)-.5)*8,l+.3+O(r,o+e)*1.4,c.y+(O(o+e,r)-.5)*8),n.setX(i,r*5.3+o*2.9+e*11.1)}W.geometry.setDrawRange(0,i),t.needsUpdate=n.needsUpdate=!0}let Z=[0,Math.PI,Math.PI/2,-Math.PI/2],Q=[new h,new h,new h],$=new h,re=new h;function ie(e,t){let n=e.matrixWorld.clone().invert(),r=Z.map(()=>({von:1/0,bis:-1/0,tief:-1/0})),i=0,a=null;return e.traverse(e=>{if(!e.isMesh)return;let o=[e.material].flat(),s=e.geometry,c=s.attributes.position,l=s.index,u=e.matrixWorld.clone().premultiply(n),d=s.groups.length?s.groups:[{start:0,count:l?l.count:c.count,materialIndex:0}];for(let n of d){let s=o[n.materialIndex??0];if(t.has(s)){L(s),i=Math.max(i,t.get(s)),a??=[e.matrixWorld.elements[12],e.matrixWorld.elements[14]];for(let e=n.start;e<n.start+n.count;e+=3){for(let t=0;t<3;t++)Q[t].fromBufferAttribute(c,l?l.getX(e+t):e+t).applyMatrix4(u);$.subVectors(Q[1],Q[0]).cross(re.subVectors(Q[2],Q[0])).normalize(),Z.forEach((e,t)=>{let n=Math.sin(e),i=Math.cos(e);if($.x*n+$.z*i<.6)return;let a=r[t];for(let e of Q){let t=e.x*i-e.z*n;a.von=Math.min(a.von,t),a.bis=Math.max(a.bis,t),a.tief=Math.max(a.tief,e.x*n+e.z*i)}})}}}}),{hell:i,ort:a,seiten:r}}function ae(){let e=new Map([...r.fensterStoffe?.values()??[]].map(([e,t])=>[e,t])),t=new u,n=new u,a=new h,o=0;for(let r of i.haeuser.children){if(o>=400)break;r.updateMatrixWorld(!0);let{hell:i,ort:s,seiten:c}=ie(r,e);i&&c.forEach(({von:e,bis:c,tief:l},u)=>{if(e>c||o>=400)return;let d=Z[u],f=(e+c)/2,p=l+1.9;t.copy(r.matrixWorld).multiply(n.makeTranslation(f*Math.cos(d)+p*Math.sin(d),0,-f*Math.sin(d)+p*Math.cos(d))),a.setFromMatrixPosition(t);let m=Math.max(a.y,w(y(a.x,a.z)));G.setMatrixAt(o,t.multiply(n.makeTranslation(0,m-a.y+.08,0)).multiply(n.makeRotationY(d)).multiply(n.makeRotationX(-Math.PI/2)).multiply(n.makeScale(Math.max(1.8,(c-e)/2+1.2),2,1))),G.geometry.attributes.aHaus.setXYZ(o,s[0],s[1],i),o++})}G.count=o,G.instanceMatrix.needsUpdate=G.geometry.attributes.aHaus.needsUpdate=!0}function oe(e){let t=[...i.haeuser.children].filter(t=>t.userData.sandId&&a.haus(t.userData.sandId)?.art===`wohnen`&&Math.hypot(t.position.x-e.x,t.position.z-e.z)<150);if(K.weg(`dorf`),t.length<3)return;let n=t.reduce((e,t)=>e+t.position.x,0)/t.length,r=t.reduce((e,t)=>e+t.position.z,0)/t.length,o=Math.max(...t.map(e=>e.position.y+(e.userData.hoehe??6)));K.schwalben(`dorf`,{x:n,y:o+5,z:r,n:14,weite:20})}i.jedesBild.push(()=>{l.getWorldDirection(D);let e=D.y<-.05?(l.position.y-A.uMitte.value.y)/-D.y:600,t=i.stand.nacht;k.copy(l.position).addScaledVector(D,Math.min(e,600)),A.uMitte.value.set(k.x,w(y(k.x,k.z)),k.z),A.uNah.value=1-m.smoothstep(e,120,170),A.uTag.value=1-m.smoothstep(t,.1,.5),A.uNacht.value=t,A.uDunkel.value=m.smoothstep(t,.45,.9)*(1-m.smoothstep(e,250,320)),g.uBrise.value=+!!E(`wind`),A.uFenster.value=+!!E(`fenster`),A.uWasser.value=+!!E(`wasser`),I.visible=E(`falter`)&&A.uNah.value>0&&A.uTag.value>0,H.visible=E(`samen`)&&A.uNah.value>0&&A.uTag.value>0,W.visible=E(`gluehwuermchen`)&&A.uDunkel.value>0,G.visible=E(`fenster`)&&t>0,K.gruppe.visible=E(`schwalben`)&&4*t*(1-t)>.3,Math.hypot(k.x-q.x,k.z-q.z)>8&&(q.x=k.x,q.z=k.z,Y(k),X(k),q.schwalbenStand=null);let n=`${a.version}|${i.haeuser.uuid}|${r.fensterStoffe?.size??0}`;if(E(`fenster`)&&n!==q.stand&&(q.stand=n,ae()),E(`schwalben`)&&q.schwalbenStand!==n&&(q.schwalbenStand=n,oe(k)),E(`wasser`)&&performance.now()>q.wasserBis){q.wasserBis=performance.now()+2e3;for(let e of[c,i.weite])e?.traverse(e=>{e.isMesh&&!Array.isArray(e.material)&&e.material.customProgramCacheKey?.().startsWith(`wasser`)&&ne(e.material)})}})}export{V as leben};