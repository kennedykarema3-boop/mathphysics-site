import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js";
import { OrbitControls } from "https://cdn.jsdelivr.net/npm/three@0.180.0/examples/jsm/controls/OrbitControls.js";

const host=document.getElementById("sim-three-container");
const fallback=document.getElementById("sim-canvas");
if(!host||!fallback) throw new Error("3D laboratory mount point is missing.");
fallback.style.display="none";
const loading=host.querySelector(".sim-three-loading");
const scene=new THREE.Scene();
scene.background=new THREE.Color(0xeaf1f6);
scene.fog=new THREE.Fog(0xeaf1f6,15,32);
const camera=new THREE.PerspectiveCamera(38,1,.1,100);
camera.position.set(8,6.5,10);
let renderer;
try{
 renderer=new THREE.WebGLRenderer({antialias:true,alpha:false,powerPreference:"high-performance"});
}catch(error){
 if(loading) loading.textContent="WebGL is unavailable in this browser or device. Try an updated Chrome, Edge or Firefox browser with hardware acceleration enabled.";
 throw error;
}
renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
renderer.shadowMap.enabled=true;
renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.toneMapping=THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure=1.15;
renderer.domElement.setAttribute("aria-label","Interactive 3D physics laboratory. Drag to orbit and scroll to zoom.");
host.appendChild(renderer.domElement);
// Image-based lighting gives the steel, glass and rubber realistic reflections.
import("https://cdn.jsdelivr.net/npm/three@0.180.0/examples/jsm/environments/RoomEnvironment.js").then(({RoomEnvironment})=>{const pmrem=new THREE.PMREMGenerator(renderer);scene.environment=pmrem.fromScene(new RoomEnvironment(),.04).texture;scene.environmentIntensity=.55;pmrem.dispose();}).catch(()=>{});
const orbit=new OrbitControls(camera,renderer.domElement);
orbit.enableDamping=true;orbit.dampingFactor=.06;orbit.minDistance=5;orbit.maxDistance=22;orbit.maxPolarAngle=Math.PI*.48;orbit.target.set(0,1.25,0);
scene.add(new THREE.HemisphereLight(0xdcecff,0x6b5947,1.2));
const key=new THREE.DirectionalLight(0xffffff,3.2);key.position.set(-5,10,7);key.castShadow=true;key.shadow.mapSize.set(2048,2048);key.shadow.camera.left=-10;key.shadow.camera.right=10;key.shadow.camera.top=10;key.shadow.camera.bottom=-10;key.shadow.bias=-.0004;key.shadow.normalBias=.03;scene.add(key);
const fill=new THREE.DirectionalLight(0x9bcaff,1.15);fill.position.set(7,5,-6);scene.add(fill);
const rim=new THREE.PointLight(0xffd7a0,55,18);rim.position.set(0,7,-5);scene.add(rim);

