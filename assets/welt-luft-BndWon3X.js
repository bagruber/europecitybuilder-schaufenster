import{I as e}from"./regeln-D5OYRG9p.js";import{Dn as t,Sa as n,Sr as r,Ta as i,Wn as a,_n as o,ba as s,br as c,lr as l,qi as u,vr as d,xa as f}from"./figuren-SdOKd2Ak.js";import{n as p,t as m}from"./three.module-DOImTTrF.js";import{o as h}from"./natur-schau-buehne-gu8ACyLu.js";import{m as g}from"./natur-schau-B06z9ED0.js";import{a as _,c as v,d as y,f as b,o as x,p as S,s as C}from"./buehne-D8r9iXmk.js";import{t as w}from"./wege-BcSaXEMN.js";import{A as T,L as ee,R as E,s as D}from"./karte-DNgyMKcB.js";import{t as O}from"./skizze-BAUf5xOC.js";var k=e=>O.welt.has(e),A=k(`licht-gold`),j=A||k(`licht-weich`),M=k(`licht-tilt`),N=M||k(`licht-farbe`),P={himmel:10922224,himmelAnteil:.35,himmelMal:1.15,boden:11575408,bodenAnteil:.5,sonne:16764048,sonneAnteil:.45,sonneMal:1,halbschatten:.45,aoFarbe:5917846,schattenFarbe:[.13,.15,.45],hoehe:.68,gold:16756832,goldAnteil:.45,goldMal:1.35,hebung:[.035,.028,.065],waerme:[1.035,1,.93],satt:.16,unschaerfe:.0055,band:.16,mitte:.47};new URLSearchParams(location.search).has(`pruefe`)&&(window.lichtWerte=P);var F=e=>new o(e),I={x:0,y:0,z:0};if(j){for(let e of[`lambert`,`phong`,`standard`,`physical`,`toon`])p[e].uniforms.schattenFarbe={value:I};m.lights_pars_begin+=`
uniform vec3 schattenFarbe;
`,m.lights_fragment_begin=m.lights_fragment_begin.replace(`directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ]`,`directLight.color *= mix( schattenFarbe, vec3( 1.0 ), ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ]`).replace(`vDirectionalShadowCoord[ i ] ) : 1.0;`,`vDirectionalShadowCoord[ i ] ) : 1.0 );`)}var te=F(P.himmel),ne=F(P.boden),re=F(P.sonne),ie=F(P.gold),L=F(P.aoFarbe),ae=`
vec3 abstimmungHsv( vec3 c ) {
	vec4 K = vec4( 0.0, -1.0 / 3.0, 2.0 / 3.0, -1.0 ), p = mix( vec4( c.bg, K.wz ), vec4( c.gb, K.xy ), step( c.b, c.g ) ), q = mix( vec4( p.xyw, c.r ), vec4( c.r, p.yzx ), step( p.x, c.r ) );
	float d = q.x - min( q.w, q.y );
	return vec3( abs( q.z + ( q.w - q.y ) / ( 6.0 * d + 1e-6 ) ), d / ( q.x + 1e-6 ), q.x );
}
vec3 abstimmungRgb( vec3 c ) {
	vec3 p = abs( fract( c.xxx + vec3( 1.0, 2.0 / 3.0, 1.0 / 3.0 ) ) * 6.0 - 3.0 );
	return c.z * mix( vec3( 1.0 ), clamp( p - 1.0, 0.0, 1.0 ), c.y );
}
vec3 abstimmung( vec3 c, vec3 hebung, vec3 waerme, float satt ) {
	vec3 p = pow( max( c, 0.0 ), vec3( 1.0 / 2.2 ) );
	// Gruen (Farbton um 0,25) und Rot (um 0) satter, Haut und Himmel bleiben
	vec3 h = abstimmungHsv( p );
	float gruen = 1.0 - smoothstep( 0.06, 0.13, abs( h.x - 0.24 ) ), rot = 1.0 - smoothstep( 0.03, 0.07, min( h.x, 1.0 - h.x ) );
	h.y = clamp( h.y * ( 1.0 + satt * max( gruen, rot ) ), 0.0, 1.0 );
	p = abstimmungRgb( h );
	// Lichter warm, je heller desto mehr; Tiefen angehoben und gefaerbt
	float l = dot( p, vec3( 0.299, 0.587, 0.114 ) );
	p *= mix( vec3( 1.0 ), waerme, smoothstep( 0.35, 0.95, l ) );
	p = hebung + p * ( 1.0 - hebung );
	return pow( clamp( p, 0.0, 1.0 ), vec3( 2.2 ) );
}
`,oe=e=>`vec3( ${e.map(e=>e.toFixed(4)).join(`, `)} )`;N&&(m.tonemapping_pars_fragment=m.tonemapping_pars_fragment.replace(`vec3 CustomToneMapping( vec3 color ) { return color; }`,`${ae}vec3 CustomToneMapping( vec3 color ) { return abstimmung( ACESFilmicToneMapping( color ), ${oe(P.hebung)}, ${oe(P.waerme)}, ${P.satt.toFixed(4)} ); }`));var se=`
precision highp float;
uniform sampler2D tDiffuse;
uniform vec2 aufloesung;
uniform vec3 hebung;
uniform vec3 waerme;
uniform float satt;
uniform vec3 tilt;
#include <tonemapping_pars_fragment>
#include <colorspace_pars_fragment>
varying vec2 vUv;
void main() {
	vec4 c = texture2D( tDiffuse, vUv );
	float r = tilt.x * aufloesung.y * smoothstep( tilt.y, 0.5, abs( vUv.y - tilt.z ) );
	if ( r > 0.5 ) {
		vec3 s = vec3( 0.0 );
		for ( int i = 0; i < 16; i ++ ) {
			float a = float( i ) * 2.39996, d = sqrt( ( float( i ) + 0.5 ) / 16.0 ) * r;
			s += texture2D( tDiffuse, vUv + vec2( cos( a ), sin( a ) ) * d / aufloesung ).rgb;
		}
		c.rgb = s / 16.0;
	}
	c.rgb = abstimmung( ACESFilmicToneMapping( c.rgb ), hebung, waerme, satt );
	gl_FragColor = sRGBTransferOETF( c );
}`,R=null;y.komp=j||N?({komp:e,ao:t})=>{if(j&&(t.blendMaterial.uniforms.aoFarbe={value:L},t.blendMaterial.fragmentShader=t.blendMaterial.fragmentShader.replace(`uniform float intensity;`,`uniform float intensity;
uniform vec3 aoFarbe;`).replace(`mix(vec3(1.), texel.rgb, intensity)`,`mix(vec3(1.), mix(aoFarbe, vec3(1.), texel.r), intensity)`)),!N)return;let n=e.passes.at(-1);e.removePass(n),R=n,Object.assign(R.uniforms,{aufloesung:{value:new s},hebung:{value:new f},waerme:{value:new f},satt:{value:0},tilt:{value:new f}}),R.material.fragmentShader=se,R.material.needsUpdate=!0,e.addPass(R)}:null;var z=new s;y.licht=j||N?({renderer:e,sonne:t,hell:n,w:r,bloom:i})=>{let a=1-r;if(j){n.color.lerp(te.setHex(P.himmel),P.himmelAnteil*a),n.groundColor.lerp(ne.setHex(P.boden),P.bodenAnteil*a),n.intensity*=1+(P.himmelMal-1)*a,t.color.lerp(re.setHex(P.sonne),P.sonneAnteil*a),t.intensity*=1+(P.sonneMal-1)*a,I.x=P.schattenFarbe[0]*a,I.y=P.schattenFarbe[1]*a,I.z=P.schattenFarbe[2]*a;let e=(t.shadow.camera.right-t.shadow.camera.left)/t.shadow.mapSize.x;t.shadow.radius=P.halbschatten/e,L.setHex(P.aoFarbe)}if(A){let e=t.position,n=e.length(),r=Math.asin(e.y/n)*(1-(1-P.hoehe)*a),i=Math.atan2(e.z,e.x);e.set(Math.cos(i)*Math.cos(r),Math.sin(r),Math.sin(i)*Math.cos(r)).multiplyScalar(n),t.color.lerp(ie.setHex(P.gold),P.goldAnteil*a),t.intensity*=1+(P.goldMal-1)*a}if(!N||(!i&&e.toneMapping!==5&&(e.toneMapping=5),!R))return;let o=R.uniforms;e.getDrawingBufferSize(z),o.aufloesung.value.copy(z),o.hebung.value.fromArray(P.hebung),o.waerme.value.fromArray(P.waerme),o.satt.value=P.satt,o.tilt.value.set(M?P.unschaerfe:0,P.band,P.mitte)}:null;var B={zart:{blende:9,vorn:1,scharf:.8,weit:[70,300]},miniatur:{blende:22,vorn:1,scharf:.5,weit:[90,340]},ferne:{blende:13,vorn:0,scharf:.8,weit:[70,300]}},V={dichte:.14,decke:1.3,schicht:.9,deckel:.6,hebt:2,weit:5,senke:.6},H={morgen:null,wache:!location.search.includes(`pruefe`)};location.search.includes(`pruefe`)&&(window.luft={L:H,TIEFE:B,NEBEL:V,SKIZZE:O,get karte(){return Q}});var U=e=>O.welt.has(e),W=()=>{for(let e of O.welt)if(e.startsWith(`tiefe-`)&&B[e.slice(6)])return B[e.slice(6)];return null},G={an:!1},K=!!W(),q=U(`nebel-boden`),J=U(`nebel-schwaden`),ce=`varying vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); }`,Y={value:null},le=`#include <packing>
uniform sampler2D tFarbe;
uniform sampler2D tTiefe;
uniform sampler2D tKlein;
uniform sampler2D tWeich;
uniform sampler2D tMaske;
uniform vec2 aufloesung;
uniform vec2 halbe;
uniform float nah, fern, fokus, blende, vorn, scharf, anzahl;
varying vec2 vUv;
// Halbmesser des Kreises in Bildpunkten der vollen Aufloesung, vor dem Blickpunkt negativ
float kreis( vec2 uv ) {
	float z = -perspectiveDepthToViewZ( texture2D( tTiefe, uv ).x, nah, fern ), c = blende * ( 1.0 - fokus / z );
	if ( c < 0.0 ) c *= vorn;
	return sign( c ) * min( max( abs( c ) - scharf, 0.0 ), blende );
}
`,ue=`void main() { gl_FragColor = vec4( texture2D( tFarbe, vUv ).rgb, kreis( vUv ) * ( 1.0 - texture2D( tMaske, vUv ).r ) ); }`,de=`
void main() {
	vec4 mitte = texture2D( tKlein, vUv );
	float kM = abs( mitte.a ), zahl = 1.0, davor = 0.0;
	vec3 summe = mitte.rgb;
	// je Bildpunkt gedreht, damit die Proben kein Muster zeichnen
	float dreh = 6.2832 * fract( 52.9829189 * fract( dot( gl_FragCoord.xy, vec2( 0.06711056, 0.00583715 ) ) ) );
	for ( int i = 0; i < 48; i ++ ) {
		if ( float( i ) >= anzahl ) break;
		float r = sqrt( ( float( i ) + 0.5 ) / anzahl ) * blende, a = float( i ) * 2.39996 + dreh;
		vec4 p = textureLod( tKlein, vUv + vec2( cos( a ), sin( a ) ) * r / aufloesung, 0.0 );
		float k = abs( p.a );
		if ( p.a > mitte.a ) k = min( k, kM * 2.0 );
		float m = smoothstep( r - 1.0, r + 1.0, k );
		summe += mix( summe / zahl, p.rgb, m );
		zahl += 1.0;
		// ein weiches Davor deckt auch einen scharfen Punkt: dann gilt beim Mischen das Weiche
		if ( p.a < mitte.a ) davor = max( davor, m * k );
	}
	gl_FragColor = vec4( summe / zahl, smoothstep( 0.5, 1.5, davor ) );
}`,fe=`
void main() {
	vec4 c = texture2D( tFarbe, vUv );
	float k = kreis( vUv ), a = max( smoothstep( 0.5, 1.5, abs( k ) ), texture2D( tWeich, vUv ).a ) * ( 1.0 - texture2D( tMaske, vUv ).r );
	gl_FragColor = c;
	if ( a <= 0.0 ) return;
	vec2 t = vUv * halbe, n = floor( t );
	vec3 summe = texture2D( tWeich, vUv ).rgb * 1e-4;
	float gewicht = 1e-4;
	for ( int j = -1; j <= 1; j ++ ) for ( int i = -1; i <= 1; i ++ ) {
		vec2 m = n + vec2( float( i ), float( j ) ) + 0.5, d = abs( m - t ), uv = m / halbe;
		float g = max( 1.5 - d.x, 0.0 ) * max( 1.5 - d.y, 0.0 ) * exp( -abs( textureLod( tKlein, uv, 0.0 ).a - k ) * 0.8 );
		summe += textureLod( tWeich, uv, 0.0 ).rgb * g;
		gewicht += g;
	}
	gl_FragColor.rgb = mix( c.rgb, summe / gewicht, a );
}`,X=(e,t)=>new u({uniforms:t,vertexShader:ce,fragmentShader:e,depthTest:!1,depthWrite:!1});function Z(e,t){let n=e.autoClear;e.autoClear=!1,t(),e.autoClear=n}var pe=class extends S{constructor(e,t){super();let n=()=>new i(1,1,{type:a,depthBuffer:!1});Object.assign(this,{szene:e,kamera:t,hilfen:null,klein:n(),weich:n(),maske:n(),grund:new o}),this.u={tFarbe:{value:null},tTiefe:Y,tKlein:{value:this.klein.texture},tWeich:{value:this.weich.texture},tMaske:{value:this.maske.texture},aufloesung:{value:new s},halbe:{value:new s},nah:{value:1},fern:{value:1500},fokus:{value:50},blende:{value:0},vorn:{value:1},scharf:{value:0},anzahl:{value:48}},this.stoffe=[ue,de,fe].map(e=>X(le+e,this.u)),this.quad=new b,this.maskenStoff=new r({color:16777215,fog:!1,side:2}),this.maskenStoff.onBeforeCompile=e=>{Object.assign(e.uniforms,{tTiefe:Y,halbe:this.u.halbe,nah:this.u.nah,fern:this.u.fern}),e.fragmentShader=e.fragmentShader.replace(`void main() {`,`uniform sampler2D tTiefe;
uniform vec2 halbe;
uniform float nah, fern;
float meter( float d ) { return nah * fern / ( fern - ( fern - nah ) * d ); }
void main() {
	if ( meter( gl_FragCoord.z ) > meter( texture2D( tTiefe, gl_FragCoord.xy / halbe ).x ) * 1.02 + 0.3 ) discard;`)}}setSize(e,t){for(let n of[this.klein,this.weich,this.maske])n.setSize(Math.max(1,e>>1),Math.max(1,t>>1));this.u.aufloesung.value.set(e,t),this.u.halbe.value.set(this.klein.width,this.klein.height)}render(e,t,n){this.u.tFarbe.value=n.texture,Z(e,()=>{this.zeichneMaske(e),[this.klein,this.weich,this.renderToScreen?null:t].forEach((t,n)=>{e.setRenderTarget(t),this.quad.material=this.stoffe[n],this.quad.render(e)})})}zeichneMaske(e){let t=e.getClearAlpha();if(e.getClearColor(this.grund),e.setRenderTarget(this.maske),e.setClearColor(0,0),e.clear(!0,!1,!1),e.setClearColor(this.grund,t),this.hilfen??=this.szene.getObjectByName(`hilfen`),!this.hilfen)return;let n=new Map;this.hilfen.traverseVisible(e=>{e.material&&=(n.set(e,e.material),this.maskenStoff)}),e.render(this.hilfen,this.kamera);for(let[e,t]of n)e.material=t}},me=`#include <packing>
uniform sampler2D tFarbe;
uniform sampler2D tTiefe;
uniform sampler2D tKarte;
uniform vec4 karte;
uniform mat4 projInv;
uniform mat4 kamWelt;
uniform vec3 kamPos;
uniform vec3 farbe;
uniform float dichte, hebt, schicht, deckel, uZeit;
uniform vec2 wind;
varying vec2 vUv;
float nebelWert( vec2 p ) {
	vec2 i = floor( p ), f = fract( p ), u = f * f * ( 3.0 - 2.0 * f );
	vec4 h = fract( sin( vec4( dot( i, vec2( 127.1, 311.7 ) ), dot( i + vec2( 1.0, 0.0 ), vec2( 127.1, 311.7 ) ), dot( i + vec2( 0.0, 1.0 ), vec2( 127.1, 311.7 ) ), dot( i + 1.0, vec2( 127.1, 311.7 ) ) ) ) * 43758.5453 );
	return mix( mix( h.x, h.y, u.x ), mix( h.z, h.w, u.x ), u.y );
}
void main() {
	vec4 c = texture2D( tFarbe, vUv );
	gl_FragColor = c;
	float d = texture2D( tTiefe, vUv ).x;
	if ( d >= 1.0 ) return;
	vec4 v = projInv * vec4( vUv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0 );
	vec3 p = ( kamWelt * vec4( v.xyz / v.w, 1.0 ) ).xyz;
	vec2 k = ( p.xz - karte.xy ) * karte.zw;
	if ( k.x < 0.0 || k.y < 0.0 || k.x > 1.0 || k.y > 1.0 ) return;
	vec4 ort = texture2D( tKarte, k );
	if ( ort.g <= 0.0 ) return;
	vec2 q = p.xz / 28.0 + wind * uZeit * 0.018;
	float bank = nebelWert( q ) * 0.65 + nebelWert( q * 2.3 + 5.2 - wind * uZeit * 0.012 ) * 0.35;
	float rho = dichte * ort.g * smoothstep( 0.3, 0.8, bank );
	if ( rho <= 0.0 ) return;
	vec3 s = p - kamPos;
	float l = length( s ), abwaerts = max( -s.y / l, 1e-3 ), h = p.y - ( ort.r * 25.5 + hebt );
	float tau = rho * exp( -max( h, -3.0 * schicht ) / schicht ) * min( l, schicht / abwaerts );
	gl_FragColor.rgb = mix( c.rgb, farbe * ( 0.85 + 0.3 * bank ), deckel * ( 1.0 - exp( -tau ) ) );
}`,he=class extends S{constructor(e,t){super(),this.kamera=e,this.u={tFarbe:{value:null},tTiefe:Y,tKarte:{value:t.textur},karte:{value:new n(-t.R,-t.R,.5/t.R,.5/t.R)},projInv:{value:new c},kamWelt:{value:new c},kamPos:{value:new f},farbe:{value:new o},dichte:{value:0},hebt:{value:0},schicht:{value:V.schicht},deckel:{value:V.deckel},uZeit:h.uZeit,wind:{value:new s(.86,.51)}},this.quad=new b(X(me,this.u))}render(e,t,n){let r=this.kamera,i=this.u;i.tFarbe.value=n.texture,i.projInv.value.copy(r.projectionMatrixInverse),i.kamWelt.value.copy(r.matrixWorld),i.kamPos.value.setFromMatrixPosition(r.matrixWorld),e.setRenderTarget(this.renderToScreen?null:t),Z(e,()=>this.quad.render(e))}},Q=null;function ge(){if(Q)return Q;let e=new Map,n=new Map,r=[...T.keys()];for(let t of r)e.set(t,0),n.set(t,E(t));for(let t=0;t<r.length;t++){let i=r[t],a=e.get(i)+1;if(!(a>V.weit))for(let t of w(i))D.has(t)&&!e.has(t)&&(e.set(t,a),n.set(t,n.get(i)),r.push(t))}let i=new Map;for(let[t,r]of D){let a=e.has(t)?1-d.smoothstep(e.get(t),0,V.weit):0,o=(e.has(t)?n.get(t):r)+V.decke,s=v(2,x(t)),c=s.reduce((e,t)=>e+E(t),0)/s.length,l=d.smoothstep(c-r,V.senke,V.senke+1.5);l>a&&(a=l,o=r+V.decke),i.set(t,[o,a])}let a=new Float32Array(65536),o=new Float32Array(65536);for(let e=0;e<256;e++)for(let t=0;t<256;t++){let n=i.get(_(-720+(t+.5)*2*720/256,-720+(e+.5)*2*720/256));n&&([a[e*256+t],o[e*256+t]]=n)}let s=e=>{for(let t=0;t<2;t++)for(let[t,n]of[[1,0],[0,1]]){let r=e.slice();for(let i=0;i<256;i++)for(let a=0;a<256;a++){let o=0;for(let e=-2;e<=2;e++)o+=r[Math.min(255,Math.max(0,i+e*n))*256+Math.min(255,Math.max(0,a+e*t))];e[i*256+a]=o/5}}};s(a),s(o);let c=new Uint8Array(262144);for(let e=0;e<65536;e++)c[e*4]=Math.round(d.clamp(a[e]/25.5,0,1)*255),c[e*4+1]=Math.round(o[e]*255);let u=new t(c,256,256);return u.magFilter=u.minFilter=l,u.needsUpdate=!0,Q={textur:u,R:720,je:i}}var $=null;if(K||q){let e=y.komp;y.komp=t=>{e?.(t);let{komp:n,ao:r}=t,i=n.passes[0],a=i.render.bind(i);i.render=(e,t,n,...r)=>(Y.value=n.depthTexture,a(e,t,n,...r)),$={unschaerfe:K?new pe(i.scene,i.camera):null,nebel:q?new he(i.camera,ge()):null};for(let e of Object.values($))e&&(e.enabled=!1);$.nebel&&n.insertPass($.nebel,n.passes.indexOf(r)+1),$.unschaerfe&&n.insertPass($.unschaerfe,n.passes.length-1),window.luft&&(window.luft.komp=n)}}function _e(t){if(H.morgen!==null)return H.morgen;let n=t.nacht;if(n!==null)return d.smoothstep(n,.55,.9);let r=t.zeit,i=t.tageJeZeit,a=r.tag-1+r.rest/3,o=a%i-e.danach;return a<i&&U(`nebel-erster`)?1-d.smoothstep(a,0,4):a>=i&&o>=0?1-d.smoothstep(o,0,4):0}var ve=K||q||J?{an(e){let{buehne:t,spiel:n}=e,r=t.kamera,i=new f,a=new f,c=new s,l=new o,u=new o,p=null,m=null,y=0,b=!1,S=0;t.szene.traverse(e=>{e.isDirectionalLight&&(p??=e),e.isHemisphereLight&&(m??=e)});let w=J?g({voegel:1,schwaden:1600}):null,T={x:1e9,z:1e9,n:0};w&&(ge(),w.gruppe.visible=!1,t.szene.add(w.gruppe));function E(e){let t=[],[n,r]=x(_(a.x,a.z));for(let i of v(e,[n,r])){let e=Q.je.get(i),[n,r]=x(i),a=Math.abs(Math.sin(n*12.9898+r*78.233)*43758.5453)%1;if(!e||e[1]<.85||a>.25||t.length>=800)continue;let o=C(i);t.push([o.x,e[0]-V.decke,o.y])}w.nebel(`morgen`,t,{weite:8})}t.jedesBild.push((e,o)=>{let s=W(),f=_e(n)*(1-t.stand.foehn),g=.8+.2*Math.max(h.uFrueh.value,h.uHerbst.value);r.getWorldDirection(i);let _=600;for(let e=0,t=0;e<4;e++)_=i.y<-.02?Math.min(600,(r.position.y-t)/-i.y):600,a.copy(r.position).addScaledVector(i,_),t=ee(a.x,a.z);r.userData.fokus&&(_=r.userData.fokus);let v=Math.min(1,.4+_/75);l.copy(m.color).multiplyScalar(m.intensity).add(u.copy(p.color).multiplyScalar(p.intensity*.5)).multiplyScalar(1/Math.PI);let x=(l.r+l.g+l.b)/3;l.lerp(u.setRGB(x,x,x),.5),t.szene.fog&&l.lerp(t.szene.fog.color,.2);let C=$?.unschaerfe;if(C){y=C.enabled&&o>30&&e>.04?y+e:0,H.wache&&y>10&&(b=!0),S=d.clamp(S+(G.an?e/4:-e/.25),0,1);let n=S*S*(3-2*S),i=B.miniatur,a=(e,t)=>e+(t-e)*n,l=s?1-d.smoothstep(_,a(s.weit[0],i.weit[0]),a(s.weit[1],i.weit[1])):0,u=t.renderer.getDrawingBufferSize(c).y/1e3;C.enabled=!b&&l>.02;let f=C.enabled?a(s.blende,i.blende)*l*u*v:0;C.enabled&&Object.entries({fokus:_,blende:f,vorn:a(s.vorn,i.vorn),scharf:a(s.scharf,i.scharf)*u,nah:r.near,fern:r.far,anzahl:d.clamp(Math.round(f*2.2),12,48)}).forEach(([e,t])=>{C.u[e].value=t})}let D=$?.nebel;if(D&&(D.enabled=U(`nebel-boden`)&&f>.01,D.u.dichte.value=V.dichte*f*g,D.u.hebt.value=n.nacht===null?V.hebt*(1-f):0,D.u.farbe.value.copy(l)),w){if(w.gruppe.visible=U(`nebel-schwaden`)&&f>.01,!w.gruppe.visible)return;w.tag(n.nacht!==null||H.morgen!==null?4+2*f:6+3.5*(1-f)),Object.assign(w.gruppe.children[1].material,{opacity:.3}).color.copy(l);let e=Math.round(d.clamp(_/12,6,36));(e!==T.n||Math.hypot(a.x-T.x,a.z-T.z)>e*2.5)&&(Object.assign(T,{x:a.x,z:a.z,n:e}),E(e))}})}}:null;export{ve as n,G as t};