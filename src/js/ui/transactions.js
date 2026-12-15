export function initTransactions(){
const feed=document.getElementById('txf'),list=document.getElementById('txl');if(!feed||!list)return;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const D=[['Stripe payout','Operating',12400,'Settled'],['AWS','Cards',-3180,'Settled'],['Payroll run','Payroll',-48200,'Pending'],['Acme Corp','Operating',8950,'Settled'],['Unknown vendor','Cards',-2990,'Flagged'],['Figma','Cards',-420,'Settled'],['Shopify','Operating',5310,'Pending']];
const C={Settled:128,Pending:14,Flagged:2};let vol=1240180,shown=vol;
const $=id=>document.getElementById(id),money=n=>(n<0?'\u2212':'+')+'$'+Math.abs(n).toLocaleString('en-US');
const ago=t=>{const s=Math.floor((Date.now()-t)/1000);return s<5?'just now':s<60?s+'s ago':Math.floor(s/60)+'m ago'};
function stats(){$('cs').textContent=C.Settled;$('cp').textContent=C.Pending;$('cf').textContent=C.Flagged;
 const b=$('txbar').children;b[0].style.flexGrow=C.Settled;b[1].style.flexGrow=C.Pending;b[2].style.flexGrow=C.Flagged}
function tween(){const to=vol,from=shown,t0=performance.now();if(reduce){shown=to;$('txv').textContent='$'+to.toLocaleString('en-US');return}
 (function f(n){const k=Math.min(1,(n-t0)/700);shown=Math.round(from+(to-from)*(1-Math.pow(1-k,3)));$('txv').textContent='$'+shown.toLocaleString('en-US');if(k<1)requestAnimationFrame(f)})(t0)}
function alertFor(d){$('alm').textContent=d[0];$('alp').textContent=money(d[2])+' \u00b7 '+d[1]+' \u00b7 unusual merchant'}
function row(d,t,fresh){const li=document.createElement('li');li.className='txi'+(fresh&&!reduce?' new':'');li.dataset.s=d[3];li.dataset.t=t;
 li.innerHTML='<span class="txav">'+d[0][0]+'</span><div><b>'+d[0]+'</b><small>'+d[1]+' \u00b7 <span class="txt">'+ago(t)+'</span></small></div><span class="txam'+(d[2]>0?' in':'')+'">'+money(d[2])+'</span><span class="txsp">'+d[3]+'</span>';
 list.prepend(li);while(list.children.length>14)list.lastChild.remove();return li}
for(let i=D.length-1;i>=0;i--)row(D[i],Date.now()-(i+1)*41000,false);
stats();alertFor(D[4]);
let k=7;
function live(){const d=D[k++%D.length],li=row(d,Date.now(),true);vol+=Math.abs(d[2]);C[d[3]]++;stats();tween();if(d[3]==='Flagged')alertFor(d);
 if(d[3]==='Pending')setTimeout(()=>{if(li.dataset.s==='Pending'){li.dataset.s='Settled';li.querySelector('.txsp').textContent='Settled';C.Pending--;C.Settled++;stats()}},7000)}
let vis=true;new IntersectionObserver(e=>{vis=e[0].isIntersecting}).observe(feed);
setInterval(()=>{if(vis&&!document.hidden)live()},2800);
setInterval(()=>list.querySelectorAll('.txi').forEach(li=>{li.querySelector('.txt').textContent=ago(+li.dataset.t)}),5000);
const fb=[...feed.querySelectorAll('.txfs button')];
const setF=f=>{feed.dataset.f=f;fb.forEach(b=>{const on=b.dataset.f===f;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)})};
fb.forEach(b=>b.addEventListener('click',()=>setF(b.dataset.f)));
$('txrev').addEventListener('click',()=>{setF('Flagged');feed.scrollIntoView({behavior:reduce?'auto':'smooth',block:'center'})});
}
