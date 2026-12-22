import{b as Je,e as je}from"./chunk-UXC34BMZ.js";import{a as I,b as Fa,c as za}from"./chunk-HQ25AWGZ.js";import{c as Ea,f as Ta,g as Ra,h as ne,i as $e,j as Ie,k as Te,l as be,m as ea,n as Oe}from"./chunk-6QB6R33A.js";import{r as qe,s as C}from"./chunk-GW3DMNYR.js";import{a as Ma,b,c as J,d as Me,e as Sa,f as Be,g as Pa,h as Ne,i as Aa,j as Ca}from"./chunk-HOFMZO5R.js";var _e=10,h=t=>+(t*_e).toFixed(2),z=t=>+(-t*_e).toFixed(2),v=(t,d)=>`${h(t)},${z(d)}`,ta=t=>t.toFixed(2),it=12.4,Va=23,p={ink:"#1f1f1f",line:"#8a94a3",contour:"#6e7b8b",accent:"#0b57d0",green:"#e5f0e8",greenFar:"#d7e8dc",greenLine:"#9abaa4",tree:"#cde3d3",treeLine:"#78a586",gravel:"#edf1f7",sidewalk:"#e7ecf3",road:"#bbc4d1",deck:"#f2e8dc",floor:"#ffffff",poche:"#252d3a",furniture:"#f3f6fb",rug:"#e8eff9"};function ve(t,d,f,o,w="",M=""){return`<line class="ns ${w}" x1="${h(t)}" y1="${z(d)}" x2="${h(f)}" y2="${z(o)}" ${M}/>`}function Y(t,d,f,o,w=""){return`<rect x="${h(t)}" y="${z(o)}" width="${h(d-t)}" height="${h(o-f)}" ${w}/>`}function Ue([t,d,f,o]){return`M${v(t,f)}H${h(d)}V${z(o)}H${h(t)}Z`}function Da(t){return t.map(([d,f],o)=>`${o?"L":"M"}${v(d,f)}`).join("")}function q(t,d,f,o=""){return`<text x="${h(t)}" y="${z(d)}" ${o}>${f}</text>`}var re=t=>String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;");function Ha(t,d,f=.35){let o=`M${v(d[0],t)}H${h(d[d.length-1])}`;for(let M of d)o+=`M${v(M-.28,t-.28)}L${v(M+.28,t+.28)}`;let w=`<path class="ns" d="${o}" stroke="${p.ink}" stroke-width="1.1" fill="none"/>`;for(let M=0;M<d.length-1;M++){let k=(d[M]+d[M+1])/2;w+=q(k,t+f,ta(d[M+1]-d[M]),'text-anchor="middle" class="t-strong t-sm"')}return w}function qa(t,d,f=-.35){let o=`M${v(t,d[0])}V${z(d[d.length-1])}`;for(let M of d)o+=`M${v(t-.28,M-.28)}L${v(t+.28,M+.28)}`;let w=`<path class="ns" d="${o}" stroke="${p.ink}" stroke-width="1.1" fill="none"/>`;for(let M=0;M<d.length-1;M++){let k=(d[M]+d[M+1])/2;w+=`<text transform="translate(${h(t+f)} ${z(k)}) rotate(-90)" text-anchor="middle" class="t-strong t-sm">${ta(d[M+1]-d[M])}</text>`}return w}function aa(t,d,f,o=""){return`<g class="level-mark ${o}">
    <circle cx="${h(t)}" cy="${z(d)}" r="${h(.32)}" fill="#ffffff" stroke="${p.ink}" class="ns" stroke-width="1"/>
    <path d="M${h(t)},${z(d)} v${-h(.32)} a${h(.32)},${h(.32)} 0 0 1 ${h(.32)},${h(.32)} z M${h(t)},${z(d)} v${h(.32)} a${h(.32)},${h(.32)} 0 0 1 ${-h(.32)},${-h(.32)} z" fill="${p.ink}"/>
    ${q(t+.55,d,f,'dy="0.36em" class="t-strong t-sm"')}
  </g>`}function dt(t){let{model:d}=t,f=d.plan.pb,o=Ta(d,"pb",f.cut),w=t.footprints.groundFloor,M=`stroke="${p.ink}"`,k="",O=(d.slabs||[]).find(l=>l.level==="pb"&&l.layer==="estructura"&&!l.id.includes("terraza")&&!l.id.includes("balcon"));if(O?.holes?.length){let l=m=>m.map(([P,E],L)=>`${L?"L":"M"}${v(P,E)}`).join("")+"Z",S=l(O.outline)+O.holes.map(l).join("");k+=`<path d="${S}" fill="${p.floor}" fill-rule="evenodd"/>`}else k+=Y(w.x[0],w.x[1],w.n[0],w.n[1],`fill="${p.floor}"`);let H=l=>l.includes("tapete"),$=[...o.furniture].sort((l,S)=>(H(S.id)?1:0)-(H(l.id)?1:0));for(let l of $){let S=H(l.id),m=l.rects.map(P=>Ue(P.rect)).join("");k+=S?`<path class="ns" d="${m}" fill="${p.rug}" stroke="#b8c7dc" stroke-width="0.8" stroke-dasharray="3 2"/>`:`<path class="ns" d="${m}" fill="${p.furniture}" stroke="#7b8798" stroke-width="0.8"><title>${re(l.name)}</title></path>`}let s=o.stair;if(s){k+=Y(s.x[0],s.x[1],s.n[0],s.n[1],`fill="#eef2f8" stroke="${p.line}" class="ns" stroke-width="0.8"`);let l="",S="";for(let E of s.treads.slice(1)){let L=`M${v(s.x[0],E.n)}H${h(s.x[1])}`;E.below?l+=L:S+=L}k+=`<path class="ns" d="${l}" stroke="#5f6b7a" stroke-width="0.8" fill="none"/>`,k+=`<path class="ns" d="${S}" stroke="#9aa5b4" stroke-width="0.8" stroke-dasharray="2 2" fill="none"/>`;let m=s.cutN,P=s.x[0]+.27;k+=`<path class="ns" d="M${v(s.x[0],m-.2)}L${v(P-.08,m-.04)}L${v(P+.08,m+.1)}L${v(P-.04,m+.02)}L${v(s.x[1],m+.24)}" stroke="${p.ink}" stroke-width="1.1" fill="none"/>`,k+=`<path class="ns" d="M${v(P,s.n[0]+.12)}V${z(m-.34)}" ${M} stroke-width="1" fill="none"/>`,k+=`<path d="M${v(P-.13,m-.5)}L${v(P,m-.2)}L${v(P+.13,m-.5)}Z" fill="${p.ink}"/>`,k+=`<circle cx="${h(P)}" cy="${z(s.n[0]+.12)}" r="0.7" fill="${p.ink}"/>`}for(let l of o.openings){if(!l.cut)continue;let[S,m,P,E]=l.rect;if(l.kind==="window"||l.kind==="slider"){k+=Y(S,m,P,E,'fill="#fbfaf7"');let L='stroke="#4b4741" stroke-width="0.8"';if(l.alongX){let W=(P+E)/2,B=`M${v(S,P)}H${h(m)}M${v(S,E)}H${h(m)}`;B+=l.kind==="slider"?`M${v(S,W-.025)}H${h(m)}M${v(S,W+.025)}H${h(m)}`:`M${v(S,W)}H${h(m)}`,k+=`<path class="ns" d="${B}" ${L} fill="none"><title>${re(l.name)}</title></path>`}else{let W=(S+m)/2,B=`M${v(S,P)}V${z(E)}M${v(m,P)}V${z(E)}`;B+=l.kind==="slider"?`M${v(W-.025,P)}V${z(E)}M${v(W+.025,P)}V${z(E)}`:`M${v(W,P)}V${z(E)}`,k+=`<path class="ns" d="${B}" ${L} fill="none"><title>${re(l.name)}</title></path>`}}else(l.kind==="door"||l.kind==="pivot")&&(k+=Y(S,m,P,E,`fill="${p.floor}"`),l.swing&&(k+=`<path class="ns" d="${Da(l.swing.arc)}" stroke="#6f6a61" stroke-width="0.8" fill="none"/>`,k+=`<path class="ns" d="${Da([l.swing.hinge,l.swing.leafEnd])}" ${M} stroke-width="1.6" fill="none"><title>${re(l.name)}</title></path>`))}k+=`<path d="${o.poche.map(Ue).join("")}" fill="${p.poche}"/>`;let x=(d.parts||[]).filter(l=>l.level==="pb"&&l.id.includes("barandal"));if(x.length){let l="";for(let S of x)for(let m of S.meshes||[{material:S.material,boxes:S.boxes}])if(m.material!=="cristal")for(let P of m.boxes)l+=Ue(P.slice(0,4));l&&(k+=`<path d="${l}" fill="#4b5563"/>`)}for(let l of d.rooms){if(l.level!=="pb"||l.exterior)continue;if(l.along&&s){let P=s.x[1]-.32,E=s.cutN+(s.n[1]-s.cutN)*.54;k+=`<text transform="translate(${h(P)} ${z(E)}) rotate(-90)" text-anchor="middle" dy="0.35em" class="t-room-sub t-room-along">${re(l.name)} \xB7 ${re(l.note||"")}</text>`;continue}let S=Ea(l),m=S?`${S} m\xB2`:l.note||"";k+=q(l.at[0],l.at[1],re(l.name),'text-anchor="middle" dy="-0.15em" class="t-room"'),m&&(k+=q(l.at[0],l.at[1],re(m),'text-anchor="middle" dy="1.05em" class="t-room-sub"'))}return k}function ct(t){let{site:d,footprints:f,terrace:o,access:w,streetWall:M,vegetation:k,freeStrip:O,zones:H}=t,$=d.width,s=d.depth,x=t.plan.bounds,l={x:h(x.x[0]),y:z(x.n[1]),w:h(x.x[1]-x.x[0]),h:h(x.n[1]-x.n[0])},S=d.street,m=f.groundFloor,P=f.upperFloor,E=[x.x[0]-40,x.x[1]+40],L="";L+=Y(E[0],E[1],S.road[0],S.road[1],`fill="${p.road}"`),L+=Y(E[0],E[1],S.sidewalk[0],S.sidewalk[1],`fill="${p.sidewalk}"`),L+=ve(E[0],S.sidewalk[0],E[1],S.sidewalk[0],"",`stroke="${p.line}" stroke-width="1"`);let W=(S.road[0]+S.road[1])/2;L+=ve(E[0],W,E[1],W,"",'stroke="#ffffff" stroke-width="1.5" stroke-dasharray="10 8"'),L+=q($/2,W-1.6,S.name,'text-anchor="middle" class="t-onroad t-caps t-xl"'),L+=q($/2,W+1.35,"Frente al sur \xB7 nivel de calle +0.00",'text-anchor="middle" class="t-sm t-muted"'),L+=Y(0,$,0,s,'fill="url(#g-slope)"');for(let a of t.sitePaving||[])for(let[u,A,T,X]of a.rects)L+=Y(u,A,T,X,`fill="${a.planFill||"#e4e8ef"}" stroke="${p.line}" class="ns" stroke-width="1"`);for(let a of t.waterFeatures||[]){L+=Y(a.x[0],a.x[1],a.n[0],a.n[1],`fill="#cde0fc" stroke="${p.accent}" class="ns" stroke-width="1.2"`);let u=(a.x[0]+a.x[1])/2,A=(a.n[0]+a.n[1])/2;a.n[1]-a.n[0]>(a.x[1]-a.x[0])*1.4?L+=`<text transform="translate(${h(u)} ${z(A)}) rotate(-90)" text-anchor="middle" dy="0.35em" class="t-sm t-accent">${re(a.name)}</text>`:L+=q(u,A,re(a.name),'text-anchor="middle" dy="0.35em" class="t-sm t-accent"')}if(O&&(L+=Y(O.x[0],O.x[1],O.n[0],O.n[1],`fill="url(#p-gravel)" stroke="${p.line}" stroke-dasharray="5 4" class="ns" stroke-width="1"`)),w?.walkway&&(L+=Y(w.walkway.x[0],w.walkway.x[1],w.walkway.n[0],w.walkway.n[1],`fill="#eaeff6" stroke="${p.line}" class="ns" stroke-width="1"`)),o&&(L+=Y(o.x[0],o.x[1],o.n[0],o.n[1],`fill="url(#p-deck)" stroke="${p.line}" class="ns" stroke-width="1"`),o.pergola&&(L+=Y(o.pergola.x[0],o.pergola.x[1],o.pergola.n[0],o.pergola.n[1],'fill="none" stroke="#647080" stroke-dasharray="2 3" class="ns" stroke-width="1"')),o.stair)){let a=o.stair;L+=Y(a.x[0],a.x[1],a.n[0],a.n[1],`fill="#eaeff6" stroke="${p.line}" class="ns" stroke-width="1"`);let u="";for(let T=1;T<a.risers-1;T++)u+=`M${v(a.x[0],a.n[0]+T*a.going)}H${h(a.x[1])}`;L+=`<path class="ns" d="${u}" stroke="${p.line}" stroke-width="0.8" fill="none"/>`;let A=(a.x[0]+a.x[1])/2;L+=ve(A,a.n[0]+.2,A,a.n[1]-.25,"",`stroke="${p.ink}" stroke-width="1"`),L+=`<path d="M${v(A-.22,a.n[1]-.55)} L${v(A,a.n[1]-.15)} L${v(A+.22,a.n[1]-.55)}" fill="none" stroke="${p.ink}" class="ns" stroke-width="1"/>`,L+=q(a.x[0]-.3,(a.n[0]+a.n[1])/2,"baja al jard\xEDn",'dy="0.35em" text-anchor="end" class="t-sm t-muted lod"')}M&&(L+=`<path d="${M.segments.map(([a,u])=>Ue([a,u,M.n[0],M.n[1]])).join("")}" fill="#848f9e"/>`);for(let a of k?.trees||[])L+=`<circle cx="${h(a.x)}" cy="${z(a.n)}" r="${h(a.canopy)}" fill="${p.tree}" fill-opacity="0.88" stroke="${p.treeLine}" class="ns" stroke-width="1"/>`,L+=`<circle cx="${h(a.x)}" cy="${z(a.n)}" r="${h(.12)}" fill="${p.treeLine}"/>`;for(let[a,u,A]of k?.shrubs||[])L+=`<circle cx="${h(a)}" cy="${z(u)}" r="${h(A)}" fill="#c2decb" stroke="${p.treeLine}" class="ns" stroke-width="0.8"/>`;let B="",ie="";for(let a=1;a<$;a++)a%5===0?ie+=`M${v(a,0)}V${z(s)}`:B+=`M${v(a,0)}V${z(s)}`;for(let a=1;a<s;a++)a%5===0?ie+=`M${v(0,a)}H${h($)}`:B+=`M${v(0,a)}H${h($)}`;let se=`<path class="ns" d="${B}" stroke="#1e1d1b" stroke-opacity="0.07" stroke-width="1" fill="none"/>`;se+=`<path class="ns" d="${ie}" stroke="#1e1d1b" stroke-opacity="0.16" stroke-width="1" fill="none"/>`;let pe="",U=[];for(let a=0;a<$;a+=5)U.push(a);U[U.length-1]!==$&&U.push($);for(let a of U)pe+=`M${v(a,0)}V${z(-.35)}`,se+=q(a,-.95,String(a),'text-anchor="middle" class="t-sm t-muted"');se+=q($+.9,-.95,"X (m) \u2192",'class="t-sm t-muted"');let he=[];for(let a=0;a<s;a+=5)he.push(a);he[he.length-1]!==s&&he.push(s);for(let a of he)pe+=`M${v(0,a)}H${h(-.35)}`,a>0&&(se+=q(-.6,a,String(a),'dy="0.36em" text-anchor="end" class="t-sm t-muted"'));se+=`<path class="ns" d="${pe}" stroke="${p.ink}" stroke-width="1" fill="none"/>`,se+=q(-.6,s+1.1,"N (m) \u2191",'text-anchor="end" class="t-sm t-muted"');let R="";d.contours.forEach((a,u)=>{let A=u===0||u===d.contours.length-1,T=qe(d,a);A?(R+=ve(0,a,$,a,"",`stroke="${p.accent}" stroke-width="2.4" stroke-dasharray="9 5"`),R+=u===0?q($-.4,a+.55,`${C(T)} \xB7 curva de borde`,'text-anchor="end" class="t-accent t-sm"'):q(.4,a-.55,`${C(T)} \xB7 curva de borde`,'dy="0.75em" class="t-accent t-sm"')):(R+=ve(0,a,$,a,"",`stroke="${p.contour}" stroke-width="1.2"`),R+=q(.4,a+.3,C(T),'class="t-muted t-sm"'))});let g=d.frontLevel-d.backLevel;if(Math.abs(g)>.05){let a=Math.round(Math.abs(g)/s*100),u=$-1.8,A=s*.72,T=Math.min(s-2.2,A+4.8);R+='<g class="lod">',R+=ve(u,A,u,T,"",`stroke="${p.contour}" stroke-width="1.2"`),R+=`<path d="M${v(u-.3,T-.65)} L${v(u,T)} L${v(u+.3,T-.65)}" fill="none" stroke="${p.contour}" class="ns" stroke-width="1.2"/>`,R+=`<text transform="translate(${h(u+.65)} ${z((A+T)/2)}) rotate(-90)" text-anchor="middle" class="t-sm t-muted">${g>0?"baja":"sube"} ${a||2} % al norte</text>`,R+="</g>"}let F='<g class="far-only">';F+=Y(m.x[0],m.x[1],m.n[0],m.n[1],`fill="url(#p-hatch)" stroke="${p.accent}" class="ns" stroke-width="2.4"`);let Q=(m.x[0]+m.x[1])/2,V=(m.n[0]+m.n[1])/2;if(F+=q(Q,V+1.8,re(t.name),'text-anchor="middle" class="t-accent t-caps t-sm"'),F+=q(Q,V+1.8,`PB ${m.area} m\xB2 \xB7 ${C(m.level)}`,'dy="1.45em" text-anchor="middle" class="t-strong t-sm"'),P?(F+=q(Q,V+1.8,`PA ${P.area} m\xB2 \xB7 ${C(P.level)}`,'dy="2.75em" text-anchor="middle" class="t-sm lod"'),F+=q(Q,V+1.8,`Cubierta ${C(t.levels.roofTop)}`,'dy="4.05em" text-anchor="middle" class="t-sm t-muted lod"'),F+=q(P.x[1]-.25,P.n[0]+.35,"proyecci\xF3n PA",'text-anchor="end" class="t-sm t-accent lod"')):F+=q(Q,V+1.8,`Cubierta ${C(t.levels.roofTop)}`,'dy="2.75em" text-anchor="middle" class="t-sm t-muted lod"'),w?.door){let a=w.door;F+=ve(a.x[0],a.n,a.x[1],a.n,"",'stroke="#ffffff" stroke-width="3"')}F+="</g>",F+=`<g class="near">${dt(t)}</g>`,P&&(F+=Y(P.x[0],P.x[1],P.n[0],P.n[1],`fill="none" stroke="${p.accent}" class="ns pa-projection" stroke-width="1.3" stroke-dasharray="7 4"`));let j="";if(w?.walkway){let a=(w.walkway.x[0]+w.walkway.x[1])/2,u=Math.max(w.walkway.n[1]-.6,1.5);j+=ve(a,-3.6,a,u,"",`stroke="${p.accent}" stroke-width="2"`),j+=`<path d="M${v(a-.45,u-.35)} L${v(a,u+.65)} L${v(a+.45,u-.35)} Z" fill="${p.accent}"/>`,j+=`<circle cx="${h(a)}" cy="${z(-3.6)}" r="${h(.22)}" fill="${p.accent}"/>`,j+=q(a+1,Math.min(2.7,u*.6),"Acceso peatonal",'class="t-accent t-sm"'),j+=q(a+1,Math.min(2.7,u*.6),`andador ${C(d.frontLevel)} \u2192 ${C(t.levels.groundFloor)}`,'dy="1.3em" class="t-sm t-muted lod"')}let N="";for(let a of H||[])if(a.vertical){let u=(A,T,X)=>`<text transform="translate(${h(A)} ${z(T)}) rotate(-90)" text-anchor="middle" class="t-sm t-muted t-caps ${X}">${a.name}</text>`;a.near?N+=u(a.x,a.n,"lod far-only")+u(a.near[0],a.near[1],"near"):N+=u(a.x,a.n,"lod")}else N+=q(a.x,a.n,a.name,'text-anchor="middle" class="t-sm t-muted t-caps"');if(o){let a=(o.x[0]+o.x[1])/2,u=(o.n[0]+o.n[1])/2;N+=q(a,u+.2,`${re(o.name)} ${C(o.level)}`,'text-anchor="middle" class="t-sm t-strong"'),o.pergola&&(N+=q(a,u+.2,"con p\xE9rgola",'dy="1.3em" text-anchor="middle" class="t-sm t-muted lod"'))}if(O){let a=O.n[0]+1.3;N+='<g class="lod">';let u=`M${v(O.x[0],a)}H${h(O.x[1])}`;for(let A of O.x)u+=`M${v(A-.2,a-.2)}L${v(A+.2,a+.2)}`;N+=`<path class="ns" d="${u}" stroke="${p.ink}" stroke-width="1.1" fill="none"/>`,N+=q((O.x[0]+O.x[1])/2,a+.35,ta(O.x[1]-O.x[0]),'text-anchor="middle" class="t-sm"'),N+="</g>"}let Z="";Z+=`M${v(0,s+.3)}V${z(s+3.1)}M${v($,s+.3)}V${z(s+3.1)}`,Z+=`M${v($+.3,0)}H${h($+3.1)}M${v($+.3,s)}H${h($+3.1)}`;let le="";for(let a of[m.x[0],m.x[1]])le+=`M${v(a,m.n[1]+.2)}V${z(s+1.85)}`;let ye=[m.n[0],m.n[1]];o&&o.n[1]>m.n[1]&&ye.push(o.n[1]);for(let a of ye)le+=`M${v(m.x[1]+.2,a)}H${h($+1.85)}`;let ee=`<path class="ns" d="${Z}" stroke="${p.ink}" stroke-opacity="0.5" stroke-width="0.8" fill="none"/>`;ee+=`<path class="ns" d="${le}" stroke="${p.ink}" stroke-opacity="0.25" stroke-width="0.8" stroke-dasharray="3 3" fill="none"/>`;let c=[0,m.x[0],m.x[1],$].filter((a,u,A)=>u===0||a>A[u-1]+.1),y=[0,...ye,s].filter((a,u,A)=>u===0||a>A[u-1]+.1);ee+=Ha(s+1.55,c),ee+=Ha(s+2.85,[0,$]),ee+=qa($+1.55,y),ee+=qa($+2.85,[0,s]),ee+=aa(1.2,-1.3,`${C(d.frontLevel)} calle`),ee+=aa(Math.min($-4.5,$*.7),s-1.4,`${C(d.backLevel)} fondo`),o&&(ee+=aa(Math.min(o.x[1]-1.5,$-2.5),(o.n[0]+o.n[1])/2,C(o.level),"lod"));let _=`${Y(0,$,0,s,`fill="none" stroke="${p.ink}" class="ns" stroke-width="2.2"`)}
    <circle cx="0" cy="0" r="${h(.18)}" fill="${p.ink}"/>
    ${q(-.45,-.55,"origen 0,0",'dy="0.7em" text-anchor="end" class="t-sm t-strong lod"')}`;return`