const mat=(color,roughness=.55,metalness=0,extra={})=>new THREE.MeshStandardMaterial({color,roughness,metalness,...extra});
const M={steel:mat(0x9eabb5,.28,.82),dark:mat(0x263746,.4,.55),blue:mat(0x347da8,.32,.35),glass:mat(0x9ed9ee,.12,.05,{transparent:true,opacity:.28,side:THREE.DoubleSide}),rubber:mat(0x222a31,.85),wood:mat(0x9a7048,.72),brass:mat(0xc49a45,.28,.72),red:mat(0xd45a48,.32,.25),green:mat(0x398a68,.32,.2),white:mat(0xe8edf0,.34),amber:mat(0xf0a43a,.3,.12),water:mat(0x4aa8d8,.18,.05,{transparent:true,opacity:.58}),copper:mat(0xb66c3b,.3,.7)};
const root=new THREE.Group();scene.add(root);
const rulerGroup=new THREE.Group();scene.add(rulerGroup);rulerGroup.visible=false;
const probeGroup=new THREE.Group();scene.add(probeGroup);probeGroup.visible=false;
const floor=new THREE.Mesh(new THREE.PlaneGeometry(200,200),mat(0xd5dfe6,.9));floor.rotation.x=-Math.PI/2;floor.position.y=-.04;floor.receiveShadow=true;scene.add(floor);
const grid=new THREE.GridHelper(30,60,0x9baebc,0xc5d1da);grid.position.y=-.025;scene.add(grid);
const bench=new THREE.Mesh(new THREE.BoxGeometry(9,.35,5),mat(0x596b78,.48,.2));bench.position.set(0,.85,0);bench.castShadow=true;bench.receiveShadow=true;scene.add(bench);
const top=new THREE.Mesh(new THREE.BoxGeometry(9,.12,5),mat(0xb5c2ca,.28,.12));top.position.set(0,1.08,0);top.castShadow=true;top.receiveShadow=true;scene.add(top);
function mesh(g,m,x=0,y=0,z=0,parent=root){const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o;}
function box(x,y,z,sx,sy,sz,m){return mesh(new THREE.BoxGeometry(sx,sy,sz),m,x,y,z);}
function cyl(x,y,z,r1,r2,h,m,segments=32){return mesh(new THREE.CylinderGeometry(r1,r2,h,segments),m,x,y,z);}
function sphere(x,y,z,r,m){return mesh(new THREE.SphereGeometry(r,28,18),m,x,y,z);}
function rod(a,b,r,m){const A=new THREE.Vector3(...a),B=new THREE.Vector3(...b),d=new THREE.Vector3().subVectors(B,A);const o=mesh(new THREE.CylinderGeometry(r,r,d.length(),16),m,...A.clone().add(B).multiplyScalar(.5).toArray());o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());return o;}
function label(text,x,y,z,color="#203344"){const c=document.createElement("canvas");c.width=512;c.height=96;const g=c.getContext("2d");g.fillStyle="rgba(255,255,255,.88)";g.fillRect(0,0,512,96);g.fillStyle=color;g.font="bold 34px system-ui";g.fillText(text,18,62);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;const o=mesh(new THREE.PlaneGeometry(2.7,.5),new THREE.MeshBasicMaterial({map:t,transparent:true,side:THREE.DoubleSide}),x,y,z);o.userData.billboard=true;return o;}
function stand(x=0,z=0){box(x,1.22,z,.22,.12,.22,M.dark);rod([x,1.28,z],[x,4.2,z],.045,M.steel);rod([x-.65,1.35,z],[x+.65,1.35,z],.035,M.steel);}
function ruler(length=4,y=1.25,z=1.5){box(0,y,z,length,.045,.16,M.white);for(let i=0;i<=40;i++){const x=-length/2+i*length/40;box(x,y+.03,z,.018,i%5===0?.18:.08,.025,M.dark);}}
function beaker(x=0,z=0){cyl(x,1.8,z,.55,.45,1.2,M.glass);cyl(x,1.23,z,.55,.55,.08,M.steel);cyl(x,1.62,z,.49,.49,.05,M.water);for(let i=0;i<4;i++)box(x+.42,1.4+i*.18,z,.12,.018,.018,M.white);}
function thermometer(x,z,y=2.2){rod([x,y-0.65,z],[x,y+.7,z],.035,M.white);sphere(x,y-.62,z,.09,M.red);box(x,y+.2,z,.08,.75,.08,M.white);}
function clearRoot(){while(root.children.length){const o=root.children.pop();o.geometry?.dispose();if(Array.isArray(o.material))o.material.forEach(m=>m.dispose());else o.material?.dispose();}}
let currentId="newton",builtId=null,extraKey=null,phase=0,playing=true,speed=1,measurements={},tween=null;
const readValues=()=>Object.fromEntries([...document.querySelectorAll("#sim-controls input[data-key]")].map(e=>[e.dataset.key,Number(e.value)]));
function build(id,v){
 clearRoot();measurements={};
 const add=(k,obj)=>measurements[k]=obj;
 if(id==="newton"){
  box(-1,1.32,0,2.5,.18,1.1,M.blue);for(const x of [-1.65,-.35]){cyl(x,1.23,.48,.22,.22,.13,M.rubber);cyl(x,1.23,-.48,.22,.22,.13,M.rubber);}
  rod([.25,1.3,0],[2,1.3,0],.035,M.copper);cyl(2,1.12,0,.16,.16,.25,M.brass);label("Dynamics trolley",-1.3,2.2,0);label("Applied force",1.2,2.3,0);
  add("trolley",root.children[0]);
 }else if(id==="ohm"||id==="series"){
  box(0,1.18,0,4.8,.12,2.4,M.green);
  const points=[[-1.8,1.35,-.65],[1.7,1.35,-.65],[1.7,1.35,.65],[-1.8,1.35,.65],[-1.8,1.35,-.65]];
  for(let i=0;i<4;i++)rod(points[i],points[i+1],.035,M.copper);
  box(-1.5,1.55,-.65,.7,.38,.4,M.dark);box(-1.5,1.78,-.65,.35,.08,.12,M.red);
  for(let i=0;i<(id==="series"?2:1);i++){cyl(.2+i*1.05,1.45,-.65,.17,.17,.6,M.brass,24);rod([-.1+i*1.05,1.45,-.65],[.1+i*1.05,1.45,-.65],.035,M.dark);}
  label("DC supply",-2.2,2.2,0);label("Resistor",-0.1,2.2,-.65);add("board",root.children[0]);
 }else if(id==="wave"){
  box(0,1.2,0,5,.12,2,M.blue);for(let i=0;i<12;i++){const x=-2.3+i*.42;const o=sphere(x,1.55,0,.12,M.amber);o.userData.waveIndex=i;add("wave"+i,o);}
  rod([-2.5,1.45,0],[2.5,1.45,0],.025,M.steel);label("Wave propagation",-1.2,2.3,0);
 }else if(id==="refraction"){
  box(0,1.35,0,3.3,.5,2.2,M.glass);
    label("Glass block",-1,2,0);label("Incident ray",-2.2,3.1,0);
 }else if(id==="moments"){
  cyl(0,1.38,0,.28,.28,.35,M.brass);box(0,1.75,0,5,.16,.35,M.wood);
  for(const x of [-1.8,1.8]){rod([x,1.85,0],[x,2.6,0],.06,M.red);cyl(x,2.7,0,.2,.2,.18,M.brass);}
  label("Pivot",-0.3,2.2,.4);label("Load",-2.2,3,0);
 }else if(id==="liquid"){
  box(0,2,0,2.5,1.9,1.8,M.glass);box(0,1.85,0,2.3,1.4,1.6,M.water);
  for(let i=0;i<5;i++){const y=1.35+i*.3;rod([1.3,y,0],[1.8,y,0],.025,M.red);}
  label("Liquid column",-1,3.3,0);label("Depth",-2,1.6,0);
 }else if(id==="thermal"){
  rod([-2,1.45,0],[2,1.45,0],.12,M.copper);for(let x=-1.7;x<1.8;x+=.35)cyl(x,1.45,0,.13,.13,.05,M.brass);
  box(0,1.18,0,5,.08,1.2,M.dark);label("Metal rod",-1,2.2,0);
 }else if(id==="radioactive"){
  box(0,1.35,0,3.6,.18,2.2,M.dark);for(let i=0;i<48;i++){const x=-1.65+(i%12)*.3,z=-.8+Math.floor(i/12)*.5;sphere(x,1.55,z,.07,i%3===0?M.red:M.green);}
  label("Radioactive sample",-1,2.3,0);
 }else if(id==="density"){
  box(0,1.9,0,3.2,1.5,2.2,M.glass);box(0,1.7,0,3,1.1,2,M.water);const obj=box(0,1.75,0,.75,.75,.75,M.amber);add("floatingObject",obj);label("Displacement tank",-1.2,3,0);
 }else if(id==="pendulum"){
  stand(-.3,0);const bob=sphere(0,2.1,0,.27,M.amber);rod([-.3,4.1,0],[0,2.1,0],.025,M.steel);add("bob",bob);label("Pendulum bob",.3,2.4,0);ruler(2,1.25,1);
 }else if(id==="hooke"){
  stand(-.3,0);const spring= new THREE.Group();root.add(spring);for(let i=0;i<12;i++){const a=i/12*Math.PI*2,b=(i+1)/12*Math.PI*2;rod([Math.cos(a)*.2,3.6-i*.12,0],[Math.cos(b)*.2,3.6-(i+1)*.12,0],.025,M.brass);}const load=box(0,1.9,0,.55,.45,.55,M.blue);add("load",load);label("Helical spring",.3,3.4,0);
 }else if(id==="projectile"){
  box(-.5,1.3,0,4.5,.18,1.2,M.wood);const launcher=cyl(-2.1,1.7,0,.16,.16,1.2,M.dark);launcher.rotation.z=Math.PI/2;const ball=sphere(-1.5,2,0,.16,M.amber);add("projectile",ball);label("Launch platform",-2,2.5,0);
 }else if(id==="shm"){
  stand(-.3,0);rod([-.3,4.1,0],[-.3,3.3,0],.025,M.steel);const spring=box(-.3,2.75,0,.1,1,.1,M.brass);const mass=sphere(-.3,2.1,0,.25,M.blue);add("oscillator",mass);add("spring",spring);label("Equilibrium position",.2,2.3,0);
 }else if(id==="calorimetry"){
  beaker(0,0);thermometer(.25,.1,2.6);rod([-.5,1.2,0],[.5,1.2,0],.04,M.red);label("Insulated calorimeter",-1,3.1,0);
 }else if(id==="gas-law"){
  cyl(0,2.1,0,.8,.8,1.8,M.glass);cyl(0,1.35,0,.72,.72,.08,M.water);rod([0,2.9,0],[0,3.5,0],.12,M.steel);box(0,3.55,0,1.3,.15,1.3,M.dark);for(let i=0;i<18;i++)sphere(Math.sin(i*5)*.5,1.7+(i%5)*.22,Math.cos(i*3)*.5,.045,M.amber);label("Gas syringe",-1,3.9,0);
 }
 if(id==="newton"||id==="ohm"||id==="series"||id==="wave"||id==="refraction"||id==="moments"||id==="liquid"||id==="thermal"||id==="radioactive"||id==="density"||id==="pendulum"||id==="hooke"||id==="projectile"||id==="shm"||id==="calorimetry"||id==="gas-law"){}
}
/* ---------- Camera framing, live apparatus visuals and effects ---------- */
// Each practical gets a camera position that frames its apparatus.
const FRAMES={
 default:{target:[0,1.25,0],pos:[8,6.5,10]},
 newton:{target:[0,1.5,0],pos:[7,5.5,9]},
 ohm:{target:[0,1.4,0],pos:[7.5,6,9]},
 series:{target:[0,1.4,0],pos:[7.5,6,9]},
 wave:{target:[0,1.6,0],pos:[6.5,5,9]},
 refraction:{target:[0,1.9,0],pos:[6,5,8]},
 moments:{target:[0,2,0],pos:[7,5,8.5]},
 liquid:{target:[0,2.2,0],pos:[6,5,7]},
 thermal:{target:[0,1.4,0],pos:[6.5,4.5,8]},
 radioactive:{target:[0,1.8,0],pos:[6,5.5,7.5]},
 density:{target:[0,2,0],pos:[6,5,7.5]},
 pendulum:{target:[0,2.4,0],pos:[6.5,4.5,8.5]},
 hooke:{target:[0,2.4,0],pos:[6,4.5,8]},
 projectile:{target:[0,2.8,0],pos:[8,6,13]},
 shm:{target:[0,2.4,0],pos:[6,4.5,8]},
 calorimetry:{target:[0,2,0],pos:[5.5,4.5,6.5]},
 "gas-law":{target:[0,2.6,0],pos:[6,4.5,7.5]}
};
function startFrameTween(id){
 const f=FRAMES[id]||FRAMES.default;
 tween={t:0,fromP:camera.position.clone(),fromT:orbit.target.clone(),toP:new THREE.Vector3(...f.pos),toT:new THREE.Vector3(...f.target)};
}
const easeInOut=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
const backWall=new THREE.Mesh(new THREE.PlaneGeometry(40,12),mat(0xdbe6ee,.95));backWall.position.set(0,5,-7.5);backWall.receiveShadow=true;scene.add(backWall);
const extras=new THREE.Group();scene.add(extras);
const extraMat={
 ray:mat(0xf0a43a,.3,.1,{emissive:0x5a3300}),
 refracted:mat(0xd45a48,.3,.1,{emissive:0x4a1010}),
 path:new THREE.MeshBasicMaterial({color:0x1976b8,transparent:true,opacity:.8}),
 electron:mat(0x2a6fd0,.25,.2,{emissive:0x0d2a66})
};
function clearExtras(){while(extras.children.length){const o=extras.children.pop();o.geometry?.dispose();}}
function xRod(a,b,r,m){const A=new THREE.Vector3(...a),B=new THREE.Vector3(...b),d=new THREE.Vector3().subVectors(B,A),o=new THREE.Mesh(new THREE.CylinderGeometry(r,r,d.length(),14),m);o.position.copy(A).add(B).multiplyScalar(.5);o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());extras.add(o);return o;}
function xDot(x,y,z,r,m){const o=new THREE.Mesh(new THREE.SphereGeometry(r,14,10),m);o.position.set(x,y,z);extras.add(o);return o;}
// Light ray through the glass block, from Snell's law: n1 sin i = n2 sin r (air n = 1)
function buildRefraction(v){
 const i=THREE.MathUtils.degToRad(Math.min(85,Math.max(5,v.incidence||45))),n=Math.max(1,v.index||1.5);
 const r=Math.asin(Math.min(1,Math.sin(i)/n)),L=2.2;
 const P=[0,1.6,-.1],S=[-Math.sin(i)*L,1.6+Math.cos(i)*L,-.1],Q=[Math.min(1.5,.5*Math.tan(r)),1.1,-.1];
 xRod(S,P,.035,extraMat.ray);
 xRod(P,Q,.035,extraMat.refracted);
 xRod([0,1.6,-.1],[0,3.4,-.1],.012,extraMat.path);
 xDot(P[0],P[1],P[2],.06,extraMat.refracted);
}
// Dotted path of the projectile, matching the moving ball's equations
function buildTrajectory(v){
 const u=v.speed||20,a=(v.angle||45)*Math.PI/180,g=v.gravity||9.8,T=2*u*Math.sin(a)/g,N=36;
 for(let k=0;k<=N;k++){const tt=T*k/N;xDot(-1.5+u*Math.cos(a)*tt*.12,2+(u*Math.sin(a)*tt-.5*g*tt*tt)*.12,0,.035,extraMat.path);}
}
// Circuit loop used to show charge carriers moving at a speed set by the current
const LOOP=[[-1.8,1.35,-.65],[1.7,1.35,-.65],[1.7,1.35,.65],[-1.8,1.35,.65]];
const loopLen=LOOP.map((a,k)=>{const b=LOOP[(k+1)%4];return Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]);});
const perimeter=loopLen.reduce((s,x)=>s+x,0);
function loopPoint(s){
 let d=((s%perimeter)+perimeter)%perimeter;
 for(let k=0;k<4;k++){
  if(d<=loopLen[k]){const a=LOOP[k],b=LOOP[(k+1)%4],f=loopLen[k]?d/loopLen[k]:0;return [a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,a[2]+(b[2]-a[2])*f];}
  d-=loopLen[k];
 }
 return LOOP[0];
}
let carriers=[];
// Rebuilds effect geometry only when a relevant value changes, then animates it every frame
function updateExtras(id,v){
 const sig=id+JSON.stringify(v);
 if(sig!==extraKey){
  extraKey=sig;clearExtras();carriers=[];
  if(id==="refraction")buildRefraction(v);
  else if(id==="projectile")buildTrajectory(v);
  else if(id==="ohm"||id==="series")for(let k=0;k<12;k++)carriers.push(xDot(0,0,0,.075,extraMat.electron));
 }
 if(carriers.length){
  const R=id==="series"?(v.r1||10)+(v.r2||20):(v.resistance||6);
  const I=Math.min(6,(v.voltage||12)/Math.max(.1,R));
  carriers.forEach((c,k)=>{const p=loopPoint(phase*.9*I+k*perimeter/carriers.length);c.position.set(p[0],p[1],p[2]);});
 }
}

