import * as THREE from 'three';
const rr=(x,a,b,w,h,r)=>{x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()};
const L='#C9FF62',W='#E8EAE6',M='#9aa3a8',F='Arial';
const NAME={rev:'REVENUE',tx:'TRANSACTIONS',cash:'CASH FLOW',ana:'ANALYTICS',acc:'ACCOUNTS',fc:'FORECAST'};
const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const S={bars:[40,55,48,70,82,76,95,110,104,126,140,160],rev:2.84,cash:[320,290,300,220,240,150,120],fc:[300,270,250,215],ana:[.42,.27,.19,.12],acc:[1.28,.42,.215,.9],tx:[0,1,2,3,4],next:5,
 pool:[['Stripe payout',12400],['AWS',-3180],['Payroll run',-48200],['Acme Corp',8950],['Figma',-420],['Shopify',5310],['Notion',-96],['Vercel',-240],['Northwind Ltd',21800],['Google Ads',-6400]]};
const fmt=v=>(v<0?'−':'+')+'$'+Math.abs(v).toLocaleString('en-US'),money=v=>v>=1?'$'+v.toFixed(2)+'M':'$'+Math.round(v*1000)+'K';
const line=(x,pts,col,dash)=>{x.strokeStyle=col;x.lineWidth=8;x.lineJoin='round';x.lineCap=dash?'butt':'round';x.setLineDash(dash||[]);if(col===L){x.shadowColor='rgba(201,255,98,.75)';x.shadowBlur=16}x.beginPath();pts.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.stroke();x.setLineDash([]);x.shadowBlur=0;x.shadowColor='transparent';x.lineCap='butt'};
const DRAW={
 rev:x=>{x.fillStyle=W;x.font=`bold 68px ${F}`;x.fillText('$'+S.rev.toFixed(2)+'M',32,130);x.fillStyle=L;x.font=`bold 23px ${F}`;x.fillText('+'+(18.2+(S.rev-2.84)*20).toFixed(1)+'% vs last quarter',32,168);S.bars.forEach((h,i)=>{const y=370-h,g=x.createLinearGradient(0,y,0,370);if(i==11){g.addColorStop(0,'#E4FF9E');g.addColorStop(1,'#9BD92F');x.shadowColor='rgba(201,255,98,.8)';x.shadowBlur=18}else{g.addColorStop(0,'#8a949b');g.addColorStop(1,'#3a4147')}x.fillStyle=g;rr(x,32+i*49,y,32,h,5);x.fill();x.shadowBlur=0;x.shadowColor='transparent'})},
 tx:x=>S.tx.forEach((id,i)=>{const r=S.pool[id];x.fillStyle=W;x.font=`bold 25px ${F}`;x.fillText(r[0],32,115+i*58);x.fillStyle=r[1]>0?L:'#b3bbc0';x.textAlign='right';x.fillText(fmt(r[1]),608,115+i*58);x.textAlign='left';x.fillStyle='rgba(232,234,230,.2)';x.fillRect(32,128+i*58,576,1.5)}),
 cash:x=>{const p=S.cash.map((y,i)=>[32+i*96,y]);const g=x.createLinearGradient(0,100,0,380);g.addColorStop(0,'rgba(201,255,98,.5)');g.addColorStop(1,'rgba(201,255,98,0)');x.fillStyle=g;x.beginPath();x.moveTo(32,380);p.forEach(q=>x.lineTo(q[0],q[1]));x.lineTo(608,380);x.fill();line(x,p,L);x.fillStyle=W;x.font=`bold 44px ${F}`;x.fillText('+$'+Math.round((340-S.cash[6])*1.9)+'K',32,112)},
 ana:x=>{const c=[L,W,'#8f9aa1','#59636a'];let a=-Math.PI/2;S.ana.forEach((v,i)=>{x.strokeStyle=c[i];x.lineWidth=46;x.beginPath();x.arc(210,230,100,a,a+v*Math.PI*2-.04);x.stroke();a+=v*Math.PI*2});x.fillStyle=W;x.font=`bold 48px ${F}`;x.textAlign='center';x.fillText(Math.round(S.ana[0]*100)+'%',210,246);x.textAlign='left';x.font=`bold 21px ${F}`;['Subscriptions','Services','Hardware','Other'].forEach((n,i)=>{x.fillStyle=c[i];x.fillRect(380,150+i*50,20,20);x.fillStyle=W;x.fillText(n+' '+Math.round(S.ana[i]*100)+'%',412,168+i*50)})},
 acc:x=>['Operating','Payroll','Tax reserve','Savings'].forEach((n,i)=>{x.fillStyle='#b3bbc0';x.font=`bold 22px ${F}`;x.fillText(n,32,115+i*68);x.fillStyle=W;x.font=`bold 34px ${F}`;x.textAlign='right';x.fillText(money(S.acc[i]),608,118+i*68);x.textAlign='left';x.fillStyle='rgba(232,234,230,.2)';x.fillRect(32,138+i*68,576,1.5)}),
 fc:x=>{const p=S.fc.map((y,i)=>[32+i*96,y]),l=p[3],f=[l,[420,clamp(l[1]-35,70,330)],[520,clamp(l[1]-70,70,330)],[608,clamp(l[1]-105,60,330)]];line(x,p,W);line(x,f,L,[14,10]);x.fillStyle=L;x.font=`bold 24px ${F}`;x.fillText('19 months runway',32,112)}
};
function step(){S.bars.push(clamp(S.bars[11]+rnd(-14,22),30,165));S.bars.shift();S.rev=clamp(S.rev+rnd(-.015,.04),2.6,3.4);S.cash.push(clamp(S.cash[6]+rnd(-45,35),110,340));S.cash.shift();S.fc.push(clamp(S.fc[3]+rnd(-30,15),150,320));S.fc.shift();S.tx.unshift(S.next++%S.pool.length);S.tx.pop();
 const a=S.ana.map(v=>Math.max(.05,v+rnd(-.015,.015))),t=a.reduce((p,c)=>p+c,0);S.ana=a.map(v=>v/t);S.acc=S.acc.map(v=>v*(1+rnd(-.004,.006)))}
