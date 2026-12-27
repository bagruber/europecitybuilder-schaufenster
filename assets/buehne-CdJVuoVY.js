import{$r as e,An as t,Ar as n,Bn as r,Ct as i,D as a,Dn as o,Er as s,Ft as c,Gn as l,Ir as u,Ki as d,Kn as f,Li as p,Mi as m,Or as h,Rn as g,Rr as _,Sr as v,Ta as y,Un as b,Wn as x,_n as S,ba as C,br as w,da as T,en as E,f as D,fa as O,fn as k,jn as ee,jt as te,kn as A,l as j,m as M,ma as ne,mt as N,qi as P,sa as re,t as ie,ta as ae,u as F,vn as I,vr as L,xa as R,xr as z,zi as oe}from"./figuren-SdOKd2Ak.js";import{n as B,r as se,t as ce}from"./three.module-DOImTTrF.js";import{D as le,N as ue,R as V,a as de,c as fe,i as pe,o as H,r as me,s as he,t as ge,x as _e}from"./natur-schau-buehne-_Hs3BElB.js";import{A as ve,E as ye,F as be,G as U,M as xe,S as W,a as Se,at as Ce,b as we,ct as Te,d as G,i as Ee,j as De,n as Oe,pt as ke,s as Ae,t as je,tt as Me,u as Ne,ut as Pe}from"./natur-schau-Czvrj2iE.js";var Fe={nah:200,fern:480,baum:300,garten:300,streu:{voll:250,duenn:900,rest:.12,wachsen:2.5,band:.1,kachel:200}},Ie={x:0,y:1e6,z:0},Le=e=>e<Fe.nah?0:e<Fe.fern?1:2,Re=(e,t,n)=>Le(Math.hypot(e-Ie.x,t-Ie.y,n-Ie.z)),ze={fernhaus:!0,leute:!0,schattennetz:!0,schattenbox:!0,kacheln:!0,wald:!0},Be={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},K=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},Ve=new u(-1,1,1,-1,0,1),He=new class extends k{constructor(){super(),this.setAttribute(`position`,new g([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new g([0,2,0,0,2,0],2))}},q=class{constructor(e){this._mesh=new z(He,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Ve)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},Ue=class extends K{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof P?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=T.clone(e.uniforms),this.material=new P({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new q(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},We=class extends K{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,4294967295),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},Ge=class extends K{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},J=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new C);this._width=n.width,this._height=n.height,t=new y(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:x}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ue(Be),this.copyPass.material.blending=0,this.timer=new re}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,4294967295)}this.swapBuffers()}We!==void 0&&(r instanceof We?n=!0:r instanceof Ge&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new C);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},Ke=class extends K{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new S}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},qe={name:`GTAOShader`,defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:`x`,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new C},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new w},cameraProjectionMatrixInverse:{value:new w},cameraWorldMatrix:{value:new w},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new R(-1,-1,-1)},sceneBoxMax:{value:new R(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).DEPTH_SWIZZLING;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).DEPTH_SWIZZLING;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);

			#ifdef USE_REVERSED_DEPTH_BUFFER
				if (depth <= 0.0) {
					discard;
					return;
				}
			#else
				if (depth >= 1.0) {
					discard;
					return;
				}
			#endif
			
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				vec3 viewDir = normalize(-viewPos.xyz);
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},Je={name:`GTAODepthShader`,defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},Ye={name:`GTAOBlendShader`,uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function Xe(e=5){let t=Math.floor(e)%2==0?Math.floor(e)+1:Math.floor(e),n=Ze(t),r=n.length,i=new Uint8Array(r*4);for(let e=0;e<r;++e){let t=n[e],a=2*Math.PI*t/r,o=new R(Math.cos(a),Math.sin(a),0).normalize();i[e*4]=(o.x*.5+.5)*255,i[e*4+1]=(o.y*.5+.5)*255,i[e*4+2]=127,i[e*4+3]=255}let a=new o(i,t,t);return a.wrapS=p,a.wrapT=p,a.needsUpdate=!0,a}function Ze(e){let t=Math.floor(e)%2==0?Math.floor(e)+1:Math.floor(e),n=t*t,r=Array(n).fill(0),i=Math.floor(t/2),a=t-1;for(let e=1;e<=n;)i===-1&&a===t?(a=t-2,i=0):(a===t&&(a=0),i<0&&(i=t-1)),r[i*t+a]===0?(r[i*t+a]=e++,a++,i--):(a-=2,i++);return r}var Qe={name:`PoissonDenoiseShader`,defines:{SAMPLES:16,SAMPLE_VECTORS:$e(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new C},cameraProjectionMatrixInverse:{value:new w},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
		#if DEPTH_VALUE_SOURCE == 1
			return textureLod(tDepth, uv.xy, 0.0).a;
		#else
			return textureLod(tDepth, uv.xy, 0.0).r;
		#endif
		}

		float fetchDepth(const ivec2 uv) {
			#if DEPTH_VALUE_SOURCE == 1
				return texelFetch(tDepth, uv.xy, 0).a;
			#else
				return texelFetch(tDepth, uv.xy, 0).r;
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function $e(e,t,n){let r=et(e,t,n),i=`vec3[SAMPLES](`;for(let t=0;t<e;t++){let n=r[t];i+=`vec3(${n.x}, ${n.y}, ${n.z})${t<e-1?`,`:`)`}`}return i}function et(e,t,n){let r=[];for(let i=0;i<e;i++){let a=2*Math.PI*t*i/e,o=(i/(e-1))**n;r.push(new R(Math.cos(a),Math.sin(a),o))}return r}var tt=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,r,i,a=.5*(Math.sqrt(3)-1),o=(e+t)*a,s=Math.floor(e+o),c=Math.floor(t+o),l=(3-Math.sqrt(3))/6,u=(s+c)*l,d=s-u,f=c-u,p=e-d,m=t-f,h,g;p>m?(h=1,g=0):(h=0,g=1);let _=p-h+l,v=m-g+l,y=p-1+2*l,b=m-1+2*l,x=s&255,S=c&255,C=this.perm[x+this.perm[S]]%12,w=this.perm[x+h+this.perm[S+g]]%12,T=this.perm[x+1+this.perm[S+1]]%12,E=.5-p*p-m*m;E<0?n=0:(E*=E,n=E*E*this._dot(this.grad3[C],p,m));let D=.5-_*_-v*v;D<0?r=0:(D*=D,r=D*D*this._dot(this.grad3[w],_,v));let O=.5-y*y-b*b;return O<0?i=0:(O*=O,i=O*O*this._dot(this.grad3[T],y,b)),70*(n+r+i)}noise3d(e,t,n){let r,i,a,o,s=(e+t+n)*(1/3),c=Math.floor(e+s),l=Math.floor(t+s),u=Math.floor(n+s),d=1/6,f=(c+l+u)*d,p=c-f,m=l-f,h=u-f,g=e-p,_=t-m,v=n-h,y,b,x,S,C,w;g>=_?_>=v?(y=1,b=0,x=0,S=1,C=1,w=0):g>=v?(y=1,b=0,x=0,S=1,C=0,w=1):(y=0,b=0,x=1,S=1,C=0,w=1):_<v?(y=0,b=0,x=1,S=0,C=1,w=1):g<v?(y=0,b=1,x=0,S=0,C=1,w=1):(y=0,b=1,x=0,S=1,C=1,w=0);let T=g-y+d,E=_-b+d,D=v-x+d,O=g-S+2*d,k=_-C+2*d,ee=v-w+2*d,te=g-1+3*d,A=_-1+3*d,j=v-1+3*d,M=c&255,ne=l&255,N=u&255,P=this.perm[M+this.perm[ne+this.perm[N]]]%12,re=this.perm[M+y+this.perm[ne+b+this.perm[N+x]]]%12,ie=this.perm[M+S+this.perm[ne+C+this.perm[N+w]]]%12,ae=this.perm[M+1+this.perm[ne+1+this.perm[N+1]]]%12,F=.6-g*g-_*_-v*v;F<0?r=0:(F*=F,r=F*F*this._dot3(this.grad3[P],g,_,v));let I=.6-T*T-E*E-D*D;I<0?i=0:(I*=I,i=I*I*this._dot3(this.grad3[re],T,E,D));let L=.6-O*O-k*k-ee*ee;L<0?a=0:(L*=L,a=L*L*this._dot3(this.grad3[ie],O,k,ee));let R=.6-te*te-A*A-j*j;return R<0?o=0:(R*=R,o=R*R*this._dot3(this.grad3[ae],te,A,j)),32*(r+i+a+o)}noise4d(e,t,n,r){let i=this.grad4,a=this.simplex,o=this.perm,s=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,l,u,d,f,p,m=(e+t+n+r)*s,h=Math.floor(e+m),g=Math.floor(t+m),_=Math.floor(n+m),v=Math.floor(r+m),y=(h+g+_+v)*c,b=h-y,x=g-y,S=_-y,C=v-y,w=e-b,T=t-x,E=n-S,D=r-C,O=w>T?32:0,k=w>E?16:0,ee=T>E?8:0,te=w>D?4:0,A=T>D?2:0,j=+(E>D),M=O+k+ee+te+A+j,ne=+(a[M][0]>=3),N=+(a[M][1]>=3),P=+(a[M][2]>=3),re=+(a[M][3]>=3),ie=+(a[M][0]>=2),ae=+(a[M][1]>=2),F=+(a[M][2]>=2),I=+(a[M][3]>=2),L=+(a[M][0]>=1),R=+(a[M][1]>=1),z=+(a[M][2]>=1),oe=+(a[M][3]>=1),B=w-ne+c,se=T-N+c,ce=E-P+c,le=D-re+c,ue=w-ie+2*c,V=T-ae+2*c,de=E-F+2*c,fe=D-I+2*c,pe=w-L+3*c,H=T-R+3*c,me=E-z+3*c,he=D-oe+3*c,ge=w-1+4*c,_e=T-1+4*c,ve=E-1+4*c,ye=D-1+4*c,be=h&255,U=g&255,xe=_&255,W=v&255,Se=o[be+o[U+o[xe+o[W]]]]%32,Ce=o[be+ne+o[U+N+o[xe+P+o[W+re]]]]%32,we=o[be+ie+o[U+ae+o[xe+F+o[W+I]]]]%32,Te=o[be+L+o[U+R+o[xe+z+o[W+oe]]]]%32,G=o[be+1+o[U+1+o[xe+1+o[W+1]]]]%32,Ee=.6-w*w-T*T-E*E-D*D;Ee<0?l=0:(Ee*=Ee,l=Ee*Ee*this._dot4(i[Se],w,T,E,D));let De=.6-B*B-se*se-ce*ce-le*le;De<0?u=0:(De*=De,u=De*De*this._dot4(i[Ce],B,se,ce,le));let Oe=.6-ue*ue-V*V-de*de-fe*fe;Oe<0?d=0:(Oe*=Oe,d=Oe*Oe*this._dot4(i[we],ue,V,de,fe));let ke=.6-pe*pe-H*H-me*me-he*he;ke<0?f=0:(ke*=ke,f=ke*ke*this._dot4(i[Te],pe,H,me,he));let Ae=.6-ge*ge-_e*_e-ve*ve-ye*ye;return Ae<0?p=0:(Ae*=Ae,p=Ae*Ae*this._dot4(i[G],ge,_e,ve,ye)),27*(l+u+d+f+p)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,r){return e[0]*t+e[1]*n+e[2]*r}_dot4(e,t,n,r,i){return e[0]*t+e[1]*n+e[2]*r+e[3]*i}},nt=class r extends K{constructor(e,t,n=512,r=512,i,a,o){super(),this.width=n,this.height=r,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Xe(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new y(this.width,this.height,{type:x,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new P({defines:Object.assign({},qe.defines),uniforms:T.clone(qe.uniforms),vertexShader:qe.vertexShader,fragmentShader:qe.fragmentShader,blending:0,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=+!!this.camera.isPerspectiveCamera,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new s,this.normalMaterial.blending=0,this.pdMaterial=new P({defines:Object.assign({},Qe.defines),uniforms:T.clone(Qe.uniforms),vertexShader:Qe.vertexShader,fragmentShader:Qe.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new P({defines:Object.assign({},Je.defines),uniforms:T.clone(Je.uniforms),vertexShader:Je.vertexShader,fragmentShader:Je.fragmentShader,blending:0}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new P({uniforms:T.clone(Be.uniforms),vertexShader:Be.vertexShader,fragmentShader:Be.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:208,blendDst:200,blendEquation:100,blendSrcAlpha:206,blendDstAlpha:200,blendEquationAlpha:100}),this.blendMaterial=new P({uniforms:T.clone(Ye.uniforms),vertexShader:Ye.vertexShader,fragmentShader:Ye.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:208,blendDst:200,blendEquation:100,blendSrcAlpha:206,blendDstAlpha:200,blendEquationAlpha:100}),this._fsQuad=new q(null),this._originalClearColor=new S,this.setGBuffer(i?i.depthTexture:void 0,i?i.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),o!==void 0&&this.updatePdMaterial(o)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,r){e===void 0?(this.depthTexture=new t,this.depthTexture.format=A,this.depthTexture.type=ne,this.normalRenderTarget=new y(this.width,this.height,{minFilter:n,magFilter:n,type:x,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0):(this.depthTexture=e,this.normalTexture=r,this._renderGBuffer=!1);let i=+!!this.normalTexture,a=this.depthTexture===this.normalTexture?`w`:`x`;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=i,this.gtaoMaterial.defines.DEPTH_SWIZZLING=a,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=i,this.pdMaterial.defines.DEPTH_SWIZZLING=a,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&+!!e.screenSpaceRadius!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=+!!e.screenSpaceRadius,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=$e(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case r.OUTPUT.Off:break;case r.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=0,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case r.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=0,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case r.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=0,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case r.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case r.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=0,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case r.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=0,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn(`THREE.GTAOPass: Unknown output type.`)}}_renderPass(e,t,n,r,i){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r!=null&&(e.setClearColor(r),e.setClearAlpha(i||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_renderOverride(e,t,n,r,i){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r=t.clearColor||r,i=t.clearAlpha||i,r!=null&&(e.setClearColor(r),e.setClearAlpha(i||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(e){(e.isPoints||e.isLine||e.isLine2)&&e.visible&&(e.visible=!1,t.push(e))})}_restoreVisibility(){let e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(t=64){let n=new tt,r=t*t*4,i=new Uint8Array(r);for(let e=0;e<t;e++)for(let r=0;r<t;r++){let a=e,o=r;i[(e*t+r)*4]=(n.noise(a,o)*.5+.5)*255,i[(e*t+r)*4+1]=(n.noise(a+t,o)*.5+.5)*255,i[(e*t+r)*4+2]=(n.noise(a,o+t)*.5+.5)*255,i[(e*t+r)*4+3]=(n.noise(a+t,o+t)*.5+.5)*255}let a=new o(i,t,t,e,O);return a.wrapS=p,a.wrapT=p,a.needsUpdate=!0,a}};nt.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var rt={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new S(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},it=class e extends K{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new C(256,256):new C(e.x,e.y),this.clearColor=new S(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new y(i,a,{type:x,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new y(i,a,{type:x,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new y(i,a,{type:x,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=rt;this.highPassUniforms=T.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new P({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new C(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=T.clone(Be.uniforms),this.blendMaterial=new P({uniforms:this.copyUniforms,vertexShader:Be.vertexShader,fragmentShader:Be.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new S,this._oldClearAlpha=1,this._basic=new v,this._fsQuad=new q(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new C(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new P({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new C(.5,.5)},direction:{value:new C(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new P({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};it.BlurDirectionX=new C(1,0),it.BlurDirectionY=new C(0,1);var at={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},ot=class extends K{constructor(){super(),this.isOutputPass=!0,this.uniforms=T.clone(at.uniforms),this.material=new m({name:at.name,uniforms:this.uniforms,vertexShader:at.vertexShader,fragmentShader:at.fragmentShader}),this._fsQuad=new q(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},I.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},Y={tag:{himmel:[11848172,8819292,.95],sonne:[16767398,3.4]},nacht:{himmel:[6059696,2764604,.8],sonne:[10336494,1.15]}},st={sonne:16759922,himmel:14206632},ct={sonne:15922940,himmel:14082286},lt={sonne:16753242,himmel:9407684,himmelfarbe:[15905930,7307444]},ut=new S(16768166),dt=new S(5199454),ft={tag:[14214116,7117010],herbst:[15259320,8822720],winter:[13818596,10662600],nacht:[2305608,527900]},pt={fruehling:40,sommer:47,herbst:33,winter:26},X={licht:null,komp:null},Z={x:0,y:0,z:0,w:95};for(let e of[`lambert`,`phong`,`standard`,`physical`,`toon`])B[e].uniforms.wolken={value:Z};ce.lights_pars_begin+=`
uniform vec4 wolken;
float wolkenWert( vec2 p ) {
	vec2 i = floor( p ), f = fract( p ), u = f * f * ( 3.0 - 2.0 * f );
	vec4 h = fract( sin( vec4( dot( i, vec2( 127.1, 311.7 ) ), dot( i + vec2( 1.0, 0.0 ), vec2( 127.1, 311.7 ) ), dot( i + vec2( 0.0, 1.0 ), vec2( 127.1, 311.7 ) ), dot( i + 1.0, vec2( 127.1, 311.7 ) ) ) ) * 43758.5453 );
	return mix( mix( h.x, h.y, u.x ), mix( h.z, h.w, u.x ), u.y );
}
float wolkenSchatten( vec3 ansicht, vec3 richtung ) {
	if ( wolken.z <= 0.0 ) return 1.0;
	mat3 zurueck = transpose( mat3( viewMatrix ) );
	vec3 welt = zurueck * ( ansicht - viewMatrix[ 3 ].xyz ), sonne = zurueck * richtung;
	// Das Rauschen liegt auf einem Quadratraster, das sah man den Schatten an (Nutzer, 3.11.2026): darum schraeg zum Land und durch sich selbst verzerrt, jede Lage in einem anderen Winkel
	const mat2 dreh = mat2( 0.8, 0.6, -0.6, 0.8 );
	vec2 p = dreh * ( welt.xz - sonne.xz / max( sonne.y, 0.15 ) * welt.y + wolken.xy ) / wolken.w;
	p += ( vec2( wolkenWert( p * 0.7 + 3.7 ), wolkenWert( p * 0.7 + 11.3 ) ) - 0.5 ) * 1.6;
	float n = wolkenWert( p ) * 0.6 + wolkenWert( dreh * p * 2.3 + 7.1 ) * 0.28 + wolkenWert( dreh * dreh * p * 4.9 + 2.3 ) * 0.12;
	return 1.0 - wolken.z * smoothstep( 0.52, 0.68, n );
}`;{let e=ce.lights_fragment_begin,t=e.indexOf(`directionalLight = directionalLights[ i ];`),n=e.indexOf(`RE_Direct(`,t);ce.lights_fragment_begin=e.slice(0,n)+`#if ( UNROLLED_LOOP_INDEX == 0 )
		directLight.color *= wolkenSchatten( geometryPosition, directLight.direction );
		#endif

		`+e.slice(n)}function mt({renderer:e,szene:n,kamera:i,sonne:a,hell:o,stand:s,klein:c,ringInnen:l=200}){let u=new URLSearchParams(location.search),d=u.has(`nachbearbeitung`)?u.get(`nachbearbeitung`)!==`0`:!c,p={richtung:a.position.clone(),hintergrund:null},m=new b;m.visible=!1,n.add(m);let g=new P({uniforms:{unten:{value:new S},oben:{value:new S},horizont:{value:new S},flach:{value:0}},vertexShader:`varying float vHoehe;
void main() { vHoehe = normalize(position).y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform vec3 unten;
uniform vec3 oben;
uniform vec3 horizont;
uniform float flach;
varying float vHoehe;
void main() {
  vec3 c = mix(unten, oben, pow(smoothstep(0.0, mix(0.4, 0.2, flach), vHoehe), 0.7));
  gl_FragColor = vec4(mix(c, horizont, flach * exp(-max(vHoehe, 0.0) * 17.0)), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,side:1,depthWrite:!1,fog:!1}),_=new z(new ae(1400,32,16),g);_.frustumCulled=!1,_.renderOrder=-1,m.add(_);let v=new r(16777215,300,1400),w=(e,t,n)=>new S(e).lerp(new S(t),n),T=new oe(l,1700,72,18).rotateX(-Math.PI/2).translate(0,-.08,0),D=new z(V(T,ge.wiese,de.get(ge.wiese)),pe);D.receiveShadow=!0,m.add(D);let O=new h({color:16777215,flatShading:!0,roughness:1,emissive:6975616,fog:!1}),k=te(31),ee=[];for(let e=0;e<16;e++){let e=[],t=3+Math.floor(k()*3);for(let n=0;n<t;n++){let r=new f(1,0),i=.55+k()*.5;r.scale(i,i*.6,i).translate((n-(t-1)/2)*.8+(k()-.5)*.4,i*.15,(k()-.5)*.7),e.push(r)}let n=new z(E(e),O);n.scale.setScalar(28+k()*40);let r=620+k()*730;ee.push({m:n,R:r,phi:k()*Math.PI*2,y:r*(.08+k()*.12)}),m.add(n)}let A=null,j=null,M=null;function ne(){let{width:r,height:a}=e.getSize(new C);A=new J(e,new y(r,a,{type:x,samples:4,depthTexture:new t(r,a)})),A.setPixelRatio(e.getPixelRatio()),A.setSize(r,a),A.addPass(new Ke(n,i)),j=new nt(n,i,r,a,void 0,{radius:2.4,distanceExponent:1.3,thickness:1.5,scale:1.1,samples:16},{radius:6,samples:8}),j.setGBuffer(A.readBuffer.depthTexture);let o=j.setSize.bind(j);j.setSize=(e,t)=>o(Math.max(1,Math.round(e/2)),Math.max(1,Math.round(t/2))),j.blendIntensity=1,A.addPass(j),M=new it(new C(r,a),.7,.45,.7),A.addPass(M),A.addPass(new ot),X.komp?.({komp:A,ao:j,bloom:M})}let N=!1,re=pt[s.jahr];function ie(e){N=e,m.visible=N,n.fog=N?v:null,N&&n.background&&(p.hintergrund=n.background),n.background=N?null:p.hintergrund,Z.z=0,N||a.position.copy(p.richtung),N&&d&&!A&&ne()}let F=new S,I=new S,B=new R;function se(t){if(!N)return;let n=Y.tag,r=Y.nacht,c=s.licht===`nacht`?1:s.nacht,l=4*c*(1-c),u=H.uHerbst.value,d=H.uSchnee.value;F.setHex(n.sonne[0]).lerp(new S(st.sonne),u*(1-d)).lerp(new S(ct.sonne),d),I.setHex(n.himmel[0]).lerp(new S(st.himmel),u*(1-d)*.6).lerp(new S(ct.himmel),d),F.lerp(new S(r.sonne[0]),c).lerp(new S(lt.sonne),l*.75),I.lerp(new S(r.himmel[0]),c).lerp(new S(lt.himmel),l*.6),a.color.copy(F),a.intensity=(n.sonne[1]*(1-.25*d)*(1-c)+r.sonne[1]*c)*s.dunkel,o.color.copy(I),o.groundColor.setHex(n.himmel[1]).lerp(new S(r.himmel[1]),c),o.intensity=(n.himmel[2]*(1+.25*d)*(1-c)+r.himmel[2]*c)*s.dunkel;let f=(s.foehn??0)*(1-c);f>0&&(a.color.lerp(new S(G.sonne.farbe),f),a.intensity+=(G.sonne.staerke*s.dunkel-a.intensity)*f,o.color.lerp(new S(G.himmelslicht.farbe),f),o.groundColor.lerp(new S(G.himmelslicht.boden),f),o.intensity+=(G.himmelslicht.staerke*s.dunkel-o.intensity)*f),re+=(pt[s.jahr]*(1-.55*l)-re)*Math.min(1,t*.8);let m=Math.atan2(p.richtung.z,p.richtung.x),h=L.degToRad(re);a.position.set(Math.cos(m)*Math.cos(h),Math.sin(h),Math.sin(m)*Math.cos(h)).multiplyScalar(p.richtung.length());let[y,b]=[0,1].map(e=>w(ft.tag[e],ft.herbst[e],u*(1-d)).lerp(new S(ft.winter[e]),d).lerp(new S(ft.nacht[e]),c).lerp(new S(lt.himmelfarbe[e]),l*[.7,.4][e]));if(g.uniforms.unten.value.copy(y),g.uniforms.oben.value.copy(b),f>0&&(g.uniforms.unten.value.lerp(new S(G.himmel.unten),f),g.uniforms.oben.value.lerp(new S(G.himmel.oben),f)),s.dunkel<1)for(let e of[g.uniforms.unten.value,g.uniforms.oben.value])e.lerp(dt,1-s.dunkel);v.color.copy(g.uniforms.unten.value),H.uHimmelUnten.value.copy(g.uniforms.unten.value),H.uHimmelOben.value.copy(g.uniforms.oben.value),O.emissiveIntensity=(1-.9*c)*s.dunkel,_.position.copy(i.position),i.getWorldDirection(B);let x=(1-L.smoothstep(-B.y,.1,.45))*(1-c)*s.dunkel*(1-.5*d);g.uniforms.flach.value=x,v.color.lerp(ut,.5*x),g.uniforms.horizont.value.copy(v.color);let C=B.y<-.05?Math.min(900,-i.position.y/B.y):900;v.near=C*.7+30,v.far=Math.min(1400,v.near+340+C*1.3),v.near*=1+(G.dunstweite-1)*f,v.far*=1+(G.dunstweite-1)*f;for(let e of ee)e.phi+=2.5/e.R*t,e.m.position.set(Math.cos(e.phi)*e.R,e.y,Math.sin(e.phi)*e.R);Z.x=(Z.x-3.2*t)%(Z.w*64),Z.y=(Z.y-1.9*t)%(Z.w*64),Z.z=(.3*c+(.55+.1*d)*(1-c)+(1-s.dunkel)*.4)*(1-(1-G.wolkenschatten)*f),M&&(M.enabled=c>.02),X.licht?.({renderer:e,sonne:a,hell:o,w:c,bloom:M})}function ce(t){if(!N||!A)return e.render(n,i);j.gtaoMaterial.uniforms.tDepth.value=j.pdMaterial.uniforms.tDepth.value=A.readBuffer.depthTexture,A.render(t)}function le(e,t){A?.setSize(e,t)}return{schalte:ie,jedesBild:se,render:ce,groesse:le,get an(){return N}}}c(`niedlich`);var ht=10/Math.sqrt(3),gt=(e,t)=>`${e},${t}`,_t=e=>e.split(`,`).map(Number),Q=e=>{let[t,n]=_t(e);return new C(10*(t+n/2),1.5*ht*n)},vt=(e,t)=>(Math.abs(e)+Math.abs(t)+Math.abs(e+t))/2,yt=(e,[t,n]=[0,0])=>{let r=[];for(let i=-e;i<=e;i++)for(let a=-e;a<=e;a++)vt(a,i)<=e&&r.push(gt(t+a,n+i));return r};function bt(e,t){let n=t/(1.5*ht),r=e/10-n/2,i=-r-n,a=Math.round(r),o=Math.round(n),s=Math.round(i),c=Math.abs(a-r),l=Math.abs(o-n),u=Math.abs(s-i);return c>l&&c>u?a=-o-s:l>u&&(o=-a-s),gt(a,o)}var xt=[[`gewaesser`,-8,16,6],[`wald`,-9,-7,4],[`hof`,15,-8,5]],St=new Set(xt.flatMap(([,e,t,n])=>yt(n,[e,t]))),Ct=[[-11,0,0,23],[-1,-1,0,2],[2,-1,0,2],[0,-2,0,4],[-5,-6,0,17],[-4,-7,5,17],[11,-7,4,15]],wt=new Set(Ct.flatMap(([e,t,n,r])=>Array.from({length:r},(r,i)=>gt(e+i*U[n][0],t+i*U[n][1]))).filter(e=>!St.has(e))),Tt=`1,-1`,Et=new Set([...yt(1,_t(Tt)),...Ct.slice(1,4).flatMap(([e,t,n,r])=>Array.from({length:r},(r,i)=>gt(e+i*U[n][0],t+i*U[n][1])))]),Dt={detail:1,modelle:new Map},Ot={0:1,1:0,2:2},kt=new Map,$=new Map,At=e=>e.shadowSide??Ot[e.side],jt=(e,t)=>e.castShadow&&!e.customDepthMaterial&&t&&t.visible!==!1&&!(t.alphaTest>0)&&!t.alphaMap&&!(t.map&&t.transparent);function Mt(e){let t=[],n=e=>{if(!(e.userData.nurNah||e.userData.abMittel||e.name===`Schatten`)){e.isMesh&&t.push(e);for(let t of e.children)n(t)}};n(e);let r=e=>e.geometry.groups.length?e.geometry.groups:[{start:0,count:1/0,materialIndex:0}],i=t.filter(e=>r(e).every(t=>jt(e,[].concat(e.material)[t.materialIndex??0])));if(!i.length)return;let a=$.get(e.userData.schluessel);if(!a){e.updateMatrixWorld(!0);let t=e.matrixWorld.clone().invert(),n=new w,o=new R,s=new Map;for(let e of i){n.multiplyMatrices(t,e.matrixWorld);let i=(e.geometry.index?e.geometry.toNonIndexed():e.geometry).attributes.position,a=[].concat(e.material),c=n.determinant()<0?[0,2,1]:[0,1,2];for(let t of r(e)){let e=At(a[t.materialIndex??0]),r=s.get(e)??s.set(e,[]).get(e),l=Math.min(i.count,t.start+t.count);for(let e=t.start;e+2<l;e+=3)for(let t of c)o.fromBufferAttribute(i,e+t).applyMatrix4(n),r.push(o.x,o.y,o.z)}}a=[...s].map(([e,t])=>{let n=new k;return n.setAttribute(`position`,new g(t,3)),n.computeBoundingSphere(),{seite:e,geo:n}}),$.set(e.userData.schluessel,a)}for(let e of i)e.castShadow=!1;for(let{seite:t,geo:n}of a){let r=kt.get(t)??kt.set(t,new v({shadowSide:t,visible:!1})).get(t),i=new z(n,r);i.name=`Schatten`,i.castShadow=!0,i.receiveShadow=!1,i.raycast=()=>{},e.add(i)}}function Nt(e){let t=te(e),n=Me({radius:11});for(let e of St)n.felder.delete(e);for(let e of wt)n.strassen.add(e);Te(n,Tt,ve(`wahrzeichen`,t,{...Dt,typ:`mariensaeule`}),1);let r=[...W],i=[we],a=t()<.5?3:4;for(;i.length<a;)i.push(...r.splice(Math.floor(t()*r.length),1));let o=[...i.map(e=>ve(`wahrzeichen`,t,{...Dt,typ:e})),...[0,1,2].map(()=>ve(`betrieb`,t,Dt)),...[6,6,5,5,3].map(e=>({art:`wohnen`,stufe:e}))];ke(n,o,t);for(let e of[...n.haeuser.values()])e.art===`wohnen`&&(e.stufe===0||e.stufe===4)&&t()<Math.max(0,vt(..._t(e.vorn[0]))-4)/14&&Ce(n,e.id);for(let e=0;e<2;e++)for(let e of[...n.haeuser.values()])e.art===`wohnen`&&n.haeuser.has(e.id)&&t()<.5&&Pe(n,e.id);return n}function Pt(e,{leer:t=!1,rand:n=xt,belegt:r=[],land:o=12,weit:s=26,bodenVon:c=()=>ge.wiese,hoeheVon:u=()=>0}={}){let f=Math.min(innerWidth,innerHeight)<700,p=new se({canvas:e,antialias:!0});p.setPixelRatio(Math.min(devicePixelRatio,f?1.5:2)),p.shadowMap.enabled=!0,p.shadowMap.type=1;let m=p.shadowMap.render.bind(p.shadowMap);p.shadowMap.render=(...e)=>{for(let e of kt.values())e.visible=!0;try{m(...e)}finally{for(let e of kt.values())e.visible=!1}},p.toneMapping=4;let g=new d,v=new l,y=new ee;y.position.set(-28,46,34).setLength(240),y.castShadow=!0,y.shadow.mapSize.setScalar(f?2048:4096),Object.assign(y.shadow.camera,{left:-190,right:190,top:190,bottom:-190,near:20,far:560}),y.shadow.bias=-4e-4,y.shadow.normalBias=.05,y.shadow.radius=3;let x=new b;x.add(y,y.target),g.add(v,x);let w=new _(32,1,1,1500),T={licht:`tag`,jahr:`sommer`,stimmung:!1,dunkel:1,nacht:0,foehn:0},E=mt({renderer:p,szene:g,kamera:w,sonne:y,hell:v,stand:T,klein:f,ringInnen:s>26?(s-.7)*1.5*ht:200});new ResizeObserver(()=>{let{clientWidth:t,clientHeight:n}=e;p.setSize(t,n,!1),E.groesse(t,n),w.aspect=t/n,w.updateProjectionMatrix()}).observe(e);let O={tag:{himmel:[14411504,10130570,1.4],sonne:[16773852,2.6],fenster:0,laterne:1},nacht:{himmel:[7375032,3816520,.95],sonne:[11584746,1.1],fenster:.7,laterne:3}},k={tag:[new S(13490398),new S(13884386)],nacht:[new S(1318188),new S(2502204)]};N(`glass`).emissive.setHex(16757596);let A=()=>T.licht===`nacht`?1:T.nacht,ne=new S,P=(e,t,n,r)=>e.setHex(t).lerp(ne.setHex(n),r);function ae(){let e=O.tag,t=O.nacht,n=A(),r=(e,t)=>e+(t-e)*n;P(v.color,e.himmel[0],t.himmel[0],n),P(v.groundColor,e.himmel[1],t.himmel[1],n),v.intensity=r(e.himmel[2],t.himmel[2])*T.dunkel,P(y.color,e.sonne[0],t.sonne[0],n),y.intensity=r(e.sonne[1],t.sonne[1])*T.dunkel,N(`glass`).emissiveIntensity=r(e.fenster,t.fenster),N(`lamp`).emissiveIntensity=r(e.laterne,t.laterne)}let I=new S,L=new S;g.background=I;let oe=yt(o),B=new b,ce=t?new Set([...n.flatMap(([,e,t,n])=>yt(n,[e,t])),...r]):St;g.add(B);let V=t?new Set:wt,de=new b,pe=e=>{let n=Q(e);return{x:n.x,z:n.y,y:u(e),boden:V.has(e)?12365456:c(e),ohneFuge:t}};function ve(e,t=B){e.length&&le({gruppe:t},e.map(pe),te(e.length))}let W=new b;W.visible=!1,B.add(W);for(let e of[`voll`,`duenn`,`rest`,`wachsen`,`band`])he[e].value=Fe.streu[e];let Ce=ue(W,{dichte:e=>(f?.5:1)*(Math.hypot(e.x,e.z)<110?.4:.8),kachel:Fe.streu.kachel,nah:Fe.nah,steine:Fe.fern}),we={rand:[],weite:[],stadt:[]},Te=new Map,G=e=>Te.get(e)??Te.set(e,pe(e)).get(e),ke=(e,t)=>{e===`rand`?we.rand.push(...t.map(G)):we[e]=t.map(G),Ce.setze([...we.rand,...we.weite,...we.stadt])};function Me(){B.remove(de),de.traverse(e=>e.geometry?.dispose()),de=new b,ve(oe.filter(e=>!ce.has(e)),de),B.add(de)}Me();let Pe=[],Re=new Set(r);function Be([e,t,n,r],i){let a=Oe(e,{wurf:4711,jahreszeit:T.jahr}),o=Q(gt(t,n)),s=new Set;a.gruppe.position.set(o.x,0,o.y),g.add(a.gruppe),Pe.push(a);for(let e of a.felder)s.add(bt(e.x+o.x,e.z+o.y));for(let e of s)Re.add(e);let c=new Set(oe),l=yt(r,[t,n]).filter(e=>c.has(e)&&!s.has(e));ve(l),ke(`rand`,l),setTimeout(i,0)}let K=new b;K.visible=!1,B.add(K);function Ve(){let e=new Set(oe),t=yt(s).filter(t=>!e.has(t)&&!Re.has(t));ve(t,K),ke(`weite`,t)}let He=_e(new h({vertexColors:!0,flatShading:!0,roughness:.95,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),!1),q=new b;q.visible=!1,B.add(q);let Ue=null,We=!1;function Ge(){We=!1;for(let e of q.children)e.geometry.dispose();if(q.clear(),!Ue)return;let e=new Set([...Ue.haeuser.values()].flatMap(e=>e.felder).concat([...Ue.kanaele??[]],t?[]:Tt,ye(Ue).map(e=>e.f)));if(ke(`stadt`,oe.filter(t=>!ce.has(t)&&!V.has(t)&&!e.has(t))),t)return;let n=new Set([...Ue.haeuser.values()].flatMap(e=>e.felder.filter(t=>t!==e.garten))),r=new Ee;for(let e of V){let[t,i]=_t(e),a=Q(e),o=U.map(([e,n])=>gt(t+e,i+n)),s=o.filter(e=>V.has(e)),c=e=>{let t=Q(e);return Se(t.x-a.x,t.y-a.y)},l=Et.has(e);Ae(r,[a.x,a.y],ht*1.005,{verband:l?`diagonal`:`reihe`,platten:o.filter(e=>n.has(e)).map(c),rinnen:l||s.length>2?[]:s.filter(e=>!Et.has(e)).map(c),rnd:Ne(t*131+i*7+1)})}if(r.leer)return;let i=new z(r.geometrie(()=>0,1e4),He);i.receiveShadow=!0,q.add(i)}let J=new b,Ke=new Set;g.add(J);function qe(e){g.remove(J);for(let e of J.children)e.userData.schluessel||e.traverse(e=>e.geometry?.dispose());J=new b,xe(e,J,t?{...Dt,wegPlatzerl:!0}:Dt);let n=e=>{let t=e.felder?.filter(t=>t!==e.garten)??[];return Math.max(...(t.length?t:e.vorn).map(u))};for(let t of J.children){let r=e.haeuser.get(t.userData.sandId);t.userData.y0??=t.position.y,t.position.y=t.userData.y0+(r?.vorn?n(r):u(bt(t.position.x,t.position.z)))}Ke=new Set;for(let t of e.haeuser.values())t.bau&&(Ke.add(t.id),t.bau.mit&&Ke.add(t.bau.mit));if(ze.schattennetz)for(let e of J.children)e.userData.schluessel&&e.userData.sandId&&!Ke.has(e.userData.sandId)&&Mt(e);g.add(J),Ue=e,We=!0}let Je=new Map,Ye=new Map,Xe=new WeakMap,Ze=new WeakMap,Qe=new R(1/0,0,0),$e=null,et=null,tt=be.uDachMuster.value,nt=new R;function rt(){Ie.x=w.position.x,Ie.y=w.position.y,Ie.z=w.position.z,nt.set(0,-1,.5).unproject(w).sub(w.position).normalize();let e=nt.y<-1e-6?w.position.y/-nt.y:1/0;if(be.uDachMuster.value=tt&&e<Fe.fern?1:0,W.visible&&Ce.blick(w.position),$e!==J||et!==ze.fernhaus||Qe.distanceToSquared(w.position)>4){$e=J,et=ze.fernhaus,Qe.copy(w.position);for(let e of J.children)e.userData.sandId&&it(e)}let[t,n]=Ye.entries().next().value??[];t&&(Ye.delete(t),Je.has(t)||Je.set(t,De(n[1],{detail:0,modelle:Dt.modelle,seiten:n[0].userData.seiten??[],hinten:n[0].userData.hinten??null})),$e=null)}function it(e){let t=Le(e.position.distanceTo(w.position)),n=Ue?.haeuser.get(e.userData.sandId),r=t===2&&ze.fernhaus&&n&&e.userData.schluessel&&!Ke.has(n.id),i=r?Je.get(e.userData.schluessel):null;r&&!i&&Ye.set(e.userData.schluessel,[e,n]);let a=`${t}|${!!i}`;if(e.userData.stufe===a)return;e.userData.stufe=a;let o=Xe.get(e),s=Ze.get(e);if(s||(s=[],e.traverse(e=>{(e.userData.nurNah||e.userData.abMittel)&&s.push(e)}),Ze.set(e,s)),i&&!o&&(o=i.clone(!0),o.name=`Fern`,o.visible=!1,o.userData={schluessel:i.userData.schluessel},o.position.set(0,0,0),o.rotation.set(0,0,0),o.traverse(e=>{e.userData.nurNah&&(e.visible=!1)}),e.children.some(e=>e.name===`Schatten`)&&Mt(o),e.add(o),Xe.set(e,o)),!!i!=!!o?.visible){for(let t of e.children)t!==o&&(t.visible=!i);o.visible=!!i}for(let e of s)e.visible=(e.userData.abMittel?t!==0:t===0)&&!i}let at=y.shadow.mapSize.x,ot=380/at,Y=y.shadow.camera,st=[[-1,-1],[1,-1],[1,1],[-1,1]],ct=new R,lt=new R,ut=new R;function dt(){let e=-190,t=190,n=-190,r=190,i=at,a=at;if(ze.schattenbox){x.updateMatrixWorld(!0),w.updateMatrixWorld(),Y.position.setFromMatrixPosition(y.matrixWorld),Y.lookAt(ut.setFromMatrixPosition(y.target.matrixWorld)),Y.updateMatrixWorld();let o=1/0,s=-1/0,c=1/0,l=-1/0,u=e=>{e.applyMatrix4(Y.matrixWorldInverse),o=Math.min(o,e.x),s=Math.max(s,e.x),c=Math.min(c,e.y),l=Math.max(l,e.y)};u(lt.copy(w.position));for(let[e,t]of st){ct.set(e,t,.5).unproject(w).sub(w.position).normalize();for(let e of[-2,45]){let t=ct.y<-1e-6?(e-w.position.y)/ct.y:w.far;t>0&&u(lt.copy(w.position).addScaledVector(ct,Math.min(t,w.far)))}}let d=e=>Math.min(at,Math.max(256,Math.ceil((e+8)/ot/256)*256));i=d(Math.min(s,190)-Math.max(o,-190)),a=d(Math.min(l,190)-Math.max(c,-190));let f=(e,t,n)=>n===at?0:Math.round((Math.max(e,-190)+Math.min(t,190))/2/ot)*ot,p=f(o,s,i),m=f(c,l,a);[e,t,n,r]=[p-i/2*ot,p+i/2*ot,m-a/2*ot,m+a/2*ot]}(Y.left!==e||Y.right!==t||Y.bottom!==n||Y.top!==r)&&(Object.assign(Y,{left:e,right:t,bottom:n,top:r}),Y.updateProjectionMatrix()),(y.shadow.mapSize.x!==i||y.shadow.mapSize.y!==a)&&y.shadow.mapSize.set(i,a)}let ft=(t?[]:[[`-1,-1`,-3.2,1],[`3,-1`,3.2,2]]).map(([e,t,n])=>{let r=new z(a(`linde`,{seed:n,alter:`jung`,form:`frei`}),fe),i=Q(e);return r.position.set(i.x+t,0,i.y),r.rotation.y=n*2.1,r.castShadow=r.receiveShadow=!0,r.userData.feld=e,g.add(r),r}),pt=new b,X=i().figur,Z=te(17),vt=()=>T.stimmung?.14:0;g.add(pt);let Ct=e=>{let t=new z(e,me);return t.scale.setScalar(X),t.castShadow=!0,t},Ot=()=>new Map([...V].map(e=>{let[t,n]=_t(e);return[e,U.map(([e,r])=>gt(t+e,n+r)).filter(e=>V.has(e))]})),$=Ot(),At=[`marktfrau`,`baecker`,`wassertraegerin`,`hausierer`,`mueller`,`pfarrer`],jt=Array.from({length:t?0:15},(e,t)=>{let n=101+t,r=Math.floor(Z()*6),i=t%3==0,a=i?D(r,{seed:n}):t%4==1?{...ie[At[(t>>2)%At.length]].bau(!0),seed:n}:j(r,{seed:n}),o=Ct(F(a)),s=Z.pick([...V]),c=Z.pick($.get(s));pt.add(o);let l={m:o,von:s,nach:c,pos:Q(s),ziel:null,v:X*(i?1.25:.85)*(.85+Z()*.3),weg:Z()*10};return Nt(l),l});function Nt(e){let t=Q(e.von),n=Q(e.nach),r=n.clone().sub(t).normalize();e.ziel=n.add(new C(-r.y,r.x).multiplyScalar(1.6+(Z()-.5)*.8))}function Pt(e,t){if(!e.m.visible)return;let n=e.ziel.clone().sub(e.pos),r=n.length(),i=e.v*t;if(r<=i){e.pos.copy(e.ziel);let t=$.get(e.nach).filter(t=>t!==e.von);[e.von,e.nach]=[e.nach,Z.pick(t.length?t:$.get(e.nach))],Nt(e)}else e.pos.addScaledVector(n,i/r),e.weg+=i,e.m.position.set(e.pos.x,vt()+.05*X*Math.abs(Math.sin(e.weg*2.6/X)),e.pos.y),e.m.rotation.y=Math.atan2(n.x,n.y)}function Ft(e){V=new Set(e);for(let e of ft)e.visible=V.has(e.userData.feld);t||Me(),We=!0,$=Ot();let n=[...V].filter(e=>$.get(e).length);for(let e of jt)e.m.visible=n.length>0,!(!e.m.visible||$.get(e.von)?.includes(e.nach)&&$.has(e.nach))&&(e.von=Z.pick(n),e.nach=Z.pick($.get(e.von)),e.pos=Q(e.von),Nt(e))}let It=t?null:(()=>{let e=F({...D(2,{seed:7}),traegt:`reifen`}),{reifen:t,r:n}=e.userData,r=new b,i=new b,a=Ct(e);return i.position.copy(t).multiplyScalar(X),i.add(Ct(M({r:n}))),r.add(a,i),pt.add(r),{laeufer:r,achse:i,m:a,r:n,phi:0,weg:0}})();function Lt(e){let t=It,n=Q(Tt),r=7.2,i=1.3*X;t.phi+=i/r*e,t.weg+=i*e,t.laeufer.position.set(n.x+r*Math.cos(t.phi),vt(),n.y+r*Math.sin(t.phi)),t.laeufer.rotation.y=Math.atan2(-Math.sin(t.phi),Math.cos(t.phi)),t.m.position.y=.06*X*Math.abs(Math.sin(t.weg*3)),t.achse.rotation.x=t.weg/(t.r*X)}let Rt=[`uFrueh`,`uHerbst`,`uKahl`,`uSchnee`,`uEis`];function zt(e,t=!1,{dauer:n}={}){T.jahr=e;for(let r of Pe)r.jahreszeit(e,t,{dauer:n});if(t||!Pe.length)for(let t of Rt)H[t].value=je[e][t]}let Bt=new re,Vt=[];p.setAnimationLoop(e=>{Bt.update(e);let t=Math.min(.1,Bt.getDelta()),n=Bt.getElapsed();H.uZeit.value=n;for(let e of Pe)e.jedesBild(n,t);for(let e of jt)Pt(e,t);It&&Lt(t);let[r,i]=k.tag,[a,o]=k.nacht,s=A(),c=H.uSchnee.value;I.copy(r).lerp(i,c).lerp(L.copy(a).lerp(o,c),s).multiplyScalar(T.dunkel),T.stimmung||(H.uHimmelUnten.value.copy(I),H.uHimmelOben.value.copy(I));for(let e of Vt)e(t,n);rt(),dt(),We&&T.stimmung&&Ge(),E.jedesBild(t),E.render(t)});function Ht(){requestAnimationFrame(()=>{document.body.classList.add(`fertig`);let e=t=>()=>{t<n.length?Be(n[t],e(t+1)):Ve()};setTimeout(e(0),50)})}function Ut(e){T.stimmung=e,E.schalte(e),K.visible=q.visible=W.visible=e,e&&(We=!0),ae()}return Ut(new URLSearchParams(location.search).get(`stimmung`)!==`0`),{klein:f,renderer:p,szene:g,kamera:w,stand:T,licht:ae,jahr:zt,stimmung:Ut,zeigeStadt:qe,legeStrassen:Ft,jedesBild:Vt,start:Ht,schattenAuf:(e,t)=>x.position.set(Math.round(e/16)*16,0,Math.round(t/16)*16),schattenKamera:Y,weite:K,get haeuser(){return J}}}export{bt as a,yt as c,X as d,q as f,Re as g,Fe as h,gt as i,Dt as l,ze as m,vt as n,_t as o,K as p,Pt as r,Q as s,ht as t,Nt as u};