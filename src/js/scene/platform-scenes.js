import * as THREE from 'three';
import {gsap,ScrollTrigger} from '../scroll/scroll-engine.js';

/* PLATFORM SCENES: one small WebGL scene per card (Connect / Understand / Predict).
   Each has its own canvas, renders only while visible, builds in on scroll, tilts with the pointer. */
const LIME=0xC9FF62,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const ease=t=>t<=0?0:t>=1?1:1-Math.pow(1-t,3);
const seg=(b,a,z)=>ease((b-a)/(z-a));
const edges=(geo,op)=>new THREE.LineSegments(new THREE.EdgesGeometry(geo),new THREE.LineBasicMaterial({color:LIME,transparent:true,opacity:op==null?.5:op}));
const dark=(c)=>new THREE.MeshStandardMaterial({color:c||0x232a2f,metalness:.6,roughness:.4});
function label(txt,sub){const c=document.createElement('canvas');c.width=320;c.height=112;const x=c.getContext('2d');
 x.fillStyle='rgba(23,26,29,.92)';x.beginPath();x.moveTo(24,6);x.arcTo(314,6,314,106,28);x.arcTo(314,106,6,106,28);x.arcTo(6,106,6,6,28);x.arcTo(6,6,314,6,28);x.fill();
 x.strokeStyle='rgba(201,255,98,.6)';x.lineWidth=3;x.stroke();
 x.fillStyle='#9aa3a8';x.font='bold 20px Arial';x.fillText(sub,26,40);x.fillStyle='#C9FF62';x.font='bold 40px Arial';x.fillText(txt,26,86);
 const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthTest:false}));sp.scale.set(1.5,.52,1);sp.renderOrder=5;return sp}

function base(canvas,cfg){
 const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));
 const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(36,1,.1,60);
 camera.position.set(0,cfg.cy,cfg.cz);camera.lookAt(0,cfg.ly,0);
 scene.add(new THREE.AmbientLight(0x9aa6ad,.75));const dl=new THREE.DirectionalLight(0xffffff,1.15);dl.position.set(3,5,6);scene.add(dl);
 const pl=new THREE.PointLight(LIME,1.7,26);pl.position.set(-4,-1,4);scene.add(pl);
 const group=new THREE.Group();scene.add(group);
 return {canvas,renderer,scene,camera,group,build:0,px:0,py:0,tx:0,ty:0,dirty:true,visible:false,ry:cfg.ry||0}}

