(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,2269,a=>{"use strict";var b=a.i(43476),c=a.i(75056),d=a.i(71645),e=a.i(98903),f=a.i(32009);let g=`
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
`,h=`
  uniform sampler2D uTexture;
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
    float dist = length(vUv - 0.5);
    float n = noise(vUv * 10.0 + uTime * 0.15);
    float frostAmt = 1.0 - smoothstep(reveal * 1.15 - 0.25, reveal * 1.15, dist);
    float lockMask = 1.0 - frostAmt;

    float ca = mix(0.014, 0.005, uThemeMix) * lockMask;
    vec2 warp = (n - 0.5) * vec2(0.03) * lockMask;

    vec3 texColor = vec3(
      texture2D(uTexture, vUv + warp + vec2(ca, 0.0)).r,
      texture2D(uTexture, vUv + warp).g,
      texture2D(uTexture, vUv + warp - vec2(ca, 0.0)).b
    );

    vec3 tintColor = mix(vec3(0.04, 0.05, 0.08), vec3(0.95, 0.94, 0.91), uThemeMix);
    float frostOpacity = mix(0.82, 0.68, uThemeMix) * lockMask;
    vec3 finalColor = mix(texColor, tintColor, frostOpacity);

    vec3 viewDir = normalize(vViewPos);
    float fresnel = pow(1.0 - max(dot(normalize(vNormal), viewDir), 0.0), 3.0);
    vec3 rimColor = mix(vec3(0.22, 0.74, 0.97), vec3(0.01, 0.52, 0.78), uThemeMix);
    finalColor += rimColor * fresnel * (0.35 + 0.45 * reveal);

    gl_FragColor = vec4(finalColor, 1.0);
  }
`;var i=a.i(63806);function j({item:a,position:c}){let{themeMode:k,veilEnabled:l,unlockProgress:m,matchedIds:n,setSelectedPortraitId:o}=(0,i.N)(),p=!l||a.isPublic||n.includes(a.id)?1:0,q=(0,d.useMemo)(()=>new f.ShaderMaterial({vertexShader:g,fragmentShader:h,uniforms:{uTexture:{value:new f.Texture},uTime:{value:0},uThemeMix:{value:0},uUnlockProgress:{value:0},uIsMatched:{value:0}}}),[]);return(0,d.useEffect)(()=>{let b=new f.TextureLoader,c=!0;return b.load(a.url,a=>{c?(q.uniforms.uTexture.value.dispose(),q.uniforms.uTexture.value=a):a.dispose()}),()=>{c=!1,q.uniforms.uTexture.value.dispose(),q.dispose()}},[a.url,q]),(0,e.f)((a,b)=>{q.uniforms.uTime.value+=b,q.uniforms.uThemeMix.value=f.MathUtils.damp(q.uniforms.uThemeMix.value,+("light"===k),6,b),q.uniforms.uUnlockProgress.value=f.MathUtils.damp(q.uniforms.uUnlockProgress.value,m,5,b),q.uniforms.uIsMatched.value=f.MathUtils.damp(q.uniforms.uIsMatched.value,p,6,b)}),(0,b.jsx)("mesh",{position:c,material:q,onClick:()=>o(a.id),children:(0,b.jsx)("planeGeometry",{args:[1.6,2,1,1]})})}a.s(["GalleryScene",0,function({portraits:a}){let d=Math.max(1,Math.ceil(Math.sqrt(a.length))),e=Math.ceil(a.length/d);return(0,b.jsx)("div",{className:"h-[72vh] w-full rounded-xl border",children:(0,b.jsxs)(c.f,{camera:{position:[0,0,Math.max(7.5,1.45*d)],fov:45},children:[(0,b.jsx)("ambientLight",{intensity:.7}),a.map((a,c)=>{let f=Math.floor(c/d);return(0,b.jsx)(j,{item:a,position:[(c%d-(d-1)/2)*2.1,((e-1)/2-f)*2.45,0]},a.id)})]})})}],2269)},46586,function(a){a.n(a.i(2269))}]);