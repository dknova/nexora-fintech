import * as THREE from 'three';
export const gl=document.getElementById('gl');
export const R=new THREE.WebGLRenderer({canvas:gl,antialias:true,alpha:true});
R.setPixelRatio(Math.min(devicePixelRatio,2));