/* ---------- 01 CONNECT: hub with banks, cards and processors linking in ---------- */
function connect(s){
 const g=s.group,hub=new THREE.Group();g.add(hub);
 const core=new THREE.Mesh(new THREE.IcosahedronGeometry(.85,1),new THREE.MeshStandardMaterial({color:0x232a2f,metalness:.7,roughness:.35,flatShading:true}));
 const wire=new THREE.LineSegments(new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(.93,1)),new THREE.LineBasicMaterial({color:LIME,transparent:true,opacity:.5}));
 const glow=new THREE.Mesh(new THREE.SphereGeometry(.3,24,16),new THREE.MeshBasicMaterial({color:LIME}));hub.add(core,wire,glow);
 const rings=[[2.3,.9,.15],[2.95,1.15,-.3]].map(([r,rx,rz])=>{const rg=new THREE.Group();rg.rotation.set(rx,0,rz);
  const t=new THREE.Mesh(new THREE.TorusGeometry(r,.012,8,160),new THREE.MeshBasicMaterial({color:LIME,transparent:true,opacity:0}));rg.add(t);g.add(rg);return {rg,r,t}});
 const mk=k=>{const grp=new THREE.Group();let geo;
  if(k==0){geo=new THREE.BoxGeometry(.56,.42,.5)}else if(k==1){geo=new THREE.BoxGeometry(.78,.5,.07)}else{geo=new THREE.CylinderGeometry(.3,.3,.09,32);}
  const m=new THREE.Mesh(geo,dark());grp.add(m,edges(geo,.55));if(k==2)grp.rotation.x=Math.PI/2.4;
  if(k==1){const st=new THREE.Mesh(new THREE.BoxGeometry(.78,.08,.075),new THREE.MeshBasicMaterial({color:LIME}));st.position.y=.05;grp.add(st)}
  if(k==0){const rf=new THREE.Mesh(new THREE.BoxGeometry(.66,.07,.6),new THREE.MeshBasicMaterial({color:LIME}));rf.position.y=.25;grp.add(rf)}
  const holder=new THREE.Group();holder.add(grp);return holder};
 const nodes=[],pulses=[];
 for(let i=0;i<6;i++){const ring=rings[i%2],n=mk(i%3);ring.rg.add(n);
  const lg=new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(),new THREE.Vector3()]);
  const ln=new THREE.Line(lg,new THREE.LineBasicMaterial({color:LIME,transparent:true,opacity:0}));g.add(ln);
  const pu=new THREE.Mesh(new THREE.SphereGeometry(.06,12,10),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0}));g.add(pu);
  nodes.push({n,ring,ln,pu,a:i/6*6.283+(i%2)*.5,sp:(i%2?-1:1)*(.22+.03*i)})}
 const a=new THREE.Vector3(),b=new THREE.Vector3();
 s.update=t=>{const B=s.build;hub.rotation.y=t*.3;wire.rotation.y=-t*.12;glow.scale.setScalar(1+.14*Math.sin(t*2.2))*0;glow.scale.setScalar((1+.14*Math.sin(t*2.2))*seg(B,0,.3));core.scale.setScalar(seg(B,0,.3));wire.scale.setScalar(seg(B,0,.3));
  rings.forEach(r=>r.t.material.opacity=.35*seg(B,.1,.5));
  g.updateMatrixWorld(true);
  nodes.forEach((o,i)=>{const k=seg(B,.2+i*.07,.62+i*.05),ang=o.a+t*o.sp,R=o.ring.r+(1-k)*2.2;
   o.n.position.set(Math.cos(ang)*R,Math.sin(ang)*R,0);o.n.scale.setScalar(Math.max(k,.0001));o.n.rotation.z=t*.4+i;o.n.updateMatrixWorld(true);
   a.setFromMatrixPosition(o.n.matrixWorld);g.worldToLocal(a);b.set(0,0,0);
   const pos=o.ln.geometry.attributes.position;pos.setXYZ(0,a.x,a.y,a.z);pos.setXYZ(1,b.x,b.y,b.z);pos.needsUpdate=true;o.ln.material.opacity=.4*k;
   const u=((t*.45+i*.19)%1),dir=i%2?1-u:u;o.pu.position.lerpVectors(a,b,dir);o.pu.material.opacity=seg(B,.7,1)*Math.sin(u*Math.PI)})}}

