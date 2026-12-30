(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,8155,a=>{"use strict";let b=a=>{let b,c=new Set,d=(a,d)=>{let e="function"==typeof a?a(b):a;if(!Object.is(e,b)){let a=b;b=(null!=d?d:"object"!=typeof e||null===e)?e:Object.assign({},b,e),c.forEach(c=>c(b,a))}},e=()=>b,f={setState:d,getState:e,getInitialState:()=>g,subscribe:a=>(c.add(a),()=>c.delete(a))},g=b=a(d,e,f);return f};a.s(["f",0,a=>a?b(a):b])},63806,a=>{"use strict";let b;var c=a.i(71645),d=a.i(8155);let e=a=>a,f=a=>{let b=(0,d.f)(a),f=a=>(function(a,b=e){let d=c.default.useSyncExternalStore(a.subscribe,c.default.useCallback(()=>b(a.getState()),[a,b]),()=>b(a.getInitialState()));return c.default.useDebugValue(d),d})(b,a);return Object.assign(f,b),f},g=[{name:"PORTRA 400",bgTop:"#1a1726",bgBottom:"#0c0d14",accent:"#f59e0b",rim:"#fde68a",skinTone:"#d6a485",garment:"#1e293b",bokeh:"#fb923c"},{name:"CINESTILL 800T",bgTop:"#091926",bgBottom:"#060911",accent:"#22d3ee",rim:"#67e8f9",skinTone:"#c8967d",garment:"#0f172a",bokeh:"#38bdf8"},{name:"KODAK TRI-X",bgTop:"#1f2024",bgBottom:"#0a0a0c",accent:"#e4e4e7",rim:"#fafafa",skinTone:"#a1a1aa",garment:"#18181b",bokeh:"#d4d4d8"},{name:"INDIGO DARKROOM",bgTop:"#17153b",bgBottom:"#090814",accent:"#818cf8",rim:"#c7d2fe",skinTone:"#cfa086",garment:"#1e1b4b",bokeh:"#6366f1"},{name:"FUJI PRO 400H",bgTop:"#0f2422",bgBottom:"#07100f",accent:"#2dd4bf",rim:"#99f6e4",skinTone:"#d39f82",garment:"#134e4a",bokeh:"#14b8a6"},{name:"AMBER STUDIO",bgTop:"#271713",bgBottom:"#0d0908",accent:"#fb7185",rim:"#fecdd3",skinTone:"#c98f73",garment:"#2e1018",bokeh:"#f43f5e"}],h=a=>`data:image/svg+xml,${encodeURIComponent(function(a){let b;if(!/^(?:solo-p[1-9]\d{0,3}|grp-[1-4])$/.test(a)||Number(a.slice(6))>2e3)return null;let c=a.startsWith("grp-"),d=function(a){let b=0x811c9dc5;for(let c=0;c<a.length;c++)b^=a.charCodeAt(c),b=Math.imul(b,0x1000193);return Math.abs(b)}(a),e=((b=d%0x7fffffff)<=0&&(b+=0x7ffffffe),()=>((b=16807*b%0x7fffffff)-1)/0x7ffffffe),f=g[d%g.length],h=c?1e3:720,i=c?680:900,j=Array.from({length:c?14:9},()=>{let a=Math.round(e()*h),b=Math.round(e()*(.72*i)),c=Math.round(28+88*e()),d=(.06+.14*e()).toFixed(2);return`<circle cx="${a}" cy="${b}" r="${c}" fill="${f.bokeh}" opacity="${d}" />`}).join("\n"),k="";if(c){let b=Number(a.replace("grp-",""))||1,c=1===b?2:2===b?5:15,d=(h-180)/Math.max(1,c-1);k=Array.from({length:c},(a,b)=>{let g=2===c?0===b?370:630:90+b*d,h=c>6?b%2==0?22:-18:0,i=c>6?.62+.08*e():c>2?.85:1.05,j=335+h+(e()-.5)*14,k=38*i,l=b%2==0?f.skinTone:f.rim;return`
        <g opacity="${c>6?.92:.97}">
          <ellipse cx="${g.toFixed(1)}" cy="${(j+135*i).toFixed(1)}" rx="${(112*i*.62).toFixed(1)}" ry="${(115*i).toFixed(1)}" fill="${f.garment}" stroke="${f.rim}" stroke-opacity="0.22" stroke-width="1.5" />
          <rect x="${(g-14*i).toFixed(1)}" y="${(j+.7*k).toFixed(1)}" width="${(28*i).toFixed(1)}" height="${(34*i).toFixed(1)}" rx="8" fill="${f.skinTone}" opacity="0.88" />
          <circle cx="${g.toFixed(1)}" cy="${j.toFixed(1)}" r="${k.toFixed(1)}" fill="url(#skinGrad)" stroke="${l}" stroke-opacity="0.38" stroke-width="1.8" />
          <path d="M ${(g-.95*k).toFixed(1)} ${(j-.1*k).toFixed(1)} Q ${g.toFixed(1)} ${(j-1.45*k).toFixed(1)} ${(g+.95*k).toFixed(1)} ${(j-.1*k).toFixed(1)}" fill="#0b0c10" opacity="0.72" />
        </g>`}).join("\n")}else{let a=((e()-.5)*8).toFixed(1),b=d%2==0?1:-1,c=360+14*b;k=`
      <g transform="rotate(${a} 360 480)">
        <!-- Rim light halo -->
        <ellipse cx="${c+18*b}" cy="367" rx="135" ry="155" fill="${f.accent}" opacity="0.16" />
        <!-- Shoulders & Collar -->
        <path d="M 110 900 C 125 660 220 570 360 570 C 500 570 595 660 610 900 Z" fill="${f.garment}" stroke="${f.rim}" stroke-opacity="0.28" stroke-width="2" />
        <path d="M 295 575 L 360 675 L 425 575" fill="none" stroke="${f.accent}" stroke-opacity="0.45" stroke-width="2.5" />
        <!-- Neck -->
        <rect x="318" y="460" width="84" height="125" rx="28" fill="url(#skinGrad)" />
        <!-- Portrait Head -->
        <ellipse cx="${c}" cy="355" rx="108" ry="128" fill="url(#skinGrad)" stroke="${f.rim}" stroke-opacity="0.45" stroke-width="2" />
        <!-- Hair / Editorial Silhouette -->
        <path d="M ${c-110} 343 C ${c-118} 195, ${c+118} 190, ${c+110} 347 C ${c+72} 267, ${c-72} 267, ${c-110} 343 Z" fill="#0d0e14" opacity="0.86" />
        <!-- Subtle keylight specular on cheekbone -->
        <ellipse cx="${c+44*b}" cy="369" rx="28" ry="44" fill="${f.rim}" opacity="0.14" />
      </g>
    `}let l=a.toUpperCase();return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${h} ${i}" width="${h}" height="${i}">
  <defs>
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${f.bgTop}" />
      <stop offset="100%" stop-color="${f.bgBottom}" />
    </linearGradient>
    <radialGradient id="studioSpot" cx="50%" cy="38%" r="58%">
      <stop offset="0%" stop-color="${f.accent}" stop-opacity="0.34" />
      <stop offset="65%" stop-color="${f.bgTop}" stop-opacity="0.08" />
      <stop offset="100%" stop-color="#000000" stop-opacity="0.55" />
    </radialGradient>
    <linearGradient id="skinGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${f.rim}" stop-opacity="0.92" />
      <stop offset="45%" stop-color="${f.skinTone}" />
      <stop offset="100%" stop-color="#4b3228" />
    </linearGradient>
    <filter id="grain">
      <feTurbulence type="fractalNoise" baseFrequency="0.78" numOctaves="2" stitchTiles="stitch" />
      <feColorMatrix type="saturate" values="0" />
      <feComponentTransfer>
        <feFuncA type="table" tableValues="0 0.065" />
      </feComponentTransfer>
    </filter>
  </defs>

  <rect width="${h}" height="${i}" fill="url(#bgGrad)" />
  <rect width="${h}" height="${i}" fill="url(#studioSpot)" />
  ${j}

  <!-- Studio Floor / Horizon Glow -->
  <ellipse cx="${h/2}" cy="${.88*i}" rx="${.45*h}" ry="${.14*i}" fill="${f.accent}" opacity="0.08" />

  ${k}

  <!-- Fine 35mm Film Grain -->
  <rect width="${h}" height="${i}" filter="url(#grain)" opacity="0.85" />

  <!-- Subtle Contact Sheet Markings -->
  <rect x="18" y="18" width="${h-36}" height="${i-36}" fill="none" stroke="${f.rim}" stroke-opacity="0.16" stroke-width="1" />
  <text x="34" y="46" fill="${f.rim}" opacity="0.55" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="13" letter-spacing="2.5">${f.name} // ${l}</text>
  <text x="${h-34}" y="${i-30}" text-anchor="end" fill="${f.accent}" opacity="0.65" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="12" letter-spacing="2">LENSVEIL ARCHIVE</text>
</svg>`}(a)??"")}`;function i(a,b=0){let c=a;return Array.from({length:128},(d,e)=>(c=Math.imul(c,1664525)+0x3c6ef35f>>>0)/0x80000000-1+Math.cos(a+1.91*e)*b)}function j(a=50,b=25){let c=Array.from({length:a},(a,b)=>({id:`p${b+1}`,label:0===b?"Person 1 (You)":`Person ${b+1}`,vec:i(b+1,0)})),d=c.map(a=>{let b=Number(a.id.slice(1));return{id:`solo-${a.id}`,title:`Solo - ${a.label}`,url:h(`solo-${a.id}`),isGroup:!1,faceIds:[a.id],embeddings:[i(b,.01)],exif:{camera:"FX3",lens:"50mm f/1.4",iso:400,shutter:"1/250s"}}});return[c.slice(0,2),c.slice(0,Math.min(5,a)),c.slice(0,Math.min(b,a)),c.slice(1,Math.min(1+b,a))].forEach((a,b)=>{a.length<2||d.push({id:`grp-${b+1}`,title:`Group (${a.length} people)`,url:h(`grp-${b+1}`),isGroup:!0,faceIds:a.map(a=>a.id),embeddings:a.map(a=>i(Number(a.id.slice(1)),.02)),exif:{camera:"A7IV",lens:"24-70mm",iso:1600,shutter:"1/125s"}})}),{people:c,portraits:d}}let k={exposure:0,contrast:100,warmth:0,grain:12},l=j(50,25),m=(b=(a,b)=>({people:l.people,portraits:l.portraits,activePersonId:l.people[0]?.id??null,queryEmbedding:l.people[0]?.vec??null,querySourceLabel:l.people[0]?.label??"Unverified Guest",threshold:.65,matchedIds:[],workerTimeMs:0,isMatching:!1,filter:"all",searchQuery:"",veilEnabled:!0,datasetConfig:{totalPeople:50,largeGroupSize:25},selectedPhotoId:null,retouchById:{},themeMode:"dark",unlockProgress:1,initDataset:(c=50,d=25)=>{let e=Math.max(2,Math.min(2e3,Math.floor(c))),f=Math.max(2,Math.min(e,Math.floor(d))),{people:g,portraits:h}=j(e,f),i=b().portraits.filter(a=>a.isLocalUpload),k=b().people.filter(a=>a.id.startsWith("custom-")),l=[...g,...k],m=l.find(a=>a.id===b().activePersonId)??null;a({people:l,matchedIds:[],portraits:[...i,...h],activePersonId:m?.id??null,queryEmbedding:m?.vec??null,querySourceLabel:m?.label??"Unverified Guest",datasetConfig:{totalPeople:e,largeGroupSize:f},selectedPhotoId:null})},setActivePerson:c=>{if(!c)return void a({activePersonId:null,queryEmbedding:null,querySourceLabel:"Unverified Guest",matchedIds:[]});let d=b().people.find(a=>a.id===c);if(!d)return b().setActivePerson(null);(d.id!==b().activePersonId||d.vec!==b().queryEmbedding)&&a({matchedIds:[],activePersonId:d.id,queryEmbedding:d.vec,querySourceLabel:d.label})},setCustomQueryEmbedding:(b,c)=>{a({activePersonId:null,matchedIds:[],queryEmbedding:b,querySourceLabel:c})},setThreshold:c=>{c!==b().threshold&&a({threshold:c,matchedIds:[]})},setMatchedResults:(b,c)=>a({matchedIds:b,workerTimeMs:c,isMatching:!1}),setIsMatching:b=>a({isMatching:b}),setFilter:b=>a({filter:b}),setSearchQuery:b=>a({searchQuery:b}),setVeilEnabled:b=>a({veilEnabled:b}),setSelectedPhotoId:b=>a({selectedPhotoId:b}),setSelectedPortraitId:b=>a({selectedPhotoId:b}),setThemeMode:b=>a({themeMode:b}),toggleTheme:()=>a(a=>({themeMode:"dark"===a.themeMode?"light":"dark"})),addPerson:(c,d)=>{let e=b().people,f=1e4+e.filter(a=>a.id.startsWith("custom-")).length,g={id:`custom-${Date.now()}-${e.length+1}`,label:c.trim()||`Person ${e.length+1}`,vec:d??i(f)};return a({people:[g,...e],matchedIds:[],activePersonId:g.id,queryEmbedding:g.vec,querySourceLabel:g.label}),g},addLocalPhotos:b=>{let c=Date.now(),d=b.map((a,b)=>({id:`local-${c}-${b}`,title:a.title,url:a.url,isGroup:a.isGroup,faceIds:a.faceIds,embeddings:a.embeddings,exif:{camera:a.exif?.camera??"Sony FX3",lens:a.exif?.lens??"35mm f/1.4 GM",iso:a.exif?.iso??400,shutter:a.exif?.shutter??"1/250s"},isLocalUpload:!0,capturedAt:new Date().toLocaleDateString()}));a(a=>({portraits:[...d,...a.portraits]}))},togglePhotoPublic:b=>a(a=>({portraits:a.portraits.map(a=>a.id===b?{...a,isPublic:!a.isPublic}:a)})),updateRetouch:(b,c)=>a(a=>({retouchById:{...a.retouchById,[b]:{...a.retouchById[b]??k,...c}}})),applyNaturalAutoRetouch:b=>a(a=>({retouchById:{...a.retouchById,[b]:{exposure:6,contrast:108,warmth:5,grain:16}}})),resetRetouch:b=>a(a=>({retouchById:{...a.retouchById,[b]:{...k}}}))}))?f(b):f;a.s(["N",0,m,"l",0,k],63806)},11979,a=>{a.v(b=>Promise.all(["static/chunks/1gycqwn_lpl_8.js","static/chunks/3hr7dwy4m46nt.js","static/chunks/1k3yygkz39z_u.js"].map(b=>a.l(b))).then(()=>b(46586)))},32543,a=>{a.v(b=>Promise.all(["static/chunks/1uy2bdbn66u6m.js","static/chunks/3hr7dwy4m46nt.js","static/chunks/1k3yygkz39z_u.js"].map(b=>a.l(b))).then(()=>b(29986)))}]);