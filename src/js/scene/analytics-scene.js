import * as THREE from 'three';
import {gsap,ScrollTrigger} from '../scroll/scroll-engine.js';

/* ANALYTICS: one interactive 3D year chart. The four KPI tiles are metric tabs; the bars morph between
   revenue, expenses, net cash flow and runway. Hover or use arrow keys to inspect a month. All figures are placeholders. */
const LIME=0xC9FF62,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const MO=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],N=12;
const REV=[120,135,128,150,162,170,185,196,205,222,238,252],EXP=[98,104,101,112,118,121,130,138,141,150,158,166],
 RUN=[11.2,11.6,11.9,12.6,13.4,14.2,15,15.8,16.6,17.5,18.3,19],NET=REV.map((v,i)=>v-EXP[i]),ZERO=REV.map(()=>0);
const MODES={
 rev:{title:'Revenue vs expenses',A:REV,B:EXP,max:260,split:1,hA:1,hB:.3,rib:'A',leg:['Revenue','Expenses']},
 exp:{title:'Expenses vs revenue',A:REV,B:EXP,max:260,split:1,hA:.28,hB:1,rib:'B',leg:['Revenue','Expenses']},
 net:{title:'Net cash flow',A:NET,B:ZERO,max:100,split:0,hA:1,hB:0,rib:'A',leg:['Net cash flow ($K)']},
 run:{title:'Cash runway',A:RUN,B:ZERO,max:20,split:0,hA:1,hB:0,rib:'A',leg:['Runway (months)']}};
const HMAX=3.1,SP=.8,ease=t=>t<=0?0:t>=1?1:1-Math.pow(1-t,3),seg=(b,a,z)=>ease((b-a)/(z-a));
const C=(h)=>new THREE.Color(h),cAd=C(0x4d5d33),cAb=C(LIME),cBd=C(0x3d474e),cBb=C(0xE8EAE6);
const lineGrid=(w,d,nx,nz,y)=>{const p=[];for(let i=0;i<=nx;i++){const x=-w/2+w*i/nx;p.push(x,y,-d/2,x,y,d/2)}for(let j=0;j<=nz;j++){const z=-d/2+d*j/nz;p.push(-w/2,y,z,w/2,y,z)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));return new THREE.LineSegments(g,new THREE.LineBasicMaterial({color:LIME,transparent:true,opacity:.12}))};
const mlabel=t=>{const c=document.createElement('canvas');c.width=128;c.height=64;const x=c.getContext('2d');x.fillStyle='#9aa3a8';x.font='bold 30px Arial';x.textAlign='center';x.fillText(t,64,40);
 const s=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false}));s.scale.set(.74,.37,1);return s};

