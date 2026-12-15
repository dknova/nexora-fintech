// UI: cursor spotlight on cards (sets --mx/--my used by src/css/hover.css)
export function initHover(){
  if(!matchMedia('(hover:hover) and (pointer:fine)').matches) return;
  document.addEventListener('pointermove',e=>{
    const t=e.target.closest&&e.target.closest('.pc,.k,.sr,.as,.txs,.c');
    if(!t) return;
    const r=t.getBoundingClientRect();
    t.style.setProperty('--mx',(e.clientX-r.left)+'px');
    t.style.setProperty('--my',(e.clientY-r.top)+'px');
  },{passive:true});
}

// UI: pointer movement (magnetic buttons, card lean, parallax)
export function initMotion(){
(function(){if(!matchMedia('(hover:hover) and (pointer:fine)').matches||matchMedia('(prefers-reduced-motion:reduce)').matches)return;var d=document,R=d.documentElement,gl=d.getElementById('gl');var mx=innerWidth/2,my=innerHeight/2,rx=mx,ry=my,gx=0,gy=0,cx=0,cy=0,run=false,last=null,seen=false;var PULL=[['.btn',.15],['.pc:not(.f),.k,.c,.txs,.sr,.as,.svis',.02]];
function reset(el){if(!el)return;var from=el.style.translate||'0px 0px';el.style.translate='';try{el.animate([{translate:from},{translate:'0px 0px'}],{duration:260,easing:'ease-out'})}catch(e){}el.style.removeProperty('--px');el.style.removeProperty('--py')}
function tick(){rx+=(mx-rx)*.18;ry+=(my-ry)*.18;cx+=(gx-cx)*.08;cy+=(gy-cy)*.08;R.style.setProperty('--gx',cx.toFixed(3));R.style.setProperty('--gy',cy.toFixed(3));if(gl)gl.style.translate=(-cx*14).toFixed(1)+'px '+(-cy*10).toFixed(1)+'px';if(Math.abs(mx-rx)+Math.abs(my-ry)+(Math.abs(gx-cx)+Math.abs(gy-cy))*100>.3)requestAnimationFrame(tick);else run=false}
d.addEventListener('pointermove',function(e){mx=e.clientX;my=e.clientY;gx=mx/innerWidth*2-1;gy=my/innerHeight*2-1;if(!seen){seen=true;rx=mx;ry=my}var tg=e.target.closest?e.target:null;var el=null,f=0;if(tg)for(var i=0;i<PULL.length&&!el;i++){var m=tg.closest(PULL[i][0]);if(m){el=m;f=PULL[i][1]}}if(el!==last){reset(last);last=el}if(el){var r=el.getBoundingClientRect(),dx=e.clientX-r.left-r.width/2,dy=e.clientY-r.top-r.height/2;el.style.translate=(dx*f).toFixed(1)+'px '+(dy*f).toFixed(1)+'px';el.style.setProperty('--px',(dx/(r.width/2)).toFixed(2));el.style.setProperty('--py',(dy/(r.height/2)).toFixed(2))}if(!run){run=true;requestAnimationFrame(tick)}},{passive:true});
R.addEventListener('mouseleave',function(){reset(last);last=null;seen=false})})();
}
