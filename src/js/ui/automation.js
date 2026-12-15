export function initAutomation(){
const root=document.getElementById('auto');if(!root)return;
const bs=[...root.querySelectorAll('.as')],out=document.getElementById('aout');
const T=['Trigger fired','Rules running','Actions executed','Report delivered'];
const L=[[['●','Month close detected · 31 Dec 23:59'],['●','Balance alert armed: Operating below $50K'],['●','Watching 3 accounts and 2 card programmes']],
[['✓','412 transactions categorised'],['✓','3 accounts reconciled to the ledger'],['!','1 line over budget: Cloud spend +12%']],
[['→','Reminders sent for 3 late invoices ($18.4K)'],['→','$25K moved from Reserve to Operating'],['→','#finance alerted in Slack']],
[['✓','Board summary generated · 6 pages'],['✓','Sent to your inbox and the board list'],['✓','Archived with an audit trail']]];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const sec=document.getElementById('automation'),mq=matchMedia('(min-width:861px) and (min-height:700px)');
let cur=-1,hold=false,vis=false,spin=false;
function set(i){if(i===cur)return;cur=i;root.style.setProperty('--i',i);
 bs.forEach((b,j)=>{b.classList.toggle('on',j===i);b.classList.toggle('done',j<i);b.setAttribute('aria-pressed',j===i)});
 out.innerHTML='<div class="ahd"><i></i>Live · step '+(i+1)+' of 4 · '+T[i]+(spin?' · keep scrolling':'')+'</div>'+L[i].map((l,k)=>'<div class="ln" style="animation-delay:'+(k*.18)+'s"><span>'+l[0]+'</span>'+l[1]+'</div>').join('')}
const total=()=>sec.offsetHeight-innerHeight;
function onScroll(){if(!spin)return;const t=total();if(t<=0)return;const p=Math.max(0,Math.min(1,-sec.getBoundingClientRect().top/t));set(Math.min(3,Math.floor(p*4)))}
function apply(){spin=mq.matches;sec.classList.toggle('spin',spin);cur=-1;onScroll();if(!spin)set(0)}
bs.forEach((b,j)=>{b.addEventListener('click',()=>{if(spin)scrollTo({top:sec.getBoundingClientRect().top+scrollY+(j+.5)/4*total(),behavior:reduce?'auto':'smooth'});else set(j)});
 b.addEventListener('mouseenter',()=>{if(!spin){hold=true;set(j)}});b.addEventListener('mouseleave',()=>{hold=false});b.addEventListener('focus',()=>{if(!spin){hold=true;set(j)}});b.addEventListener('blur',()=>{hold=false})});
addEventListener('scroll',onScroll,{passive:true});mq.addEventListener('change',apply);
set(0);apply();
new IntersectionObserver(e=>{vis=e[0].isIntersecting},{threshold:.4}).observe(root);
if(!reduce)setInterval(()=>{if(!hold&&vis&&!spin)set((cur+1)%4)},3400);
}