/* ---------- 02 UNDERSTAND: live bar chart on a grid, with insight tags ---------- */
function understand(s){
 const g=s.group;g.position.y=-.1;
 const grid=new THREE.GridHelper(7.4,14,LIME,LIME);grid.material.transparent=true;grid.material.opacity=.13;grid.position.y=-1.3;g.add(grid);
 const N=9,H=[.9,1.2,1.05,1.55,1.4,1.9,1.7,2.2,2.75],bars=[];
 for(let i=0;i<N;i++){const geo=new THREE.BoxGeometry(.48,1,.48);geo.translate(0,.5,0);const last=i==N-1;
  const m=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({color:last?LIME:0x3d474e,metalness:.35,roughness:.45,emissive:last?0x2f4511:0x000000}));
  m.position.set((i-(N-1)/2)*.68,-1.3,0);m.add(edges(geo,last?.0:.3));g.add(m);bars.push(m)}
 const ring=new THREE.Mesh(new THREE.TorusGeometry(.5,.1,16,48,Math.PI*1.55),new THREE.MeshStandardMaterial({color:LIME,emissive:0x3a5512,metalness:.2,roughness:.4}));ring.position.set(-2.55,1.55,-.3);g.add(ring);
 const ring2=new THREE.Mesh(new THREE.TorusGeometry(.5,.1,16,48,Math.PI*.45),new THREE.MeshStandardMaterial({color:0x6c777e,metalness:.3,roughness:.5}));ring2.position.copy(ring.position);g.add(ring2);
 const tag=label('+18.2%','REVENUE'),tag2=label('−4.1%','SPEND');tag2.scale.multiplyScalar(.8);g.add(tag,tag2);
 s.update=t=>{const B=s.build;let top=0;
  bars.forEach((m,i)=>{const h=H[i]*(.84+.16*Math.sin(t*.9+i*.8))*seg(B,i*.05,i*.05+.5);m.scale.y=Math.max(h,.001);if(i==N-1)top=h});
  const last=bars[N-1],mid=bars[3];tag.position.set(last.position.x-.1,-1.3+top+.55,.2);tag.material.opacity=seg(B,.7,1);
  tag2.position.set(mid.position.x,-1.3+H[3]*(.84+.16*Math.sin(t*.9+2.4))*seg(B,.15,.65)+.5,.2);tag2.material.opacity=seg(B,.8,1);
  ring.rotation.set(t*.5,t*.35,0);ring2.rotation.copy(ring.rotation);ring2.rotation.z=1.8;ring.scale.setScalar(seg(B,.3,.8));ring2.scale.copy(ring.scale)}}

/* ---------- 03 PREDICT: history, forecast and a widening confidence fan ---------- */
function predict(s){
 const g=s.group;g.position.x=-.55;
 const grid=new THREE.GridHelper(7.4,14,LIME,LIME);grid.material.transparent=true;grid.material.opacity=.12;grid.position.y=-1.55;g.add(grid);
 const hy=i=>-.8+.07*i+.16*Math.sin(i*1.4)+.08*Math.sin(i*3.1),HN=16,x0=.2,hp=[];
 for(let i=0;i<HN;i++)hp.push(new THREE.Vector3(-3.3+i*(3.5/(HN-1)),hy(i),0));
 const y0=hp[HN-1].y,FN=24,fc=(u,k,z)=>new THREE.Vector3(x0+u*3.1,y0+.45*u+.85*u*u+.1*Math.sin(u*5)*u+k*(.12+.85*Math.pow(u,1.15)),z||0);
 const curve=(k,z)=>{const p=[];for(let i=0;i<=FN;i++)p.push(fc(i/FN,k,z));return p};
 const tube=(pts,r,col,op)=>{const geo=new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),160,r,8,false);const m=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:op}));m.userData.cnt=geo.index.count;g.add(m);return m};
 const hist=tube(hp,.04,0xE8EAE6,.95),med=tube(curve(0),.05,LIME,1);
 const up=curve(1),lo=curve(-1),sc=[tube(curve(.55,.5),.014,LIME,.55),tube(curve(-.55,-.5),.014,LIME,.55),tube(up,.018,LIME,.7),tube(lo,.018,LIME,.7)];
 const pos=[],idx=[];for(let i=0;i<=FN;i++){pos.push(up[i].x,up[i].y,0,lo[i].x,lo[i].y,0)}
 for(let i=0;i<FN;i++){const a=i*2;idx.push(a,a+1,a+2,a+1,a+3,a+2)}
 const fg=new THREE.BufferGeometry();fg.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));fg.setIndex(idx);
 const fan=new THREE.Mesh(fg,new THREE.MeshBasicMaterial({color:LIME,transparent:true,opacity:.17,side:THREE.DoubleSide,depthWrite:false}));fan.userData.cnt=idx.length;g.add(fan);
 const tl=new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(x0,-1.55,0),new THREE.Vector3(x0,2.3,0)]),new THREE.LineBasicMaterial({color:0xE8EAE6,transparent:true,opacity:0}));g.add(tl);
 const today=label('TODAY','NOW');today.scale.multiplyScalar(.62);today.position.set(x0,2.55,0);g.add(today);
 const end=label('19 MO','RUNWAY');end.position.set(x0+2.35,y0+1.85,.2);g.add(end);
 const dot=new THREE.Mesh(new THREE.SphereGeometry(.1,20,16),new THREE.MeshBasicMaterial({color:0xffffff}));g.add(dot);
 const pr=new THREE.Mesh(new THREE.TorusGeometry(.2,.012,8,40),new THREE.MeshBasicMaterial({color:LIME,transparent:true,opacity:.6}));g.add(pr);
 const dr=(m,k)=>m.geometry.setDrawRange(0,Math.max(0,Math.floor(m.userData.cnt*k/3))*3);
 s.update=t=>{const B=s.build,kh=seg(B,0,.45),kf=seg(B,.5,1);dr(hist,kh);dr(med,kf);sc.forEach(m=>dr(m,kf));dr(fan,kf);
  tl.material.opacity=.3*seg(B,.4,.55);today.material.opacity=seg(B,.45,.6);end.material.opacity=seg(B,.92,1);
  const u=(t*.14)%1,p=fc(u,0,0),kk=seg(B,.55,1);dot.position.copy(p);pr.position.copy(p);dot.visible=pr.visible=kk>.01&&u<kf;
  dot.scale.setScalar(1);pr.scale.setScalar(1+(t*1.2%1)*1.4);pr.material.opacity=.6*(1-(t*1.2%1))}}

