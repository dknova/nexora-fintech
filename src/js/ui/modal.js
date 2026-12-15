export function initModal(){
/* ===== MODAL: working demo / trial request form ===== */
const dlg=document.getElementById('demo'),fm=document.getElementById('demoForm'),dn=dlg.querySelector('.done'),esc=v=>v.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
document.addEventListener('click',e=>{const b=e.target.closest('a.btn');if(!b||b.getAttribute('href')!=='#cta')return;e.preventDefault();
 dlg.querySelector('h3').textContent=/trial/i.test(b.textContent)?'Start your 14-day free trial':'Book a demo';fm.reset();fm.hidden=false;dn.hidden=true;dlg.showModal()});
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
fm.addEventListener('submit',e=>{e.preventDefault();const d=Object.fromEntries(new FormData(fm));
 dn.innerHTML=`<h3>Thanks, ${esc(d.name)}.</h3><p class="mut">Request NX-${Math.random().toString(36).slice(2,8).toUpperCase()} received for ${esc(d.company)}. We will email ${esc(d.email)} within one business day.</p><button class="btn o" onclick="this.closest('dialog').close()">Close</button>`;fm.hidden=true;dn.hidden=false});
}