const TEX={};
let BR;
function brushed(){if(BR)return BR;const c=document.createElement('canvas');c.width=1280;c.height=800;const x=c.getContext('2d');
 for(let i=0;i<1400;i++){const y=Math.random()*800,w=80+Math.random()*680,a=.02+Math.random()*.07;x.fillStyle=Math.random()<.55?'rgba(255,255,255,'+a+')':'rgba(0,0,0,'+a*1.6+')';x.fillRect(Math.random()*1280-w/2,y,w,2)}
 return BR=c}
function paint(k){const t=TEX[k],x=t.userData.x;x.clearRect(0,0,640,400);
 x.save();rr(x,0,0,640,400,30);x.clip();
 let g=x.createLinearGradient(0,0,640,400);g.addColorStop(0,'#4a5258');g.addColorStop(.22,'#262b30');g.addColorStop(.5,'#181b1e');g.addColorStop(.72,'#2a3035');g.addColorStop(1,'#101315');x.fillStyle=g;x.fillRect(0,0,640,400);
 x.drawImage(brushed(),0,0,640,400);
 g=x.createLinearGradient(0,0,640,400);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.12,'rgba(255,255,255,.16)');g.addColorStop(.2,'rgba(255,255,255,0)');g.addColorStop(.62,'rgba(255,255,255,0)');g.addColorStop(.68,'rgba(255,255,255,.07)');g.addColorStop(.76,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,640,400);
 g=x.createLinearGradient(0,0,0,78);g.addColorStop(0,'rgba(0,0,0,.38)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,640,78);
 x.restore();
 g=x.createLinearGradient(0,0,640,400);g.addColorStop(0,'rgba(255,255,255,.7)');g.addColorStop(.35,'rgba(255,255,255,.12)');g.addColorStop(.7,'rgba(0,0,0,.5)');g.addColorStop(1,'rgba(201,255,98,.6)');
 rr(x,2,2,636,396,28);x.strokeStyle=g;x.lineWidth=4;x.stroke();
 x.fillStyle='#c3cbd0';x.font=`bold 21px ${F}`;x.fillText(NAME[k].split('').join(' '),32,52);
 x.shadowColor='rgba(201,255,98,.9)';x.shadowBlur=14;x.fillStyle=L;x.beginPath();x.arc(604,44,7,0,6.283);x.fill();x.shadowBlur=0;x.shadowColor='transparent';
 DRAW[k](x);t.needsUpdate=true}
function tex(k){const c=document.createElement('canvas');c.width=1280;c.height=800;const x=c.getContext('2d');x.scale(2,2);const t=new THREE.CanvasTexture(c);t.anisotropy=8;t.userData={x};TEX[k]=t;paint(k);return t}
function refresh(){step();Object.keys(TEX).forEach(paint)}

const slabMat=new THREE.MeshStandardMaterial({color:0x252b30,metalness:.9,roughness:.28,emissive:0x07090a});

export {tex,NAME,refresh,slabMat,rnd};
