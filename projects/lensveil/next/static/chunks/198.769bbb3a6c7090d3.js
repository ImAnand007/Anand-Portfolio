"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[198],{9198:(e,r,t)=>{t.r(r),t.d(r,{BiometricVeilCanvas:()=>f});var a=t(5155),o=t(2115),l=t(5860),i=t(6275),u=t(9625);let s=`
  varying vec2 vUv;
  uniform float uTime;
  uniform float uDissolve;
  uniform vec2 uPointer;

  void main() {
    vUv = uv;
    vec3 pos = position;

    // Subtle glass breathing ripple when veiled
    float veilAmount = 1.0 - uDissolve;
    float wave = sin(pos.x * 3.5 + uTime * 1.4) * cos(pos.y * 3.5 + uTime * 1.1);
    pos.z += wave * 0.025 * veilAmount;

    // Slight pointer parallax depth
    pos.z += (uPointer.x * (uv.x - 0.5) + uPointer.y * (uv.y - 0.5)) * 0.04;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`,c=`
  precision highp float;

  varying vec2 vUv;

  uniform sampler2D uTexture;
  uniform float uTime;
  uniform float uDissolve;     // 0.0 = fully frosted veil, 1.0 = crystal clear unlocked
  uniform float uDarkMode;     // 1.0 = Obsidian Darkroom, 0.0 = Daylight Lightroom
  uniform vec2 uPointer;

  // Hash & 2D Value Noise for organic frosted crystal dispersion
  float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm(vec2 p) {
    float value = 0.0;
    float amp = 0.5;
    for (int i = 0; i < 4; i++) {
      value += amp * noise(p);
      p *= 2.04;
      amp *= 0.5;
    }
    return value;
  }

  void main() {
    vec2 uv = vUv;
    float veil = 1.0 - smoothstep(0.0, 1.0, uDissolve);

    // Multi-octave frost field + radial unlock ripple from pointer / center
    float field = fbm(uv * 7.5 + vec2(uTime * 0.08, -uTime * 0.06));
    float microFrost = noise(uv * 90.0 + uTime * 0.25);

    // Dissolve mask edge
    float threshold = uDissolve * 1.35 - 0.15;
    float edgeMask = smoothstep(threshold - 0.16, threshold + 0.08, field);
    float localVeil = clamp(edgeMask * veil + veil * 0.25, 0.0, 1.0);

    // Optical refraction displacement through frosted glass
    vec2 refractOffset = vec2(
      fbm(uv * 16.0 + vec2(3.1, uTime * 0.15)) - 0.5,
      fbm(uv * 16.0 + vec2(uTime * 0.12, 8.7)) - 0.5
    ) * 0.095 * localVeil;

    // Subtle chromatic dispersion on frosted regions
    float chroma = 0.008 * localVeil;
    float r = texture2D(uTexture, clamp(uv + refractOffset + vec2(chroma, 0.0), 0.002, 0.998)).r;
    float g = texture2D(uTexture, clamp(uv + refractOffset, 0.002, 0.998)).g;
    float b = texture2D(uTexture, clamp(uv + refractOffset - vec2(chroma, 0.0), 0.002, 0.998)).b;
    vec3 refractedColor = vec3(r, g, b);

    // 9-tap soft frosted blur approximation when veiled
    vec3 blurAccum = refractedColor;
    if (localVeil > 0.02) {
      float rad = 0.018 * localVeil;
      blurAccum += texture2D(uTexture, clamp(uv + refractOffset + vec2(rad, rad), 0.002, 0.998)).rgb;
      blurAccum += texture2D(uTexture, clamp(uv + refractOffset + vec2(-rad, rad), 0.002, 0.998)).rgb;
      blurAccum += texture2D(uTexture, clamp(uv + refractOffset + vec2(rad, -rad), 0.002, 0.998)).rgb;
      blurAccum += texture2D(uTexture, clamp(uv + refractOffset + vec2(-rad, -rad), 0.002, 0.998)).rgb;
      blurAccum *= 0.2;
    }

    vec3 sharpColor = texture2D(uTexture, uv).rgb;
    vec3 baseColor = mix(sharpColor, blurAccum, localVeil);

    // Frosted milky tint + dark/light theme glass specular
    vec3 glassTint = mix(vec3(0.95, 0.97, 1.0), vec3(0.11, 0.14, 0.24), uDarkMode);
    baseColor = mix(baseColor, glassTint, localVeil * 0.34);

    // Luminous dissolve border (studio cyan / indigo biometric beam)
    float ring = smoothstep(0.0, 0.09, abs(field - threshold));
    float beam = (1.0 - ring) * sin(uDissolve * 3.14159);
    vec3 beamColor = mix(vec3(0.31, 0.27, 0.90), vec3(0.13, 0.83, 0.93), 0.6);
    baseColor += beamColor * beam * 0.72;

    // Interactive pointer sheen on the glass surface
    float dist = length(uv - (uPointer * 0.5 + 0.5));
    float sheen = exp(-dist * 4.5) * 0.18 * (0.35 + localVeil * 0.65);
    baseColor += vec3(0.75, 0.88, 1.0) * sheen;

    // Subtle analog film grain across the frame
    float grain = (microFrost - 0.5) * 0.032;
    baseColor += grain;

    gl_FragColor = vec4(clamp(baseColor, 0.0, 1.0), 1.0);
  }
`;function n({imageUrl:e,dissolveTarget:r,isDark:t,aspect:i=.8}){let f=(0,o.useRef)(null),v=(0,o.useRef)(null),m=(0,o.useRef)(new u.Vector2(0,0)),d=(0,o.useRef)(r),[p,h]=(0,o.useState)(()=>(function(){let e=document.createElement("canvas");e.width=512,e.height=640;let r=e.getContext("2d");if(r){let e=r.createLinearGradient(0,0,512,640);e.addColorStop(0,"#17153b"),e.addColorStop(1,"#09090d"),r.fillStyle=e,r.fillRect(0,0,512,640)}let t=new u.CanvasTexture(e);return t.colorSpace=u.SRGBColorSpace,t})());(0,o.useEffect)(()=>{let r=!0,t=new Image;return t.crossOrigin="anonymous",t.onload=()=>{if(!r)return;let e=document.createElement("canvas"),a=Math.max(320,Math.round(t.height/Math.max(1,t.width)*720));e.width=720,e.height=a;let o=e.getContext("2d");o&&o.drawImage(t,0,0,720,a);let l=new u.CanvasTexture(e);l.colorSpace=u.SRGBColorSpace,l.needsUpdate=!0,h(l)},t.src=e,()=>{r=!1}},[e]);let x=(0,o.useMemo)(()=>({uTexture:{value:p},uTime:{value:0},uDissolve:{value:r},uDarkMode:{value:+!!t},uPointer:{value:new u.Vector2(0,0)}}),[]);return(0,o.useEffect)(()=>(v.current&&(v.current.uniforms.uTexture.value=p),()=>p.dispose()),[p,x]),(0,o.useEffect)(()=>{v.current&&(v.current.uniforms.uDarkMode.value=+!!t)},[t,x]),(0,l.F)((e,t)=>{let a=v.current?.uniforms;a&&(a.uTime.value+=t,d.current=u.MathUtils.lerp(d.current,r,Math.min(1,4.5*t)),a.uDissolve.value=d.current,m.current.lerp(e.pointer,Math.min(1,6*t)),a.uPointer.value.copy(m.current),f.current&&(f.current.rotation.y=u.MathUtils.lerp(f.current.rotation.y,.12*m.current.x,Math.min(1,5*t)),f.current.rotation.x=u.MathUtils.lerp(f.current.rotation.x,-(.09*m.current.y),Math.min(1,5*t))))}),(0,a.jsxs)("mesh",{ref:f,children:[(0,a.jsx)("planeGeometry",{args:[3.35*i,3.35,32,32]}),(0,a.jsx)("shaderMaterial",{ref:v,vertexShader:s,fragmentShader:c,uniforms:x})]})}function f({imageUrl:e,isUnlocked:r,dissolveOverride:t,isDark:o,aspect:l=.8,className:u=""}){return(0,a.jsx)("div",{className:`relative h-full w-full overflow-hidden ${u}`,children:(0,a.jsxs)(i.Hl,{camera:{position:[0,0,3.85],fov:46},dpr:[1,2],gl:{antialias:!0,alpha:!0},children:[(0,a.jsx)("ambientLight",{intensity:.8}),(0,a.jsx)(n,{imageUrl:e,dissolveTarget:"number"==typeof t?t:+!!r,isDark:o,aspect:l})]})})}}}]);