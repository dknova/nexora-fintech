import * as THREE from 'three';
import {gl,R} from './renderer.js';
import {scene,root} from './scene.js';
import {camera,updateCamera} from './camera.js';
import {updatePanels} from '../scene/dashboard-panels.js';
export function resize(){R.setSize(innerWidth,innerHeight,false);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();root.scale.setScalar(Math.min(1,camera.aspect/1.45))}
export function dispose(){scene.traverse(o=>{o.geometry&&o.geometry.dispose();o.material&&(o.material.map&&o.material.map.dispose(),o.material.dispose())});R.dispose()}
export function start(){addEventListener('resize',resize);resize();addEventListener('pagehide',dispose);const clock=new THREE.Clock();
 (function loop(){requestAnimationFrame(loop);if(+getComputedStyle(gl).opacity<.01)return;updatePanels(clock.getElapsedTime());updateCamera();R.render(scene,camera)})()}
