import{Jn as e,Rn as t,Sr as n,Tr as r,Un as i,Yn as a,_n as o,vr as s,xr as c}from"./figuren-SdOKd2Ak.js";import{o as l}from"./natur-schau-buehne-gu8ACyLu.js";import{Z as u,_ as d}from"./natur-schau-B06z9ED0.js";import{a as f,s as p,t as m}from"./buehne-D8r9iXmk.js";import{t as h}from"./wege-BcSaXEMN.js";import{A as g,R as _,a as v,i as y,x as b}from"./karte-DNgyMKcB.js";import{t as x}from"./skizze-BAUf5xOC.js";var S=e=>x.welt.has(e),C=S(`enten`)||S(`enten-schlicht`),w=S(`enten`),T=S(`fische`)||S(`fische-glanz`),E=(e,t)=>{let n=Math.sin(e*12.9898+t*78.233)*43758.5453;return n-Math.floor(n)},D={uZeit:l.uZeit,uEis:l.uEis,uFrueh:l.uFrueh,uSchlaf:{value:0},uSchlafVor:{value:0},uAbend:{value:0},uMass:{value:1},uKueken:{value:+!!w},uGlanz:{value:+!!S(`fische-glanz`)}},O=`float tiZ(float a, float b) { return fract(sin(a * 12.9898 + b * 78.233) * 43758.5453); }
// die Wellen des Spiegels wie in art/natur-schau-wasser.js, damit Ente, Kielwasser und Ring mit ihm heben und senken
float tiWelle(vec2 p, float t) { return sin(p.x * 0.8 + t * 1.3) * cos(p.y * 0.65 - t * 1.05) + 0.5 * sin((p.x - p.y) * 1.6 + t * 2.0); }
mat3 tiLage(vec2 f) { return mat3(vec3(f.x, 0.0, f.y), vec3(0.0, 1.0, 0.0), vec3(-f.y, 0.0, f.x)); }`,k=(...e)=>e.map(e=>new o(e).toArray()),ee=1.3,A=1.7,j={ente:k(10123858,9334346,6178352,8020038,8808522,13140538,9073752),erpel:k(6961706,11841702,8287850,3026480,3107386,14267456,13157562),kueken:k(14731360,8020032,5784624,5784624,14202960,5917242,14732400)},M=0,N=1,P=2,F=3,I=4,L=5,R=6;function te(){let e=[],n=[],r={ente:[],erpel:[],kueken:[]},i=(t,i,a,o,s=[0,0,0])=>{e.push(...t,...i,...a),n.push(...s);for(let e in r)for(let t=0;t<3;t++)r[e].push(...j[e][o])},o=(e,t,n,r)=>[[e,t,r*.5],[e,t,-r*.5],[e,n,-r],[e,-.035,0],[e,n,r]],s=[P,N,R,R,N],c=o(.13,.12,.05,.085),l=o(0,.15,.06,.125),u=o(-.16,.13,.07,.09),d=[.21,.05,0],f=[-.3,.15,0];for(let e=0;e<5;e++){let t=(e+1)%5;i(d,c[t],c[e],e===3||e===2?R:M);for(let[n,r]of[[c,l],[l,u]])i(n[e],n[t],r[t],s[e]),i(n[e],r[t],r[e],s[e]);i(u[e],u[t],f,F,[0,0,2])}let[p,m,h,g,_,v]=[[.235,.255,0],[.13,.11,0],[.175,.3,0],[.12,.25,0],[.18,.25,.045],[.18,.25,-.045]],y=[1,1,1];for(let[e,t]of[[_,p],[p,v],[v,g],[g,_]])i(e,t,h,I,y),i(t,e,m,e===g||t===g?I:M,y);let b=[.315,.235,0];i([.225,.262,.022],[.225,.262,-.022],b,L,y),i([.225,.262,-.022],[.225,.238,0],b,L,y);let x=new a;return x.setAttribute(`position`,new t(e,3)),x.setAttribute(`teil`,new t(n,1)),x.setAttribute(`color`,new t(r.ente,3)),x.setAttribute(`aErpel`,new t(r.erpel,3)),x.setAttribute(`aKueken`,new t(r.kueken,3)),x}var ne=`attribute vec4 aRevier, aRevier2, aRast, aEnte, aBahn;
uniform float uZeit, uEis, uFrueh, uSchlaf, uSchlafVor, uMass, uKueken;
${O}
// Takt der Schar: alle gruendeln im selben Takt, jede zu ihrer Zeit. Dabei haelt sie an und holt danach in neun Sekunden wieder auf, so
// bleibt sie auf ihrem Platz in der Reihe. x: wie weit sie auf ihrer Bahn ist (in Sekunden), y: wie weit sie gerade gekippt ist, z: Sekunden
// seit dem letzten Gruendeln. Mutter und Kueken gruendeln nicht
const float GRUENDELN = 3.4;
vec3 entTakt(float t) {
  if (aEnte.y > 1.5) return vec3(t, 0.0, 99.0);
  float takt = 24.0 + 14.0 * tiZ(aEnte.w, 1.0), f = mod(t + tiZ(aEnte.x, 2.0) * takt, takt);
  return vec3(t - min(f, GRUENDELN) * (1.0 - smoothstep(GRUENDELN, GRUENDELN + 9.0, f)), smoothstep(0.0, 0.6, f) * (1.0 - smoothstep(GRUENDELN - 0.7, GRUENDELN, f)), f);
}
// Die Runde: eine Ellipse im Revier, die sich laengs langsam streckt. Jede Ente hat ihre feste Bahn (aBahn.x), alle einer Schar schwimmen
// hintereinander mit festem Abstand (aEnte.z, gerechnet in reiheAufBahn), die Kueken hinter ihrer Mutter
vec3 entRunde(float e) {
  float a = aRevier.w, b = aRevier2.x, dreh = tiZ(aEnte.w, 4.0) < 0.5 ? -1.0 : 1.0, m = aBahn.x;
  float th = dreh * (e * 0.5 / sqrt(0.5 * (a * a + b * b)) + aEnte.z) + aEnte.w * 6.2832;
  vec2 l = vec2(a * m * (0.925 + 0.075 * sin(e * 0.021 + aEnte.w * 5.0)) * cos(th), b * m * sin(th));
  float c = cos(aRevier.z), s = sin(aRevier.z);
  return vec3(aRevier.x + l.x * c - l.y * s, mix(aRevier2.y, aRevier2.z, clamp(0.5 + 0.5 * l.x / a, 0.0, 1.0)), aRevier.y + l.x * s + l.y * c);
}
// Manche ruhen tagsueber eine Weile am Ufer
float entRuhe(float t) {
  if (tiZ(aEnte.x, 5.0) > 0.3 || aEnte.y > 1.5) return 0.0;
  float g = mod(t + aEnte.x * 97.0, 170.0);
  return smoothstep(0.0, 7.0, g) * (1.0 - smoothstep(78.0, 85.0, g));
}
// Im Winter bleiben an jeder offenen Stelle bis zu drei Enten (aBahn.y); jede an ihrem Platz (aBahn.zw), sie treibt in einem kleinen Kreis
// und dreht sich dabei langsam
float entWinter() { return smoothstep(0.3, 0.6, uEis) * aBahn.y; }
vec3 entStelle(float t) {
  float w = t * 0.06 * (tiZ(aEnte.x, 7.0) < 0.5 ? -1.0 : 1.0) + aEnte.x;
  return vec3(aBahn.z + 0.08 * uMass * cos(w), 0.5 * (aRevier2.y + aRevier2.z), aBahn.w + 0.08 * uMass * sin(w));
}
float entSicht() {
  return (1.0 - smoothstep(0.3, 0.6, uEis) * (1.0 - aBahn.y)) * (aEnte.y > 1.5 ? step(0.5, uFrueh) * uKueken : 1.0);
}
// Aus der Ferne werden sie groesser gezeichnet, ab 120 m allmaehlich bis FERN-fach bei 340 m, dem Abstand, mit dem das Spiel am PC beginnt
// (W7 b: auch von dort zu sehen); aus der Naehe bleibt es bei GROESSE
float entGroesse() { return mix(1.0, ${A.toFixed(2)}, smoothstep(120.0, 340.0, distance(cameraPosition, vec3(aRevier.x, aRevier2.y, aRevier.y)))) * uMass * (abs(aEnte.y - 2.0) < 0.5 ? 0.5 : 1.0) * (0.94 + 0.12 * tiZ(aEnte.x, 6.0)); }`;function re(){let e=new r({vertexColors:!0,flatShading:!0});return e.onBeforeCompile=e=>{Object.assign(e.uniforms,D),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\nattribute float teil;\nattribute vec3 aErpel, aKueken;\n${ne}`).replace(`#include <color_vertex>`,`#include <color_vertex>
vColor.rgb = aEnte.y < 0.5 || aEnte.y > 2.5 ? color : aEnte.y < 1.5 ? aErpel : aKueken;`).replace(`#include <begin_vertex>`,`vec3 takt = entTakt(uZeit);
float wi = entWinter(), ruhe = max(uSchlaf, entRuhe(uZeit) * (1.0 - wi)), gr = takt.y * (1.0 - ruhe);
vec3 runde = entRunde(takt.x), hier = mix(mix(runde, aRast.xyz, ruhe * (1.0 - wi)), entStelle(uZeit), wi);
vec3 dort = mix(mix(entRunde(entTakt(uZeit + 0.4).x), aRast.xyz, max(uSchlafVor, entRuhe(uZeit + 0.4)) * (1.0 - wi)), entStelle(uZeit + 0.4), wi);
// Blick dorthin, wo sie hinschwimmt; steht sie still, laengs der Runde (im Winter laengs ihres Kreises) oder am Ufer in ihre Richtung
vec2 zug = dort.xz - hier.xz, rund = wi > 0.5 ? entStelle(uZeit + 9.0).xz - entStelle(uZeit).xz : entRunde(takt.x + 0.3).xz - runde.xz;
vec2 still = ruhe > 0.5 && wi < 0.5 ? vec2(cos(aRast.w), sin(aRast.w)) : rund / max(length(rund), 1e-5);
vec2 f = mix(still, zug / max(length(zug), 1e-5), smoothstep(0.004, 0.03, length(zug)));
f = length(f) > 1e-3 ? normalize(f) : vec2(1.0, 0.0);
vec3 p = position;
float g = entGroesse(), kueken = step(abs(aEnte.y - 2.0), 0.5);
// Kopf: beim Kueken groesser; in Ruhe nach hinten auf den Ruecken gelegt
vec3 hals = vec3(0.13, 0.11, 0.0);
if (teil > 0.5 && teil < 1.5) {
  vec3 q = (p - hals) * (1.0 + 0.35 * kueken);
  float weg = smoothstep(0.85, 1.0, ruhe) * max(step(0.5, uSchlaf), step(0.0, sin(uZeit * 0.08 + aEnte.x * 9.0)));
  float w = 2.8 * weg;
  q = vec3(q.x * cos(w) + q.z * sin(w), q.y * (1.0 - 0.45 * weg), -q.x * sin(w) + q.z * cos(w));
  p = hals + q + vec3(-0.03, -0.05, 0.0) * weg;
}
// Schwanzspitze: wackelt, wenn sie wieder auftaucht; beim Kueken nicht gestelzt
if (teil > 1.5) {
  p.z += 0.04 * sin(uZeit * 30.0) * step(GRUENDELN, takt.z) * (1.0 - smoothstep(GRUENDELN, GRUENDELN + 1.2, takt.z));
  p.y -= 0.05 * kueken;
}
// Gruendeln: um die Mitte nach vorn gekippt, Kopf unter Wasser, Schwanz hoch
float k = 1.95 * gr;
p -= vec3(0.0, 0.03, 0.0);
p = vec3(p.x * cos(k) + p.y * sin(k), -p.x * sin(k) + p.y * cos(k), p.z) + vec3(0.0, 0.03 - 0.06 * gr, 0.0);
float y = hier.y + (tiWelle(hier.xz, uZeit) * aRevier2.w + 0.012 * sin(uZeit * 2.1 + aEnte.x)) * (1.0 - ruhe);
vec3 transformed = vec3(hier.x, y, hier.z) + tiLage(f) * (p * g * entSicht() * (1.0 - smoothstep(500.0, 650.0, distance(cameraPosition, hier))));`)},e.customProgramCacheKey=()=>`tiere-enten`,e}function ie(){let e=[],n=(t,n,r,i)=>e.push(...t,...n,...r,...t,...r,...i);for(let e of[-1,1])for(let t=0;t<7;t++){let r=t/7,i=(t+1)/7;n([0,r,e,0],[0,i,e,0],[0,i,e,1],[0,r,e,1])}for(let e=0;e<20;e++){let t=e/20*2*Math.PI,r=(e+1)/20*2*Math.PI;n([1,t,0,0],[1,t,0,1],[1,r,0,1],[1,r,0,0])}let r=new a;return r.setAttribute(`aForm`,new t(e,4)),r.setAttribute(`position`,new t(new Float32Array(e.length/4*3),3)),r}function z(e,t,n){let i=new r({color:15595519,transparent:!0,depthWrite:!1,flatShading:!0,side:2,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});return i.onBeforeCompile=e=>{Object.assign(e.uniforms,D),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\nattribute vec4 aForm;\nvarying float vDeck;\n${t}`).replace(`#include <begin_vertex>`,n),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vDeck;`).replace(`#include <color_fragment>`,`#include <color_fragment>
diffuseColor.a *= vDeck;
if (diffuseColor.a < 0.004) discard;`)},i.customProgramCacheKey=()=>e,i}var ae=`float wi = entWinter(), ruhe = max(uSchlaf, entRuhe(uZeit) * (1.0 - wi)), g = entGroesse(), sicht = entSicht() * (1.0 - smoothstep(400.0, 550.0, distance(cameraPosition, vec3(aRevier.x, aRevier2.y, aRevier.y))));
vec3 o;
vec2 xz;
if (aForm.x < 0.5) {
  // jeder Punkt liegt, wo die Ente vor bis zu 1,8 s schwamm (ein Kueken 1,2 s), und weicht von ihrer Bahn zur Seite: so folgt das
  // Kielwasser auch der Kurve
  float k = aForm.y, tk = uZeit - k * (abs(aEnte.y - 2.0) < 0.5 ? 1.2 : 1.8);
  vec3 tt = entTakt(tk);
  o = entRunde(tt.x);
  vec2 f = entRunde(tt.x + 0.3).xz - o.xz;
  f = f / max(length(f), 1e-5);
  xz = o.xz + f * g * 0.2 * (1.0 - k) + vec2(-f.y, f.x) * aForm.z * g * (0.1 + 0.55 * k + aForm.w * (0.03 + 0.05 * k));
  vDeck = pow(1.0 - k, 1.8) * 0.4 * (1.0 - tt.y) * (1.0 - max(uSchlaf, entRuhe(tk))) * (1.0 - ruhe) * sicht * (1.0 - wi);
} else {
  // ein Ring laeuft auseinander, solange sie kopfueber ist
  vec3 tt = entTakt(uZeit);
  o = mix(entRunde(tt.x), entStelle(uZeit), wi);
  float alter = tt.z / 3.2;
  xz = o.xz + vec2(cos(aForm.y), sin(aForm.y)) * g * (0.2 + 0.2 * tt.z + aForm.w * 0.04);
  vDeck = step(alter, 1.0) * (1.0 - alter) * 0.55 * (1.0 - ruhe) * sicht * step(aEnte.y, 1.5);
}
vec3 transformed = vec3(xz.x, o.y + tiWelle(xz, uZeit) * aRevier2.w + 0.035, xz.y);`;function oe(){let e=[],n=e=>e/24*2*Math.PI;for(let t=0;t<24;t++)e.push(0,0,0,0,n(t),.8,0,0,n(t+1),.8,0,0),e.push(n(t),.8,0,0,n(t),1,0,0,n(t+1),1,0,0,n(t),.8,0,0,n(t+1),1,0,0,n(t+1),.8,0,0);let r=new a;return r.setAttribute(`aForm`,new t(e,4)),r.setAttribute(`position`,new t(new Float32Array(e.length/4*3),3)),r}var se=`float r = aLoch.w * aForm.y * (1.0 + 0.12 * sin(3.0 * aForm.x + aLoch.x) + 0.07 * sin(7.0 * aForm.x + aLoch.z));
vec2 xz = aLoch.xz + vec2(cos(aForm.x), sin(aForm.x)) * r;
vDeck = smoothstep(0.3, 0.6, uEis) * 0.9 * step(aForm.y, 0.9);
vec3 transformed = vec3(xz.x, aLoch.y + 0.06, xz.y);`;function ce(){let e=[],n=[],r=[],i=([t,i],a,o)=>{e.push(t,0,i),n.push(a),r.push(o)},o=[.5,0],s=[.05,0],c=[-.3,0],l={.5:0,.38:0,.15:.05,.05:.1,"-0.1":.35,"-0.3":.75},u=([e])=>l[e]??1;for(let e of[1,-1]){let t=[[.38,.09*e],[.15,.15*e],[-.1,.125*e],[-.3,.045*e]];for(let[e,n,r]of[[o,t[0],s],[t[0],t[1],s],[t[1],t[2],s],[t[2],c,s],[t[2],t[3],c]])for(let t of[e,n,r])i(t,u(t),t[1]===0?0:1);i(c,.75,0),i([-.56,.18*e],1,.7),i([-.48,0],1,.7)}let d=new a;return d.setAttribute(`position`,new t(e,3)),d.setAttribute(`flosse`,new t(n,1)),d.setAttribute(`umriss`,new t(r,1)),d}function le(){let e=[],n=[],r=[],i=k(3819074,12108994,14870758,6977138),o=(t,a,o)=>{e.push(...t),n.push(a),r.push(...i[o])},s=[.5,.01,0],c=[-.36,.01,0],l=[[.05,.11,0],[.05,0,-.075],[.05,-.09,0],[.05,0,.075]],u=[[-.26,.04,0],[-.26,.005,-.03],[-.26,-.035,0],[-.26,.005,.03]],d=[0,1,2,1];for(let e=0;e<4;e++){let t=(e+1)%4;o(s,0,d[e]),o(l[t],.1,d[t]),o(l[e],.1,d[e]),o(l[e],.1,d[e]),o(l[t],.1,d[t]),o(u[t],.55,d[t]),o(l[e],.1,d[e]),o(u[t],.55,d[t]),o(u[e],.55,d[e]),o(u[e],.55,d[e]),o(u[t],.55,d[t]),o(c,.8,d[e])}for(let e of[1,-1])o(c,.8,3),o([-.56,.13*e,0],1,3),o([-.49,.01,0],1,3);let f=new a;return f.setAttribute(`position`,new t(e,3)),f.setAttribute(`flosse`,new t(n,1)),f.setAttribute(`color`,new t(r,3)),f}var B=`attribute vec4 aOrt, aFisch, aFisch2;
uniform float uZeit, uEis, uAbend, uGlanz;
${O}
// Der Schwarm zieht eine Acht um seinen Platz, in Schueben: schnell an, langsam aus
vec2 fiSchwarm(float t) {
  float T = 6.0 + 5.0 * tiZ(aOrt.x + aOrt.z, 1.0), k = t / T, tau = (floor(k) + smoothstep(0.0, 0.35, fract(k))) * 1.6 + t * 0.12;
  vec2 l = aOrt.w * vec2(sin(tau), 0.55 * sin(2.0 * tau));
  float c = cos(aFisch2.x), s = sin(aFisch2.x);
  return aOrt.xz + vec2(l.x * c - l.y * s, l.x * s + l.y * c);
}
// Der grosse steht gegen die Stroemung, treibt ein wenig und schiesst alle halbe Minute ein Stueck vor
vec2 fiGross(float t) {
  vec2 f = vec2(cos(aFisch2.x), sin(aFisch2.x));
  float g = mod(t + aFisch.x * 30.0, 28.0), vor = 0.3 * sin(t * 0.13 + aFisch.x) + 1.2 * (smoothstep(0.0, 0.6, g) - smoothstep(1.0, 9.0, g));
  return aOrt.xz + f * vor + vec2(-f.y, f.x) * 0.25 * sin(t * 0.09 + aFisch.x * 3.0);
}
// Sprung: alle 9 bis 18 s einer, 0,9 s lang, an einer anderen Stelle im Zug des Schwarms. x, y: Anfang, z: Richtung, w: Sekunden seit dem Sprung
vec4 fiSprung(float t) {
  float J = 9.0 + 9.0 * tiZ(aFisch.x, 7.0), tt = t + aFisch.x * J, n = floor(tt / J);
  float w = 6.2832 * tiZ(n, aFisch.x), d = aOrt.w * sqrt(tiZ(aFisch.x, n));
  return vec4(aOrt.xz + vec2(cos(w), sin(w)) * d, 6.2832 * tiZ(aFisch.x + 1.0, n), tt - n * J);
}
float fiSicht(vec3 p) { return (1.0 - smoothstep(0.3, 0.6, uEis)) * (1.0 - smoothstep(150.0, 220.0, distance(cameraPosition, p))); }`;function ue(){let e=new n({color:1318940,transparent:!0,depthWrite:!1,side:2,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});return e.onBeforeCompile=e=>{Object.assign(e.uniforms,D),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\nattribute float flosse, umriss;\nvarying float vDeck, vBlitz;\n${B}`).replace(`#include <begin_vertex>`,`vec3 p = position;
vec2 f, a;
float schlag, blitz = 0.0;
if (aFisch.y < 0.5) {
  // im Schwarm: der Bahn der Mitte nach, etwas spaeter oder frueher und daneben; so wenden alle zugleich
  float t = uZeit - aFisch.z;
  vec2 b = fiSchwarm(t + 0.15), c = fiSchwarm(t + 0.3);
  a = fiSchwarm(t);
  f = b - a;
  float v = length(f);
  f = v > 1e-5 ? f / v : vec2(cos(aFisch2.x), sin(aFisch2.x));
  vec2 f2 = (c - b) / max(length(c - b), 1e-5);
  // wer schnell wendet, kippt auf die Seite, und die Flanke blitzt auf (?welt=fische-glanz)
  blitz = uGlanz * smoothstep(0.08, 0.25, abs(f.x * f2.y - f.y * f2.x));
  schlag = 0.4 + 4.0 * v;
  a += vec2(-f.y, f.x) * aFisch.w;
} else {
  f = normalize(vec2(cos(aFisch2.x), sin(aFisch2.x)) + vec2(-sin(aFisch2.x), cos(aFisch2.x)) * 0.08 * sin(uZeit * 0.7 + aFisch.x));
  a = fiGross(uZeit);
  schlag = 0.5 + 3.0 * length(fiGross(uZeit + 0.1) - a);
}
// Schwanzschlag als Welle von vorn nach hinten, kraeftiger, wenn er schnell schwimmt; gekippt ist er schmaler
p.z += flosse * flosse * 0.09 * min(schlag, 2.0) * sin(uZeit * 7.0 - flosse * 2.5 + aFisch.x * 10.0);
p.z *= 1.0 - 0.5 * blitz;
vec3 hier = vec3(a.x, aFisch2.z, a.y);
vDeck = (1.0 - 0.6 * umriss) * 0.55 * fiSicht(hier);
vBlitz = blitz;
vec3 transformed = hier + tiLage(f) * (p * aFisch2.y) + vec3(0.0, tiWelle(a, uZeit) * aFisch2.w + 0.035, 0.0);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vDeck, vBlitz;`).replace(`#include <color_fragment>`,`#include <color_fragment>
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.75, 0.8, 0.8), vBlitz);
diffuseColor.a *= vDeck * (1.0 + 0.3 * vBlitz);
if (diffuseColor.a < 0.004) discard;`)},e.customProgramCacheKey=()=>`tiere-fischschatten`,e}function de(){let e=new r({vertexColors:!0,flatShading:!0,side:2});return e.onBeforeCompile=e=>{Object.assign(e.uniforms,D),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\nattribute float flosse;\n${B}`).replace(`#include <begin_vertex>`,`// am Sommerabend: ein Bogen aus dem Wasser, 1,3 m weit und gut einen halben hoch
vec4 sp = fiSprung(uZeit);
float u = sp.w / 0.9, kipp = atan(0.65 * 4.0 * (1.0 - 2.0 * u), 1.3);
vec2 f = vec2(cos(sp.z), sin(sp.z)), a = sp.xy + f * 1.3 * u;
vec3 hier = vec3(a.x, aFisch2.z - 0.15 + 0.65 * 4.0 * u * (1.0 - u), a.y), p = position;
p.z += flosse * flosse * 0.06 * sin(uZeit * 11.0 - flosse * 2.5);
p = vec3(p.x * cos(kipp) - p.y * sin(kipp), p.x * sin(kipp) + p.y * cos(kipp), p.z);
vec3 transformed = hier + tiLage(f) * (p * aFisch2.y * fiSicht(hier) * step(0.5, uAbend) * step(u, 1.0));`)},e.customProgramCacheKey=()=>`tiere-springer`,e}var fe=`vec4 sp = fiSprung(uZeit);
vec2 f = vec2(cos(sp.z), sin(sp.z)), mitte = sp.xy + f * 1.3 * aForm.z;
float alter = (sp.w - 0.9 * aForm.z) / 2.2;
vec2 xz = mitte + vec2(cos(aForm.y), sin(aForm.y)) * (0.15 + 1.4 * max(0.0, alter) + aForm.w * 0.06);
vDeck = step(0.0, alter) * step(alter, 1.0) * (1.0 - alter) * 0.6 * step(0.5, uAbend) * (1.0 - smoothstep(0.3, 0.6, uEis)) * (1.0 - smoothstep(150.0, 220.0, distance(cameraPosition, vec3(mitte.x, aFisch2.z, mitte.y))));
vec3 transformed = vec3(xz.x, aFisch2.z + tiWelle(xz, uZeit) * 0.03 + 0.035, xz.y);`;function pe(){let e=[];for(let t of[0,1])for(let n=0;n<20;n++){let r=n/20*2*Math.PI,i=(n+1)/20*2*Math.PI;e.push(1,r,t,0,1,r,t,1,1,i,t,1,1,r,t,0,1,i,t,1,1,i,t,0)}let n=new a;return n.setAttribute(`aForm`,new t(e,4)),n.setAttribute(`position`,new t(new Float32Array(e.length/4*3),3)),n}function V(e,t,n){for(let[t,r]of Object.entries(n))e.setAttribute(t,r);e.instanceCount=0;let r=new c(e,t);return r.frustumCulled=!1,r}var H=(t,n)=>Object.fromEntries(t.map(t=>[t,new e(new Float32Array(n*4),4)])),U=(e,t)=>{for(let[n,r]of Object.entries(e))t.forEach((e,t)=>r.setXYZW(t,...e[n])),r.needsUpdate=!0;return t.length},W={scharen:20,familien:5,schwaerme:24,grosse:8},me={isar:1,amper:1,bach:1},G=(e,t,n)=>e<10?0:Math.min(n,Math.max(1,Math.round(e/t)));function he(e){let{buehne:t,spiel:n}=e,r=t.szene,a=e.mass;D.uMass.value=a*1.1*ee;let o=d(g,b,1,{hoehe:(e,t)=>_(`${e},${t}`)}),c=e=>me[g.get(e)]===1,x=(e,t)=>{let n=f(e,t);return c(n)?o.tiefe(n,e,t):-1},S=(e,t)=>o.spiegel(f(e,t),e,t),O=v.map(e=>({...e,felder:e.felder.filter(e=>c(e))})).filter(e=>e.felder.length),k=(e,t=0)=>{let n=e=>E(...e.split(`,`).map(Number))-t*h(e).filter(c).length;return e.felder.map(e=>[e,n(e)]).sort((e,t)=>e[1]-t[1]).map(([e])=>e)};function A(){let r=e.bruecken.map(e=>({x:e.x,z:e.z,r:(e.laenge||1.5)/2+7,dreh:e.dreh,art:`bruecke`}));if(e.isarGruppe.children.length)for(let e of y.felder){let t=p(e);r.push({x:t.x,z:t.y,r:9,art:`joch`})}for(let e of t.haeuser.children)(e.userData.sandId&&n.haus(e.userData.sandId))?.kanal?.length&&r.push({x:e.position.x,z:e.position.z,r:18,art:`muehle`});return r}let j=(e,t,n,r,i,a,o)=>{let s=Math.cos(n),c=Math.sin(n);for(let n=0;n<=24;n++){let l=n/24*2*Math.PI,u=n===24?0:1,d=(r+.5)*Math.cos(l)*u,f=(i+.5)*Math.sin(l)*u,p=e+d*s-f*c,m=t+d*c+f*s;if(x(p,m)<a||o.some(e=>Math.hypot(e.x-p,e.z-m)<e.r))return!1}return!0};function M(e,t,n){let r=p(e),i=h(e);if(n&&i.every(c))return null;let a=[0,1,2].map(e=>[r.x,r.y,e*Math.PI/3+.3,6.5,3.2]);for(let e of i.filter(c)){let t=p(e);a.push([(r.x+t.x)/2,(r.y+t.y)/2,Math.atan2(t.y-r.y,t.x-r.x),5.2,1.3])}a.push([r.x,r.y,.3,3,1.8]);for(let[n,r,i,o,s]of a)if(j(n,r,i,o,s,.15,t))return{f:e,cx:n,cz:r,w:i,a:o,b:s};return null}function N(e,t){let r=null;for(let i of[e.f,...h(e.f).filter(c)])for(let a of h(i)){if(c(a))continue;let s=g.get(a)===`kies`,l=!g.has(a);if(!s&&!l||l&&(n.stadt.felder.has(a)&&!u(n.stadt,a)||n.waldFelder.has(a)))continue;let d=p(i),f=p(a),h={x:(d.x+f.x)/2,z:(d.y+f.y)/2};if(t.some(e=>Math.hypot(e.x-h.x,e.z-h.z)<e.r))continue;let v=o.spiegel(i,h.x+(d.x-h.x)*.3,h.z+(d.y-h.z)*.3),y=Math.hypot(h.x-e.cx,h.z-e.cz);if(v===null||r&&r.d<y)continue;let b=s?v+.35+.3*(1-((.866*m-.9)/m)**2):_(a),x=b-v<.45,S=x?.18:.3,C=x?f:d;r={d:y,x:h.x+(C.x-h.x)*S,z:h.z+(C.y-h.z)*S,y:x?b:v,laengs:Math.atan2(f.x-d.x,-(f.y-d.y)),zumWasser:Math.atan2(d.y-f.y,d.x-f.x)}}if(r)return r;let i=e.cx+Math.cos(e.w)*e.a,a=e.cz+Math.sin(e.w)*e.a;return{x:i,z:a,y:S(i,a),laengs:e.w,zumWasser:e.w}}let P=(e,t,n,r)=>{let i=Math.cos(e.w),a=Math.sin(e.w),o=e.a*t*r*Math.cos(n),s=e.b*t*Math.sin(n);return[e.cx+o*i-s*a,e.cz+o*a+s*i]},F=[...new Set([12,6,3,1].flatMap(e=>Array.from({length:24/e},(t,n)=>n*e)))],I=new Map;function L(e,t,n){let r=JSON.stringify([e.a,e.b,t,n,D.uMass.value]);if(I.has(r))return I.get(r);let i=D.uMass.value*1.06,a=2*Math.PI,o=[0],s=({m:t,s:n},r,a)=>{let o=P(e,t,r,a),s=P(e,t,r+.01,a),c=Math.hypot(s[0]-o[0],s[1]-o[1])||1;return[-.17,0,.17].map(e=>[o[0]+(s[0]-o[0])/c*e*i*n,o[1]+(s[1]-o[1])/c*e*i*n])},c=[],l=(e,n,r)=>(c[e]??=[])[n*24+r]??=s(t[e],r/24*a+o[e],[.85,1][n]),u=(e,r)=>{for(let o of n?[-n,0,n]:[0])for(let n of[0,1])for(let c of F){let u=s(t[e],c/24*a+r+o,[.85,1][n]);for(let r=e-1;r>=0;r--){let a=l(r,n,c),o=.13*i*(t[r].s+t[e].s)+.15;if(a.some(e=>u.some(t=>Math.hypot(e[0]-t[0],e[1]-t[1])<o)))return!1}}return!0};for(let e=1;e<t.length;e++){let t=o[e-1]-.2;for(;t>-a&&!u(e,t);)t-=.2;if(t<=-a)break;o.push(t+.1<o[e-1]-.05&&u(e,t+.1)?t+.1:t)}return I.set(r,o),o}function R(e){let t=[],n=[],r=[],i=[];for(let r of O){let i=r.art===`isar`,a=Math.min(i?2:3,G(r.felder.length,55,3)),o=w&&r.felder.length>=40&&n.length<W.familien,s=[];for(let c of k(r,.12)){if(s.length>=a+o||t.length>=W.scharen)break;let l=M(c,e,i);l&&s.every(e=>Math.hypot(e.cx-l.cx,e.cz-l.cz)>45)&&(s.push(l),l.see=r,(o&&s.length===1?n:t).push(l))}}let a=(e,t,n,r,i,a,s=[.8,0,0,0])=>{let c=e.rast,l=S(e.cx-Math.cos(e.w)*e.a,e.cz-Math.sin(e.w)*e.a),u=S(e.cx+Math.cos(e.w)*e.a,e.cz+Math.sin(e.w)*e.a),d=(t-(n-1)/2)*.68*D.uMass.value*(r===2?.45:1),f=E(e.cx+t,e.cz)*100,p=E(f,8)<.5?c.laengs:c.zumWasser+(E(f,9)-.5);return{aRevier:[e.cx,e.cz,e.w,e.a],aRevier2:[e.b,l??c.y,u??c.y,o.welle(e.f)],aEnte:[f,r,i,a],aRast:[c.x+Math.cos(c.laengs)*d,c.y,c.z+Math.sin(c.laengs)*d,p],aBahn:s}};for(let n of t){n.rast=N(n,e);let t=Array.from({length:2+Math.floor(E(n.cx,n.cz)*4)},(e,t)=>({m:.76+.08*E(n.cz+t,n.cx),s:1})),o=L(n,t,1.7/Math.sqrt((n.a*n.a+n.b*n.b)/2)),s=o.length,c=E(n.cz,n.cx)*10,l=D.uMass.value,u=r.length<3&&!r.some(e=>e.see===n.see)&&j(n.cx,n.cz,0,1.15*l,1.15*l,.15,e);u&&r.push(n);for(let e=0;e<s;e++){let r=e/Math.min(s,3)*2*Math.PI+c,d=u&&e<3;i.push(a(n,e,s,e===0?1:e===1?0:+(E(n.cx,e)<.5),o[e],c,[t[e].m,+!!d,n.cx+Math.cos(r)*.5*l,n.cz+Math.sin(r)*.5*l]))}}for(let t of n){t.rast=N(t,e);let n=5+Math.floor(E(t.cz,3)*3),r=E(t.cx,7)*10,o=L(t,Array.from({length:n+1},(e,t)=>({m:.8,s:t?.5:1})),0);o.forEach((e,n)=>i.push(n?a(t,n,o.length,2,e,r):a(t,0,1,3,0,r)))}let s=r.map(e=>({aLoch:[e.cx,S(e.cx,e.cz)??e.rast.y,e.cz,1.15*D.uMass.value]}));return{scharen:t.length,familien:n.length,winter:r.length,liste:i,loecher:s}}function he(e){let t=[],n=[],r=(e,t,n,r)=>n.every(n=>Math.hypot(n[0]-e,n[1]-t)>r),i=0;for(let e of O){let s=G(e.felder.length,45,3),c=[];for(let l of k(e)){if(c.length>=s||i>=W.schwaerme)break;let u=p(l),d=o.spiegel(l,u.x,u.y),f=o.welle(l),m=e.art===`bach`?2.2:3;if(j(u.x,u.y,0,m+.4,m+.4,.3,[])||(m*=.6),!j(u.x,u.y,0,m+.4,m+.4,.3,[])||!r(u.x,u.y,c,35))continue;c.push([u.x,u.y]),i++;let h=6+Math.floor(E(u.x,u.y)*4),g=E(u.y,u.x)*6.28;for(let e=0;e<h;e++){let n=E(u.x+e,e)*100;t.push({aOrt:[u.x,d,u.y,m],aFisch:[n,0,E(n,3)*.35,(E(n,4)-.5)*1.1],aFisch2:[g,(.17+.06*E(n,5))*a*1.3,d,f]})}n.push({aOrt:[u.x,d,u.y,m+.5],aFisch:[E(u.x,11)*100,2,0,0],aFisch2:[0,.28*a,d,f]})}}let s=0;for(let n of e){if(s>=W.grosse)break;let e=n.dreh===void 0?null:[Math.cos(n.dreh),-Math.sin(n.dreh)],r=(e?[3.5,-3.5,6,-6].map(t=>[n.x+e[0]*t,n.z+e[1]*t]):Array.from({length:12},(e,t)=>[n.x+Math.cos(t*.52)*(n.art===`muehle`?14:5),n.z+Math.sin(t*.52)*(n.art===`muehle`?14:5)])).find(([e,t])=>j(e,t,0,1.2,1.2,.35,[]));if(!r)continue;let[i,c]=r,l=f(i,c),u=b.get(l)??[0,0],d=o.spiegel(l,i,c),p=E(i,c)*100,m=u[0]||u[1]?Math.atan2(-u[1],-u[0]):E(c,i)*6.28;t.push({aOrt:[i,d,c,0],aFisch:[p,1,0,0],aFisch2:[m,.55*a,d,o.welle(l)]}),s++}return{schwaerme:i,grosse:s,liste:t,springer:n}}let K=new i;K.name=`tiere`,r.add(K);let q=H([`aRevier`,`aRevier2`,`aRast`,`aEnte`,`aBahn`],160),ge=H([`aOrt`,`aFisch`,`aFisch2`],320),_e=H([`aLoch`],3),ve=C&&V(te(),re(),q),J=C&&w&&V(ie(),z(`tiere-kiel`,ne,ae),q),Y=C&&V(oe(),z(`tiere-loch`,`attribute vec4 aLoch;
uniform float uEis;`,se),_e);Y&&Y.material.color.set(2902614);let X=T&&V(ce(),ue(),ge),Z=H([`aOrt`,`aFisch`,`aFisch2`],40),ye=T&&V(le(),de(),Z),Q=T&&V(pe(),z(`tiere-sprung`,B,fe),Z);for(let e of[Y,J,X,Q])e&&(e.renderOrder=3);for(let e of[ve,Y,J,X,ye,Q])e&&K.add(e);let be=[...new Set(O.flatMap(e=>e.felder.flatMap(e=>h(e).filter(e=>!g.has(e)))))],$={groesse:null,schluessel:null,schlaf:0,zaehlung:null};function xe(){let e=performance.now(),t=A();if(C){let e=R(t),n=U(q,e.liste.slice(0,160));ve.geometry.instanceCount=n,J&&(J.geometry.instanceCount=n),Y.geometry.instanceCount=U(_e,e.loecher),$.zaehlung={...$.zaehlung,enten:n,scharen:e.scharen,familien:e.familien,offen:e.winter}}if(T){let e=he(t),n=U(ge,e.liste.slice(0,320)),r=U(Z,e.springer.slice(0,40));X.geometry.instanceCount=n,ye.geometry.instanceCount=Q.geometry.instanceCount=r,$.zaehlung={...$.zaehlung,fische:n,schwaerme:e.schwaerme,grosse:e.grosse,springer:r}}$.zaehlung={...$.zaehlung,ms:Math.round((performance.now()-e)*10)/10}}location.search.includes(`pruefe`)&&(window.tiere={U:D,stand:$,gruppe:K,setze:xe,wasser:o,revier:M,hindernisse:A}),t.jedesBild.push(r=>{let i=n.stadt,a=e.bruecken.length+1e3*e.isarGruppe.children.length+1e6*i.haeuser.size+1e9*i.strassen.size;if(a!==$.groesse){$.groesse=a;let e=A().map(e=>`${Math.round(e.x)},${Math.round(e.z)}`).join()+`|`+be.filter(e=>i.felder.has(e)&&!u(i,e)).join();e!==$.schluessel&&($.schluessel=e,xe())}let o=s.smoothstep(t.stand.nacht,.15,.45);D.uSchlafVor.value=Math.min(1,Math.max(0,o+(o-$.schlaf)/Math.max(r,.001)*.4)),D.uSchlaf.value=$.schlaf=o;let c=t.stand.nacht;D.uAbend.value=(1-l.uFrueh.value)*(1-l.uHerbst.value)*s.smoothstep(c,.05,.15)*(1-s.smoothstep(c,.5,.65))})}export{he as tiere};