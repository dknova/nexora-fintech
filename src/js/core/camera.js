import * as THREE from 'three';
export const camera=new THREE.PerspectiveCamera(40,1,.1,80);
/* C is tweened by the scroll timeline: distance, pitch, yaw */
export const C={d:15,rx:.15,ry:.55,oy:0};
const mp={x:0,y:0,tx:0,ty:0};
addEventListener('pointermove',e=>{mp.tx=(e.clientX/innerWidth-.5)*.8;mp.ty=(e.clientY/innerHeight-.5)*.5});
export function updateCamera(){mp.x+=(mp.tx-mp.x)*.05;mp.y+=(mp.ty-mp.y)*.05;camera.position.set(Math.sin(C.ry)*Math.cos(C.rx)*C.d+mp.x,Math.sin(C.rx)*C.d-mp.y+C.oy,Math.cos(C.ry)*Math.cos(C.rx)*C.d);camera.lookAt(0,C.oy,0)}