<svg class="plan-svg" xmlns="http://www.w3.org/2000/svg" viewBox="${l.x} ${l.y} ${l.w} ${l.h}" preserveAspectRatio="xMidYMid meet" role="img" aria-labelledby="plan-title plan-desc">
  <title id="plan-title">Plano del terreno de ${t.name}</title>
  <desc id="plan-desc">Predio de ${$} por ${s} metros, ${d.area} m\xB2, con la calle al sur y el norte hacia arriba. Niveles de terreno de ${C(d.frontLevel)} en la calle a ${C(d.backLevel)} al fondo. Al acercarse se muestra la planta arquitect\xF3nica interior con muros cortados, aberturas y mobiliario.</desc>
  <defs>
    <linearGradient id="g-slope" gradientUnits="userSpaceOnUse" x1="0" y1="${z(0)}" x2="0" y2="${z(s)}">
      <stop offset="0" stop-color="${p.green}"/>
      <stop offset="1" stop-color="${p.greenFar}"/>
    </linearGradient>
    <pattern id="p-hatch" patternUnits="userSpaceOnUse" width="6" height="6" patternTransform="rotate(45)">
      <rect width="6" height="6" fill="#dce8fd" fill-opacity="0.72"/>
      <line x1="0" y1="0" x2="0" y2="6" stroke="${p.accent}" stroke-opacity="0.45" stroke-width="0.7"/>
    </pattern>
    <pattern id="p-deck" patternUnits="userSpaceOnUse" width="10" height="1.6">
      <rect width="10" height="1.6" fill="${p.deck}"/>
      <line x1="0" y1="0.2" x2="10" y2="0.2" stroke="#b9936b" stroke-opacity="0.55" stroke-width="0.35"/>
    </pattern>
    <pattern id="p-gravel" patternUnits="userSpaceOnUse" width="3" height="3">
      <rect width="3" height="3" fill="${p.gravel}"/>
      <circle cx="0.8" cy="0.9" r="0.35" fill="#b7c1cf"/>
      <circle cx="2.2" cy="2.3" r="0.3" fill="#c6cfdc"/>
    </pattern>
  </defs>
  <g class="plan-world">
    <g data-layer="base">${L}</g>
    <g data-layer="reticula">${se}</g>
    <g data-layer="base">${_}</g>
    <g data-layer="curvas">${R}</g>
    <g data-layer="huella">${F}</g>
    <g data-layer="base">${j}${N}</g>
    <g data-layer="cotas">${ee}</g>
  </g>
