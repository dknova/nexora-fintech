import * as THREE from 'three';
(function(){
/* FINANCE WEBGL SCENES behind the whole site: gold $ coins, a live candlestick chart, then a rising growth line over a market grid with a wire globe.
   Scroll cross-fades and slides between the three scenes; pointer adds parallax. Theme-aware, paused when hidden, still frame under reduced motion. */
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,lq=matchMedia('(prefers-color-scheme: light)');
let R;try{R=new THREE.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'})}catch(e){return}
const cv=R.domElement;cv.id='finfx';cv.setAttribute('aria-hidden','true');
const bg=document.getElementById('bgfx');bg?bg.after(cv):document.body.prepend(cv);
R.setPixelRatio(Math.min(devicePixelRatio||1,1.5));
const S=new THREE.Scene(),C=new THREE.PerspectiveCamera(50,1,.1,100);C.position.set(0,0,9);
S.add(new THREE.AmbientLight(0xffffff,.85));
const dl=new THREE.DirectionalLight(0xffffff,1.1);dl.position.set(3,5,6);S.add(dl);
const pl=new THREE.PointLight(0xC9FF62,.9,40);pl.position.set(-6,2,4);S.add(pl);
const A=[new THREE.Group(),new THREE.Group(),new THREE.Group()];A.forEach(g=>S.add(g));
const mats=[[],[],[]],rnd=(a,b)=>a+Math.random()*(b-a);
const mk=(a,m,o)=>{m.transparent=true;m.userData.o=o;mats[a].push(m);return m};
/* scene 1: coins */
const ct=document.createElement('canvas');ct.width=ct.height=128;const cx=ct.getContext('2d');
cx.fillStyle='#f2c14e';cx.fillRect(0,0,128,128);cx.strokeStyle='#b8860b';cx.lineWidth=6;cx.beginPath();cx.arc(64,64,52,0,7);cx.stroke();
cx.fillStyle='#8a5d00';cx.font='bold 72px Helvetica,Arial,sans-serif';cx.textAlign='center';cx.textBaseline='middle';cx.fillText('$',64,70);
const side=mk(0,new THREE.MeshStandardMaterial({color:0xd9a83a,metalness:.8,roughness:.3}),.95),face=mk(0,new THREE.MeshStandardMaterial({map:new THREE.CanvasTexture(ct),metalness:.6,roughness:.35}),.95);
const cg=new THREE.CylinderGeometry(.55,.55,.1,40),coins=[];
for(let i=0;i<28;i++){const m=new THREE.Mesh(cg,[side,face,face]);m.position.set(rnd(-9,9),rnd(-4.5,4.5),rnd(-5,3));m.rotation.set(rnd(0,6),rnd(0,6),0);m.scale.setScalar(rnd(.6,1.5));m.userData={v:rnd(.2,.7),b:rnd(0,6),y:m.position.y};A[0].add(m);coins.push(m)}
/* scene 2: candlesticks */
const up=mk(1,new THREE.MeshStandardMaterial({color:0xC9FF62,roughness:.45,metalness:.2}),.95),dn=mk(1,new THREE.MeshStandardMaterial({color:0xff6b5e,roughness:.45,metalness:.2}),.95),wk=mk(1,new THREE.MeshBasicMaterial({color:0x9aa3a8}),.7);
const bx=new THREE.BoxGeometry(1,1,1),ys=[];let pr=0;
for(let i=0;i<38;i++){const o=pr;pr=o+rnd(-.9,1)+.06;const cl=pr,hi=Math.max(o,cl)+rnd(.1,.6),lo=Math.min(o,cl)-rnd(.1,.6),x=-9.2+i*.5;
 const b=new THREE.Mesh(bx,cl>=o?up:dn);b.scale.set(.32,Math.max(.08,Math.abs(cl-o))*.55,.32);b.position.set(x,(o+cl)/2*.55,0);
 const w=new THREE.Mesh(bx,wk);w.scale.set(.03,(hi-lo)*.55,.03);w.position.set(x,(hi+lo)/2*.55,0);A[1].add(b,w);ys.push(b.position.y)}
A[1].position.y=-ys.reduce((a,b)=>a+b,0)/ys.length;const lastC=A[1].children[A[1].children.length-2],lastH=lastC.scale.y;
/* scene 3: growth line, grid, globe */
const pts=[];for(let i=0;i<=48;i++)pts.push(new THREE.Vector3(-9+i*.375,-2.6+i*.11+Math.sin(i*.55)*.35+Math.sin(i*1.7)*.12,0));
const cu=new THREE.CatmullRomCurve3(pts),tubeM=mk(2,new THREE.MeshBasicMaterial({color:0xC9FF62}),.95),glowM=mk(2,new THREE.MeshBasicMaterial({color:0xC9FF62}),.2),dotM=mk(2,new THREE.MeshBasicMaterial({color:0xffffff}),.95);
A[2].add(new THREE.Mesh(new THREE.TubeGeometry(cu,240,.06,8),tubeM),new THREE.Mesh(new THREE.TubeGeometry(cu,120,.2,8),glowM));
for(let i=6;i<=48;i+=7){const d=new THREE.Mesh(new THREE.SphereGeometry(.11,16,12),dotM);d.position.copy(pts[i]);A[2].add(d)}
const gridM=mk(2,new THREE.LineBasicMaterial({color:0x6f8fb0}),.4),gp=[];
for(let i=-10;i<=10;i++)gp.push(i,-3.4,-6,i,-3.4,4);for(let j=-6;j<=4;j++)gp.push(-10,-3.4,j,10,-3.4,j);
const gg=new THREE.BufferGeometry();gg.setAttribute('position',new THREE.Float32BufferAttribute(gp,3));A[2].add(new THREE.LineSegments(gg,gridM));
const globeM=mk(2,new THREE.MeshBasicMaterial({color:0x6f8fb0,wireframe:true}),.45),globe=new THREE.Mesh(new THREE.IcosahedronGeometry(2,2),globeM);globe.position.set(5.8,2.6,-3);A[2].add(globe);
/* theme, size, scroll, loop */
const isDark=()=>{const t=document.documentElement.dataset.theme;return t?t==='dark':!lq.matches};
function theme(){const d=isDark();up.color.set(d?0xC9FF62:0x2f9e44);tubeM.color.set(d?0xC9FF62:0x2a8a3c);glowM.color.set(d?0xC9FF62:0x2a8a3c);
 gridM.color.set(d?0x6f8fb0:0x2d5f7a);globeM.color.set(d?0x6f8fb0:0x2d5f7a);wk.color.set(d?0x9aa3a8:0x55606a);dotM.color.set(d?0xffffff:0x14301a);pl.color.set(d?0xC9FF62:0xffd27a)}
let p=0,tp=0,mx=0,my=0,tx=0,ty=0,raf=0;const t0=performance.now(),sm=x=>x*x*(3-2*x);
function size(){R.setSize(innerWidth,innerHeight,false);C.aspect=innerWidth/innerHeight;C.updateProjectionMatrix();const k=Math.max(.5,Math.min(1,C.aspect/1.7));A.forEach(g=>g.scale.setScalar(k))}
function scr(){tp=scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)}
function draw(now){const t=reduce?0:(now-t0)/1000;
 [0,.5,1].forEach((c,i)=>{const e=sm(Math.max(0,1-Math.abs(p-c)/.5)),g=A[i];g.visible=e>.01;mats[i].forEach(m=>m.opacity=m.userData.o*e*.8);g.position.x=(c-p)*4;g.rotation.y=(p-c)*.5});
 if(!reduce){coins.forEach(m=>{const u=m.userData;m.rotation.x+=.008*u.v;m.rotation.z+=.006*u.v;m.position.y=u.y+Math.sin(t*u.v+u.b)*.3});
  lastC.scale.y=lastH*(1+.45*Math.sin(t*1.8));globe.rotation.y=t*.12}
 C.position.set(mx*.6,-my*.4,9);C.lookAt(0,0,0);R.render(S,C)}
function frame(now){raf=0;if(document.hidden)return;p+=(tp-p)*.06;mx+=(tx-mx)*.05;my+=(ty-my)*.05;draw(now);raf=requestAnimationFrame(frame)}
function kick(){theme();if(reduce){p=tp;draw(t0);return}if(!raf)raf=requestAnimationFrame(frame)}
addEventListener('resize',()=>{size();scr();kick()});addEventListener('scroll',()=>{scr();if(reduce){p=tp;draw(t0)}},{passive:true});
addEventListener('pointermove',e=>{tx=e.clientX/innerWidth-.5;ty=e.clientY/innerHeight-.5},{passive:true});
document.addEventListener('visibilitychange',kick);lq.addEventListener('change',kick);new MutationObserver(kick).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
size();scr();p=tp;kick();
})();
