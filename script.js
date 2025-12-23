const canvas=document.getElementById('glCanvas');
const scene=new THREE.Scene();
scene.fog=new THREE.FogExp2(0x050510,.035);

const camera=new THREE.PerspectiveCamera(60,innerWidth/innerHeight,.1,1000);
camera.position.set(0,2,8);

const renderer=new THREE.WebGLRenderer({canvas,antialias:true});
renderer.setSize(innerWidth,innerHeight);

const ambient=new THREE.AmbientLight(0x111122);scene.add(ambient);
const lanternLight=new THREE.PointLight(0xffaa00,0,20);
lanternLight.position.set(0,1,0);scene.add(lanternLight);

const waterGeo=new THREE.PlaneGeometry(100,100,64,64);
const waterMat=new THREE.MeshStandardMaterial({color:0x050510,metalness:.8,roughness:.1,flatShading:true});
const water=new THREE.Mesh(waterGeo,waterMat);
water.rotation.x=-Math.PI/2;scene.add(water);

const lanternGroup=new THREE.Group();
const lGeo=new THREE.CylinderGeometry(.3,.4,.8,4);
const lMat=new THREE.MeshStandardMaterial({color:0x333333,emissive:0x000000,transparent:true,opacity:.9});
const lantern=new THREE.Mesh(lGeo,lMat);
lantern.position.y=.4;lanternGroup.add(lantern);scene.add(lanternGroup);

let isLit=false,time=0;

window.lightLantern=()=>{
isLit=true;
document.getElementById('bgm').play();
gsap.to(lanternLight,{intensity:2,duration:2});
gsap.to(lMat.color,{r:1,g:.8,b:.4,duration:2});
gsap.to(lMat.emissive,{r:1,g:.6,b:0,duration:2});
gsap.to(lanternGroup.position,{y:15,duration:20});
gsap.to(scene.fog,{density:.005,duration:10});
setTimeout(()=>{
document.getElementById('final-message').classList.remove('hidden');
document.getElementById('final-message').style.opacity=1;
},6000);
}

function animate(){
requestAnimationFrame(animate);
time+=.01;
if(!isLit){
lanternGroup.position.y=.4+Math.sin(time*2)*.1;
lanternGroup.rotation.z=Math.sin(time)*.05;
}else lanternGroup.rotation.y+=.005;
renderer.render(scene,camera);
}
animate();

addEventListener('resize',()=>{
camera.aspect=innerWidth/innerHeight;
camera.updateProjectionMatrix();
renderer.setSize(innerWidth,innerHeight);
});