</svg>`}var Ba=[.5,1,2,5,10,20,50];function Na(t,d=120){let f=Ba[0];for(let o of Ba)o*t<=d&&(f=o);return{meters:f,px:f*t}}function Ia(t,d,{onZoomChange:f,onPointer:o,onDetail:w,obstacles:M}={}){t.insertAdjacentHTML("afterbegin",ct(d));let k=t.querySelector("svg.plan-svg"),O=k.querySelector(".plan-world"),H=d.plan.bounds,$={x:h(H.x[0]),y:z(H.n[1]),w:h(H.x[1]-H.x[0]),h:h(H.n[1]-H.n[0])},s={k:1,cx:$.x+$.w/2,cy:$.y+$.h/2},x={w:0,h:0},l=1,S=!1,m=null,P=()=>x.w<520?12.5:12,E=()=>l*.75,L=()=>l*14;function W(){s.k=Math.min(Math.max(s.k,E()),L()),s.cx=Math.min(Math.max(s.cx,$.x),$.x+$.w),s.cy=Math.min(Math.max(s.cy,$.y),$.y+$.h)}let B={k:0,font:0,far:null,near:null};function ie(){if(!x.w||!x.h)return;W();let c=x.w/s.k,y=x.h/s.k;k.setAttribute("viewBox",`${(s.cx-c/2).toFixed(3)} ${(s.cy-y/2).toFixed(3)} ${c.toFixed(3)} ${y.toFixed(3)}`);let _=P();if(s.k===B.k&&_===B.font)return;B.k=s.k,B.font=_,O.style.fontSize=`${(_/s.k).toFixed(4)}px`;let a=s.k*_e,u=a<it,A=a>=Va;u!==B.far&&k.classList.toggle("is-far",B.far=u),A!==B.near&&(k.classList.toggle("is-near",B.near=A),w?.(A)),f?.(s.k/l,a)}let se=0;function pe(){se||(se=requestAnimationFrame(()=>{se=0,ie()}))}let U={top:0,right:0,bottom:0,left:0};function he(){let c=(X,ue)=>Math.min(X/$.w,ue/$.h)*.96;if(U={top:0,right:0,bottom:0,left:0},l=c(x.w,x.h),!M)return;let y=t.getBoundingClientRect(),_=$.w*l,a=$.h*l,u={l:(x.w-_)/2,r:(x.w+_)/2,t:(x.h-a)/2,b:(x.h+a)/2};for(let X of M()){let ue=X?.getBoundingClientRect();if(!ue?.width||!ue.height)continue;let ae={l:ue.left-y.left,r:ue.right-y.left,t:ue.top-y.top,b:ue.bottom-y.top};ae.r<=u.l||ae.l>=u.r||ae.b<=u.t||ae.t>=u.b||(ae.t>x.h/2?U.bottom=Math.max(U.bottom,x.h-ae.t+6):ae.l>x.w/2?U.right=Math.max(U.right,x.w-ae.l+6):U.left=Math.max(U.left,ae.r+6))}let A=Math.max(x.w-U.left-U.right,x.w*.66),T=Math.max(x.h-U.top-U.bottom,x.h*.66);l=c(A,T)}function R(){return{k:l,cx:$.x+$.w/2-(U.left-U.right)/2/l,cy:$.y+$.h/2-(U.top-U.bottom)/2/l}}function g(c,y=320){if(cancelAnimationFrame(m?.raf),Me()||y===0){Object.assign(s,c),ie();return}let _={...s},a=performance.now();m={};let u=A=>{let T=Math.min((A-a)/y,1),X=1-Math.pow(1-T,3);s.k=Math.exp(Math.log(_.k)+(Math.log(c.k)-Math.log(_.k))*X),s.cx=_.cx+(c.cx-_.cx)*X,s.cy=_.cy+(c.cy-_.cy)*X,ie(),T<1&&(m.raf=requestAnimationFrame(u))};m.raf=requestAnimationFrame(u)}function F(c,y){return{x:s.cx+(c-x.w/2)/s.k,y:s.cy+(y-x.h/2)/s.k}}function Q(c,y,_,a=!1){let u=F(c,y),A=Math.min(Math.max(s.k*_,E()),L()),T={k:A,cx:u.x-(c-x.w/2)/A,cy:u.y-(y-x.h/2)/A};S=!0,a?g(T,260):(Object.assign(s,T),pe())}function V(c){let y=k.getBoundingClientRect();return{x:c.clientX-y.left,y:c.clientY-y.top}}function j(c){if(!o)return;if(!c)return o(null);let y=F(c.x,c.y);o({x:y.x/_e,n:-y.y/_e})}let N=new Map,Z=null;k.addEventListener("pointerdown",c=>{if(!(c.button!==0&&c.pointerType==="mouse")){if(k.setPointerCapture(c.pointerId),N.set(c.pointerId,V(c)),cancelAnimationFrame(m?.raf),N.size===2){let[y,_]=[...N.values()],a={x:(y.x+_.x)/2,y:(y.y+_.y)/2};Z={d:Math.hypot(y.x-_.x,y.y-_.y),k:s.k,p:F(a.x,a.y)}}k.classList.add("is-panning")}}),k.addEventListener("pointermove",c=>{let y=V(c);if(c.pointerType==="mouse"&&j(y),!N.has(c.pointerId))return;let _=N.get(c.pointerId);if(N.set(c.pointerId,y),S=!0,N.size>=2&&Z){let[a,u]=[...N.values()],A=Math.hypot(a.x-u.x,a.y-u.y),T={x:(a.x+u.x)/2,y:(a.y+u.y)/2},X=Math.min(Math.max(Z.k*(A/Math.max(Z.d,1)),E()),L());s.k=X,s.cx=Z.p.x-(T.x-x.w/2)/X,s.cy=Z.p.y-(T.y-x.h/2)/X,pe()}else N.size===1&&(s.cx-=(y.x-_.x)/s.k,s.cy-=(y.y-_.y)/s.k,pe())}),k.addEventListener("pointerleave",c=>{c.pointerType==="mouse"&&!N.size&&j(null)});let le=c=>{N.delete(c.pointerId),N.size<2&&(Z=null),N.size===0&&k.classList.remove("is-panning")};k.addEventListener("pointerup",le),k.addEventListener("pointercancel",le),k.addEventListener("wheel",c=>{c.preventDefault();let y=c.deltaMode===1?.05:c.deltaMode===2?1:.0016,_=V(c);Q(_.x,_.y,Math.exp(-c.deltaY*y*(c.ctrlKey?2.2:1))),j(_)},{passive:!1}),k.addEventListener("dblclick",c=>{let y=V(c);Q(y.x,y.y,2,!0)}),t.addEventListener("keydown",c=>{if(c.altKey||c.ctrlKey||c.metaKey)return;let y=60,_=!0;switch(c.key){case"ArrowLeft":s.cx-=y/s.k;break;case"ArrowRight":s.cx+=y/s.k;break;case"ArrowUp":s.cy-=y/s.k;break;case"ArrowDown":s.cy+=y/s.k;break;case"+":case"=":return Q(x.w/2,x.h/2,1.4,!0),c.preventDefault();case"-":case"_":return Q(x.w/2,x.h/2,1/1.4,!0),c.preventDefault();case"0":return ee.reset(),c.preventDefault();default:_=!1}_&&(S=!0,c.preventDefault(),pe())}),new ResizeObserver(([c])=>{let{width:y,height:_}=c.contentRect;if(!y||!_)return;let a=x.w?s.k/l:1;x={w:y,h:_},he(),S?s.k=l*a:Object.assign(s,R()),B.k=0,ie()}).observe(t);let ee={svg:k,setLayer(c,y){for(let _ of k.querySelectorAll(`[data-layer="${c}"]`))_.classList.toggle("is-off",!y)},zoomBy(c){Q(x.w/2,x.h/2,c,!0)},focusHouse(){let c=d.footprints.groundFloor,y=Math.max(c.n[1],d.terrace?d.terrace.n[1]:c.n[1]),_={x:[c.x[0]-1.5,c.x[1]+1.5],n:[c.n[0]-1.5,y+.8]},a=Math.max(Math.min(x.w/h(_.x[1]-_.x[0]),x.h/h(_.n[1]-_.n[0]))*.94,(Va+.5)/_e);S=!0,g({k:Math.min(a,L()),cx:h((_.x[0]+_.x[1])/2),cy:z((_.n[0]+_.n[1])/2)},420)},reset(){S=!1,g(R())},get zoom(){return s.k/l},get pxPerMeter(){return s.k*_e}};return ee}var Oa=[{label:"Lindero del predio",svg:`<line x1="2" y1="7" x2="28" y2="7" stroke="${p.ink}" stroke-width="2.2"/>`},{label:"Curva de nivel cada 0.25 m",svg:`<line x1="2" y1="7" x2="28" y2="7" stroke="${p.contour}" stroke-width="1.2"/>`},{label:"Curva de borde (frente / fondo)",svg:`<line x1="2" y1="7" x2="28" y2="7" stroke="${p.accent}" stroke-width="2.4" stroke-dasharray="6 3"/>`},{label:"Huella de planta baja",svg:`<rect x="3" y="2" width="24" height="10" fill="#dce8fd" stroke="${p.accent}" stroke-width="2"/><path d="M8 12 16 2M14 12 22 2M20 12 26 4.5M3 9.5 8 3" stroke="${p.accent}" stroke-opacity=".45" stroke-width=".8"/>`},{label:"Muros cortados a 1.20 m (al acercar)",svg:`<rect x="3" y="2" width="24" height="10" fill="${p.floor}" stroke="#cfd6e0" stroke-width=".8"/><path d="M3 2h24v3H6v7H3z" fill="${p.poche}"/><path d="M14 5v7" stroke="#647080" stroke-width=".8"/>`},{label:"Proyecci\xF3n de planta alta",svg:`<rect x="3" y="2" width="24" height="10" fill="none" stroke="${p.accent}" stroke-width="1.3" stroke-dasharray="4 2.5"/>`},{label:"Terraza de madera",svg:`<rect x="3" y="2" width="24" height="10" fill="${p.deck}" stroke="${p.line}"/><path d="M3 5h24M3 8h24M3 11h24" stroke="#b9936b" stroke-opacity=".6" stroke-width=".6"/>`},{label:"Zona verde",svg:`<rect x="3" y="2" width="24" height="10" fill="${p.green}" stroke="${p.greenLine}"/><circle cx="21" cy="7" r="4" fill="${p.tree}" stroke="${p.treeLine}"/>`},{label:"Franja lateral libre",svg:`<rect x="3" y="2" width="24" height="10" fill="${p.gravel}" stroke="${p.line}" stroke-dasharray="3 2"/><circle cx="9" cy="6" r="1" fill="#b9b1a4"/><circle cx="17" cy="9" r="1" fill="#b9b1a4"/>`},{label:"Acceso peatonal",svg:`<line x1="3" y1="7" x2="22" y2="7" stroke="${p.accent}" stroke-width="2"/><path d="M21 3.5 28 7l-7 3.5z" fill="${p.accent}"/>`},{label:"Calle y banqueta",svg:`<rect x="3" y="2" width="24" height="5" fill="${p.sidewalk}" stroke="${p.line}" stroke-width=".8"/><rect x="3" y="7" width="24" height="5" fill="${p.road}"/>`}];var pt={terreno:"#a7ae8c",cimentacion:"#8f887c",estructura:"#d6d0c5",muros:"#efebe3",aberturas:"#2a2826",mobiliario:"#b98c62",iluminacion:"#f4b942",cubierta:"#7d8f68"},ut=[{id:"casa",name:"Casa completa"},{id:"pb",name:"Planta baja"},{id:"pa",name:"Planta alta"}],ft={terreno:"Arrastra para girar \xB7 rueda o pellizco para acercar \xB7 clic derecho o dos dedos para desplazar",casa:"Arrastra para girar \xB7 clic en una pieza para identificarla \xB7 doble clic para verla en planta",planta:"Arrastra para desplazar \xB7 rueda o pellizco para acercar \xB7 Esc o \xABVolver a 3D\xBB para regresar"},ht={terreno:"Desliza a los lados para girar",casa:"Desliza a los lados para girar",planta:"Pellizca para acercar",ampliado:"Un dedo gira \xB7 dos dedos acercan y mueven"},mt=0;function te(t,d,f,{short:o=null,iconOnly:w=!1}={}){let M=w?"":`<span class="tool-label-long">${b(f)}</span>${o?`<span class="tool-label-short" aria-hidden="true">${b(o)}</span>`:""}`,k=w?` title="${b(f)}"`:"";return`<button type="button" class="tool-btn${w?" tool-btn--icon":""}" data-action="${t}" aria-label="${b(f)}"${k}>${I[d]}${M}</button>`}function ke({label:t,data:d,swatch:f=null,checked:o=!0}){let w=`sw-${++mt}`,M=f?`<span class="switch__swatch" style="--sw: ${f}" aria-hidden="true"></span>`:"";return`
    <label class="switch" for="${w}">
      <span class="switch__label">${M}${b(t)}</span>
      <input type="checkbox" role="switch" id="${w}" ${d}${o?" checked":""} />
    </label>`}function sa(t,d,f=""){return`<button type="button" class="sheet-toggle" aria-expanded="false" aria-controls="${t}" data-action="sheet"${f}>
    <span>${b(d)}</span>${I.chevronDown}</button>`}function Pt(t,d=[]){let{site:f,levels:o,footprints:w,model:M}=t,k=!!M.plan?.pa,O=k?ut:[{id:"casa",name:"Completo"},{id:"pb",name:"Planta principal"}],H={planKeys:`${t.id}-plan-keys`,keys3d:`${t.id}-3d-keys`,planBody:`${t.id}-plano-body`,terrainBody:`${t.id}-terreno-body`,houseBody:`${t.id}-casa-body`,explode:`${t.id}-explode`,sun:`${t.id}-sun`},$=f.frontLevel-f.backLevel,s=Math.abs($).toFixed(2),x=Math.round(Math.abs($)/f.depth*100),l=Math.abs($)<.02?"Terreno plano":`${x||2} % ${$>0?"baja al norte":"sube al norte"}`,S=Math.abs((f.backLevel-f.frontLevel)/Math.max(f.contours.length-1,1)).toFixed(2),m=`floor-${t.id}`,P=`season-${t.id}`,E=`plan-level-${t.id}`,L=t.geo,W=(()=>{let e=Te(L,ne.season),n=Ie(L,ne.season,ne.minutes).elevation;return{clock:be(ne.minutes),phase:ea(n,ne.minutes,e.noon),rise:be(e.sunrise),set:be(e.sunset)}})(),B=Aa(),ie=d.filter(e=>e.id!==t.id),se=je.map((e,n)=>`
      <a href="${Je(t.id,e.id)}" data-tab="${e.id}">
        <span class="num" aria-hidden="true">${n+1}</span><span class="tab-long">${b(e.name)}</span><span class="tab-short" aria-hidden="true">${b(e.short)}</span>
      </a>`).join(""),pe=`
    <section class="panel" data-panel="plano" aria-labelledby="${t.id}-panel-plano">
      <div class="panel__head">
        <h2 class="panel__title" id="${t.id}-panel-plano">Plano del terreno</h2>
        <p class="panel__lede">Predio de ${f.width} \xD7 ${f.depth} m con la calle al sur y el norte hacia arriba. Arrastra para desplazar; rueda, pellizco o doble clic para acercar. De cerca aparece la planta baja de la casa.</p>
      </div>
      <div class="panel__always">
        <fieldset class="panel__section">
          <legend>Mostrar en el plano</legend>
          <div class="panel__toggles">
            ${ke({label:"Cotas",data:'data-plan-layer="cotas"'})}
            ${ke({label:"Curvas de nivel",data:'data-plan-layer="curvas"'})}
            ${ke({label:"Huella de la casa",data:'data-plan-layer="huella"'})}
          </div>
        </fieldset>
      </div>
      ${sa(H.planBody,"Leyenda y datos del predio")}
      <div class="panel__body" id="${H.planBody}" data-collapsed="true">
        <section class="panel__section">
          <h3 class="panel__section-title">Leyenda</h3>
          <ul class="legend">
            ${Oa.map(e=>`<li><svg viewBox="0 0 30 14" aria-hidden="true">${e.svg}</svg>${b(e.label)}</li>`).join("")}
          </ul>
        </section>
        <section class="panel__section">
          <h3 class="panel__section-title">Predio</h3>
          <dl class="data-list">
            <dt>Superficie</dt><dd>${f.area} m\xB2</dd>
            <dt>Frente (este-oeste)</dt><dd>${f.width.toFixed(2)} m</dd>
            <dt>Fondo (sur-norte)</dt><dd>${f.depth.toFixed(2)} m</dd>
            <dt>Nivel de calle</dt><dd>${C(f.frontLevel)}</dd>
            <dt>Nivel al fondo</dt><dd>${C(f.backLevel)}</dd>
            <dt>Pendiente</dt><dd>${l}</dd>
            <dt>Huella ${b(w.groundFloor.name.toLowerCase())}</dt><dd>${w.groundFloor.area} m\xB2</dd>
            ${w.upperFloor?`<dt>Planta alta</dt><dd>${w.upperFloor.area} m\xB2</dd>`:`<dt>Cubierta</dt><dd>${C(o.roofTop)}</dd>`}
          </dl>
        </section>
      </div>
    </section>`,U=`
    <section class="panel" data-panel="terreno" aria-labelledby="${t.id}-panel-terreno">
      <div class="panel__head">
        <h2 class="panel__title" id="${t.id}-panel-terreno">Terreno 3D</h2>
        <p class="panel__lede">${b(f.terrainLabel||`El predio como maqueta: desnivel de ${s} m de la calle al fondo con espesor topogr\xE1fico visible.`)}</p>
      </div>
      <div class="panel__always" data-webgl>
        <fieldset class="panel__section">
          <legend>Mostrar sobre el terreno</legend>
          <div class="panel__toggles">
            ${ke({label:"Curvas de nivel",data:'data-overlay="curvas"'})}
            ${ke({label:"Huella de la casa",data:'data-overlay="huella"'})}
            ${ke({label:"Cotas y desnivel",data:'data-overlay="cotas"'})}
          </div>
        </fieldset>
      </div>
      ${sa(H.terrainBody,"Datos del terreno")}
      <div class="panel__body" id="${H.terrainBody}" data-collapsed="true">
        <section class="panel__section">
          <h3 class="panel__section-title">Niveles</h3>
          <dl class="data-list">
            <dt>Frente \xB7 calle</dt><dd>${C(f.frontLevel)}</dd>
            <dt>Fondo \xB7 N = ${f.depth}</dt><dd>${C(f.backLevel)}</dd>
            <dt>Desnivel</dt><dd>${Math.abs($)<.02?"0.00 m":`${s} m`}</dd>
            <dt>Pendiente</dt><dd>${l}</dd>
            <dt>Curvas de nivel</dt><dd>${f.contours.length}${Math.abs($)>=.02?` \xB7 ref. cada ${S} m`:" l\xEDneas de referencia"}</dd>
            <dt>Piso principal</dt><dd>${C(o.groundFloor)}</dd>
          </dl>
        </section>
        <p class="panel__note" data-webgl>Arrastra para girar, usa la rueda o pellizca para acercar y arrastra con clic derecho o dos dedos para desplazar. Las flechas del teclado tambi\xE9n giran la vista.</p>
      </div>
    </section>`,he=`
    <section class="panel" data-panel="casa" aria-labelledby="${t.id}-panel-casa">
      <div class="panel__head">
        <h2 class="panel__title" id="${t.id}-panel-casa">Modelo 3D</h2>
        <p class="panel__lede" data-webgl>Separa niveles, oculta capas o a\xEDsla una planta. Toca una pieza para identificarla.</p>
        <p class="panel__lede" data-nowebgl>Vistas fijas del modelo arquitect\xF3nico.</p>
      </div>
      <div class="panel__always" data-webgl>
        <div class="panel__section walk-panel-cta">
          <button type="button" class="btn btn--primary btn--small btn--block" data-action="walk-enter">${I.gamepad} Recorrer por dentro (1\xAA persona)</button>
          <div class="walk-panel-spawns" role="group" aria-label="Ir directo a un espacio" hidden>
            <span class="walk-panel-spawns__label">Ir directo a:</span>
            ${(M.walkSpawns||[]).map((e,n)=>`<button type="button" class="walk-spawn-btn" data-walk-spawn="${b(e.id)}" aria-pressed="${n===0?"true":"false"}">${b(e.label)}</button>`).join("")}
          </div>
        </div>
        <div class="panel__section range-field">
          <div class="panel__row">
            <label class="panel__section-title" for="${H.explode}">Separar capas</label>
            <output for="${H.explode}" class="explode-out">0 %</output>
          </div>
          <input class="range" type="range" id="${H.explode}" min="0" max="100" step="1" value="0" aria-valuetext="0 %, casa ensamblada" />
          <div class="range-scale" aria-hidden="true"><span>Ensamblada</span><span>Separada</span></div>
        </div>
        <div class="panel__section range-field sun-field">
          <div class="panel__row">
            <label class="panel__section-title" for="${H.sun}">Sol y sombras</label>
            <output for="${H.sun}" class="sun-out">${W.clock} \xB7 ${W.phase}</output>
          </div>
          <div class="sun-field__controls">
            <button type="button" class="sun-play" data-action="sun-play" aria-pressed="false" aria-label="Reproducir el recorrido del sol" title="Reproducir el recorrido del sol">${I.play}</button>
            <input class="range range--sun" type="range" id="${H.sun}" min="${$e.start}" max="${$e.end}" step="${$e.step}" value="${ne.minutes}" aria-valuetext="${W.clock}, ${W.phase}" />
          </div>
          <div class="segmented segmented--dates" role="radiogroup" aria-label="\xC9poca del a\xF1o">
            ${Ra.map(e=>`<label><input type="radio" name="${P}" value="${e.id}"${e.id===ne.season?" checked":""} /><span><b>${e.name}</b><small>${e.date}</small></span></label>`).join("")}
          </div>
          <p class="sun-note">${b(Oe(ne.season).long)}: sale a las ${W.rise} y se pone a las ${W.set} (hora del centro de M\xE9xico)</p>
          <div class="panel__toggles" style="margin-top: 8px">
            ${ke({label:"L\xE1mparas interiores encendidas",swatch:"#f4b942",data:'data-lamps="true"'})}
          </div>
        </div>
      </div>
      ${sa(H.houseBody,"Capas, plantas y restablecer"," data-webgl")}
      <div class="panel__body" id="${H.houseBody}" data-collapsed="true" data-webgl>
        <fieldset class="panel__section">
          <legend>Capas <span class="layer-count">${M.layers.length} de ${M.layers.length}</span></legend>
          <div class="panel__toggles">
            ${M.layers.map(e=>ke({label:e.name,swatch:pt[e.id],data:`data-layer="${e.id}"`})).join("")}
          </div>
          <div class="panel__actions">
            <button type="button" class="btn btn--ghost btn--small btn--block" data-action="show-all-layers">${I.layers} Mostrar todas las capas</button>
          </div>
        </fieldset>
        <fieldset class="panel__section">
          <legend>Planta</legend>
          <div class="segmented" style="grid-template-columns: repeat(${O.length}, minmax(0, 1fr))">
            ${O.map(e=>`<label><input type="radio" name="${m}" value="${e.id}"${e.id==="casa"?" checked":""} /><span>${e.name}</span></label>`).join("")}
          </div>
        </fieldset>
        <div class="panel__section panel__actions">
          <button type="button" class="btn btn--primary btn--small btn--block" data-action="reset-model">${I.resetCamera} Restablecer modelo</button>
        </div>
      </div>
      <div class="panel__static" data-nowebgl>
        <section class="panel__section">
          <h3 class="panel__section-title">Programa</h3>
          <dl class="data-list data-list--stacked">
            <dt>${b(w.groundFloor.name)} \xB7 ${w.groundFloor.area} m\xB2 \xB7 NPT ${C(o.groundFloor)}</dt><dd>${b(t.program?.[0]?.desc||"Estancia, comedor, cocina, ba\xF1o de visitas y escalera")}</dd>
            ${w.upperFloor?`<dt>Planta alta \xB7 ${w.upperFloor.area} m\xB2 \xB7 NPT ${C(o.upperFloor)}</dt><dd>${b(t.program?.[1]?.desc||"Rec\xE1mara principal, segunda rec\xE1mara, ba\xF1o y zona de estudio")}</dd>`:""}
            <dt>Cubierta \xB7 ${C(o.roofTop)}</dt><dd>Losa de cubierta arquitect\xF3nica</dd>
          </dl>
        </section>
      </div>
    </section>`,R=Ma(`
    <article class="project" aria-labelledby="${t.id}-title">
      <header class="project-head">
        <div>
          <nav class="breadcrumb" aria-label="Ruta de navegaci\xF3n">
            <a href="#/proyectos">Proyectos</a><span aria-hidden="true">/</span><span aria-current="page">${b(t.name)}</span>
          </nav>
          <h1 id="${t.id}-title">${b(t.name)}</h1>
          <p class="project-head__meta">
            <span>${b(t.location)}</span>
            <span>${b(t.type)}</span>
            <span class="tag">${b(t.status)}</span>
          </p>
        </div>
        <dl class="ficha" aria-label="Ficha del proyecto">
          <div><dt>Predio</dt><dd>${f.area} m\xB2<small>${f.width} \xD7 ${f.depth} m</small></dd></div>
          <div><dt>${b(w.groundFloor.name)}</dt><dd>${w.groundFloor.area} m\xB2<small>NPT ${C(o.groundFloor)}</small></dd></div>
          ${w.upperFloor?`<div><dt>Planta alta</dt><dd>${w.upperFloor.area} m\xB2<small>NPT ${C(o.upperFloor)}</small></dd></div>`:`<div><dt>Tipolog\xEDa</dt><dd>${b(t.categoryLabel||t.type)}<small>${b(t.year||"2026")}</small></dd></div>`}
          <div><dt>Construido</dt><dd>${t.builtArea} m\xB2<small>Cubierta ${C(o.roofTop)}</small></dd></div>
          <div><dt>Topograf\xEDa</dt><dd>${Math.abs($)<.02?"Plana":`${s} m`}<small>${C(f.frontLevel)} a ${C(f.backLevel)} al norte</small></dd></div>
        </dl>
      </header>

      <nav class="view-tabs" aria-label="Vistas del proyecto">${se}</nav>

      <section class="viewer${B?"":" is-static"}" aria-label="Visor de ${b(t.name)}">
        <div class="viewer__stage">
          <div class="stage stage--plan" tabindex="0" role="group" aria-label="Plano del terreno interactivo" aria-describedby="${H.planKeys}">
            <p class="sr-only" id="${H.planKeys}">Arrastra para desplazar el plano. Con el teclado: flechas para desplazar, m\xE1s y menos para acercar o alejar, cero para restablecer la vista.</p>
            <div class="stage-ui">
              <div class="plan-north" aria-hidden="true">${za}</div>
              <div class="plan-hud" aria-hidden="true">
                <div class="plan-scale"><span class="plan-scale__bar"></span><span class="plan-scale__label">5 m</span></div>
                <p class="plan-hud__row"><span class="plan-zoom-readout">100 %</span><span class="plan-coords"></span></p>
              </div>
              <div class="tool-group tool-group--br" role="toolbar" aria-label="Zoom del plano">
                ${te("plan-zoom-out","minus","Alejar",{iconOnly:!0})}
                ${te("plan-zoom-in","plus","Acercar",{iconOnly:!0})}
                <span class="tool-sep" aria-hidden="true"></span>
                ${te("plan-house","floorPlan","Acercar a la planta baja",{short:"Casa"})}
                ${te("plan-reset","fit","Restablecer vista",{short:"Restablecer"})}
              </div>
            </div>
          </div>

          <div class="stage stage--3d is-hidden" tabindex="0" role="group" aria-label="Modelo 3D" aria-describedby="${H.keys3d}">
            <p class="sr-only" id="${H.keys3d}">Con el rat\xF3n: arrastra para girar, rueda para acercar y clic derecho para desplazar; doble clic en una pieza la muestra en planta. En pantallas t\xE1ctiles: un dedo gira, dos dedos acercan y desplazan. Con el teclado: flechas para girar e inclinar, m\xE1s y menos para acercar, cero para restablecer la c\xE1mara y Escape para quitar la selecci\xF3n. En la vista en planta las flechas desplazan y Escape vuelve a la vista 3D.</p>
            <div class="labels-layer" aria-hidden="true"></div>
            <div class="stage-ui" data-webgl>
              <div class="tool-group tool-group--tl" role="toolbar" aria-label="C\xE1mara">
                ${te("cam-top","topView","Vista superior",{short:"Superior"})}
                ${te("cam-iso","isoView","Vista isom\xE9trica",{short:"Isom\xE9trica"})}
                ${te("cam-reset","resetCamera","Restablecer c\xE1mara",{short:"Restablecer"})}
                <span class="tool-sep tool-sep--casa" aria-hidden="true"></span>
                ${te("plan-enter","floorPlan","Ver en planta",{short:"Planta"})}
                <button type="button" class="tool-btn tool-btn--walk" data-action="walk-enter" aria-label="Recorrer en primera persona" title="Entrar al modelo y recorrerlo como videojuego">
                  ${I.gamepad}<span class="tool-label-long">Recorrer 3D</span><span class="tool-label-short" aria-hidden="true">Recorrer</span>
                </button>
              </div>
              <div class="walk-bar" role="toolbar" aria-label="Recorrido en primera persona" hidden>
                <button type="button" class="tool-btn plan-bar__back" data-action="walk-exit" aria-label="Salir del recorrido" title="Salir del recorrido">${I.arrowLeft}<span>Salir</span></button>
                <span class="walk-bar__room" aria-live="polite"></span>
              </div>
              <div class="walk-crosshair" aria-hidden="true" hidden></div>
              <button type="button" class="walk-interact" data-action="walk-interact" hidden><kbd>E</kbd><span></span></button>
              <div class="walk-toast" role="status" aria-live="polite" hidden></div>
              <div class="walk-hud" hidden>
                <span><kbd>WASD</kbd> Mover</span>
                <span><kbd>E</kbd> Interactuar</span>
                <span><kbd>C</kbd> Agacharse</span>
                <span class="walk-lock-tip">Clic o arrastra \xB7 <kbd>Esc</kbd> salir</span>
              </div>
              <div class="walk-pad" role="group" aria-label="Controles de movimiento" hidden>
                <button type="button" class="walk-pad__btn walk-pad__up" data-walk-pad="forward" aria-label="Avanzar">${I.arrowUp}</button>
                <button type="button" class="walk-pad__btn walk-pad__left" data-walk-pad="turnLeft" aria-label="Girar a la izquierda">${I.arrowLeft}</button>
                <button type="button" class="walk-pad__btn walk-pad__down" data-walk-pad="back" aria-label="Retroceder">${I.arrowDown}</button>
                <button type="button" class="walk-pad__btn walk-pad__right" data-walk-pad="turnRight" aria-label="Girar a la derecha">${I.arrowRight}</button>
              </div>
              <div class="walk-touch" hidden>
                <div class="walk-stick" role="group" aria-label="Palanca para caminar: arr\xE1strala hacia donde quieras ir">
                  <span class="walk-stick__base" aria-hidden="true"><i class="walk-stick__knob"></i></span>
                </div>
                <div class="walk-keys">
                  <button type="button" class="walk-key" data-action="walk-places" aria-expanded="false" aria-controls="${t.id}-places">${I.mapPin}<span>Ir a</span></button>
                  <button type="button" class="walk-key" data-action="walk-crouch" aria-pressed="false">${I.crouch}<span>Agacharse</span></button>
                </div>
                <div class="walk-places" id="${t.id}-places" role="group" aria-label="Ir directo a un espacio" hidden>
                  ${(M.walkSpawns||[]).map((e,n)=>`<button type="button" class="walk-spawn-btn" data-walk-spawn="${b(e.id)}" aria-pressed="${n===0?"true":"false"}">${b(e.label)}</button>`).join("")}
                </div>
              </div>
              <div class="plan-bar" role="toolbar" aria-label="Vista en planta" hidden>
                <button type="button" class="tool-btn plan-bar__back" data-action="plan-exit" aria-label="Volver a la vista 3D" title="Volver a la vista 3D">${I.arrowLeft}<span>Volver a 3D</span></button>
                <div class="plan-bar__levels" role="radiogroup" aria-label="Planta mostrada">
                  <label><input type="radio" name="${E}" value="pb" checked /><span aria-hidden="true">PB</span><span class="sr-only">Planta baja</span></label>
                  ${k?`<label><input type="radio" name="${E}" value="pa" /><span aria-hidden="true">PA</span><span class="sr-only">Planta alta</span></label>`:""}
                </div>
                <p class="plan-bar__info"></p>
              </div>
              <div class="compass" aria-hidden="true">${Fa}</div>
              <div class="tool-group tool-group--br tool-group--vertical" role="toolbar" aria-label="Zoom y giro" aria-orientation="vertical">
                ${te("zoom-in","plus","Acercar",{iconOnly:!0})}
                ${te("zoom-out","minus","Alejar",{iconOnly:!0})}
                <span class="tool-sep" aria-hidden="true"></span>
                ${te("rotate-left","rotateLeft","Girar a la izquierda",{iconOnly:!0})}
                ${te("rotate-right","rotateRight","Girar a la derecha",{iconOnly:!0})}
              </div>
              <p class="stage-hint"></p>
              <div class="selection-card" hidden>
                <p class="selection-card__kicker">Pieza seleccionada</p>
                <p class="selection-card__name"></p>
                <p class="selection-card__meta"></p>
                ${te("clear-selection","close","Quitar selecci\xF3n",{iconOnly:!0})}
                <button type="button" class="selection-card__plan" data-action="plan-selection" hidden>${I.floorPlan}<span>Ver en planta</span><small></small></button>
              </div>
            </div>
            <div class="stage-fallback" data-nowebgl>
              <figure data-fallback="terreno">
                <img src="${b(t.images.staticTerrain)}" width="1600" height="1000" loading="lazy" decoding="async"
                  alt="Vista en \xE1ngulo del terreno: el predio de ${f.width} \xD7 ${f.depth} m baja de la calle hacia el norte, con siete curvas de nivel, la huella de la casa y el corte que muestra el espesor del terreno." />
              </figure>
              <div class="fallback-gallery" data-fallback="casa">
                <figure>
                  <img src="${b(t.images.staticHouse)}" width="1600" height="1000" loading="lazy" decoding="async"
                    alt="Casa Umbral completa sobre el terreno: base de concreto claro sobre apoyos, volumen superior de madera desplazado, terraza con p\xE9rgola y ventanales hacia el jard\xEDn." />
                  <figcaption>Casa completa</figcaption>
                </figure>
                <figure>
                  <img src="${b(t.images.staticExploded)}" width="1600" height="1000" loading="lazy" decoding="async"
                    alt="La casa con sus capas separadas en altura: cimentaci\xF3n, planta baja, planta alta y cubierta." />
                  <figcaption>Capas separadas</figcaption>
                </figure>
              </div>
              <p class="fallback-note" role="note">Este navegador no puede mostrar gr\xE1ficos WebGL, as\xED que el terreno y la casa se presentan como im\xE1genes fijas generadas con el mismo modelo. El plano del terreno sigue siendo interactivo.</p>
            </div>
            <div class="stage-status" data-webgl role="status">
              <div class="loader" aria-hidden="true"></div>
              <p class="stage-status__text">Cargando el modelo 3D\u2026</p>
            </div>
          </div>

          <div class="tool-group tool-group--tr viewer__expand">
            ${te("expand","expand","Ampliar visor",{iconOnly:!0})}
          </div>
          <button type="button" class="panel-fab" data-action="panel-toggle" aria-expanded="false" aria-controls="${t.id}-ajustes">${I.sliders}<span>Ajustes</span></button>
        </div>

        <div class="viewer__panel" id="${t.id}-ajustes">
          <div class="panel-grip"><strong>Ajustes</strong><button type="button" class="btn btn--tonal btn--small" data-action="panel-toggle">Listo</button></div>
          ${pe}
          ${U}
          ${he}
        </div>
      </section>

      <section class="project-renders" aria-labelledby="${t.id}-renders">
        <div class="section-head section-head--row">
          <div>
            <p class="eyebrow eyebrow--pill"><span class="eyebrow__dot" aria-hidden="true"></span>Visualizaci\xF3n fotogr\xE1fica</p>
            <h2 id="${t.id}-renders">Renders conceptuales de ${b(t.name)}</h2>
          </div>
          <span class="tag">Im\xE1genes originales generadas para el proyecto</span>
        </div>
        <div class="project-renders__grid${t.images.interior?"":" project-renders__grid--single"}">
          <figure class="render-frame">
            <img src="${b(t.images.render)}"${Ne(t.images.render)} width="${t.images.interior?"1344":"1152"}" height="${t.images.interior?"756":"864"}" loading="lazy" decoding="async"
              alt="Render fotogr\xE1fico exterior de ${b(t.name)} en ${b(t.location)}." />
            <figcaption><strong>${b(t.name)} \xB7 Vista exterior</strong><span>${b(t.location)} \xB7 ${b(t.type)}</span></figcaption>
          </figure>
          ${t.images.interior?`<figure class="render-frame">
            <img src="${b(t.images.interior)}"${Ne(t.images.interior)} width="1344" height="756" loading="lazy" decoding="async"
              alt="Render interior de la estancia y comedor de ${b(t.name)}." />
            <figcaption><strong>Estancia y comedor \xB7 Planta baja</strong><span>Relaci\xF3n directa interior-exterior con ventilaci\xF3n cruzada y luz de ma\xF1ana</span></figcaption>
          </figure>`:""}
        </div>
      </section>

      <section class="project-notes" aria-labelledby="${t.id}-notes">
        <div>
          <p class="eyebrow eyebrow--pill"><span class="eyebrow__dot" aria-hidden="true"></span>Memoria breve</p>
          <h2 id="${t.id}-notes">Concepto y programa arquitect\xF3nico</h2>
          <p>${b(t.summary)}</p>
          ${t.concept.map(e=>`<p>${b(e)}</p>`).join("")}
          <dl class="program-list">
            ${t.program?t.program.map(e=>`<div><dt>${b(e.area)}</dt><dd>${b(e.desc)}</dd></div>`).join(""):`
              <div><dt>Planta baja \xB7 ${w.groundFloor.area} m\xB2</dt><dd>Estancia, comedor, cocina, ba\xF1o de visitas y escalera.</dd></div>
              <div><dt>Planta alta \xB7 ${w.upperFloor.area} m\xB2</dt><dd>Rec\xE1mara principal, segunda rec\xE1mara, ba\xF1o y zona de estudio.</dd></div>
              <div><dt>Exterior</dt><dd>Patio de acceso al sur, terraza con p\xE9rgola y jard\xEDn al norte, franja lateral libre al oriente.</dd></div>`}
          </dl>
        </div>
        <div>
          <table class="levels-table">
            <caption class="sr-only">Niveles del proyecto</caption>
            <thead><tr><th scope="col">Nivel</th><th scope="col">Cota</th></tr></thead>
            <tbody>
              ${t.elevationTable?t.elevationTable.map(e=>`<tr><th scope="row">${b(e.label)}</th><td>${b(e.value)}</td></tr>`).join(""):`
                <tr><th scope="row">Cubierta \xB7 nivel superior</th><td>${C(o.roofTop)}</td></tr>
                <tr><th scope="row">Planta alta \xB7 piso terminado</th><td>${C(o.upperFloor)}</td></tr>
                <tr><th scope="row">Planta baja \xB7 piso terminado</th><td>${C(o.groundFloor)}</td></tr>
                <tr><th scope="row">Calle y frente del predio</th><td>${C(f.frontLevel)}</td></tr>
                <tr><th scope="row">Fondo del predio</th><td>${C(f.backLevel)}</td></tr>`}
            </tbody>
          </table>
          <p class="coords-note">Origen en la esquina suroeste del predio: X crece hacia el este y N hacia el norte. Cotas en metros, referidas al nivel de la calle.</p>
          ${t.bioclimatic?`<dl class="bio-list">${t.bioclimatic.map(e=>`<div><dt>${b(e.label)}</dt><dd>${b(e.value)}</dd></div>`).join("")}</dl>`:""}
          <ul class="material-board material-board--compact" aria-label="Materiales principales">
            ${(t.materials||[]).map(e=>`
              <li>
                <span class="material-board__swatch" style="--sw:${b(e.swatch)}" aria-hidden="true"></span>
                <div><strong>${b(e.name)}</strong><span>${b(e.role)}</span></div>
              </li>`).join("")}
          </ul>
          <p class="tag">${b(t.status)}</p>
        </div>
      </section>

      ${ie.length?`<section class="related-projects" aria-labelledby="${t.id}-related">
        <div class="section-head section-head--row">
          <div>
            <p class="eyebrow">Explorar otros modelos 3D</p>
            <h2 id="${t.id}-related">Otros proyectos interactivos</h2>
          </div>
          <a class="btn btn--ghost btn--small" href="#/proyectos">Ver cat\xE1logo completo ${I.arrowRight}</a>
        </div>
        <div class="related-grid">
          ${ie.map(e=>`
            <a class="related-card" href="${Je(e.id,"casa")}">
              <div class="related-card__img">
                <img src="${b(e.images.render||e.images.card)}"${Ne(e.images.render||e.images.card,"(max-width: 860px) 94vw, 32vw")} width="${e.images.interior?"1344":"1152"}" height="${e.images.interior?"756":"864"}" loading="lazy" decoding="async" alt="${b(e.name)}" />
              </div>
              <div class="related-card__body">
                <span>${b(e.index)} \xB7 ${b(e.location)}</span>
                <strong>${b(e.name)}</strong>
                <small>${e.builtArea} m\xB2 \xB7 Abrir modelo 3D interactivo</small>
              </div>
            </a>`).join("")}
        </div>
      </section>`:""}
    </article>
  `),g=e=>R.querySelector(e),F=g(".viewer"),Q=g(".stage--plan"),V=g(".stage--3d"),j=g(".stage-status"),N=g(".stage-status__text"),Z=g(".stage-hint"),le=g(".selection-card"),ye=g(".selection-card__plan"),ee=g(".plan-bar"),c=g(".plan-bar__info"),y=g(".walk-bar"),_=g(".walk-bar__room"),a=g(".walk-crosshair"),u=g(".walk-interact"),A=g(".walk-interact span"),T=g(".walk-toast"),X=g(".walk-hud"),ue=g(".walk-lock-tip"),ae=g(".walk-pad"),Ua=g(".walk-touch"),na=g(".walk-places"),Wa=g('[data-action="walk-places"]'),Ka=g('[data-action="walk-crouch"]'),We=g(".walk-panel-cta button"),la=g(".walk-panel-spawns"),Re=null,Se={active:!1,busy:!1,level:null},K=!1,Pe=g('[data-action="expand"]'),me=g(".range"),oa=g(".explode-out"),Ga=g(".layer-count"),Le=g(".range--sun"),Za=g(".sun-out"),Xa=g(".sun-note"),Ve=g('[data-action="sun-play"]'),we=null,Ya=g(".plan-zoom-readout"),Qa=g(".plan-scale__bar"),Ja=g(".plan-scale__label"),ra=g(".plan-coords"),ja=g(".view-tabs"),et=g(".viewer__stage"),at=g(".panel-fab"),de=!1;function Ke(e){de!==e&&(de=e,F.classList.toggle("is-touch",e),ze())}F.addEventListener("pointerdown",e=>{e.pointerType==="touch"?Ke(!0):e.pointerType==="mouse"&&!Be()&&Ke(!1)},!0),new ResizeObserver(([e])=>{F.style.setProperty("--sheet-h",`${Math.round(e.borderBoxSize?.[0]?.blockSize??e.contentRect.height)}px`)}).observe(g(".viewer__panel"));let Ae=Ia(Q,t,{obstacles:()=>[...Q.querySelectorAll(".stage-ui > *"),Pe],onZoomChange:(e,n)=>{Ya.textContent=`${Math.round(e*100)} %`;let i=Na(n,Q.clientWidth<480?72:110);Qa.style.width=`${i.px.toFixed(1)}px`,Ja.textContent=`${i.meters} m`},onPointer:e=>{if(!e){ra.textContent="";return}let n=e.x>=0&&e.x<=f.width&&e.n>=0&&e.n<=f.depth;ra.textContent=`X ${e.x.toFixed(2)} \xB7 N ${e.n.toFixed(2)}${n?` \xB7 terreno ${C(qe(f,e.n))}`:""}`}}),G=null,Ce=!1,r=null,Fe=null,fe=!1;function ia(e){B=!1,F.classList.add("is-static"),V.removeAttribute("tabindex"),V.removeAttribute("aria-describedby"),V.setAttribute("aria-label",G==="casa"?"Vistas fijas de la casa":"Vista fija del terreno"),e&&(g(".fallback-note").textContent=e),da()}function da(){for(let e of R.querySelectorAll("[data-fallback]"))e.hidden=e.dataset.fallback!==G}B||ia();function tt(){return Fe||(Fe=import("./viewer-4MW46OSE.js").then(async({createViewer:e})=>{let n=e(V,t,{labelsLayer:g(".labels-layer"),compassNeedle:g(".stage--3d .compass__needle"),reducedMotion:Me,storage:Ca(),onSelect:fa,onState:st,onSun:Ye,onPlan:nt,onWalk:lt,onContextLost:()=>{N.textContent="Recuperando el visor 3D\u2026",j.classList.remove("is-done")},onContextRestored:()=>j.classList.add("is-done")});await n.warmup(),r=n,n.setSun(we||{}),we=null,new URLSearchParams(window.location.search).has("debug")&&(window.__viewer=n),Ge(),requestAnimationFrame(()=>j.classList.add("is-done")),ua()}).catch(e=>{fe&&xe(!1),console.error("No se pudo iniciar el visor 3D:",e),ia("El visor 3D no pudo iniciarse en este navegador, as\xED que el terreno y la casa se muestran como im\xE1genes fijas del mismo modelo. El plano del terreno sigue siendo interactivo.")}),Fe)}function Ge(){if(!Ce||!(G==="terreno"||G==="casa")){r?.setActive(!1);return}if(B){if(!r){tt();return}r.setActive(!0),r.setMode(G)}}Sa(e=>r?.setReducedMotion(e)),"IntersectionObserver"in window&&new IntersectionObserver(n=>{let i=n[n.length-1];r?.setInViewport(i?i.isIntersecting:!0)},{threshold:.01}).observe(V);function Ze(e){if(fe)return;let n=document.querySelector(".site-header"),i=(n?n.getBoundingClientRect().height:0)+ja.getBoundingClientRect().height,D=et.getBoundingClientRect();if(D.top>=i-1&&D.bottom<=window.innerHeight+1)return;let oe=Math.max(0,window.scrollY+D.top-i-12);window.scrollTo({top:oe,behavior:e&&!Me()?"smooth":"auto"})}function ca(e){if(e!==G){G===null&&(F.classList.add("is-instant"),requestAnimationFrame(()=>requestAnimationFrame(()=>F.classList.remove("is-instant")))),G=e,F.dataset.tab=G;for(let i of R.querySelectorAll(".view-tabs a"))i.dataset.tab===G?i.setAttribute("aria-current","page"):i.removeAttribute("aria-current");for(let i of R.querySelectorAll(".panel"))i.classList.toggle("is-active",i.dataset.panel===G);let n=G!=="plano";if(Q.classList.toggle("is-hidden",n),V.classList.toggle("is-hidden",!n),n){let i=G==="casa"?"de la casa":"del terreno";V.setAttribute("aria-label",B?`Modelo 3D ${i}`:G==="casa"?"Vistas fijas de la casa":"Vista fija del terreno"),ze(),G!=="casa"&&(le.hidden=!0,r?.clearSelection()),da()}}Ge()}function ze(){if(!G||G==="plano")return;let e=Se.active?"planta":G;Z.textContent=de?ht[fe&&e!=="planta"?"ampliado":e]:ft[e]}let pa=0;function ua(e=4500){!de||!le.hidden||(ze(),window.clearTimeout(pa),Z.classList.remove("is-faded"),pa=window.setTimeout(()=>Z.classList.add("is-faded"),e))}function fa(e){if(Re=e,ha(),!e){le.hidden=!0;return}g(".selection-card__name").textContent=e.name,g(".selection-card__meta").textContent=`${e.level} \xB7 ${e.layer}`,le.hidden=!1,Z.classList.add("is-faded"),J(`Seleccionado: ${e.name}. ${e.level}.`)}function st(e){for(let D of R.querySelectorAll("input[data-overlay]"))D.checked=!!e.overlays[D.dataset.overlay];for(let D of R.querySelectorAll("input[data-layer]"))D.checked=!!e.layers[D.dataset.layer];for(let D of R.querySelectorAll("input[data-lamps]"))D.checked=e.lampsOn!==!1;for(let D of R.querySelectorAll(`input[name="${m}"]`))D.checked=D.value===e.floor;let n=Object.values(e.layers).filter(Boolean).length;Ga.textContent=`${n} de ${M.layers.length}`;let i=Math.round(e.explode*100);Number(me.value)!==i&&(me.value=String(i)),me.style.setProperty("--val",`${i}%`),oa.textContent=`${i} %`,me.setAttribute("aria-valuetext",i===0?"0 %, casa ensamblada":`${i} %, capas separadas`)}function ha(){let e=Re?.planLevel;ye.hidden=!e||Se.active,e&&(ye.querySelector("small").textContent=e==="pa"?"\xB7 planta alta":"\xB7 planta baja")}function nt(e){let n=Se;Se=e,F.classList.toggle("is-plan3d",e.active),ee.hidden=!e.active;for(let i of R.querySelectorAll(`input[name="${E}"]`))e.level&&(i.checked=i.value===e.level),i.disabled=e.busy;if(c.textContent=e.active?`${e.name} \xB7 corte a ${e.cutHeight.toFixed(2)} m \xB7 NPT ${C(e.floor)} \xB7 ${e.area} m\xB2`:"",me.disabled=e.active||K,ha(),G==="casa"&&(ze(),e.active&&!n.active&&le.hidden&&(Z.classList.remove("is-faded"),window.setTimeout(()=>Z.classList.add("is-faded"),4500))),e.active&&!e.busy&&(!n.active||n.busy||n.level!==e.level)){let i=e.rooms?.length?` Espacios: ${e.rooms.join("; ")}.`:"";J(`Vista en planta: ${e.name}, cortada a ${e.cutHeight.toFixed(2)} m sobre el piso.${i} Arrastra o usa las flechas para desplazar; Escape vuelve a la vista 3D.`)}else!e.active&&n.active&&J("Vista 3D de la casa.")}function lt(e){let n=K;if(K=!!e.active,F.classList.toggle("is-walk",K),F.classList.toggle("is-walk-locked",K&&!!e.locked),y.hidden=!K,X.hidden=!K,ae.hidden=!K,a.hidden=!(K&&(e.locked||de)),Ua.hidden=!K,K||(De(!1),ga()),Ka.setAttribute("aria-pressed",String(!!e.crouch)),u){let i=K&&!!e.interact;u.hidden=!i,i&&(A.textContent=e.interact.verb)}if(T){let i=K&&!!e.toast;T.hidden=!i,i&&(T.textContent=e.toast)}if(la&&(la.hidden=!K),me.disabled=K||Se.active,We&&(We.innerHTML=K?`${I.arrowLeft} Salir del recorrido`:`${I.gamepad} Recorrer por dentro (1\xAA persona)`,We.dataset.action=K?"walk-exit":"walk-enter"),K){e.roomText&&(_.textContent=e.roomText),ue.innerHTML=e.locked?"Rat\xF3n activo \xB7 <kbd>Esc</kbd> para liberar":"Clic o arrastra para mirar \xB7 <kbd>Esc</kbd> salir";for(let i of R.querySelectorAll("[data-walk-spawn]"))i.setAttribute("aria-pressed",String(i.dataset.walkSpawn===e.spawnId));if(!n){Z.classList.add("is-faded");let i=de?"Usa la palanca para caminar y desliza el dedo para mirar.":"Usa W, A, S y D o las flechas para caminar y el rat\xF3n para mirar.";J(`Recorrido en primera persona iniciado en ${e.room||"el acceso"}. ${i}`)}}else n&&(J("Regresaste a la vista 3D orbital."),xa&&xe(!1))}let ot={forward:{forward:1},back:{forward:-1},turnLeft:{turn:1},turnRight:{turn:-1}},ma=()=>r?.setWalkVirtual({forward:0,right:0,turn:0});ae.addEventListener("pointerdown",e=>{let n=e.target.closest("[data-walk-pad]");n&&(e.preventDefault(),n.setPointerCapture?.(e.pointerId),r?.setWalkVirtual({forward:0,right:0,turn:0,...ot[n.dataset.walkPad]||{}}))}),ae.addEventListener("pointerup",ma),ae.addEventListener("pointercancel",ma);let ge=g(".walk-stick"),$a=g(".walk-stick__knob"),Ee=null;function ba(e){let n=ge.getBoundingClientRect(),i=46,D=e.clientX-(n.left+n.width/2),oe=e.clientY-(n.top+n.height/2),ce=Math.hypot(D,oe),_a=ce>i*1.5;ce>i&&(D*=i/ce,oe*=i/ce),$a.style.transform=`translate(${D.toFixed(1)}px, ${oe.toFixed(1)}px)`;let La=Math.min(ce/i,1)<.16?0:1/i;ge.classList.toggle("is-run",_a),r?.setWalkVirtual({forward:-oe*La,right:D*La,turn:0,run:_a})}function ga(){Ee=null,$a.style.transform="",ge.classList.remove("is-on","is-run"),r?.setWalkVirtual({forward:0,right:0,turn:0,run:!1})}ge.addEventListener("pointerdown",e=>{Ee===null&&(e.preventDefault(),Ee=e.pointerId,ge.setPointerCapture?.(e.pointerId),ge.classList.add("is-on"),De(!1),ba(e))}),ge.addEventListener("pointermove",e=>{e.pointerId===Ee&&ba(e)});for(let e of["pointerup","pointercancel","lostpointercapture"])ge.addEventListener(e,n=>{n.pointerId===Ee&&ga()});V.addEventListener("contextmenu",e=>{(K||de)&&e.preventDefault()});function De(e){na.hidden=!e,Wa.setAttribute("aria-expanded",String(e))}let Xe=0;function va(e=0){window.clearTimeout(Xe),!(!Ce||G!=="casa"||!B)&&(r?.enterWalk()?(V.focus({preventScroll:!0}),de&&r.walkNotify("Palanca: caminar \xB7 Desliza: mirar",4200)):e<80&&(Xe=window.setTimeout(()=>va(e+1),150)))}function rt(e){let n=Te(L,e),i=D=>`${Math.min(Math.max((D-$e.start)/($e.end-$e.start)*100,0),100).toFixed(1)}%`;return`linear-gradient(to right, #3a4a6b ${i(n.sunrise-40)}, #f2b487 ${i(n.sunrise+8)}, #d8e8fc ${i(n.sunrise+80)}, #eaf3ff ${i(n.noon)}, #d8e8fc ${i(n.sunset-80)}, #f2b487 ${i(n.sunset-8)}, #3a4a6b ${i(n.sunset+40)})`}let ka=null,ya=null;function Ye(e){let n=Te(L,e.season),i=be(e.minutes),D=ea(e.elevation,e.minutes,n.noon);Za.textContent=`${i} \xB7 ${D}`;let oe=String(Math.round(e.minutes/$e.step)*$e.step);if(Le.value!==oe&&(Le.value=oe),Le.setAttribute("aria-valuetext",`${i}, ${D}`),ka!==e.season){ka=e.season;for(let ce of R.querySelectorAll(`input[name="${P}"]`))ce.checked=ce.value===e.season;Le.style.setProperty("--sky",rt(e.season)),Xa.textContent=`${Oe(e.season).long}: sale a las ${be(n.sunrise)} y se pone a las ${be(n.sunset)} (hora del centro de M\xE9xico)`}if(ya!==e.playing){ya=e.playing;let ce=e.playing?"Pausar el recorrido del sol":"Reproducir el recorrido del sol";Ve.innerHTML=e.playing?I.pause:I.play,Ve.setAttribute("aria-pressed",String(e.playing)),Ve.setAttribute("aria-label",ce),Ve.title=ce}}function wa(e){if(r){r.sun.playing&&r.playSun(!1),r.setSun(e);return}we={...we||ne,...e};let n=Ie(L,we.season,we.minutes).elevation;Ye({...we,elevation:n,playing:!1})}Ye({...ne,elevation:Ie(L,ne.season,ne.minutes).elevation,playing:!1}),Le.addEventListener("input",()=>wa({minutes:Number(Le.value)}));let xa=!1,Qe=!1;function He(e){e&&(F.classList.add("is-panel-anim"),F.offsetWidth),F.classList.toggle("is-panel-open",e),at.setAttribute("aria-expanded",String(e))}function xe(e,{auto:n=!1}={}){if(fe===e)return;fe=e,xa=e&&n,He(!1),F.classList.remove("is-panel-anim"),F.classList.toggle("is-expanded",e),document.body.classList.toggle("is-locked",e),e&&de&&F.requestFullscreen?F.requestFullscreen({navigationUI:"hide"}).then(()=>{Qe=!0,fe||document.exitFullscreen?.().catch(()=>{})}).catch(()=>{}):!e&&document.fullscreenElement===F&&document.exitFullscreen().catch(()=>{}),e?ua():(ze(),Ce&&requestAnimationFrame(()=>Ze(!1)));let i=e?"Salir de la vista ampliada":"Ampliar visor";Pe.innerHTML=e?I.collapse:I.expand,Pe.setAttribute("aria-label",i),Pe.title=i,J(e?de?"Visor en pantalla completa.":"Visor ampliado. Pulsa Escape para salir.":"Visor en tama\xF1o normal.")}return document.addEventListener("fullscreenchange",()=>{document.fullscreenElement===F||!Qe||(Qe=!1,fe&&(K&&r?.exitWalk(),xe(!1)))}),document.addEventListener("keydown",e=>{if(!(e.key!=="Escape"||!R.isConnected)){if(K&&!r?.walk.locked){r?.exitWalk(),V.focus({preventScroll:!0});return}fe&&(xe(!1),Pe.focus())}}),R.addEventListener("click",e=>{let n=e.target.closest("[data-walk-spawn]");if(n&&R.contains(n)){r?.walkTeleport(n.dataset.walkSpawn),De(!1),V.focus({preventScroll:!0});return}let i=e.target.closest("[data-action]");if(!(!i||!R.contains(i)))switch(i.dataset.action){case"plan-zoom-in":Ae.zoomBy(1.5);break;case"plan-zoom-out":Ae.zoomBy(1/1.5);break;case"plan-reset":Ae.reset(),J("Vista del plano restablecida.");break;case"plan-house":Ae.focusHouse(),J("Planta baja de la casa: muros cortados a 1.20 m, puertas, muebles y espacios.");break;case"cam-top":r?.cameraPreset("top");break;case"plan-enter":{if(!r)break;let D=r.state.floor==="pa"?"pa":"pb";r.enterPlan(D)&&V.focus({preventScroll:!0});break}case"plan-selection":r&&Re?.planLevel&&r.enterPlan(Re.planLevel)&&V.focus({preventScroll:!0});break;case"plan-exit":r?.exitPlan(),V.focus({preventScroll:!0});break;case"walk-enter":de&&xe(!0,{auto:!fe}),He(!1),va();break;case"walk-places":De(na.hidden);break;case"walk-crouch":r?.walkCrouch();break;case"panel-toggle":He(!F.classList.contains("is-panel-open"));break;case"walk-exit":r?.exitWalk(),V.focus({preventScroll:!0});break;case"walk-interact":r?.walkInteract(),V.focus({preventScroll:!0});break;case"cam-iso":r?.cameraPreset("iso");break;case"cam-reset":r?.cameraPreset("default"),J("C\xE1mara restablecida.");break;case"zoom-in":r?.zoom(.72);break;case"zoom-out":r?.zoom(1/.72);break;case"rotate-left":r?.rotate(-30);break;case"rotate-right":r?.rotate(30);break;case"clear-selection":r?.clearSelection(),V.focus({preventScroll:!0});break;case"show-all-layers":r?.showAllLayers(),J("Todas las capas est\xE1n visibles.");break;case"reset-model":r?.resetModel(),J("Modelo restablecido: casa ensamblada, todas las capas visibles y encuadre inicial.");break;case"expand":xe(!fe);break;case"sun-play":{if(!r)break;let D=!r.sun.playing;r.playSun(D),J(D?Me()?"Recorrido del sol en marcha, de hora en hora.":"Recorrido del sol en marcha.":"Recorrido del sol en pausa.");break}case"sheet":{let D=R.querySelector(`#${i.getAttribute("aria-controls")}`),oe=i.getAttribute("aria-expanded")!=="true";i.setAttribute("aria-expanded",String(oe)),D.dataset.collapsed=String(!oe);break}}}),R.addEventListener("change",e=>{let n=e.target;if(n.matches("input[data-plan-layer]"))Ae.setLayer(n.dataset.planLayer,n.checked);else if(n.matches("input[data-overlay]"))r?.setOverlay(n.dataset.overlay,n.checked);else if(n.matches("input[data-layer]"))r?.setLayer(n.dataset.layer,n.checked);else if(n.matches("input[data-lamps]"))r?.setLamps(n.checked),J(n.checked?"L\xE1mparas interiores encendidas.":"L\xE1mparas interiores apagadas.");else if(n.matches(`input[name="${m}"]`))r?.setFloor(n.value);else if(n.matches(`input[name="${E}"]`))r?.setPlanLevel(n.value);else if(n.matches(`input[name="${P}"]`)){wa({season:n.value});let i=Te(L,n.value);J(`${Oe(n.value).long}: el sol sale a las ${be(i.sunrise)} y se pone a las ${be(i.sunset)}.`)}}),me.addEventListener("input",()=>{let e=Number(me.value);me.style.setProperty("--val",`${e}%`),oa.textContent=`${e} %`,r?.setExplode(e/100)}),V.addEventListener("keydown",e=>{if(!r||r.walk.active||e.target!==V||e.altKey||e.ctrlKey||e.metaKey)return;let n=!0;if(r.plan.active){switch(e.key){case"ArrowLeft":r.pan(-.12,0);break;case"ArrowRight":r.pan(.12,0);break;case"ArrowUp":r.pan(0,.12);break;case"ArrowDown":r.pan(0,-.12);break;case"+":case"=":r.zoom(.8);break;case"-":case"_":r.zoom(1.25);break;case"0":case"Home":r.fitPlan();break;case"Escape":r.hasSelection()?r.clearSelection():r.exitPlan(),e.stopPropagation();break;default:n=!1}n&&e.preventDefault();return}switch(e.key){case"ArrowLeft":r.rotate(-15);break;case"ArrowRight":r.rotate(15);break;case"ArrowUp":r.tilt(8);break;case"ArrowDown":r.tilt(-8);break;case"+":case"=":r.zoom(.8);break;case"-":case"_":r.zoom(1.25);break;case"0":case"Home":r.cameraPreset("default");break;case"Escape":r.hasSelection()?(r.clearSelection(),e.stopPropagation()):n=!1;break;default:n=!1}n&&e.preventDefault()}),V.addEventListener("pointerdown",()=>window.setTimeout(()=>Z.classList.add("is-faded"),1800),{once:!0}),Be()&&Ke(!0),Pa.addEventListener?.("change",()=>He(!1)),{node:R,enter(e){Ce=!0,ca(e.tab),e.tab!=="plano"&&requestAnimationFrame(()=>Ze(!1))},update(e){let n=e.tab!==G;ca(e.tab),n&&(Ze(!0),J(`Vista: ${je.find(i=>i.id===e.tab)?.name??""}.`))},leave(){Ce=!1,window.clearTimeout(Xe),xe(!1),Ge(),r&&Be()&&(fa(null),r.dispose(),r=null,Fe=null,j.classList.remove("is-done"))}}}export{Pt as createProjectView};