const BUILD={connect:[connect,{cy:.5,cz:10.4,ly:0,ry:-.25}],understand:[understand,{cy:1.5,cz:9.8,ly:-.2,ry:-.5}],predict:[predict,{cy:.9,cz:11.6,ly:.2,ry:-.3}]};
const stages=[];
export function initPlatformScenes(){
 document.querySelectorAll('.pc[data-scene]').forEach(card=>{
  const canvas=card.querySelector('canvas'),[fn,cfg]=BUILD[card.dataset.scene];let s;
  try{s=base(canvas,cfg)}catch(e){console.warn('WebGL unavailable for platform scene',e);return}
  fn(s);stages.push(s);
  const size=()=>{const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;s.renderer.setSize(w,h,false);s.camera.aspect=w/h;s.camera.updateProjectionMatrix();s.dirty=true};
  new ResizeObserver(size).observe(canvas);size();
  new IntersectionObserver(es=>{s.visible=es[0].isIntersecting;s.dirty=true},{rootMargin:'120px'}).observe(canvas);
  card.addEventListener('pointermove',e=>{const r=canvas.getBoundingClientRect();s.tx=((e.clientX-r.left)/r.width-.5)*.7;s.ty=((e.clientY-r.top)/r.height-.5)*.4});
  card.addEventListener('pointerleave',()=>{s.tx=s.ty=0});
  if(reduce){s.build=1}else ScrollTrigger.create({trigger:card,start:'top 82%',once:true,onEnter:()=>gsap.to(s,{build:1,duration:2.6,ease:'power1.inOut'})});
 });
 if(!stages.length)return;
 (function loop(ms){requestAnimationFrame(loop);const t=reduce?2.4:ms/1000;
  stages.forEach(s=>{if(!s.visible||(reduce&&!s.dirty))return;
   s.px+=(s.tx-s.px)*.07;s.py+=(s.ty-s.py)*.07;s.group.rotation.y=s.ry+s.px+(reduce?0:Math.sin(t*.25)*.08);s.group.rotation.x=s.py;
   s.update(t);s.renderer.render(s.scene,s.camera);s.dirty=false})})(0);
 addEventListener('pagehide',()=>stages.forEach(s=>{s.scene.traverse(o=>{o.geometry&&o.geometry.dispose();o.material&&(o.material.map&&o.material.map.dispose(),o.material.dispose())});s.renderer.dispose()}));
}