function updateScene(){
 const title=document.getElementById("sim-title")?.textContent||"";
 const active=document.querySelector(".sim-list-button.active");const id=active?.dataset.id||"newton";const v=readValues();
 if(id!==builtId){builtId=id;currentId=id;build(id,v);startFrameTween(id);}
 updateExtras(id,v);
 const t=phase;
 if(measurements.trolley){const acceleration=(v.force||20)/(v.mass||5);const displacement=Math.min(1.1,.5*acceleration*Math.pow((t%2)*.45,2));measurements.trolley.position.x=-1+displacement;}
 if(measurements.bob){const L=Math.max(.5,Math.min(2.8,v.length||1));const a=(v.angle||20)*Math.PI/180*Math.sin(t*Math.sqrt((v.gravity||9.8)/Math.max(.1,v.length||1)));measurements.bob.position.set(-.3+Math.sin(a)*L*1.3,4.1-Math.cos(a)*L*1.3,0);}
 if(measurements.load){measurements.load.position.y=2.6-Math.min(1.1,(v.load||2)/(v.stiffness||25)*2.8);}
 if(measurements.floatingObject){const density=(v.mass||2)/(v.volume||.002);measurements.floatingObject.position.y=density<(v.fluidDensity||1000)?2.15+Math.sin(t*2)*.05:1.45;}
 if(measurements.projectile){const u=v.speed||20,a=(v.angle||45)*Math.PI/180,g=v.gravity||9.8,T=2*u*Math.sin(a)/g,tt=(t%(T||1));measurements.projectile.position.set(-1.5+u*Math.cos(a)*tt*.12,2+u*Math.sin(a)*tt*.12-.5*g*tt*tt*.12,0);}
 if(measurements.oscillator){const x=(v.amplitude||.2)*Math.cos(2*Math.PI*(v.frequency||1)*t)*2;measurements.oscillator.position.y=2.1+x;measurements.spring.position.y=2.75+x*.5;}
 if(id==="wave"){const lambda=Math.max(.2,Math.min(5,v.wavelength||2))*.5,k=2*Math.PI/lambda,w=2*Math.PI*(v.frequency||5)*.35;for(const o of root.children){if(o.userData.waveIndex!==undefined)o.position.y=1.55+.42*Math.sin(k*o.position.x-w*t);}}
 const metrics=[...document.querySelectorAll("#sim-results .sim-result")].map(e=>(e.querySelector("span")?.textContent||"")+" — "+(e.querySelector("strong")?.textContent||"")).join("  |  ");
 const readout=document.getElementById("sim-measurement-readout");if(readout)readout.textContent=(metrics||title)+"  ·  model time "+t.toFixed(1)+" s";
}
const rulerButton=document.getElementById("sim-ruler-toggle"),probeButton=document.getElementById("sim-probe-toggle");
let rulerOn=false,probeOn=false;
function makeRuler(){
 while(rulerGroup.children.length){const o=rulerGroup.children.pop();o.geometry?.dispose();o.material?.dispose();}
 mesh(new THREE.BoxGeometry(4,.055,.18),M.white,0,1.3,1.75,rulerGroup);
 for(let i=0;i<=40;i++){const x=-2+i*.1;mesh(new THREE.BoxGeometry(.018,i%5===0?.17:.08,.025),M.dark,x,1.34,1.75,rulerGroup);}
 for(let i=0;i<5;i++){mesh(new THREE.BoxGeometry(.018,.2,.025),M.red,-2+i,1.36,1.75,rulerGroup);}
}
function makeProbe(){
 while(probeGroup.children.length){const o=probeGroup.children.pop();o.geometry?.dispose();o.material?.dispose();}
 const shaft=mesh(new THREE.CylinderGeometry(.035,.035,1.7,16),M.steel,2.2,2.5,1.2,probeGroup);
 shaft.rotation.z=-.55;
 mesh(new THREE.ConeGeometry(.09,.22,20),M.red,1.76,1.78,1.2,probeGroup).rotation.z=-.55;
 mesh(new THREE.SphereGeometry(.12,20,12),M.amber,2.2,3.4,1.2,probeGroup);
}
rulerButton?.addEventListener("click",()=>{rulerOn=!rulerOn;if(rulerOn)makeRuler();rulerGroup.visible=rulerOn;rulerButton.textContent="Ruler: "+(rulerOn?"on":"off");rulerButton.setAttribute("aria-pressed",String(rulerOn));});
probeButton?.addEventListener("click",()=>{probeOn=!probeOn;if(probeOn)makeProbe();probeGroup.visible=probeOn;probeButton.textContent="Measurement probe: "+(probeOn?"on":"off");probeButton.setAttribute("aria-pressed",String(probeOn));});
document.getElementById("sim-play-toggle")?.addEventListener("click",()=>{playing=!playing;});
document.getElementById("sim-speed")?.addEventListener("change",e=>{speed=Number(e.target.value)||1;});
document.getElementById("sim-view-reset")?.addEventListener("click",()=>{const f=FRAMES[currentId]||FRAMES.default;tween=null;camera.position.set(...f.pos);orbit.target.set(...f.target);orbit.update();});
for(const [id,dx] of [["sim-view-left",-.8],["sim-view-right",.8]])document.getElementById(id)?.addEventListener("click",()=>{const p=camera.position.clone().sub(orbit.target);p.applyAxisAngle(new THREE.Vector3(0,1,0),dx);camera.position.copy(orbit.target).add(p);orbit.update();});
document.getElementById("sim-view-zoom-in")?.addEventListener("click",()=>{camera.position.sub(orbit.target).multiplyScalar(.88).add(orbit.target);orbit.update();});
document.getElementById("sim-view-zoom-out")?.addEventListener("click",()=>{camera.position.sub(orbit.target).multiplyScalar(1.12).add(orbit.target);orbit.update();});
const observer=new MutationObserver(()=>updateScene());observer.observe(document.getElementById("sim-title"),{childList:true,characterData:true,subtree:true});observer.observe(document.getElementById("sim-controls"),{childList:true,subtree:true});observer.observe(document.getElementById("sim-results"),{childList:true,subtree:true});
const resize=()=>{const w=Math.max(320,host.clientWidth),h=Math.max(260,host.clientHeight||420);renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();};new ResizeObserver(resize).observe(host);resize();updateScene();if(loading)loading.remove();
function animate(){
 requestAnimationFrame(animate);
 if(playing)phase+=.016*speed;
 updateScene();
 if(tween){
  tween.t=Math.min(1,tween.t+.025);
  const e=easeInOut(tween.t);
  camera.position.lerpVectors(tween.fromP,tween.toP,e);
  orbit.target.lerpVectors(tween.fromT,tween.toT,e);
  if(tween.t>=1)tween=null;
 }
 // Text labels turn to face the viewer so they stay readable from any angle
 for(const o of root.children)if(o.userData.billboard)o.quaternion.copy(camera.quaternion);
 orbit.update();
 renderer.render(scene,camera);
}
animate();

