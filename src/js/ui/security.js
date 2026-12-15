/* SECURITY: scroll-driven layers. On desktop the section is pinned (CSS sticky, like Automation) and scroll progress walks
   Encryption > Access control > Audit trail > Compliance, driving the progress arc, active chip, row progress and the live panel.
   On smaller or shorter screens it auto-cycles instead; rows can always be clicked. All names and figures are placeholders. */
export function initSecurity(){
const sec=document.getElementById('security'),sx=sec&&sec.querySelector('.sx');if(!sx)return;
const rows=[...sx.querySelectorAll('.sr')],ov=sx.querySelector('.sov'),ft=sx.querySelector('.sft'),FT0=ft.textContent;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,mq=matchMedia('(min-width:901px) and (min-height:700px)');
const NAMES=['Encryption','Access control','Audit trail','Compliance'],CIPHER='7f3a·c91e·02bd·e5a8',HEX='0123456789abcdef';
const hd=t=>'<div class="oh"><i></i>'+t+' · live</div>';
const ln=(d,s,c)=>'<div class="ol'+(c?' '+c:'')+'" style="--d:'+d+'s">'+s+'</div>';
const V=[
 ()=>hd('Encryption')+ln(.1,'<small>plain</small><span>Net cash flow +$412,000</span>')+ln(.35,'<small>cipher</small><span class="ct">'+(reduce?CIPHER:'')+'</span>')+ln(.7,'<small>TLS 1.3</small><span>Handshake verified</span><b>✓</b>','ok'),
 ()=>hd('Access control')+ln(.1,'<small>role</small><span class="rl"><u>Viewer</u><u class="hi">Finance</u><u>Admin</u></span>')+ln(.3,'<small>MFA</small><span class="cd">'+[4,8,2,9,1,6].map((n,k)=>'<u style="--k:'+k+'">'+n+'</u>').join('')+'</span>')+ln(1.5,'<small>SSO</small><span>Session verified</span><b>✓</b>','ok'),
 ()=>hd('Audit trail')+ln(.1,'<small>09:12:04</small><span>maya.r viewed Q4 cash report</span>')+ln(.35,'<small>09:12:31</small><span>api-key exported 412 transactions</span>')+ln(.6,'<small>09:13:02</small><span>j.ortiz changed budget limit</span>')+ln(.85,'<small>09:13:40</small><span>new device approved by admin</span>'),
 ()=>hd('Compliance')+['SOC 2','GDPR','PSD2'].map((n,k)=>ln(.1+k*.2,'<small>'+n+'</small><span class="bb"><i style="--d:'+(.3+k*.25)+'s"></i></span><b>✓</b>')).join('')+ln(1.3,'<small>status</small><span>Designed around all three</span>','ok')];
let cur=-1,spin=false,hold=false,vis=false,tok=0,raf=0;
function scramble(el,fin,t){if(!el)return;if(reduce){el.textContent=fin;return}
 setTimeout(()=>{if(t!==tok)return;const t0=performance.now(),D=900;(function f(now){if(t!==tok)return;const k=Math.min(1,(now-t0)/D);
 el.textContent=[...fin].map((c,i)=>c==='·'||i<k*fin.length?c:HEX[Math.random()*16|0]).join('');if(k<1)requestAnimationFrame(f)})(t0)},350)}
function set(i){if(i===cur)return;cur=i;tok++;sx.dataset.a=i;
 rows.forEach((r,j)=>{r.classList.toggle('on',j===i);r.classList.toggle('done',spin&&j<i);j===i?r.setAttribute('aria-current','step'):r.removeAttribute('aria-current')});
 ov.innerHTML=V[i]();if(i===0)scramble(ov.querySelector('.ct'),CIPHER,tok);
 ft.textContent=spin?'Layer '+(i+1)+' of 4 · '+NAMES[i]+(i<3?' · keep scrolling':''):FT0;
 if(!spin)sx.style.setProperty('--pp',(i+1)/4)}
const total=()=>sec.offsetHeight-innerHeight;
function onScroll(){if(!spin||raf)return;raf=requestAnimationFrame(()=>{raf=0;const t=total();if(t<=0)return;
 const p=Math.max(0,Math.min(1,-sec.getBoundingClientRect().top/t)),s=Math.min(3,Math.floor(p*4));
 sx.style.setProperty('--pp',p.toFixed(3));set(s);rows.forEach((r,j)=>r.style.setProperty('--p',j<s?1:j>s?0:(p*4-s).toFixed(3)))})}
function apply(){spin=mq.matches;sec.classList.toggle('spin',spin);sx.classList.toggle('spin',spin);cur=-1;
 if(spin){raf=0;onScroll()}else{rows.forEach(r=>r.style.removeProperty('--p'));set(0)}}
rows.forEach((r,j)=>{
 r.addEventListener('click',()=>{if(spin)scrollTo({top:sec.getBoundingClientRect().top+scrollY+(j+.5)/4*total(),behavior:reduce?'auto':'smooth'});else set(j)});
 r.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();r.click()}});
 r.addEventListener('mouseenter',()=>{if(!spin){hold=true;set(j)}});r.addEventListener('mouseleave',()=>{hold=false});
 r.addEventListener('focus',()=>{if(!spin){hold=true;set(j)}});r.addEventListener('blur',()=>{hold=false})});
addEventListener('scroll',onScroll,{passive:true});mq.addEventListener('change',apply);
new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){sx.classList.add('go');o.disconnect()}},{threshold:.25}).observe(sx);
new IntersectionObserver(es=>{vis=es[0].isIntersecting},{threshold:.4}).observe(sx);
apply();
if(!reduce)setInterval(()=>{if(!hold&&vis&&!spin)set((cur+1)%4)},3800);
}
