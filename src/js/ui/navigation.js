export function initNavigation(){
 const links=[...document.querySelectorAll('nav .l a')];
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.style.opacity=a.getAttribute('href')=='#'+e.target.id?1:.6)}),{rootMargin:'-45% 0px -45% 0px',threshold:0});
 document.querySelectorAll('.sec').forEach(s=>io.observe(s));
}