// Practical procedures, calibrated simulated readings and data analysis.
const practicalSteps={
newton:["Level the runway and check that the trolley moves freely.","Measure trolley mass with a balance.","Apply a known resultant force and measure it.","Release from rest; time travel over a fixed distance.","Repeat while varying force but keeping mass constant.","Calculate acceleration and compare with F=ma."],
ohm:["Connect the ammeter in series and voltmeter in parallel.","Check polarity and meter ranges before switching on.","Vary supply voltage and record current for each setting.","Allow the resistor to cool between readings if it warms.","Plot current against voltage; gradient is 1/R.","Switch off before changing circuit connections."],
series:["Measure each resistor with the supply disconnected.","Connect in series and measure total resistance/current.","Reconnect in parallel and repeat at the same voltage.","Measure branch currents if possible.","Compare measured and calculated equivalent resistance.","Never change wiring while the supply is on."],
wave:["Set up a steady wave source in the same medium.","Measure several wavelengths and divide by their number.","Measure frequency with a timer or source setting.","Repeat at different frequencies.","Calculate wave speed using v=fλ.","Keep electrical equipment dry near a ripple tank."],
refraction:["Trace the transparent block on paper.","Draw a normal at the point of incidence.","Direct a narrow ray at a measured incidence angle.","Mark the incident and emergent rays.","Measure angles from the normal and calculate n=sin(i)/sin(r).","Never look directly into the ray box."],
moments:["Balance the metre rule on a pivot.","Place a known load at a measured distance from pivot.","Add a second load until the rule is horizontal.","Measure perpendicular distances from the pivot.","Compare clockwise and anticlockwise moments.","Secure loads and do not overload the rule."],
liquid:["Fill a transparent vessel with liquid of known density.","Measure depth below the free surface.","Measure pressure at each depth with a sensor/manometer.","Repeat at several depths with density unchanged.","Plot pressure against depth; gradient is ρg.","Read liquid levels at eye height and clean spills."],
thermal:["Measure initial rod length and room temperature.","Set up the expansion apparatus and dial gauge.","Heat the rod uniformly by a measured temperature rise.","Wait for temperature to stabilise and record expansion.","Calculate α=ΔL/(L₀ΔT).","Use heat protection; do not touch hot metal."],
radioactive:["Use simulated counts only; do not handle real sources.","Record initial and background count rates separately.","Take readings at equal time intervals.","Subtract background count rate.","Plot corrected count rate against time and find half-life.","Real sources require licensed supervision and shielding."],
density:["Measure object mass using a balance.","Find volume by dimensions or water displacement.","Calculate density=m/V in consistent SI units.","Measure displaced liquid volume if required.","Compare object and fluid densities.","Keep water away from electrical balances."],
pendulum:["Measure length from pivot to centre of bob.","Displace by a small angle and release without pushing.","Time 10–20 complete oscillations.","Repeat and calculate mean period.","Plot T² against L to test the pendulum relation.","Keep the stand stable and swing angle small."],
hooke:["Measure spring's original length without a load.","Add known loads gradually and let spring settle.","Measure extension, not total length.","Repeat readings and find mean extension.","Plot load against extension to find spring constant.","Do not exceed elastic limit."],
projectile:["Measure launch height and set angle with a protractor.","Set the initial speed.","Launch without changing height or angle.","Measure horizontal range to first impact.","Repeat at several angles and compare with theory.","Keep the landing area clear."],
shm:["Measure oscillating mass and equilibrium position.","Displace a small distance and release.","Time several complete oscillations.","Repeat for different masses or spring constants.","Plot T² against mass where appropriate.","Secure support and keep spring within elastic limit."],
calorimetry:["Measure water mass and initial temperature.","Measure heated sample mass and temperature.","Transfer sample quickly into insulated calorimeter.","Stir gently and record final stable temperature.","Apply heat lost=heat gained.","Use protection when handling hot water or metal."],
"gas-law":["Trap a fixed mass of gas in a sealed syringe.","Record initial volume and pressure at stable temperature.","Change volume in steps and wait for pressure to stabilise.","Record pressure and volume for each setting.","Plot P against 1/V to test Boyle's law.","Do not over-pressurise the apparatus."]
};
const instrumentLeastCount={ruler:.001,vernier:.0001,micrometer:.00001,stopwatch:.01,ammeter:.01,voltmeter:.01,thermometer:.5,newton:.1};
const instrumentLabel={ruler:"Metre rule",vernier:"Vernier calipers",micrometer:"Micrometer screw gauge",stopwatch:"Stopwatch",ammeter:"Ammeter",voltmeter:"Voltmeter",thermometer:"Thermometer",newton:"Newton meter"};
let recordedTrials=[],latestReading=null;
const el=id=>document.getElementById(id);
function currentExperiment(){return document.querySelector(".sim-list-button.active")?.dataset.id||"newton";}
function populateAnalysisSelectors(){
 const target=el("sim-measure-target"),axis=el("sim-graph-x");
 if(target){const old=target.value;target.replaceChildren(new Option("Choose result quantity",""));document.querySelectorAll("#sim-results .sim-result").forEach((node,i)=>{const label=node.querySelector("span")?.textContent||("Result "+(i+1));target.add(new Option(label,String(i)));});if([...target.options].some(o=>o.value===old))target.value=old;else if(target.options.length>1)target.selectedIndex=1;}
 if(axis){const old=axis.value;axis.replaceChildren(new Option("Choose independent variable",""));document.querySelectorAll("#sim-controls input[data-key]").forEach(input=>{const label=input.closest("label")?.querySelector("span")?.textContent||input.dataset.key;axis.add(new Option(label,input.dataset.key));});if([...axis.options].some(o=>o.value===old))axis.value=old;else if(axis.options.length>1)axis.selectedIndex=1;}
}
function refreshProcedure(){
 const list=el("sim-procedure-list");if(!list)return;
 list.replaceChildren(...(practicalSteps[currentExperiment()]||practicalSteps.newton).map(s=>{const li=document.createElement("li");li.textContent=s;return li;}));
 const safety=el("sim-safety-note");if(safety)safety.textContent="Safety: This model is for learning, not a replacement for a supervised physical practical. Follow school laboratory rules and wear appropriate PPE.";
}
function graph(){
 const canvas=el("sim-data-graph");if(!canvas)return;const g=canvas.getContext("2d"),w=canvas.width,h=canvas.height,p={l:82,r:25,t:25,b:58};
 g.clearRect(0,0,w,h);g.fillStyle="#f8fafc";g.fillRect(0,0,w,h);g.font="13px system-ui";g.fillStyle="#334155";
 if(!recordedTrials.length){g.fillText("Record trials to generate a graph",p.l+20,h/2);return;}
 const xs=recordedTrials.map(r=>r.xValue),ys=recordedTrials.map(r=>r.corrected),xmin=Math.min(...xs),xmax=Math.max(...xs),ymin=Math.min(0,...ys),ymax=Math.max(...ys),xspan=Math.max(1e-9,xmax-xmin),yspan=Math.max(1e-9,ymax-ymin);
 for(let i=0;i<=5;i++){const y=p.t+(h-p.t-p.b)*i/5,val=ymax-yspan*i/5;g.strokeStyle="#d7e0e7";g.beginPath();g.moveTo(p.l,y);g.lineTo(w-p.r,y);g.stroke();g.fillText(val.toPrecision(3),12,y+4);}
 g.strokeStyle="#526575";g.beginPath();g.moveTo(p.l,p.t);g.lineTo(p.l,h-p.b);g.lineTo(w-p.r,h-p.b);g.stroke();
 const xLabel=recordedTrials[0].xLabel||"Trial";g.fillText(xLabel,w/2-35,h-14);g.save();g.translate(18,h/2+30);g.rotate(-Math.PI/2);g.fillText(recordedTrials[0].quantity||"Corrected reading",0,0);g.restore();
 recordedTrials.forEach((r,i)=>{const x=p.l+(r.xValue-xmin)/xspan*(w-p.l-p.r),y=p.t+(1-(r.corrected-ymin)/yspan)*(h-p.t-p.b);if(i){const q=recordedTrials[i-1],px=p.l+(q.xValue-xmin)/xspan*(w-p.l-p.r),py=p.t+(1-(q.corrected-ymin)/yspan)*(h-p.t-p.b);g.strokeStyle="#1976b8";g.lineWidth=2;g.beginPath();g.moveTo(px,py);g.lineTo(x,y);g.stroke();}g.fillStyle="#1976b8";g.beginPath();g.arc(x,y,6,0,Math.PI*2);g.fill();});
 const cap=el("sim-graph-caption");if(cap)cap.textContent=recordedTrials.length+" trial(s). X-axis: "+xLabel+". Y-axis: corrected "+(recordedTrials[0].quantity||"reading")+". Check units and vary one independent variable at a time.";
}
function renderTrials(){
 const body=el("sim-data-body");if(!body)return;body.replaceChildren();
 if(!recordedTrials.length){const tr=document.createElement("tr"),td=document.createElement("td");td.colSpan=6;td.textContent="No readings recorded yet.";tr.append(td);body.append(tr);graph();return;}
 recordedTrials.forEach((r,i)=>{const tr=document.createElement("tr");[i+1,r.instrument,r.observed.toFixed(5),r.corrected.toFixed(5),r.leastCount,r.settings].forEach(v=>{const td=document.createElement("td");td.textContent=String(v);tr.append(td);});body.append(tr);});graph();
}
function getModelReading(){
 const index=Number(el("sim-measure-target")?.value||0),node=el("sim-results")?.querySelectorAll(".sim-result")[index];
 const text=node?.querySelector("strong")?.textContent||"",m=text.replace(/,/g,"").match(/-?\d+(?:\.\d+)?(?:e[+-]?\d+)?/i);return m?Number(m[0]):null;
}
function takeInstrumentReading(){
 const raw=getModelReading(),out=el("sim-instrument-reading");if(raw===null){out.textContent="Choose a result quantity with a numerical value.";return;}
 const lc=Math.max(.000001,Number(el("sim-least-count").value)||.001),zero=Number(el("sim-zero-error").value)||0,observed=Math.round(raw/lc)*lc,corrected=observed-zero;
 const quantity=el("sim-measure-target")?.selectedOptions[0]?.textContent||"Selected result";
 latestReading={raw,observed,corrected,leastCount:lc,zeroError:zero,instrument:instrumentLabel[el("sim-instrument").value],quantity};
 out.textContent=quantity+" · simulated indication: "+observed.toFixed(5)+"; zero correction: "+(-zero).toFixed(5)+"; corrected reading: "+corrected.toFixed(5)+". Resolution: "+lc+". This is a quantised model output, not a physical sensor reading. Ensure the instrument and units suit the selected quantity.";
}
el("sim-instrument")?.addEventListener("change",e=>{el("sim-least-count").value=instrumentLeastCount[e.target.value];takeInstrumentReading();});
el("sim-take-reading")?.addEventListener("click",takeInstrumentReading);
el("sim-record-row")?.addEventListener("click",()=>{if(!latestReading)takeInstrumentReading();if(!latestReading)return;const settings=[...document.querySelectorAll("#sim-controls input[data-key]")].map(x=>x.dataset.key+"="+x.value).join("; ");const axis=el("sim-graph-x"),key=axis?.value,input=[...document.querySelectorAll("#sim-controls input[data-key]")].find(x=>x.dataset.key===key);
 recordedTrials.push({...latestReading,xValue:input?Number(input.value):recordedTrials.length+1,xLabel:input?(axis.selectedOptions[0]?.textContent||key):"Trial",settings});renderTrials();});
