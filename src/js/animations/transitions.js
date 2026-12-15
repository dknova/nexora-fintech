import {gsap} from '../scroll/scroll-engine.js';
export function initReveals(){
gsap.utils.toArray('.rv').forEach(el=>gsap.from(el,{y:40,opacity:0,duration:.8,scrollTrigger:{trigger:el,start:'top 90%'}}));

}
