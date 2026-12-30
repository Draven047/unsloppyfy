/* The film: one WebGL scene. 24 bendable posters move between four formations as `p` (scroll, in screens) advances.
   1 ribbon   a train running along a curve that loops through the headline and past the lens
   2 stacks   two leaning stacks; a chosen client's posters fly out to the middle
   3 panorama the inside of a drum
   4 tunnel   rings flown through, towards green light */
import * as T from "../assets/vendor/three.module.min.js";
import {ORDER,ownerOf,pad} from "./data.js";

const clamp=(a,b,v)=>v<a?a:v>b?b:v,mix=(a,b,t)=>a+(b-a)*t,
  ss=(a,b,v)=>{const t=clamp(0,1,(v-a)/(b-a));return t*t*(3-2*t)},
  io=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
export const BEATS={ribbon:[0,3.15],toStacks:[2.9,3.95],stacks:[3.9,5.35],toDrum:[5.3,6.2],drum:[6.1,7.2],toTunnel:[7.15,8.15],read:[8,9.7],fly:[7.6,10.4],light:[9.4,10.4],end:10.45};

export async function film(canvas,{small}){
  const r=new T.WebGLRenderer({canvas,antialias:true,powerPreference:"high-performance"});
  r.autoClear=true;r.outputColorSpace=T.LinearSRGBColorSpace;              /* textures are shown exactly as authored */
  const sc=new T.Scene(),cam=new T.PerspectiveCamera(30,1,.05,120);cam.position.z=12;
  const N=24,SX=20,CW=2,CH=1.25,S={p:0,head:0,intro:0,vel:0,mx:0,my:0,t:0,pick:null,show:0};
  const loader=new T.TextureLoader();
  const tex=await Promise.all(ORDER.map(c=>loader.loadAsync(`assets/c/${pad(c)}.webp`)));
  tex.forEach(t=>{t.colorSpace=T.NoColorSpace;t.anisotropy=Math.min(8,r.capabilities.getMaxAnisotropy())});

  /* ---- backdrop ---- */
  const bgU={uDark:{value:0},uLight:{value:0},uC:{value:new T.Vector2(.5,.5)},uRes:{value:new T.Vector2(1,1)},uDot:{value:1}};
  const bg=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms:bgU,depthTest:false,depthWrite:false,
    vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,1.,1.);}`,
    fragmentShader:`varying vec2 v;uniform float uDark,uLight,uDot;uniform vec2 uC,uRes;
      float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
      void main(){vec2 px=v*uRes;vec3 c=vec3(.914,.910,.894);
        vec2 g=mod(px,26.)-13.;c-=.055*uDot*(1.-smoothstep(.6,1.5,length(g)));
        c=mix(c,vec3(.034,.052,.045),uDark);
        float a=uRes.x/uRes.y,d=length((v-uC)*vec2(a,1.));
        vec3 far=mix(vec3(.020,.262,.184),vec3(.060,.500,.355),smoothstep(0.,1.,v.y));
        vec3 em=mix(vec3(.180,.720,.530),far,smoothstep(0.,mix(.34,.95,uLight),d));
        float R=mix(.02,2.6,uLight*uLight);float m=(1.-smoothstep(R*.35,R+.16,d))*uDark;
        c=mix(c,em,m);c+=(h(px+fract(uDark*7.))-.5)*.014;gl_FragColor=vec4(c,1.);}`}));
  bg.frustumCulled=false;bg.renderOrder=-10;sc.add(bg);

  /* ---- posters ---- */
  const VS=`varying vec2 vUv;varying vec3 vP;void main(){vUv=uv;vP=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`;
  const FS=`varying vec2 vUv;varying vec3 vP;uniform sampler2D t;uniform float uTint,uDim,uV,uA,uDim2,uW;uniform vec2 uS;uniform vec3 uTo;
    float box(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
    void main(){vec2 u=vUv;if(!gl_FrontFacing)u.x=1.-u.x;
      float d=box((vUv-.5)*vec2(1.6,1.),vec2(.8,.5),.036),a=1.-smoothstep(-fwidth(d),0.,d);if(a*uA<.02)discard;
      vec3 c=vec3(texture2D(t,u+vec2(uV,0.)).r,texture2D(t,u).g,texture2D(t,u-vec2(uV,0.)).b);
      vec3 n=normalize(cross(dFdx(vP),dFdy(vP)));if(n.z<0.)n=-n;float l=dot(n,normalize(vec3(-.3,.5,.85)));
      c*=mix(.80,1.03,smoothstep(.05,.92,l));c+=pow(max(l,0.),26.)*.05;
      c=mix(c,uTo,clamp(uTint+uDim*(1.-smoothstep(uS.x,uS.y,gl_FragCoord.x/uW))+uDim2*smoothstep(.75,.83,gl_FragCoord.x/uW),0.,1.));gl_FragColor=vec4(c,a*uA);}`;
  const cards=ORDER.map((cov,i)=>{const g=new T.BufferGeometry(),n=(SX+1)*2,uv=new Float32Array(n*2),ix=[];
    for(let j=0;j<=SX;j++){uv.set([j/SX,1,j/SX,0],j*4);if(j<SX){const a=j*2;ix.push(a,a+1,a+2,a+1,a+3,a+2)}}
    g.setAttribute("position",new T.BufferAttribute(new Float32Array(n*3),3).setUsage(T.DynamicDrawUsage));g.setAttribute("uv",new T.BufferAttribute(uv,2));g.setIndex(ix);
    const m=new T.ShaderMaterial({vertexShader:VS,fragmentShader:FS,side:T.DoubleSide,alphaToCoverage:true,
      uniforms:{t:{value:tex[i]},uTint:{value:0},uDim:{value:0},uDim2:{value:0},uV:{value:0},uA:{value:1},uW:{value:1},uS:{value:new T.Vector2(small?1.1:.24,small?1.2:.44)},uTo:{value:new T.Vector3(.914,.910,.894)}}});
    const a=new T.Mesh(g,m);a.frustumCulled=false;sc.add(a);return{i,cov,own:ownerOf(cov),a,u:m.uniforms,out:0,slot:0,n:1}});

  /* ---- soft contact shadows under the stacks ---- */
  const shade=()=>{const m=new T.Mesh(new T.PlaneGeometry(1,1),new T.ShaderMaterial({transparent:true,depthWrite:false,depthTest:false,uniforms:{o:{value:0}},
    vertexShader:`varying vec2 v;void main(){v=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 v;uniform float o;void main(){float d=length(v)*2.;gl_FragColor=vec4(.09,.11,.10,o*.22*pow(max(0.,1.-d),1.7));}`}));m.renderOrder=-5;sc.add(m);return m};
  const shL=shade(),shR=shade();

  /* ---- headline lines: drawn to a texture, blurred along their direction of travel ---- */
  const lines=[];
  function line(parts,o){const c=document.createElement("canvas"),px=o.px||300,x=c.getContext("2d"),f=q=>`${q?"italic ":""}${o.w||400} ${px}px ${o.font}`;
    const ls=`${(o.ls??-.035)*px}px`;let w=0;parts.forEach(q=>{x.font=f(q[1]);if("letterSpacing"in x)x.letterSpacing=ls;q[2]=x.measureText(q[0]).width;w+=q[2]});
    const pad=px*(o.pad??2.2);c.width=Math.min(4096,Math.ceil(w+pad*2));c.height=Math.ceil(px*1.36);const k=c.width/(w+pad*2);
    x.scale(k,1);x.textBaseline="alphabetic";x.fillStyle="#fff";let X=pad;parts.forEach(q=>{x.font=f(q[1]);if("letterSpacing"in x)x.letterSpacing=ls;x.fillText(q[0],X,px*.98);X+=q[2]});
    const t=new T.CanvasTexture(c);t.colorSpace=T.NoColorSpace;t.anisotropy=8;
    const m=new T.Mesh(new T.PlaneGeometry(1,1),new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:{value:t},b:{value:0},o:{value:1},k:{value:new T.Vector3(...o.col)}},
      vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader:`varying vec2 v;uniform sampler2D t;uniform float b,o;uniform vec3 k;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
        void main(){float a=0.,j=(h(gl_FragCoord.xy)-.5)/17.;for(int i=0;i<18;i++){float f=(float(i)/17.-.5)+j;a+=texture2D(t,vec2(v.x+f*b,v.y)).a;}a/=18.;if(a*o<.003)discard;gl_FragColor=vec4(k,a*o);}`}));
    m.renderOrder=5;m.frustumCulled=false;sc.add(m);const L={m,u:m.material.uniforms,w:(w+pad*2)/px,tw:w/px,h:1.36,px:null,x:0,y:0,z:0,s:1,set};lines.push(L);
    function set(X,Y,Z,s,op,dt){const v=L.px===null?0:(X-L.px)/Math.max(dt,.004);L.px=X;L.sm=mix(L.sm||0,Math.abs(v),.55);m.visible=op>.003;if(!m.visible){L.sm=0}
      m.position.set(X,Y,Z);m.scale.set(L.w*s,L.h*s,1);L.u.o.value=op;L.u.b.value=clamp(0,.62,L.sm*.036/(L.w*s)*2.1)}
    return L}
  await Promise.all(['400 100px "Instrument Serif"','italic 400 100px "Instrument Serif"','500 40px "Inter Tight"'].map(f=>document.fonts.load(f,"Aa"))).catch(()=>{});
  const SERIF='"Instrument Serif"',INK=[.063,.075,.067],GRN=[.043,.42,.298];
  const A=(small?[[["Doctors, taxis,",0]],[["temples. One",0]],[["web designer.",1]]]:[[["Doctors, taxis, temples.",0]],[["One ",0],["web designer.",1]]]).map(q=>line(q,{font:SERIF,col:INK}));
  const C=(small?[[["You run",0]],[["the business.",0]],[["I build",1]],[["the website.",1]]]:[[["You run the business.",0]],[["I build the website.",1]]]).map(q=>line(q,{font:SERIF,col:INK}));
  const SUB=[[["Design and code by Sandeep.",0]],[["WordPress, PHP, React and Next.js.",0]]].map(q=>line(q,{font:'"Inter Tight"',w:500,col:GRN,px:96,ls:-.012,pad:.6}));

  /* ---- ribbon path ---- */
  const PTS=small?[[2.6,-6.2,-5],[2.0,-3.6,-3],[1.25,-1.7,-1.5],[.1,-.5,-.75],[-1.5,-.15,-.2],[-2.7,-.05,1.4],[-2.6,-.2,4.2],[-.9,-.45,5.6],[1.1,-.45,5.4],[2.6,.1,3.6],[3.3,1.5,.2],[2.2,2.35,-2.6],[-.4,2.2,-3.6],[-4,1.5,-3.8],[-9,.4,-3.4]]
    :[[6.6,-6.4,-6.5],[5.0,-3.9,-4.2],[3.5,-1.95,-2.5],[1.5,-.62,-1.3],[-1.2,-.22,-.75],[-4.0,-.08,-.1],[-6.1,.0,1.7],[-6.0,-.12,4.4],[-3.5,-.28,6.1],[.1,-.32,6.5],[3.7,-.1,5.5],[6.2,.6,3.0],[7.2,1.75,-.6],[5.0,2.75,-3.6],[.6,2.62,-4.6],[-4.6,1.95,-4.6],[-11,1.0,-4.2],[-18,.1,-3.6]];
  const M=1800;let L=[],len=1,ax=1,VW=1,VH=6.43;
  function path(){const k=small?clamp(.8,1.5,cam.aspect/.46):clamp(.6,1.35,cam.aspect/1.6);ax=k;const c=new T.CatmullRomCurve3(PTS.map(q=>new T.Vector3(q[0]*k,q[1],q[2])),false,"centripetal");c.arcLengthDivisions=900;L=c.getSpacedPoints(M);len=c.getLength()}
  const at=(s,o)=>{const f=s/len*M;if(f<=0)return o.copy(L[0]).addScaledVector(d0.subVectors(L[0],L[4]).normalize(),-s);if(f>=M)return o.copy(L[M]).addScaledVector(d0.subVectors(L[M],L[M-4]).normalize(),s-len);const i=f|0;return o.lerpVectors(L[i],L[i+1],f-i)};
  const d0=new T.Vector3(),p0=new T.Vector3(),p1=new T.Vector3(),tan=new T.Vector3(),up=new T.Vector3(),v=new T.Vector3(),w=new T.Vector3(),q=new T.Quaternion(),q2=new T.Quaternion(),e=new T.Euler(),pos=new T.Vector3(),pos2=new T.Vector3();
  const K=small?.62:1,PITCH=CW*K*1.055;

  /* formations: each returns the point for (u,y) on card i */
  function ribbon(c,u,y,o){const s=S.head-c.i*PITCH-u*CW*K;at(s,p0);at(s+.06,p1);tan.subVectors(p1,p0).normalize();up.set(0,1,0).addScaledVector(tan,-tan.y).normalize();return o.copy(p0).addScaledVector(up,y*CH*K)}
  function stackPose(c){const left=c.i<12,j=left?c.i:c.i-12,b=Math.sin(S.t*.9+c.i*.55)*.035,wave=Math.sin(S.t*.6-j*.5)*.03;
    if(left){pos.set(mix(-5.5,-1.05,j/11)*ax,mix(-3.05,-1.12,j/11)+b,mix(2.1,-1.7,j/11));e.set(-.30,1.02-j*.012+wave,.34)}
    else{pos.set(mix(1.75,5.75,j/11)*ax,mix(1.28,3.05,j/11)+b,mix(1.1,-2.6,j/11));e.set(.16,-.60+wave,-.24)}
    if(small){if(left){pos.set(mix(-1.75,-.15,j/11)*ax,mix(-1.75,-.75,j/11)+b,mix(1.4,-1.4,j/11))}else{pos.set(mix(.35,1.75,j/11)*ax,mix(.25,1.05,j/11)+b,mix(.8,-2,j/11))}}
    e.x+=S.my*.05;e.y+=S.mx*.09;q.setFromEuler(e);return small?.66:.9}
  function stack(c,u,y,o){const s=c.ps;o.set(u*CW*s,y*CH*s,-.16*u*u*s).applyQuaternion(c.q).add(c.pos);return o}
  function drum(c,u,y,o){const R=small?3.6:8.3,zc=small?-1.2:2.35,st=Math.PI*2/N,a=(c.i-11.5)*st+S.rot+u*st*.965;
    const A=((a+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI,h=R*st*.965/1.6;const sn=Math.sin(A);return small?o.set(sn*R,y*h-.32,zc-Math.cos(A)*R):o.set(sn*R*ax,y*h-.2,-9.2+Math.min(26*sn*sn,21.5))}
  function tunnel(c,u,y,o){const R=small?2.25:3.35,n=7,row=Math.floor(c.i/n),a=c.i/n*Math.PI*2*1.04+S.spin*(1+row*.12)+u*(Math.PI*2/n)*.86,z=S.fly-c.i*.98-1.2,h=1.5*(small?.72:1);
    const rr=R+y*h*.8;return o.set((small?0:.55)+Math.cos(a)*rr,Math.sin(a)*rr-.05,z+y*h*.62)}

  function size(cap){if(cap)S.cap=cap;const W=canvas.clientWidth,H=canvas.clientHeight,d=Math.min(devicePixelRatio||1,S.cap||(small?2:1.75));r.setPixelRatio(d);r.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix();bgU.uRes.value.set(W,H);VW=VH*cam.aspect;path()}

  const order=cards.map((c,i)=>i);let chosen=[];
  function pick(k){S.pick=k;chosen=cards.filter(c=>c.own===k);chosen.forEach((c,i)=>{c.slot=i;c.n=chosen.length})}

  let last=0;
  function frame(dt,p){
    S.t+=dt;S.p=p;const B=BEATS,dv=clamp(-3,3,(p-last)/Math.max(dt,.004));last=p;S.vel=mix(S.vel,dv,.12);
    /* ribbon runs on scroll; the intro brings it in */
    const runL=p/2.62;
    S.head=(small?5.2:8.8)*S.intro-.2+(len*1.02+(small?4:7.5)-(small?5.2:8.8))*clamp(0,1.4,runL)+Math.sin(S.t*.5)*.12;
    S.rot=(p-B.drum[0])*.34+S.mx*.10+S.t*.012;S.spin=(p-8)*.42+S.t*.03;S.fly=mix(0,small?31:33,Math.pow(clamp(0,1,(p-B.fly[0])/(B.fly[1]-B.fly[0])),1.75))+1.2;
    const on=p>B.stacks[0]-.15&&p<B.stacks[1]-.05;
    const dark=ss(7.35,7.95,p);bgU.uDark.value=dark;bgU.uLight.value=Math.pow(clamp(0,1,(p-B.light[0])/(B.light[1]-B.light[0])),1.4)*.97+.03*0+ (p>8?.0:0);
    const glow=ss(7.7,8.6,p)*.30;bgU.uLight.value=Math.max(bgU.uLight.value,glow);bgU.uDot.value=1-dark;bgU.uC.value.set(mix(small?.5:.553,.5,ss(9.5,10.3,p)),mix(.5,.74,ss(9.7,10.45,p)));
    const DK=[.034,.052,.045];
    cards.forEach(c=>{const i=c.i,left=i<12,j=left?i:i-12;
      const m1=io(clamp(0,1,(p-B.toStacks[0]-(left?j:11-j)*.036)/.56)),m2=io(clamp(0,1,(p-B.toDrum[0]-Math.abs(i-11.5)*.022)/.62)),m3=io(clamp(0,1,(p-B.toTunnel[0]-i*.016)/.62));
      const vis=p<B.fly[1]+.15;c.a.visible=vis;if(!vis)return;
      /* stack pose, with chosen posters pulled to the middle */
      let s=stackPose(c);const want=on&&S.pick===c.own?1:0;c.out+=(want-c.out)*(1-Math.exp(-dt*(want?7.5:6)));const k=c.out<.001?0:c.out;
      if(k){const n=c.n,two=n>2,cx=small?0:.35,g=small?.80:1.55*Math.min(1,ax*ax);const col=n===1?0:(two?(c.slot%2)-.5:c.slot-.5),row=two?.5-Math.floor(c.slot/2):0,odd=n===3&&c.slot===2?-col:0;
        pos2.set(cx+(col+odd)*2.06*g*.72+(small?0:.15),row*1.30*g*.72+(small?.02:.05),2.2);e.set(S.my*.06,S.mx*.12,0);q2.setFromEuler(e);
        const a=io(clamp(0,1,k));pos.lerp(pos2,a);pos.z+=Math.sin(a*Math.PI)*1.1;q.slerp(q2,a);s=mix(s,g*.70,a)}
      c.pos=(c.pos||new T.Vector3()).copy(pos);c.q=(c.q||new T.Quaternion()).copy(q);c.ps=s;
      const pa=c.a.geometry.attributes.position;let zc=0;
      for(let x=0;x<=SX;x++)for(let y=0;y<2;y++){const u=x/SX-.5,yy=y?-.5:.5;
        if(m1<1)ribbon(c,u,yy,v);
        if(m1>0&&m2<1){stack(c,u,yy,w);if(m1<1){v.lerp(w,m1);v.z+=Math.sin(m1*Math.PI)*1.5;v.y+=Math.sin(m1*Math.PI)*.25}else v.copy(w)}
        if(m2>0&&m3<1){drum(c,u,yy,w);if(m2<1){v.lerp(w,m2);v.z+=Math.sin(m2*Math.PI)*.9}else v.copy(w)}
        if(m3>0){tunnel(c,u,yy,w);if(m3<1)v.lerp(w,m3);else v.copy(w)}
        pa.setXYZ(x*2+y,v.x,v.y,v.z);zc+=v.z}
      pa.needsUpdate=true;zc/=(SX+1)*2;
      const U=c.u,f=on||p>=B.stacks[0]?0:0;
      U.uTo.value.set(mix(.914,DK[0],dark),mix(.910,DK[1],dark),mix(.894,DK[2],dark));
      const far=ss(-2.2,-6.5,zc);                                   /* distance haze on the ribbon */
      let tint=(1-m1)*far*.22+(m1*(1-m2))*(S.pick&&on?(1-c.out)*.34*S.show:0);
      tint=mix(tint,ss(-6,-20,zc)*.72,m3);U.uTint.value=tint;U.uDim.value=m3*(small?.66:.9)*ss(10.2,9.95,p);U.uDim2.value=small?0:m3*.84*ss(10.2,9.95,p);U.uW.value=canvas.width;
      U.uV.value=clamp(-.007,.007,S.vel*.0022);
      /* never let a drum card swing between the lens and the page */
      const A=((((c.i-11.5)*Math.PI*2/N+S.rot)+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;
      U.uA.value=m3>0?(zc>11.2?0:1):m2>.6?(Math.abs(A)>(small?2.05:1.1)?0:1):1});
    S.show=mix(S.show,S.pick&&on?1:0,.1);

    /* shadows */
    const so=ss(3.2,3.85,p)*(1-ss(5.3,5.7,p));shL.material.uniforms.o.value=shR.material.uniforms.o.value=so;shL.visible=shR.visible=so>.01;
    shL.position.set((small?-.5:-2.0)*ax,small?-1.9:-2.65,-1.5);shL.scale.set(small?4.4:8.6,small?2:3.1,1);shR.position.set((small?1.2:4.2)*ax,small?-.2:.75,-2.2);shR.scale.set(small?3.6:8,small?1.7:3.2,1);

    /* type */
    const hs=small?VW*.94/Math.max(...A.map(l=>l.tw)):Math.min(VW*.60/A[0].tw,1.42),it=1-Math.pow(1-clamp(0,1,S.intro),4);
    const drift=ss(.15,2.6,p),rush=Math.pow(ss(2.35,3.2,p),1.9);
    A.forEach((l,i)=>{const dir=i%2?-1:1,from=(1-it)*dir*VW*1.15;const x=from+dir*(drift*(small?.25:.95)+rush*VW*1.5)+(small?0:(i?-.16:.06));
      const y=small?(1.28-i*.96)*hs+.75:(i?-.60*hs-.40:.60*hs+.40)+.08;l.set(x,y,0,hs,it*(1-ss(3.1,3.2,p)),dt)});
    SUB.forEach((l,i)=>{const s=small?.155:.162;l.set(small?0:.02,small?-1.02*hs-.16-i*.2:(.12-i*.205)+.10,-.02,s,ss(.75,1,S.intro)*(1-ss(2.3,2.8,p)),dt)});
    const ci=ss(5.75,6.3,p),co=Math.pow(ss(7.1,7.6,p),1.5),cs=small?VW*.74/Math.max(...C.map(l=>l.tw)):Math.min(VW*.47/C[1].tw,1.15);
    C.forEach((l,i)=>{const dir=i%2?-1:1,E=1-Math.pow(1-ci,3);l.set((1-E)*dir*VW*1.1+co*-dir*VW*1.3,small?1.95-i*.86*cs:(2.12-i*.86*cs/1),small?0:.5,cs,ss(0,.25,ci)*(1-ss(7.5,7.62,p)),dt)});

    cam.position.x=mix(0,S.mx*.28,1-m3all(p));cam.position.y=mix(0,-S.my*.18,1-m3all(p));cam.lookAt(cam.position.x*.35,cam.position.y*.35,0);
    r.render(sc,cam)}
  const m3all=p=>ss(7.4,8,p);
  size();tex.forEach(t=>r.initTexture(t));r.compile(sc,cam);          /* upload everything before the first scroll */
  return{S,frame,size,pick,free(){r.dispose();r.forceContextLoss()},cards}
}
