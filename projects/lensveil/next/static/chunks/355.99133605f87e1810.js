"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[355],{9593:(e,r,o)=>{o.r(r),o.d(r,{GalleryScene:()=>f});var i=o(5155),a=o(5860),t=o(6275),l=o(2115),s=o(9625);let u=`
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewPos;

  void main() {
    vUv = uv;
    vNormal = normalize(normalMatrix * normal);
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vViewPos = -mvPos.xyz;
    gl_Position = projectionMatrix * mvPos;
  }
`,n=`
  uniform sampler2D uTexture;
  uniform vec2 uCrop;
  uniform float uTime;
  uniform float uThemeMix;
  uniform float uUnlockProgress;
  uniform float uIsMatched;

  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewPos;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  void main() {
    float reveal = uIsMatched * uUnlockProgress;
    vec2 p = vUv - 0.5;
    if (length(max(abs(p) - 0.43, 0.0)) > 0.07) discard;
    float dist = length(p);
    float n = noise(vUv * 10.0 + uTime * 0.15);
    float frostAmt = 1.0 - smoothstep(reveal * 1.15 - 0.25, reveal * 1.15, dist);
    float lockMask = 1.0 - frostAmt;

    // Sample a coarse mip level for a consistent blur across source resolutions.
    ivec2 size = textureSize(uTexture, 0);
    float level = max(0.0, log2(float(max(size.x, size.y))) - 2.0);
    vec3 sharp = texture2D(uTexture, 0.5 + p * uCrop).rgb;
    vec3 blur = textureLod(uTexture, 0.5 + (p * 0.8 + (n - 0.5) * 0.025) * uCrop, level).rgb;
    vec3 tint = mix(vec3(0.08, 0.09, 0.16), vec3(0.82, 0.81, 0.93), uThemeMix);
    vec3 finalColor = mix(sharp, mix(blur, tint, 0.4), lockMask);

    float badge = 1.0 - smoothstep(0.14, 0.15, dist);
    finalColor = mix(finalColor, vec3(0.06, 0.06, 0.1), badge * 0.5 * lockMask);
    vec2 d = abs(p + vec2(0.0, 0.024)) - vec2(0.053, 0.039);
    float box = max(d.x, d.y);
    float shackle = length(vec2(p.x, max(p.y - 0.022, 0.0))) - 0.033;
    float stroke = min(abs(box), max(abs(shackle), 0.015 - p.y));
    finalColor = mix(finalColor, vec3(1.0), (1.0 - smoothstep(0.004, 0.011, stroke)) * lockMask);

    vec3 viewDir = normalize(vViewPos);
    float fresnel = pow(1.0 - max(dot(normalize(vNormal), viewDir), 0.0), 3.0);
    vec3 rimColor = mix(vec3(0.22, 0.74, 0.97), vec3(0.01, 0.52, 0.78), uThemeMix);
    finalColor += rimColor * fresnel * (0.35 + 0.45 * reveal);

    gl_FragColor = vec4(finalColor, 1.0);
  }
`;var v=o(8030);function c({item:e}){let r=e.id.startsWith("alpine-")?1.6:2,{themeMode:o,veilEnabled:t,unlockProgress:m,matchedIds:f,setSelectedPortraitId:h}=(0,v.t)(),x=!t||e.isPublic||f.includes(e.id)?1:0,p=(0,l.useRef)(null),d=(0,l.useRef)(!1),M=(0,l.useMemo)(()=>new s.ShaderMaterial({vertexShader:u,fragmentShader:n,uniforms:{uTexture:{value:new s.Texture},uCrop:{value:new s.Vector2(1,1)},uTime:{value:0},uThemeMix:{value:0},uUnlockProgress:{value:0},uIsMatched:{value:0}}}),[]);return(0,l.useEffect)(()=>{let o=new s.TextureLoader,i=!0;return o.load(e.url,e=>{if(!i)return void e.dispose();M.uniforms.uTexture.value.dispose(),M.uniforms.uTexture.value=e;let o=e.image.width/e.image.height/(1.6/r);M.uniforms.uCrop.value.set(Math.min(1,1/o),Math.min(1,o))}),()=>{i=!1,M.uniforms.uTexture.value.dispose(),M.dispose()}},[e.url,r,M]),(0,a.F)((e,r)=>{if(p.current){let e=.36*!!d.current;p.current.position.z=s.MathUtils.damp(p.current.position.z,e,9,r),p.current.rotation.y=-(.22*p.current.position.z)}M.uniforms.uTime.value+=r,M.uniforms.uThemeMix.value=s.MathUtils.damp(M.uniforms.uThemeMix.value,+("light"===o),6,r),M.uniforms.uUnlockProgress.value=s.MathUtils.damp(M.uniforms.uUnlockProgress.value,m,5,r),M.uniforms.uIsMatched.value=s.MathUtils.damp(M.uniforms.uIsMatched.value,x,6,r)}),(0,i.jsx)("mesh",{ref:p,onPointerEnter:()=>{d.current=!0},onPointerLeave:()=>{d.current=!1},material:M,onClick:()=>h(e.id),children:(0,i.jsx)("planeGeometry",{args:[1.6,r]})})}function m({portraits:e}){let{width:r,height:o}=(0,a.D)(e=>e.viewport),t=e.length,l=e.every(e=>e.id.startsWith("alpine-"))?1.82:2.22,s=1,u=0,n=0;for(let e=1;e<=t;e++){let i=Math.ceil(t/e),a=Math.min(r/(1.82*e),o/(i*l),1.7),v=a*(.86+.14*t/(e*i));v>n&&(n=v,s=e,u=a)}let v=Math.ceil(t/s);return(0,i.jsx)("group",{scale:.95*u,children:e.map((e,r)=>{let o=Math.floor(r/s),a=Math.min(s,t-o*s),u=r%s-(a-1)/2,n=u/Math.max(1,(s-1)/2);return(0,i.jsx)("group",{position:[1.82*u,((v-1)/2-o)*l,.22*n**2],rotation:[0,-.12*n,0],children:(0,i.jsx)(c,{item:e})},e.id)})})}function f({portraits:e}){return(0,i.jsx)("div",{className:"h-[68vh] w-full",children:(0,i.jsx)(t.Hl,{camera:{position:[0,0,9],fov:45},dpr:[1,1.5],children:(0,i.jsx)(m,{portraits:e})})})}}}]);