el("sim-clear-data")?.addEventListener("click",()=>{recordedTrials=[];latestReading=null;renderTrials();});
el("sim-export-data")?.addEventListener("click",()=>{const rows=[["Trial","Instrument","Indicated","Corrected","Least count","Zero error","Settings"],...recordedTrials.map((r,i)=>[i+1,r.instrument,r.observed,r.corrected,r.leastCount,r.zeroError,r.settings])];const csv=rows.map(row=>row.map(v=>'"'+String(v).replace(/"/g,'""')+'"').join(",")).join("\n"),a=document.createElement("a");a.href=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));a.download="physics-practical-readings.csv";a.click();URL.revokeObjectURL(a.href);});
el("sim-download-graph")?.addEventListener("click",()=>{const a=document.createElement("a");a.download="physics-practical-graph.png";a.href=el("sim-data-graph").toDataURL("image/png");a.click();});
const procedureObserver=new MutationObserver(()=>{refreshProcedure();populateAnalysisSelectors();recordedTrials=[];latestReading=null;renderTrials();});if(el("sim-title"))procedureObserver.observe(el("sim-title"),{childList:true,characterData:true,subtree:true});
el("sim-controls")?.addEventListener("input",()=>{latestReading=null;populateAnalysisSelectors();});el("sim-measure-target")?.addEventListener("change",()=>{latestReading=null;});
refreshProcedure();populateAnalysisSelectors();renderTrials();

// Drag apparatus across the laboratory bench; orbit when no apparatus is selected.
const dragRay=new THREE.Raycaster(),dragPointer=new THREE.Vector2(),dragPlane=new THREE.Plane(new THREE.Vector3(0,1,0),-1.15);let draggedObject=null,dragOffset=new THREE.Vector3(),dragHit=new THREE.Vector3();
renderer.domElement.addEventListener("pointerdown",e=>{const r=renderer.domElement.getBoundingClientRect();dragPointer.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);dragRay.setFromCamera(dragPointer,camera);const hits=dragRay.intersectObjects(root.children,true).filter(h=>!h.object.userData.billboard);if(!hits.length)return;draggedObject=hits[0].object;while(draggedObject.parent&&draggedObject.parent!==root)draggedObject=draggedObject.parent;if(!dragRay.ray.intersectPlane(dragPlane,dragHit)){draggedObject=null;return;}dragOffset.copy(draggedObject.position).sub(dragHit);orbit.enabled=false;renderer.domElement.setPointerCapture(e.pointerId);});
renderer.domElement.addEventListener("pointermove",e=>{if(!draggedObject)return;const r=renderer.domElement.getBoundingClientRect();dragPointer.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);dragRay.setFromCamera(dragPointer,camera);if(dragRay.ray.intersectPlane(dragPlane,dragHit)){draggedObject.position.x=THREE.MathUtils.clamp(dragHit.x+dragOffset.x,-4,4);draggedObject.position.z=THREE.MathUtils.clamp(dragHit.z+dragOffset.z,-2,2);}});
function stopDragging(){draggedObject=null;orbit.enabled=true;}
renderer.domElement.addEventListener("pointerup",stopDragging);renderer.domElement.addEventListener("pointercancel",stopDragging);
// Show a move cursor over apparatus that can be dragged, and a grab cursor elsewhere
renderer.domElement.style.cursor="grab";
renderer.domElement.addEventListener("pointermove",e=>{if(draggedObject)return;const r=renderer.domElement.getBoundingClientRect();dragPointer.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);dragRay.setFromCamera(dragPointer,camera);const over=dragRay.intersectObjects(root.children,true).some(h=>!h.object.userData.billboard);renderer.domElement.style.cursor=over?"move":"grab";});
