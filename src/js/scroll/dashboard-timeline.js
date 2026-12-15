import {gsap} from './scroll-engine.js';
import {gl} from '../core/renderer.js';
import {C} from '../core/camera.js';
import {panels} from '../scene/dashboard-panels.js';
export function buildDashboardTimeline(){
const tl=gsap.timeline({defaults:{ease:'none'},scrollTrigger:{trigger:'.seq',start:'top top',end:'+=520%',pin:true,scrub:1,onUpdate:q=>{document.querySelector('.prog i').style.transform='scaleX('+q.progress+')'}}});
tl.to(panels.map(p=>p.userData),{a:1,duration:2.2,stagger:.2,ease:'power3.inOut'},2)   /* stages 2-3: move + assemble */
  .to(C,{d:12.2,ry:0,rx:.1,oy:-1.15,duration:3.2,ease:'power2.inOut'},2)
  .to(C,{d:5.4,rx:.04,oy:0,duration:1.8,ease:'power2.inOut'},6)                              /* stage 4: camera closes in */
  .to(C,{d:2.4,duration:1.6,ease:'power2.in'},8.4)
  .to(gl,{opacity:0,duration:1},9.6)                                                    /* stage 5: hand off to HTML */
  .to({},{duration:.01},10.99);
const at=[[0,1.6],[2.2,4.4],[4.8,6.2],[6.4,8.2],[8.6,10.4]];
document.querySelectorAll('.st').forEach((el,i)=>{if(i)tl.fromTo(el,{autoAlpha:0,y:30},{autoAlpha:1,y:0,duration:.5},at[i][0]);tl.to(el,{autoAlpha:0,y:-20,duration:.4},at[i][1])});
tl.to('.hint',{opacity:0,duration:.3},.6);
}