export function initAnalytics(){
 const stage=document.querySelector('.astage');if(!stage)return;
 const canvas=stage.querySelector('canvas'),tip=stage.querySelector('.atip'),title=document.getElementById('atitle'),leg=stage.querySelector('.leg'),
  btns=[...document.querySelectorAll('.akpis .k')];
 /* KPI sparklines */
 const SER={rev:REV,exp:EXP,net:NET,run:RUN};
 btns.forEach(b=>{const d=SER[b.dataset.mode],mn=Math.min(...d),mx=Math.max(...d),pts=d.map((v,i)=>(i*84/11).toFixed(1)+','+(30-(v-mn)/(mx-mn||1)*26).toFixed(1)).join(' ');
  b.querySelector('.spark').innerHTML=`<svg viewBox="0 0 84 34" width="84" height="34" aria-hidden="true"><polyline points="${pts}" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/></svg>`});
 let renderer;try{renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true})}catch(e){console.warn('WebGL unavailable for analytics scene',e);stage.classList.add('nogl');return}
 renderer.setPixelRatio(Math.min(devicePixelRatio,2));
 const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(34,1.6,.1,80),group=new THREE.Group();scene.add(group);
 scene.add(new THREE.AmbientLight(0x9aa6ad,.8));const dl=new THREE.DirectionalLight(0xffffff,1.15);dl.position.set(3,6,6);scene.add(dl);
 const pl=new THREE.PointLight(LIME,1.5,30);pl.position.set(-5,2,5);scene.add(pl);
 /* base slab, floor grid, back wall */
 const slab=new THREE.Mesh(new THREE.BoxGeometry(10.6,.14,2.8),new THREE.MeshStandardMaterial({color:0x5f84d6,metalness:.1,roughness:.7}));slab.position.y=-.07;group.add(slab);
 const se=new THREE.LineSegments(new THREE.EdgesGeometry(slab.geometry),new THREE.LineBasicMaterial({color:LIME,transparent:true,opacity:.3}));se.position.y=-.07;group.add(se);
 group.add(lineGrid(10.6,2.8,26,6,.003));
 const wall=[];for(let k=1;k<=4;k++){const y=HMAX*k/4;wall.push(-5.3,y,-1.4,5.3,y,-1.4)}wall.push(-5.3,0,-1.4,-5.3,HMAX,-1.4,5.3,0,-1.4,5.3,HMAX,-1.4);
 const wg=new THREE.BufferGeometry();wg.setAttribute('position',new THREE.Float32BufferAttribute(wall,3));group.add(new THREE.LineSegments(wg,new THREE.LineBasicMaterial({color:LIME,transparent:true,opacity:.13})));
 /* bars */
 const geo=new THREE.BoxGeometry(1,1,1);geo.translate(0,.5,0);const ms=[],bars=[],xs=i=>i*SP-(N-1)*SP/2;
 const mat=c=>new THREE.MeshStandardMaterial({color:c,metalness:.35,roughness:.45});
 for(let i=0;i<N;i++){const A=new THREE.Mesh(geo,mat(LIME)),B=new THREE.Mesh(geo,mat(0x59646b));A.userData.i=B.userData.i=i;group.add(A,B);ms.push(A,B);
  bars.push({A,B,a:{h:0,x:xs(i),w:.3},b:{h:0,x:xs(i),w:.3}});const l=mlabel(MO[i]);l.position.set(xs(i),.02,1.5);group.add(l)}
 /* ribbon over the highlighted series + marker */
 const RS=80,rp=new Float32Array((RS+1)*2*3),ri=[];for(let i=0;i<RS;i++){const a=i*2;ri.push(a,a+1,a+2,a+1,a+3,a+2)}
 const rg=new THREE.BufferGeometry();rg.setAttribute('position',new THREE.BufferAttribute(rp,3));rg.setIndex(ri);
 const rib=new THREE.Mesh(rg,new THREE.MeshBasicMaterial({color:LIME,transparent:true,opacity:.9,side:THREE.DoubleSide}));rib.frustumCulled=false;group.add(rib);
 const mk=new THREE.Mesh(new THREE.SphereGeometry(.1,20,16),new THREE.MeshBasicMaterial({color:0xffffff}));group.add(mk);
 /* state */
 const s={mode:'rev',build:0,hov:11,ptr:null,px:0,py:0,tx:0,ty:0,visible:false,dirty:true};
 const ray=new THREE.Raycaster(),v=new THREE.Vector3(),ndc=new THREE.Vector2();
 let W=1,H=1,lastTip='';
 const size=()=>{W=canvas.clientWidth;H=canvas.clientHeight;if(!W||!H)return;renderer.setSize(W,H,false);camera.aspect=W/H;
  const nw=camera.aspect<1.2,z=(nw?12.6:12.4)*Math.max(1,1.6/camera.aspect)**(nw?.8:1);camera.position.set(0,(nw?3.4:4.4)*Math.max(1,1.6/camera.aspect)**.6,z);camera.lookAt(0,nw?1.25:2.2,0);camera.updateProjectionMatrix();s.dirty=true};
 new ResizeObserver(size).observe(canvas);size();
 new IntersectionObserver(es=>{s.visible=es[0].isIntersecting;s.dirty=true},{rootMargin:'120px'}).observe(canvas);
 const fmtK=v=>'$'+v+'K';
 const setTip=()=>{const i=s.hov,h=`<b>${MO[i]} 2026</b><div><span>Revenue</span><em>${fmtK(REV[i])}</em></div><div><span>Expenses</span><em>${fmtK(EXP[i])}</em></div><div><span>Net cash flow</span><em class="pos">+${fmtK(NET[i])}</em></div><div><span>Runway</span><em>${RUN[i].toFixed(1)} mo</em></div>`;
  if(h!==lastTip){tip.innerHTML=h;lastTip=h}};
 const setMode=m=>{s.mode=m;const M=MODES[m];title.textContent=M.title;
  leg.innerHTML=M.leg.map((t,i)=>`<span><i class="${M.leg.length>1?(i?'lb':'lg'):'lg'}"></i>${t}</span>`).join('');
  btns.forEach(b=>{const on=b.dataset.mode===m;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});
  stage.dataset.mode=m;if(reduce)bars.forEach(o=>{o.snap=1});s.dirty=true};
 btns.forEach(b=>b.addEventListener('click',()=>setMode(b.dataset.mode)));
 /* pointer + keyboard */
 stage.addEventListener('pointermove',e=>{const r=canvas.getBoundingClientRect();s.ptr={x:e.clientX-r.left,y:e.clientY-r.top};s.tx=((s.ptr.x/r.width)-.5)*.5;s.ty=((s.ptr.y/r.height)-.5)*.25;s.dirty=true});
 stage.addEventListener('pointerleave',()=>{s.ptr=null;s.tx=s.ty=0;s.hov=11;s.dirty=true});
 stage.tabIndex=0;stage.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){s.hov=Math.max(0,Math.min(11,s.hov+(e.key==='ArrowRight'?1:-1)));s.dirty=true;e.preventDefault()}});
 if(reduce)s.build=1;else ScrollTrigger.create({trigger:stage,start:'top 80%',once:true,onEnter:()=>gsap.to(s,{build:1,duration:2.3,ease:'power1.inOut'})});
 setMode('rev');setTip();
 /* scroll-driven stepping: pin the section and walk Revenue -> Expenses -> Net cash flow -> Runway */
 {const sec=document.getElementById('analytics'),modes=['rev','exp','net','run'],hint=stage.querySelector('.ahint'),bar=stage.querySelector('.abar i'),hint0=hint.textContent;let st=null;
  gsap.matchMedia().add('(min-width:981px) and (min-height:760px)',()=>{sec.classList.add('apin');let cur=-1;
   st=ScrollTrigger.create({trigger:sec,start:'top top',end:'+=320%',pin:true,anticipatePin:1,onUpdate:q=>{const p=q.progress,i=Math.min(3,Math.floor(p*4));
    if(i!==cur){cur=i;setMode(modes[i]);hint.textContent='Scroll · '+(i+1)+' / 4 · hover a month'}
    bar.style.transform='scaleX('+p+')';btns.forEach((b,j)=>b.style.setProperty('--p',j===i?(p*4-i).toFixed(3):j<i?1:0))}});
   return()=>{sec.classList.remove('apin');hint.textContent=hint0;st=null;btns.forEach(b=>b.style.removeProperty('--p'))}});
  btns.forEach((b,j)=>b.addEventListener('click',()=>{if(st)window.scrollTo({top:st.start+(j+.5)/4*(st.end-st.start),behavior:reduce?'auto':'smooth'})}))}
 /* frame */
 let last=performance.now();
 const frame=now=>{requestAnimationFrame(frame);const dt=Math.min(.05,(now-last)/1000);last=now;if(!s.visible)return;
  const t=reduce?0:now/1000,M=MODES[s.mode],k=reduce?1:1-Math.exp(-dt*6);
  s.px+=(s.tx-s.px)*(reduce?1:.07);s.py+=(s.ty-s.py)*(reduce?1:.07);
  group.rotation.y=-.3+s.px+Math.sin(t*.25)*.05;group.rotation.x=s.py*.5;group.updateMatrixWorld(true);
  const col=new THREE.Color();
  bars.forEach((o,i)=>{const bd=seg(s.build,i*.045,i*.045+.5);
   [['a',o.A,M.A[i],M.hA,M.split?-.17:0,M.split?.3:.58],['b',o.B,M.B[i],M.hB,M.split?.17:0,.3]].forEach(([key,mesh,val,hi,dx,w],j)=>{const st=o[key];
    st.h+=(val/M.max*HMAX*bd-st.h)*k;st.x+=(xs(i)+dx-st.x)*k;st.w+=(w-st.w)*k;
    mesh.position.x=st.x;mesh.scale.set(Math.max(st.w,.001),Math.max(st.h,.001),.5);mesh.visible=st.h>.004;
    j?col.lerpColors(cBd,cBb,hi):col.lerpColors(cAd,cAb,hi);mesh.material.color.copy(col);
    mesh.material.emissive.copy(col).multiplyScalar(s.hov===i?.4:0)})});
  /* hover pick */
  if(s.ptr){ndc.set(s.ptr.x/W*2-1,-(s.ptr.y/H)*2+1);ray.setFromCamera(ndc,camera);const hit=ray.intersectObjects(ms.filter(m=>m.visible))[0];if(hit&&hit.object.userData.i!==s.hov){s.hov=hit.object.userData.i}}
  setTip();
  /* ribbon follows the highlighted series */
  const key=M.rib==='B'?'b':'a',pts=bars.map(o=>new THREE.Vector3(o[key].x,o[key].h+.04,0)),cur=new THREE.CatmullRomCurve3(pts).getPoints(RS);
  cur.forEach((p,i)=>{rp.set([p.x,p.y,-.12,p.x,p.y,.12],i*6)});rg.attributes.position.needsUpdate=true;rib.material.opacity=.9*seg(s.build,.5,.9);
  const hb=bars[s.hov][key];mk.position.set(hb.x,hb.h+.12,0);mk.visible=s.build>.6;
  /* tooltip position */
  const top=Math.max(bars[s.hov].a.h,bars[s.hov].b.h);v.set(bars[s.hov].a.x+(M.split?.17:0),top+.5,0);group.localToWorld(v);v.project(camera);
  const tx=Math.max(96,Math.min(W-96,(v.x*.5+.5)*W)),ty=Math.max(172,(-v.y*.5+.5)*H);tip.style.left=tx+'px';tip.style.top=ty+'px';tip.style.opacity=s.build>.75?1:0;
  renderer.render(scene,camera);s.dirty=false};
 requestAnimationFrame(frame);
 addEventListener('pagehide',()=>{scene.traverse(o=>{o.geometry&&o.geometry.dispose();o.material&&(o.material.map&&o.material.map.dispose(),o.material.dispose())});renderer.dispose()});
}
