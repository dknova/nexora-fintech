/* PRICING: renders the plan cards once, then the billing toggle slides its thumb and counts prices to the new value.
   Spotlight follows the pointer; cards rise in when the grid scrolls into view. Prices are placeholders. */
export function initPricing(){
const grid=document.getElementById('plans'),bt=document.querySelector('.bt');if(!grid||!bt)return;
const PL=[
 {n:'Starter',t:'For solo founders and small teams',p:29,f:['1 workspace','3 connected accounts','Core analytics'],cta:'Start free trial'},
 {n:'Growth',t:'For teams that run on cash flow',p:99,pop:1,f:['Unlimited accounts','Forecasting and automation','Live transaction alerts','Priority support'],cta:'Start free trial'},
 {n:'Enterprise',t:'For multi-entity finance teams',p:0,f:['SSO and audit exports','Custom integrations','Dedicated success manager'],cta:'Talk to sales'}];
const CK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 5 5L20 7"/></svg>',reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
grid.innerHTML=PL.map((p,i)=>`<article class="pc${p.pop?' f':''}" style="--n:${i}">${p.pop?'<span class="bdg">Most popular</span>':''}<h3>${p.n}</h3><p class="tl">${p.t}</p><div class="pp">${p.p?'<b class="num">$'+p.p+'</b><span>/mo</span>':'<b>Custom</b>'}</div><div class="bl">${p.p?'Billed monthly':'Volume pricing, annual contracts'}</div><a class="btn${p.pop?'':' o'}" href="#cta">${p.cta}</a><ul>${p.f.map(x=>'<li>'+CK+x+'</li>').join('')}</ul></article>`).join('');
const cards=[...grid.children],btns=[...bt.querySelectorAll('button')],th=bt.querySelector('.th'),shown=PL.map(p=>p.p);
const place=()=>{const b=bt.querySelector('button.on');th.style.setProperty('--x',b.offsetLeft+'px');th.style.setProperty('--w',b.offsetWidth+'px')};
function tween(el,from,to){el._t=(el._t||0)+1;const t=el._t;if(reduce){el.textContent='$'+to;return}const t0=performance.now(),D=500;
 (function f(now){if(el._t!==t)return;const k=Math.min(1,(now-t0)/D),e=1-Math.pow(1-k,3);el.textContent='$'+Math.round(from+(to-from)*e);if(k<1)requestAnimationFrame(f)})(t0)}
function setBilling(an){btns.forEach(b=>{const on=+b.dataset.m===an;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});place();
 cards.forEach((c,i)=>{const p=PL[i];if(!p.p)return;const to=an?Math.round(p.p*.8):p.p,yr=Math.round(p.p*.8*12);
  tween(c.querySelector('.num'),shown[i],to);shown[i]=to;
  c.querySelector('.bl').innerHTML=an?'Billed $'+yr+' yearly · <em>save $'+(p.p*12-yr)+'</em>':'Billed monthly'})}
btns.forEach(b=>b.addEventListener('click',()=>setBilling(+b.dataset.m)));
cards.forEach(c=>c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px')}));
new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){grid.classList.add('go');o.disconnect()}},{threshold:.2}).observe(grid);
place();addEventListener('resize',place);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(place);addEventListener('load',place);
}
