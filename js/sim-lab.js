/* Ten additional interactive KCSE Physics simulations. */
(function(){
"use strict";
const $=id=>document.getElementById(id), canvas=$("sim-canvas"),ctx=canvas.getContext("2d");
const models=[
{id:"newton",name:"Newton's Second Law",desc:"Explore how resultant force and mass determine acceleration.",formula:"F = ma; a = F/m. For motion from rest: v = at and s = ½at².",assumptions:"Constant resultant force, constant mass, and negligible resistance.",controls:[["force","Applied resultant force",1,100,1,20,"N"],["mass","Mass",1,30,0.5,5,"kg"],["time","Time",1,10,0.5,4,"s"]],calc:v=>{const a=v.force/v.mass;return {metrics:[["Acceleration",a.toFixed(2)+" m/s²"],["Final velocity",(a*v.time).toFixed(2)+" m/s"],["Distance travelled",(0.5*a*v.time*v.time).toFixed(2)+" m"]],formula:"a = "+v.force+"/"+v.mass+" = "+a.toFixed(2)+" m/s²; v = at; s = ½at².",draw:"trolley",ratio:a/20};}},
{id:"ohm",name:"Ohm's Law Circuit",desc:"Change voltage and resistance and observe current in a simple resistor circuit.",formula:"V = IR; I = V/R; P = VI.",assumptions:"An ohmic resistor at constant temperature; ideal source and connecting wires.",controls:[["voltage","Supply voltage",1,24,0.5,12,"V"],["resistance","Resistance",1,100,1,6,"Ω"]],calc:v=>{const i=v.voltage/v.resistance,p=v.voltage*i;return {metrics:[["Current",i.toFixed(3)+" A"],["Power",p.toFixed(2)+" W"],["Resistance",v.resistance+" Ω"]],formula:"I = V/R = "+v.voltage+"/"+v.resistance+" = "+i.toFixed(3)+" A; P = VI = "+p.toFixed(2)+" W.",draw:"circuit",ratio:i/10};}},
{id:"series",name:"Series and Parallel Resistors",desc:"Compare equivalent resistance and current in series and parallel arrangements.",formula:"Series: Rₜ = R₁ + R₂. Parallel: 1/Rₜ = 1/R₁ + 1/R₂.",assumptions:"Two ideal resistors connected to the same ideal DC voltage source.",controls:[["r1","Resistor R₁",1,100,1,10,"Ω"],["r2","Resistor R₂",1,100,1,20,"Ω"],["voltage","Supply voltage",1,24,1,12,"V"]],calc:v=>{const rs=v.r1+v.r2,rp=v.r1*v.r2/(v.r1+v.r2);return {metrics:[["Series resistance",rs.toFixed(2)+" Ω"],["Parallel resistance",rp.toFixed(2)+" Ω"],["Series current",(v.voltage/rs).toFixed(3)+" A"],["Parallel current",(v.voltage/rp).toFixed(3)+" A"]],formula:"R(series) = "+rs+" Ω; R(parallel) = "+rp.toFixed(2)+" Ω.",draw:"resistors",ratio:rp/rs};}},
{id:"wave",name:"Wave Motion",desc:"Change frequency and wavelength and see the resulting wave speed and shape.",formula:"v = fλ; T = 1/f.",assumptions:"Uniform medium with constant wave speed for a chosen frequency/wavelength pair.",controls:[["frequency","Frequency",1,20,0.5,5,"Hz"],["wavelength","Wavelength",0.2,5,0.1,2,"m"]],calc:v=>{const speed=v.frequency*v.wavelength,period=1/v.frequency;return {metrics:[["Wave speed",speed.toFixed(2)+" m/s"],["Period",period.toFixed(3)+" s"],["Frequency",v.frequency+" Hz"]],formula:"v = fλ = "+v.frequency+" × "+v.wavelength+" = "+speed.toFixed(2)+" m/s; T = "+period.toFixed(3)+" s.",draw:"wave",ratio:v.frequency/20};}},
{id:"refraction",name:"Refraction of Light",desc:"Vary the angle of incidence and refractive index and observe the bending of a light ray.",formula:"n₁ sin i = n₂ sin r. For air to a material, sin r = sin i/n.",assumptions:"Light travels from air (n≈1) into a transparent material; angles are measured from the normal.",controls:[["incidence","Angle of incidence",5,80,1,45,"°"],["index","Refractive index",1.1,2.4,0.05,1.5,""]],calc:v=>{const s=Math.sin(v.incidence*Math.PI/180)/v.index,r=Math.asin(Math.min(1,s))*180/Math.PI;return {metrics:[["Angle of refraction",r.toFixed(2)+"°"],["Refractive index",v.index.toFixed(2)],["Deviation", (v.incidence-r).toFixed(2)+"°"]],formula:"sin r = sin("+v.incidence+"°)/"+v.index+"; r = "+r.toFixed(2)+"°.",draw:"ray",ratio:r/v.incidence};}},
{id:"moments",name:"Principle of Moments",desc:"Balance a beam by changing the forces and their distances from the pivot.",formula:"Moment = force × perpendicular distance; equilibrium: clockwise moments = anticlockwise moments.",assumptions:"A light horizontal beam, ideal pivot and forces acting perpendicular to the beam.",controls:[["leftForce","Left force",1,50,1,20,"N"],["leftArm","Left distance",0.1,2,0.1,0.8,"m"],["rightArm","Right distance",0.1,2,0.1,1,"m"]],calc:v=>{const ml=v.leftForce*v.leftArm,fr=ml/v.rightArm;return {metrics:[["Anticlockwise moment",ml.toFixed(2)+" N m"],["Balancing right force",fr.toFixed(2)+" N"],["Moment if right force is 20 N",(20*v.rightArm).toFixed(2)+" N m"]],formula:"Fᵣ = (Fₗdₗ)/dᵣ = ("+v.leftForce+"×"+v.leftArm+")/"+v.rightArm+" = "+fr.toFixed(2)+" N.",draw:"beam",ratio:Math.min(1,fr/50)};}},
{id:"liquid",name:"Pressure in a Liquid",desc:"Investigate how liquid depth and density affect pressure.",formula:"P = ρgh.",assumptions:"Static liquid of uniform density; atmospheric pressure is excluded (gauge pressure).",controls:[["density","Liquid density",500,1400,25,1000,"kg/m³"],["depth","Depth",0.1,10,0.1,2,"m"],["gravity","Gravitational field strength",1.6,10,0.1,10,"N/kg"]],calc:v=>{const p=v.density*v.gravity*v.depth;return {metrics:[["Liquid pressure",p.toFixed(0)+" Pa"],["Pressure", (p/1000).toFixed(2)+" kPa"],["Depth",v.depth.toFixed(1)+" m"]],formula:"P = ρgh = "+v.density+" × "+v.gravity+" × "+v.depth+" = "+p.toFixed(0)+" Pa.",draw:"tank",ratio:v.depth/10};}},
{id:"thermal",name:"Thermal Expansion",desc:"Heat a metal rod and calculate its change in length.",formula:"ΔL = αL₀ΔT; L = L₀ + ΔL.",assumptions:"Uniform temperature rise and constant linear expansion coefficient over the stated range.",controls:[["length","Original length",0.5,5,0.1,2,"m"],["coefficient","Expansion coefficient",0.000005,0.00003,0.000001,0.000012,"°C⁻¹"],["temperature","Temperature rise",1,150,1,50,"°C"]],calc:v=>{const d=v.coefficient*v.length*v.temperature;return {metrics:[["Increase in length",(d*1000).toFixed(3)+" mm"],["Final length",(v.length+d).toFixed(6)+" m"],["Temperature rise",v.temperature+" °C"]],formula:"ΔL = αL₀ΔT = "+v.coefficient+" × "+v.length+" × "+v.temperature+" = "+d.toExponential(3)+" m.",draw:"rod",ratio:Math.min(1,d*1000/10)};}},
{id:"radioactive",name:"Radioactive Decay",desc:"Watch the number of undecayed nuclei decrease as time passes through half-lives.",formula:"N = N₀(½)^(t/T½).",assumptions:"Statistical exponential decay; the half-life remains constant.",controls:[["initial","Initial count",100,10000,100,1600,"nuclei"],["halfLife","Half-life",1,20,1,4,"min"],["time","Elapsed time",0,40,1,8,"min"]],calc:v=>{const n=v.initial*Math.pow(0.5,v.time/v.halfLife);return {metrics:[["Remaining nuclei",Math.round(n).toLocaleString()],["Fraction remaining",(n/v.initial*100).toFixed(2)+"%"],["Half-lives elapsed",(v.time/v.halfLife).toFixed(2)]],formula:"N = "+v.initial+" × (½)^("+v.time+"/"+v.halfLife+") = "+n.toFixed(2)+".",draw:"decay",ratio:n/v.initial};}},
{id:"density",name:"Density and Upthrust",desc:"Compare weight and upthrust to predict whether an object sinks or floats.",formula:"Density = mass/volume; upthrust = weight of displaced fluid = ρfluid g Vdisplaced.",assumptions:"Object is fully immersed initially; fluid density is uniform; g is constant.",controls:[["mass","Object mass",0.1,10,0.1,2,"kg"],["volume","Object volume",0.0001,0.01,0.0001,0.002,"m³"],["fluidDensity","Fluid density",500,1400,25,1000,"kg/m³"]],calc:v=>{const d=v.mass/v.volume, buoy=v.fluidDensity*10*v.volume,weight=v.mass*10;return {metrics:[["Object density",d.toFixed(0)+" kg/m³"],["Weight",weight.toFixed(2)+" N"],["Maximum upthrust",buoy.toFixed(2)+" N"],["Prediction",d<v.fluidDensity?"Floats":"Sinks"],],formula:"ρobject = m/V = "+d.toFixed(0)+" kg/m³; compare with fluid density "+v.fluidDensity+" kg/m³.",draw:"float",ratio:Math.min(1,d/v.fluidDensity)};}}

,{id:"pendulum",name:"Simple Pendulum Practical",desc:"Change pendulum length and gravitational field strength. Observe the bob swing and compare the period.",formula:"T = 2π√(L/g); T² = 4π²L/g.",assumptions:"Small angular displacement, light inextensible string and negligible air resistance.",controls:[["length","String length",0.1,2,0.05,1,"m"],["gravity","Gravitational field strength",1.6,10,0.1,9.8,"m/s²"],["angle","Initial angle",5,35,1,20,"°"]],calc:v=>{const t=2*Math.PI*Math.sqrt(v.length/v.gravity);return {metrics:[["Period",t.toFixed(3)+" s"],["Frequency",(1/t).toFixed(3)+" Hz"],["Period squared",(t*t).toFixed(3)+" s²"]],formula:"T = 2π√("+v.length+"/"+v.gravity+") = "+t.toFixed(3)+" s.",draw:"pendulum",ratio:v.length/2};}}
,{id:"hooke",name:"Hooke's Law Spring Practical",desc:"Add load to a spring and watch its extension increase. Compare force with extension.",formula:"F = kx; k = F/x.",assumptions:"Spring remains within its elastic limit and obeys Hooke's law.",controls:[["load","Applied load",0.1,10,0.1,2,"N"],["stiffness","Spring constant",5,100,1,25,"N/m"],["coils","Visible spring coils",5,14,1,9,""]],calc:v=>{const x=v.load/v.stiffness;return {metrics:[["Extension",(x*100).toFixed(2)+" cm"],["Spring constant",v.stiffness+" N/m"],["Elastic potential energy",(0.5*v.stiffness*x*x).toFixed(3)+" J"]],formula:"x = F/k = "+v.load+"/"+v.stiffness+" = "+(x*100).toFixed(2)+" cm.",draw:"spring",ratio:Math.min(1,x*10)};}}

,{id:"projectile",name:"Projectile Motion",desc:"Change launch speed, angle and gravitational field strength to study a projectile's path.",formula:"T = 2u sinθ/g; R = u² sin(2θ)/g; H = u² sin²θ/(2g).",assumptions:"Launch and landing are at the same height; air resistance is neglected.",controls:[["speed","Launch speed",2,40,1,20,"m/s"],["angle","Launch angle",5,85,1,45,"°"],["gravity","Gravitational field strength",1.6,10,0.1,9.8,"m/s²"]],calc:v=>{const a=v.angle*Math.PI/180,t=2*v.speed*Math.sin(a)/v.gravity,r=v.speed*v.speed*Math.sin(2*a)/v.gravity,h=v.speed*v.speed*Math.sin(a)**2/(2*v.gravity);return {metrics:[["Time of flight",t.toFixed(2)+" s"],["Horizontal range",r.toFixed(2)+" m"],["Maximum height",h.toFixed(2)+" m"]],formula:"T = "+t.toFixed(2)+" s; R = "+r.toFixed(2)+" m; H = "+h.toFixed(2)+" m.",draw:"projectile",ratio:v.angle/90};}},
{id:"shm",name:"Simple Harmonic Motion",desc:"Observe displacement and acceleration as an oscillator moves about equilibrium.",formula:"x = A cos(2πft); a = −(2πf)²x; vmax = 2πfA.",assumptions:"Ideal sinusoidal motion with constant frequency and no damping.",controls:[["amplitude","Amplitude",0.02,0.5,0.01,0.2,"m"],["frequency","Frequency",0.2,5,0.1,1,"Hz"],["time","Elapsed time",0,10,0.1,1,"s"]],calc:v=>{const w=2*Math.PI*v.frequency,x=v.amplitude*Math.cos(w*v.time),a=-w*w*x;return {metrics:[["Displacement",x.toFixed(3)+" m"],["Acceleration",a.toFixed(3)+" m/s²"],["Maximum speed",(w*v.amplitude).toFixed(3)+" m/s"]],formula:"x = A cos(2πft) = "+x.toFixed(3)+" m; a = "+a.toFixed(3)+" m/s².",draw:"shm",ratio:Math.abs(x)/v.amplitude};}},
{id:"calorimetry",name:"Specific Heat Capacity Practical",desc:"Adjust mass, specific heat capacity and temperature rise to calculate energy transferred.",formula:"Q = mcΔT.",assumptions:"All supplied energy heats the sample; heat losses and container heat capacity are neglected.",controls:[["mass","Mass",0.1,5,0.1,1,"kg"],["capacity","Specific heat capacity",300,5000,50,4200,"J/kg K"],["rise","Temperature rise",1,100,1,20,"°C"]],calc:v=>{const q=v.mass*v.capacity*v.rise;return {metrics:[["Heat energy",q.toFixed(0)+" J"],["Energy",(q/1000).toFixed(2)+" kJ"],["Temperature rise",v.rise+" °C"]],formula:"Q = mcΔT = "+v.mass+" × "+v.capacity+" × "+v.rise+" = "+q.toFixed(0)+" J.",draw:"calorimetry",ratio:v.rise/100};}},
{id:"gas-law",name:"Boyle's Law Gas Practical",desc:"Compress or expand a fixed mass of gas and observe the pressure-volume relationship.",formula:"P₁V₁ = P₂V₂ at constant temperature.",assumptions:"Fixed amount of ideal gas at constant temperature.",controls:[["pressure","Initial pressure",50,500,5,100,"kPa"],["volume","Initial volume",0.2,5,0.1,2,"L"],["finalVolume","Final volume",0.2,5,0.1,1,"L"]],calc:v=>{const p=v.pressure*v.volume/v.finalVolume;return {metrics:[["Final pressure",p.toFixed(2)+" kPa"],["Initial P × V",(v.pressure*v.volume).toFixed(2)+" kPa L"],["Final volume",v.finalVolume+" L"]],formula:"P₂ = P₁V₁/V₂ = "+v.pressure+" × "+v.volume+"/"+v.finalVolume+" = "+p.toFixed(2)+" kPa.",draw:"gas",ratio:Math.min(1,v.finalVolume/v.volume)};}}
];
let active=models[0],values={};
function format(v){return Number(v).toLocaleString(undefined,{maximumFractionDigits:6});}
function renderList(){ $("sim-list").innerHTML=models.map(m=>'<button class="sim-list-button" data-id="'+m.id+'">'+m.name+'</button>').join("");$("sim-list").querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>select(b.dataset.id))); }
function select(id){active=models.find(m=>m.id===id)||models[0];values={};active.controls.forEach(c=>values[c[0]]=c[5]);$("sim-title").textContent=active.name;$("sim-description").textContent=active.desc;$("sim-formula").textContent=active.formula;$("sim-assumptions").textContent=active.assumptions;$("sim-list").querySelectorAll("button").forEach(b=>b.classList.toggle("active",b.dataset.id===id));renderControls();update();}
function renderControls(){ $("sim-controls").innerHTML=active.controls.map(c=>'<label class="sim-input"><span>'+c[1]+'</span><strong id="value-'+c[0]+'">'+format(values[c[0]])+' '+c[6]+'</strong><input type="range" min="'+c[2]+'" max="'+c[3]+'" step="'+c[4]+'" value="'+values[c[0]]+'" data-key="'+c[0]+'"></label>').join("");$("sim-controls").querySelectorAll("input").forEach(input=>input.addEventListener("input",()=>{const c=active.controls.find(x=>x[0]===input.dataset.key);values[c[0]]=Number(input.value);$("value-"+c[0]).textContent=format(values[c[0]])+" "+c[6];update();}));}
function update(){const result=active.calc(values);$("sim-results").innerHTML=result.metrics.map(m=>'<div class="sim-result"><span>'+m[0]+'</span><strong>'+m[1]+'</strong></div>').join("");$("sim-formula").textContent=active.formula+" "+result.formula;draw(result);}
function line(x1,y1,x2,y2){ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();}
let animationPhase=0, animationFrame=0, animationSpeed=1, isPlaying=true, cameraYaw=0.38, cameraPitch=0.18, cameraZoom=1, dragging=false, lastPointer=null;
function draw(r){
 const w=canvas.clientWidth||900,h=canvas.clientHeight||420;ctx.clearRect(0,0,w,h);
 const bg=getComputedStyle(document.documentElement).getPropertyValue("--card").trim()||"#fff";
 const ink=getComputedStyle(document.documentElement).getPropertyValue("--text").trim()||"#1d2430";
 const muted=getComputedStyle(document.documentElement).getPropertyValue("--muted").trim()||"#8290a0";
 const accent="#e89b32",blue="#4b9bd1",green="#4a9b78";
 const backdrop=ctx.createLinearGradient(0,0,0,h);backdrop.addColorStop(0,"#eaf2f8");backdrop.addColorStop(.52,bg);backdrop.addColorStop(1,"#dce7ef");ctx.fillStyle=backdrop;ctx.fillRect(0,0,w,h);
 // Perspective workbench: ground plane and soft horizon make the objects read as 3D.
 const project=(x,y,z)=>{const cy=Math.cos(cameraYaw),sy=Math.sin(cameraYaw),cp=Math.cos(cameraPitch),sp=Math.sin(cameraPitch);const rx=x*cy-z*sy,rz=x*sy+z*cy,ry=y*cp-rz*sp,depth=1250+rz*cp+y*sp,scale=1250/Math.max(500,depth)*cameraZoom*.82;return {x:w*.5+rx*scale,y:h*.54+(ry+rz*.16)*scale,scale};};
 function path3(points,fill,stroke=fill){ctx.beginPath();points.forEach((v,i)=>{const q=project(...v);if(i)ctx.lineTo(q.x,q.y);else ctx.moveTo(q.x,q.y)});ctx.closePath();ctx.fillStyle=fill;ctx.fill();ctx.strokeStyle=stroke;ctx.lineWidth=2;ctx.stroke();}
 function line3(a,b,color=ink,width=4){const A=project(...a),B=project(...b);ctx.beginPath();ctx.moveTo(A.x,A.y);ctx.lineTo(B.x,B.y);ctx.strokeStyle=color;ctx.lineWidth=width;ctx.lineCap="round";ctx.stroke();}
 function cube(x,y,z,sx,sy,sz,color=blue){
  const c=(hex,f)=>{let n=parseInt(hex.slice(1),16);let r=Math.min(255,Math.round((n>>16)*f)),g=Math.min(255,Math.round(((n>>8)&255)*f)),b=Math.min(255,Math.round((n&255)*f));return "rgb("+r+","+g+","+b+")"};
  const p0=[x,y,z],p1=[x+sx,y,z],p2=[x+sx,y+sy,z],p3=[x,y+sy,z],p4=[x,y,z+sz],p5=[x+sx,y,z+sz],p6=[x+sx,y+sy,z+sz],p7=[x,y+sy,z+sz];
  path3([p0,p1,p2,p3],c(color,.75));path3([p0,p1,p5,p4],c(color,1.12));path3([p1,p2,p6,p5],c(color,.88));path3([p4,p5,p6,p7],c(color,.68));
 }
 function sphere(x,y,z,r,color=accent){
  const q=project(x,y,z),rr=r*q.scale;
  const g=ctx.createRadialGradient(q.x-rr*.35,q.y-rr*.4,rr*.08,q.x,q.y,rr);
  g.addColorStop(0,"#ffffff");g.addColorStop(.25,color);g.addColorStop(1,"#34495e");
  ctx.beginPath();ctx.arc(q.x,q.y,rr,0,Math.PI*2);ctx.fillStyle=g;ctx.fill();ctx.strokeStyle="rgba(20,35,50,.35)";ctx.stroke();
 }
 function label(t,x,y,size=20){const q=project(x,y,0);ctx.fillStyle=ink;ctx.font="600 "+size+"px system-ui";ctx.fillText(t,q.x,q.y);}
 function arrow(a,b,color=accent){line3(a,b,color,7);const A=project(...a),B=project(...b),ang=Math.atan2(B.y-A.y,B.x-A.x);ctx.beginPath();ctx.moveTo(B.x,B.y);ctx.lineTo(B.x-17*Math.cos(ang-.5),B.y-17*Math.sin(ang-.5));ctx.lineTo(B.x-17*Math.cos(ang+.5),B.y-17*Math.sin(ang+.5));ctx.closePath();ctx.fillStyle=color;ctx.fill();}
 // Bench/grid in perspective
 for(let z=-220;z<=220;z+=55)line3([-390,150,z],[390,150,z],"rgba(120,140,160,.18)",1);
 for(let x=-390;x<=390;x+=65)line3([x,150,-220],[x,150,220],"rgba(120,140,160,.14)",1);
 const t=animationPhase;
 if(r.draw==="trolley"){
  cube(-150,35,-55,190,75,95,"#3f8fbf");[-110,25].forEach(x=>{const q=project(x,115,0);ctx.beginPath();ctx.arc(q.x,q.y,22,0,7);ctx.fillStyle="#263746";ctx.fill();ctx.beginPath();ctx.arc(q.x,q.y,9,0,7);ctx.fillStyle="#aab8c5";ctx.fill();});
  arrow([60,20,0],[200,20,0]);label("Resultant force "+values.force+" N",85,-15);label("Mass "+values.mass+" kg",-150,0);
  const dx=45*Math.sin(t*1.5);sphere(200+dx,15,0,10,green);label("Acceleration "+(values.force/values.mass).toFixed(2)+" m/s²",-155,120);
 }else if(r.draw==="circuit"||r.draw==="resistors"){
  // raised copper circuit board, battery and cylindrical resistor
  cube(-220,95,-85,440,14,170,"#287e68");
  line3([-180,85,-55],[180,85,-55],accent,7);line3([-180,85,55],[180,85,55],accent,7);
  cube(-185,5,-25,45,80,50,"#cf6b43");label("DC source",-220,-15);
  cube(55,28,-28,100,48,56,"#c88a39");label(r.draw==="circuit"?"Resistor":"R1",-5,0);
  cube(55,28,45,100,48,40,"#b87937");label("R2",85,5);
  for(let i=0;i<5;i++){const x=-120+((t*35+i*72)%300);sphere(x,78,-55,5,"#fff0a0");}
  label("Current "+(values.voltage/(values.resistance||1)).toFixed(2)+" A",-190,145);
 }else if(r.draw==="wave"){
  for(let z=-65;z<=65;z+=65){ctx.beginPath();for(let x=-350;x<=350;x+=4){const y=30-Math.sin((x+ t*45)/700*values.frequency*2*Math.PI)*75;const q=project(x,y,z);if(x===-350)ctx.moveTo(q.x,q.y);else ctx.lineTo(q.x,q.y);}ctx.strokeStyle=z===0?blue:"#8b75bc";ctx.lineWidth=5;ctx.stroke();}
  label("Wavelength "+values.wavelength+" m",-330,-110);label("Frequency "+values.frequency+" Hz",-330,140);
 }else if(r.draw==="ray"){
  cube(-190,15,-80,380,130,160,"#78b7d0");ctx.globalAlpha=.5;
  line3([-350,-100,0],[0,15,0], "#f4b52e",8);line3([0,15,0],[250,100,0],"#fff0a0",8);ctx.globalAlpha=1;
  line3([0,-180,0],[0,190,0],muted,2);label("Air",-340,-135);label("Glass / transparent block",45,160);label("i "+values.incidence+"°",-300,5);label("r "+(Math.asin(Math.sin(values.incidence*Math.PI/180)/values.index)*180/Math.PI).toFixed(1)+"°",100,90);
 }else if(r.draw==="beam"){
  cube(-310,30,-35,620,28,70,"#b77b37");path3([[-35,58,0],[35,58,0],[0,145,0]],"#647b8d");
  cube(-240,-35,-25,65,65,50,"#d59a42");arrow([-210,-50,0],[-210,-135,0]);arrow([230,-30,0],[230,-120,0]);
  label("Pivot",10,170);label("Load "+values.leftForce+" N",-300,-70);label("Balancing force "+(values.leftForce*values.leftArm/values.rightArm).toFixed(1)+" N",95,-145);
 }else if(r.draw==="tank"){
  // translucent aquarium with a visible water surface and side faces
  cube(-175,-5,-75,350,8,150,"#8fc9e2");
  path3([[-175,-5,-75],[175,-5,-75],[175,145,-75],[-175,145,-75]],"rgba(65,150,205,.30)","#5b9dbf");
  path3([[175,-5,-75],[175,-5,75],[175,145,75],[175,145,-75]],"rgba(50,125,180,.22)","#5b9dbf");
  for(let i=0;i<6;i++){const y=15+i*22;line3([-155,y,-76],[-155,y,76],"rgba(255,255,255,.5)",1);}
  label("Depth "+values.depth+" m",-155,180);label("Pressure "+(values.density*values.gravity*values.depth).toFixed(0)+" Pa",30,180);
 }else if(r.draw==="rod"){
  // metallic rod with warm highlight
  cube(-260,35,-30,520,42,60,"#aab5c2");line3([-245,35,-31],[245,35,-31],"#ffffff",5);
  label("Original length "+values.length+" m",-245,-30);label("Thermal expansion "+(values.coefficient*values.length*values.temperature*1000).toFixed(2)+" mm",-245,145);
  for(let i=0;i<8;i++)sphere(-210+i*60,5+Math.sin(t*2+i)*6,55,7,"#f08a39");
 }else if(r.draw==="decay"){
  for(let i=0;i<Math.min(70,Math.round(values.initial/100));i++){const angle=i*2.399+t*.25,rad=25+(i%6)*17;sphere(Math.cos(angle)*rad,Math.sin(angle)*rad,Math.sin(i*1.3)*28,7,i%2?"#d96b64":"#4b9bd1");}
  label("Radioactive sample",-145,-110);label("Remaining nuclei "+Math.round(values.initial*Math.pow(.5,values.time/values.halfLife)),-145,150);
 }else if(r.draw==="float"){
  // tank cross-section in 3D, block bobs according to relative density
  cube(-240,80,-75,480,8,150,"#5aa5ce");cube(-240,80,-75,10,150,10,"#72b4d2");cube(230,80,-75,10,150,10,"#72b4d2");
  const floating=values.mass/values.volume<values.fluidDensity,yy=floating?20+Math.sin(t*2)*4:85+Math.sin(t*1.4)*3;
  cube(-55,yy,-35,110,85,70,"#d9a04d");label(floating?"Floating object":"Sinking object",75,yy+35);label("Object density "+(values.mass/values.volume).toFixed(0)+" kg/m³",-240,180);
 }else if(r.draw==="pendulum"){
  const theta=values.angle*Math.PI/180*Math.sin(t*2*Math.PI/(2*Math.PI*Math.sqrt(values.length/values.gravity)));
  const L=values.length*145;line3([0,-155,0],[Math.sin(theta)*L,-155+Math.cos(theta)*L,0],"#778899",5);sphere(Math.sin(theta)*L,-155+Math.cos(theta)*L,0,27,"#d58b39");cube(-55,-175,-30,110,20,60,"#8395a7");label("Length "+values.length+" m",-230,150);label("Period "+(2*Math.PI*Math.sqrt(values.length/values.gravity)).toFixed(2)+" s",45,150);

 }else if(r.draw==="projectile"){
  const a=values.angle*Math.PI/180,u=values.speed,g=values.gravity,T=2*u*Math.sin(a)/g,R=u*u*Math.sin(2*a)/g,H=u*u*Math.sin(a)**2/(2*g);
  line3([-330,145,0],[330,145,0],"#8495a5",3);
  ctx.beginPath();for(let j=0;j<=100;j++){const tt=T*j/100,x=-300+600*j/100,y=-(u*Math.sin(a)*tt-.5*g*tt*tt)/Math.max(H,1)*170+130;const p=project(x,y,0);if(j===0)ctx.moveTo(p.x,p.y);else ctx.lineTo(p.x,p.y);}ctx.strokeStyle="#4b9bd1";ctx.lineWidth=5;ctx.stroke();
  const tt=(t%Math.max(T,.1)),x=-300+600*tt/Math.max(T,.1),y=-(u*Math.sin(a)*tt-.5*g*tt*tt)/Math.max(H,1)*170+130;sphere(x,y,0,15,"#e89b32");label("Range "+R.toFixed(1)+" m",80,170);label("Maximum height "+H.toFixed(1)+" m",-240,-145);
 }else if(r.draw==="shm"){
  const x=values.amplitude*Math.cos(2*Math.PI*values.frequency*values.time)*360;
  line3([-300,80,0],[300,80,0],"#8495a5",3);line3([0,-90,0],[0,145,0],"#8495a5",2);line3([x,20,0],[x,90,0],"#d18b39",6);sphere(x,20,0,23,"#e89b32");label("Equilibrium",-75,160);label("Oscillator displacement",-250,-120);
 }else if(r.draw==="calorimetry"){
  cube(-120,25,-65,240,110,130,"#77b9d1");cube(-85,5,-40,170,18,80,"#bd8750");line3([0,-100,0],[0,0,0],"#d96b43",8);label("Heated sample",-125,170);label("Energy "+(values.mass*values.capacity*values.rise).toFixed(0)+" J",-150,-130);
 }else if(r.draw==="gas"){
  cube(-150,15,-60,300,18,120,"#7a9eb5");cube(-150,-120,-60,18,135,120,"#7a9eb5");cube(132,-120,-60,18,135,120,"#7a9eb5");
  const py=-120+Math.min(95,values.finalVolume/5*95);cube(-132,py,-45,264,18,90,"#bd8750");
  for(let i=0;i<12;i++)sphere(-100+(i*47)%200,-95+(i*37)%Math.max(35,py+95),-30+(i%3)*25,5,"#4b9bd1");
  label("Pressure "+(values.pressure*values.volume/values.finalVolume).toFixed(1)+" kPa",-160,170);label("Volume "+values.finalVolume+" L",-130,-150);
 }else if(r.draw==="spring"){
  const ext=values.load/values.stiffness,top=-155,bottom=20+Math.min(120,ext*1200);line3([-5,top,0],[-5,top+20,0],"#778899",5);
  ctx.beginPath();for(let i=0;i<=100;i++){const y=top+20+(bottom-top-20)*i/100;const x=Math.sin(i/100*values.coils*2*Math.PI)*28;const q=project(x,y,0);if(i===0)ctx.moveTo(q.x,q.y);else ctx.lineTo(q.x,q.y);}ctx.strokeStyle="#d18b39";ctx.lineWidth=7;ctx.stroke();
  cube(-50,bottom,-35,100,45,70,"#4d91bd");arrow([90,bottom+10,0],[90,bottom+100,0]);label("Load "+values.load+" N",115,bottom+110);label("Extension "+(ext*100).toFixed(2)+" cm",-200,150);
 }
 ctx.fillStyle=muted;ctx.font="14px system-ui";ctx.fillText("Interactive perspective model • drag to orbit · scroll to zoom",18,h-18);
}
function resizeCanvas(){
 const width=canvas.clientWidth||900,height=canvas.clientHeight||420,dpr=Math.min(window.devicePixelRatio||1,2);
 const pixelWidth=Math.round(width*dpr),pixelHeight=Math.round(height*dpr);
 if(canvas.width!==pixelWidth||canvas.height!==pixelHeight){canvas.width=pixelWidth;canvas.height=pixelHeight;}
 ctx.setTransform(dpr,0,0,dpr,0,0);
}
function animate(){if(!isPlaying)return;animationPhase+=0.035*animationSpeed;draw(active.calc(values));animationFrame=requestAnimationFrame(animate);}
function setPlaying(playing){
 isPlaying=playing;
 $("sim-play-toggle").textContent=playing?"Ⅱ Pause":"▶ Play";
 $("sim-play-toggle").setAttribute("aria-pressed",String(playing));
 if(playing&&!animationFrame)animate();
 if(!playing&&animationFrame){cancelAnimationFrame(animationFrame);animationFrame=0;draw(active.calc(values));}
}
$("sim-play-toggle").addEventListener("click",()=>setPlaying(!isPlaying));
$("sim-speed").addEventListener("change",e=>{animationSpeed=Number(e.target.value)||1;});

