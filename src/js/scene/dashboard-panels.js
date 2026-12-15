import * as THREE from 'three';
import {root} from '../core/scene.js';
import {tex,NAME,refresh,slabMat,rnd} from './materials.js';
import {panelGeo} from './geometry.js';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
export const panels=Object.keys(NAME).map((k,i)=>{
 const m=new THREE.Mesh(panelGeo(),new THREE.MeshBasicMaterial({map:tex(k),transparent:true,toneMapped:false}));
 const slab=new THREE.Mesh(new THREE.BoxGeometry(3.26,2.06,.1),slabMat);slab.position.z=-.056;m.add(slab);
 m.add(new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry),new THREE.LineBasicMaterial({color:0xC9FF62,transparent:true,opacity:.95})));
 const _st=new THREE.CanvasTexture((()=>{const c=document.createElement('canvas');c.width=256;c.height=128;const x=c.getContext('2d');x.setTransform(1,0,-.35,1,22,0);const g=x.createLinearGradient(80,0,176,0);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.5,'rgba(255,255,255,.9)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(80,0,96,128);return c})()),_sm=new THREE.Mesh(panelGeo(),new THREE.MeshBasicMaterial({map:_st,transparent:!0,blending:THREE.AdditiveBlending,depthWrite:!1,opacity:.28,toneMapped:!1}));_sm.position.z=.004;_sm.onBeforeRender=()=>{const v=((performance.now()/1e3+i*1.3)%7)/7;_st.offset.x=.6-1.2*Math.min(1,v*1.6)};m.add(_sm);
const _hm=new THREE.Mesh(new THREE.PlaneGeometry(4.7,3.5),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture((()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(201,255,98,.9)');g.addColorStop(.5,'rgba(201,255,98,.25)');g.addColorStop(1,'rgba(201,255,98,0)');x.fillStyle=g;x.fillRect(0,0,128,128);return c})()),transparent:!0,opacity:.5,depthWrite:!1,toneMapped:!1}));_hm.position.z=-.2;m.add(_hm);
 const r=a=>{const v=Math.sin(i*127.1+a*311.7)*43758.5453;return v-Math.floor(v)},ang=i/6*6.283+r(1),rad=4+r(2)*3;
 m.userData={a:0,ph:r(7)*6,sp:new THREE.Vector3(Math.cos(ang)*rad*1.2+2.2,Math.sin(ang)*rad*.7,-2+r(3)*5),sr:new THREE.Vector3((r(4)-.5)*2.4,(r(5)-.5)*2.4,(r(6)-.5)*1.2),ep:new THREE.Vector3((i%3-1)*3.4,(.5-Math.floor(i/3))*2.2,0)};
 root.add(m);return m});
/* lighting, glow behind the assembled dashboard, drifting dust, live data refresh */
const l1=new THREE.DirectionalLight(0xffffff,1.5);l1.position.set(3,4,6);const l2=new THREE.PointLight(0xC9FF62,2.2,30);l2.position.set(-5,-2,4);root.add(l1,l2,new THREE.AmbientLight(0x889099,.5));
const gc=document.createElement('canvas');gc.width=gc.height=256;const gx=gc.getContext('2d'),gg=gx.createRadialGradient(128,128,0,128,128,128);gg.addColorStop(0,'rgba(201,255,98,.55)');gg.addColorStop(1,'rgba(201,255,98,0)');gx.fillStyle=gg;gx.fillRect(0,0,256,256);
const glow=new THREE.Mesh(new THREE.PlaneGeometry(16,10),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(gc),transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}));glow.position.z=-1.5;root.add(glow);
const dp=new Float32Array(900),dg=new THREE.BufferGeometry();for(let i=0;i<900;i+=3){dp[i]=rnd(-10,10);dp[i+1]=rnd(-6,6);dp[i+2]=rnd(-6,4)}dg.setAttribute('position',new THREE.BufferAttribute(dp,3));
const dust=new THREE.Points(dg,new THREE.PointsMaterial({color:0xC9FF62,size:.035,transparent:true,opacity:.55}));root.add(dust);
panels.glow=glow;panels.dust=dust;setInterval(()=>{if(!document.hidden)refresh()},1600);

/* GLB: slab geometry/material and floating props (card, coins) come from nexora-hero.glb. Embedded here; fetched from /models/ in the Vite project. */
const heroBuffer=()=>fetch(import.meta.env.BASE_URL+'models/nexora-hero.glb').then(r=>r.arrayBuffer());
heroBuffer().then(buf=>new Promise((ok,no)=>new GLTFLoader().parse(buf,'',ok,no))).then(g=>{
 const get=n=>g.scene.getObjectByName(n),slab=get('slab');
 panels.forEach(m=>{const q=m.children.find(o=>o.isMesh&&o.geometry.type==='BoxGeometry');if(q){q.geometry=slab.geometry;q.material=slabMat}});
 const card=new THREE.Group();['card','chip','stripe'].forEach(n=>card.add(get(n).clone()));
 const coins=new THREE.Group();[0,1,2,3,4].forEach(i=>coins.add(get('coin_'+i).clone()));
 card.position.set(4.4,-2.1,.6);card.rotation.set(.25,.3,.2);card.scale.setScalar(.95);card.userData.y0=-2.1;
 coins.position.set(-5,2.6,.8);coins.rotation.set(.45,0,.25);coins.scale.setScalar(1);coins.userData.y0=2.6;
 root.add(card,coins);panels.props=[card,coins]}).catch(e=>console.warn('hero GLB failed, procedural slabs kept',e));


export function updatePanels(t){panels.forEach(m=>{const u=m.userData,k=u.a,f=1-k;m.position.lerpVectors(u.sp,u.ep,k);m.position.y+=Math.sin(t*.8+u.ph)*.2*f;m.rotation.set(u.sr.x*f,u.sr.y*f+Math.sin(t*.5+u.ph)*.1*f,u.sr.z*f+Math.sin(t*.6+u.ph)*.06*f)});const av=panels.reduce((s,m)=>s+m.userData.a,0)/panels.length;panels.glow.material.opacity=.6*av*av;panels.dust.rotation.y=t*.02;panels.props&&panels.props.forEach((p,i)=>{const k=Math.max(0,1-av*2.2);p.visible=k>.01;p.scale.setScalar((i?1:.95)*k);p.position.y=p.userData.y0+Math.sin(t*.7+i*2)*.15;p.rotation.y+=.004})}
