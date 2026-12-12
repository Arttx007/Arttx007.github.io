import{Ot as e,_t as t,bt as n,g as r,gt as i,h as a,i as o,l as s,n as c,r as l,rt as u,s as d,st as f,t as p,v as m,w as h,wt as g}from"./build-PzXgR1Gj.js";import{n as _,t as v}from"./index-D4KUjP0T.js";var y={bodyWidth:1,bodyDepth:1,bodyHeight:3,wickRadius:.12,upperWickHeight:1.2,lowerWickHeight:1,color:`#19f5b0`,particleCount:6e3};function b(e,t){return e+Math.random()*(t-e)}function x(e,t,n,r){let i=2*t,a=2*n,o=e*2*(i+a);o<a?(r[0]=t,r[1]=-n+o):(o-=a,o<i?(r[0]=t-o,r[1]=n):(o-=i,o<a?(r[0]=-t,r[1]=n-o):(o-=a,r[0]=-t+o,r[1]=-n)))}var S=`
  uniform float uTime;
  uniform float uProgress;
  uniform float uSizeScale;
  uniform float uPixelRatio;
  uniform float uFlowSpeed;
  uniform float uWobbleAmp;
  uniform float uWobbleSpeed;
  uniform float uHalfH;   // body half height (y)
  uniform float uYBottom; // bottom of lower wick
  uniform float uYTop;    // top of upper wick
  uniform float uBand;    // blend band around the body/wick joins

  attribute vec3 aOrigin; // scattered start point for the fly-in
  attribute vec2 aRect;   // baked point on the body rectangle perimeter (x,z)
  attribute vec2 aCirc;   // baked point on the wick circle (x,z)
  attribute float aPhase; // starting height phase [0,1)
  attribute float aSize;
  attribute vec3 aSeed;   // .x speed var, .y color mix, .z scatter/wobble jitter

  varying float vMix;
  varying float vSeam;

  void main() {
    float p = smoothstep(0.0, 1.0, uProgress);

    // Rising height, looped and scattered per particle.
    float spd = mix(0.6, 1.4, aSeed.x * 0.5 + 0.5);
    float u = fract(aPhase + uTime * uFlowSpeed * spd);
    float y = mix(uYBottom, uYTop, u);

    // Rectangle outline in the body, circle in the wicks, blended at the joins.
    float inBox = smoothstep(-uHalfH - uBand, -uHalfH + uBand, y)
                * (1.0 - smoothstep(uHalfH - uBand, uHalfH + uBand, y));
    vec2 xz = mix(aCirc, aRect, inBox);
    xz *= 1.0 + aSeed.z * 0.04; // slight scatter so it's a shell, not a wire

    vec3 flowPos = vec3(xz.x, y, xz.y);

    // Tiny lateral wobble for life.
    float ph = aSeed.z * 6.2831853;
    flowPos.x += sin(uTime * uWobbleSpeed + ph) * uWobbleAmp;
    flowPos.z += cos(uTime * uWobbleSpeed * 1.1 + ph) * uWobbleAmp;

    vec3 pos = mix(aOrigin, flowPos, p);

    vMix = aSeed.y * 0.5 + 0.5;
    // Fade particles in/out at the top & bottom of the loop so the wrap is hidden
    // (only once formed — the assemble keeps them all visible).
    float seam = smoothstep(0.0, 0.06, u) * (1.0 - smoothstep(0.94, 1.0, u));
    vSeam = mix(1.0, seam, p);

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = aSize * uSizeScale * uPixelRatio / max(0.0001, -mvPosition.z);
  }
`,C=`
  uniform vec3 uColor;
  uniform float uOpacity;

  varying float vMix;
  varying float vSeam;

  void main() {
    if (uOpacity < 0.01) discard;
    float d = length(gl_PointCoord - 0.5);
    float a = 1.0 - smoothstep(0.4, 0.5, d);
    float alpha = a * uOpacity * vSeam;
    if (alpha <= 0.0) discard;
    // Subtle per-particle brightness variation so the cloud doesn't read flat.
    vec3 col = uColor * mix(0.7, 1.15, vMix);
    gl_FragColor = vec4(col, alpha);
  }
`;function w(i,o={}){let s={...y,...o},c=o.offset??new e,l=s.bodyWidth/2,u=s.bodyDepth/2,d=s.bodyHeight/2,p=-(d+s.lowerWickHeight),h=d+s.upperWickHeight,g=h-p,_=s.particleCount,v=new Float32Array(_*3),w=new Float32Array(_*2),T=new Float32Array(_*2),E=new Float32Array(_),D=new Float32Array(_),O=new Float32Array(_*3),k=Math.max(s.bodyWidth,g),A=[0,0];for(let e=0;e<_;e++){x(Math.random(),l,u,A),w[e*2+0]=A[0],w[e*2+1]=A[1],v[e*3+0]=A[0]*b(.85,1.1),v[e*3+1]=b(p,h)-b(g*.24,g*.56),v[e*3+2]=A[1]*b(.85,1.1);let t=Math.hypot(A[0],A[1])||1;T[e*2+0]=A[0]/t*s.wickRadius,T[e*2+1]=A[1]/t*s.wickRadius,E[e]=Math.random(),D[e]=b(.6,1.6),O[e*3+0]=Math.random()*2-1,O[e*3+1]=Math.random(),O[e*3+2]=Math.random()*2-1}let j=new r;j.setAttribute(`position`,new a(new Float32Array(_*3),3)),j.setAttribute(`aOrigin`,new a(v,3)),j.setAttribute(`aRect`,new a(w,2)),j.setAttribute(`aCirc`,new a(T,2)),j.setAttribute(`aPhase`,new a(E,1)),j.setAttribute(`aSize`,new a(D,1)),j.setAttribute(`aSeed`,new a(O,3)),j.boundingSphere=new n(new e,Math.max(k,g)*1.2);let M={uTime:{value:0},uProgress:{value:0},uSizeScale:{value:10},uPixelRatio:{value:Math.min(window.devicePixelRatio,2)},uFlowSpeed:{value:.12},uWobbleAmp:{value:.02},uWobbleSpeed:{value:1.2},uColor:{value:new m(s.color)},uOpacity:{value:0},uHalfH:{value:d},uYBottom:{value:p},uYTop:{value:h},uBand:{value:.12}},N=new t({vertexShader:S,fragmentShader:C,uniforms:M,transparent:!0,depthWrite:!1,blending:2}),P=new f(j,N);return P.frustumCulled=!1,P.position.copy(c),i.add(P),{object:P,setProgress:e=>{M.uProgress.value=e},setOpacity:e=>{M.uOpacity.value=e},setColor:e=>{M.uColor.value.set(e)},setSizeScale:e=>{M.uSizeScale.value=e},setFlowSpeed:e=>{M.uFlowSpeed.value=e},setWobble:(e,t)=>{M.uWobbleAmp.value=e,M.uWobbleSpeed.value=t},tick:e=>{M.uTime.value+=e},dispose:()=>{i.remove(P),j.dispose(),N.dispose()}}}_.registerPlugin(v);var T=`#19f5b0`,E=[{x:-3.2,z:.4,centerY:-.9,bodyWidth:.5,bodyDepth:.5,bodyHeight:2.6,wickRadius:.075,upperWickHeight:.7,lowerWickHeight:.9,color:T},{x:-2,z:-.9,centerY:-.5,bodyWidth:.5,bodyDepth:.5,bodyHeight:2,wickRadius:.075,upperWickHeight:.9,lowerWickHeight:.6,color:T},{x:-.8,z:-1.7,centerY:0,bodyWidth:.5,bodyDepth:.5,bodyHeight:1.4,wickRadius:.12,upperWickHeight:.6,lowerWickHeight:1.2,color:T},{x:.4,z:-1.7,centerY:.5,bodyWidth:.5,bodyDepth:.5,bodyHeight:2.8,wickRadius:.12,upperWickHeight:.5,lowerWickHeight:.7,color:T},{x:1.4,z:-.9,centerY:.9,bodyWidth:.5,bodyDepth:.5,bodyHeight:1.1,wickRadius:.12,upperWickHeight:1.1,lowerWickHeight:.5,color:T},{x:2.2,z:.4,centerY:1.3,bodyWidth:.5,bodyDepth:.5,bodyHeight:2.2,wickRadius:.12,upperWickHeight:.8,lowerWickHeight:.4,color:T}];function D(t){let n=new s({canvas:t,alpha:!0,antialias:!0,powerPreference:`high-performance`});n.setPixelRatio(Math.min(window.devicePixelRatio,2));let{width:r,height:a}=t.getBoundingClientRect(),f=Math.max(1,r),m=Math.max(1,a);n.setSize(f,m,!1);let v=new i,y=new u(35,f/m,.1,100);y.position.set(.8,-4.5,12.5),y.lookAt(0,.5,0);let b=new c(n,{frameBufferType:h});b.addPass(new o(v,y));let x=new p({intensity:1.2,luminanceThreshold:.15,luminanceSmoothing:.3,mipmapBlur:!0,radius:.7}),S=new d({offset:.325,darkness:.9});b.addPass(new l(y,x,S)),b.setSize(f,m);let C={sizeScale:10,flowSpeed:.12,wobbleAmp:.02,wobbleSpeed:1.2,particleCount:1800},T=E.map(e=>({...e})),D=[],O=t=>{let n=T[t],r=w(v,{bodyWidth:n.bodyWidth,bodyDepth:n.bodyDepth,bodyHeight:n.bodyHeight,wickRadius:n.wickRadius,upperWickHeight:n.upperWickHeight,lowerWickHeight:n.lowerWickHeight,color:n.color,particleCount:C.particleCount,offset:new e(n.x,n.centerY,n.z)});return r.setSizeScale(C.sizeScale),r.setFlowSpeed(C.flowSpeed),r.setWobble(C.wobbleAmp,C.wobbleSpeed),r};for(let e=0;e<T.length;e++)D[e]=O(e);let k=Math.PI*.55,A=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,j=_.timeline({scrollTrigger:{trigger:t,start:`top+=50% bottom`,endTrigger:t.closest(`section`)??t,end:`bottom bottom-=10%`,id:`candles-assemble`,scrub:.5}});T.forEach((e,t)=>{let n={p:0,o:0},r=t*.25;j.to(n,{p:1,duration:1,ease:`power1.out`,onUpdate:()=>D[t].setProgress(n.p)},r),j.to(n,{o:1,duration:1,ease:`power1.in`,onUpdate:()=>D[t].setOpacity(n.o)},r)});let M=new g,N=()=>{M.update();let e=M.getDelta(),t=M.getElapsed();for(let n=0;n<D.length;n++){let r=D[n];if(!A){let e=T[n],i=e.centerY+Math.sin(t*1.6-n*k)*.12;r.object.position.set(e.x,i,e.z)}r.tick(e)}b.render(e)},P=!1,F=()=>{P||(P=!0,n.setAnimationLoop(N))},I=()=>{P=!1,n.setAnimationLoop(null)},L=!1,R,z=new IntersectionObserver(([e])=>{L=e.isIntersecting,L?F():I()});z.observe(t);let B=new ResizeObserver(e=>{for(let t of e)f=Math.max(1,Math.floor(t.contentRect.width)),m=Math.max(1,Math.floor(t.contentRect.height)),n.setSize(f,m,!1),b.setSize(f,m),y.aspect=f/m,y.updateProjectionMatrix()});return B.observe(t),()=>{var e;(e=j.scrollTrigger)==null||e.kill(),j.kill(),z.disconnect(),B.disconnect(),clearTimeout(R),I(),b.dispose();for(let e of D)e.dispose();n.dispose()}}export{D as attachCandleScene};