canvas.addEventListener("pointerdown",e=>{dragging=true;lastPointer={x:e.clientX,y:e.clientY};canvas.setPointerCapture(e.pointerId);canvas.classList.add("is-dragging");});
canvas.addEventListener("pointermove",e=>{if(!dragging||!lastPointer)return;const dx=e.clientX-lastPointer.x,dy=e.clientY-lastPointer.y;cameraYaw+=dx*.008;cameraPitch=Math.max(-.15,Math.min(.65,cameraPitch+dy*.006));lastPointer={x:e.clientX,y:e.clientY};});
function endOrbit(){dragging=false;lastPointer=null;canvas.classList.remove("is-dragging");}
canvas.addEventListener("pointerup",endOrbit);canvas.addEventListener("pointercancel",endOrbit);
canvas.addEventListener("wheel",e=>{e.preventDefault();cameraZoom=Math.max(.68,Math.min(1.55,cameraZoom*(e.deltaY<0?1.08:.92)));},{passive:false});
$("sim-view-reset").addEventListener("click",()=>{cameraYaw=.38;cameraPitch=.18;cameraZoom=1;update();});
$("sim-view-left").addEventListener("click",()=>{cameraYaw-=.35;update();});
$("sim-view-right").addEventListener("click",()=>{cameraYaw+=.35;update();});
$("sim-view-zoom-in").addEventListener("click",()=>{cameraZoom=Math.min(1.55,cameraZoom*1.12);update();});
$("sim-view-zoom-out").addEventListener("click",()=>{cameraZoom=Math.max(.68,cameraZoom/1.12);update();});

function reset(){values={};active.controls.forEach(c=>values[c[0]]=c[5]);renderControls();update();}
$("sim-reset").addEventListener("click",reset);
$("sim-random").addEventListener("click",()=>{active.controls.forEach(c=>{const steps=Math.round((c[3]-c[2])/c[4]);values[c[0]]=Number((c[2]+Math.floor(Math.random()*(steps+1))*c[4]).toFixed(6));});renderControls();update();});
$("theme-toggle").addEventListener("click",()=>setTimeout(()=>update(),0));
window.addEventListener("resize",()=>{resizeCanvas();update();});
resizeCanvas();
renderList();select("newton");animate();
})();