/* Polandball infantry v3: Ukraine, United States, Russia, China (PLA) and Taiwan (ROC).
   One rig, one set of animations; each nation supplies flag, camouflage, helmet style, tape and weapons. */
(()=>{"use strict";
const WS=1.14,W=150,H=124,Q=2.5,T=Math.PI*2,cache=new Map(),seen=new WeakMap(),INK="#14110d",MM=["#b9ae8c","#8f9a6c","#5f6b45","#77806a","#44483f"];
const rng=s=>()=>(s=s*16807%2147483647)/2147483647;
function mk(w,h){const c=document.createElement("canvas");c.width=w;c.height=h;return c}
/* camouflage tiles. n clusters of `len` steps, block size px; soft = rounded blobs (OCP) */
function camoTile(mm,{seed=14,n=190,len=6,px=2,dots=0,soft=0}={}){const t=mk(96,96),c=t.getContext("2d"),R=rng(seed);c.fillStyle=mm[1];c.fillRect(0,0,96,96);
 for(let i=0;i<n;i++){c.fillStyle=mm[i%5];let x=R()*96|0,y=R()*96|0;for(let j=0;j<len;j++){const w=px+(R()*3|0)*px;for(const ox of[0,-96])for(const oy of[0,-96]){const X=(x&~1)+ox+96*(x+w>95),Y=(y&~1)+oy+96*(y>93);
    if(soft){c.beginPath();c.ellipse(X+w/2,Y+1.5,w*.8,2.6,0,0,T);c.fill()}else c.fillRect(X,Y,w,px)}
   x=(x+((R()*3|0)-1)*px*2+96)%96;y=(y+px)%96}}
 for(let i=0;i<dots;i++){c.fillStyle=i%3?mm[0]:"#c9ccb4";c.fillRect(R()*94|0,R()*94|0,2,2)}
 return t}
function star(c,x,y,r,rot,f){c.beginPath();for(let i=0;i<10;i++){const a=rot-T/4+i*T/10,d=i%2?r*.4:r;c[i?"lineTo":"moveTo"](x+Math.cos(a)*d,y+Math.sin(a)*d)}c.closePath();c.fillStyle=f;c.fill()}
const rc=(c,x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(x,y,w,h)};
/* flags are painted in ball space (-25..25). The helmet hides roughly y<-12 and the rig y>10,
   so every identifying feature sits in the band between them. */
const NAT={
 ua:{rifle:"ak",base:"#1765c0",mm:MM,tile:{},flag:c=>rc(c,-25,0,50,25,"#ffd21f"),
  band:1,tape:"#2383ef",tapeHi:"#bfe0ff",glove:"#3d422f",flap:"#77806a",scraps:["#1765c0","#ffd21f","#5f6b45","#b9ae8c"],
  patch:c=>{B(c,-22,6,8,5,"#1765c0",.7);B(c,-22,8.5,8,2.5,"#ffd21f",0)},helm:{}},
 us:{rifle:"m4",base:"#f4f1e8",mm:["#b7a57e","#8b8862","#6d6547","#a4906a","#534a36"],tile:{seed:31,n:80,len:5,soft:1},
  flag:c=>{for(let i=0;i<7;i++)rc(c,-25,-25+i*7.7,50,3.85,"#c1272d");rc(c,-25,-25,27,28.2,"#27408b");
   for(let r=0;r<5;r++)for(let i=0;i<(r%2?3:4);i++)star(c,-22+i*6.2+(r%2?3.1:0),-13+r*3.5,1.75,0,"#fff")},
  tape:"#9d8a62",tapeHi:"#d8c79c",glove:"#6d5f45",flap:"#a4906a",scraps:["#c1272d","#f4f1e8","#27408b","#b7a57e"],
  patch:c=>{B(c,-23,5,10,6.5,"#f4f1e8",.7);for(let i=0;i<3;i++)B(c,-23,5+i*2.6,10,1.3,"#c1272d",0);B(c,-23,5,4.5,3.6,"#27408b",0)},
  helm:{tor:"ihps",kaska:"ihps",ach:"ihps",fast:"ihps"},shades:1},
 ru:{rifle:"ak",base:"#f4f4f2",mm:["#8d9266","#66744a","#4a5534","#363d29","#9b8d66"],tile:{seed:52,n:330,len:4},
  flag:c=>{rc(c,-25,-7.5,50,33,"#1f4fb0");rc(c,-25,1.5,50,24,"#d52b1e")},
  tape:"#c8202a",tapeHi:"#ff8f86",band:1,glove:"#2f3428",flap:"#66744a",scraps:["#f4f4f2","#1f4fb0","#d52b1e","#66744a"],
  patch:c=>{B(c,-22,5,9,6,"#f4f4f2",.7);B(c,-22,7,9,2,"#1f4fb0",0);B(c,-22,9,9,2,"#d52b1e",0)},
  helm:{tor:"b47",kaska:"b47",ach:"b47",fast:"b47"}},
 cn:{rifle:"qbz",base:"#de2910",mm:["#8c927a","#647260","#47584a","#303d34","#8a8668"],tile:{seed:77,n:300,len:3,dots:130},
  flag:c=>{star(c,-15.5,-3,7,0,"#ffde00");for(const [x,y] of[[-6.6,-10.5],[-4.4,-5.4],[-5,.4],[-8.8,4.8]])star(c,x,y,2.5,Math.atan2(-3-y,-15.5-x)+T/4,"#ffde00")},
  tape:"#c9281c",tapeHi:"#ff8b6e",glove:"#323c33",flap:"#647260",scraps:["#de2910","#ffde00","#47584a","#8c927a"],
  patch:c=>{B(c,-22,5,9,6,"#de2910",.7);star(c,-19.3,7.6,2,0,"#ffde00")},
  helm:{tor:"qgf",kaska:"qgf",ach:"qgf",fast:"qgf"}},
 tw:{rifle:"t91",base:"#d9261c",mm:["#a59a68","#71744a","#4d5c34","#343d29","#8a7650"],tile:{seed:93,n:230,len:5},
  flag:c=>{rc(c,-25,-25,28,28,"#10298e");const x=-12,y=-4;for(let i=0;i<12;i++){const a=i*T/12,p=(d,q)=>[x+Math.cos(a+q)*d,y+Math.sin(a+q)*d];c.beginPath();c.moveTo(...p(8.6,0));c.lineTo(...p(4.6,.24));c.lineTo(...p(4.6,-.24));c.fillStyle="#fff";c.fill()}
   c.beginPath();c.arc(x,y,4.6,0,T);c.fillStyle="#10298e";c.fill();c.beginPath();c.arc(x,y,3.8,0,T);c.fillStyle="#fff";c.fill()},
  tape:"#3fb8e0",tapeHi:"#c4efff",glove:"#3b4029",flap:"#71744a",scraps:["#d9261c","#10298e","#f4f4f2","#71744a"],
  patch:c=>{B(c,-22,5,9,6,"#d9261c",.7);B(c,-22,5,4.5,3.4,"#10298e",0);O(c,-19.8,6.7,1,"#fff",0)},
  helm:{tor:"rocm",kaska:"rocm",ach:"rocm",fast:"rocm"}},
 il:{rifle:"m4",base:"#f6f6f2",mm:["#77784a","#696b40","#5b5e37","#4b4f2e","#85835a"],tile:{seed:19,n:60,len:5,soft:1},
  flag:c=>{for(const y of[-19,13])rc(c,-25,y,50,6,"#0038b8");c.strokeStyle="#0038b8";c.lineWidth=1.6;for(const d of[1,-1]){c.beginPath();for(let i=0;i<3;i++){const a=i*T/3-T/4;c.lineTo(-11+8*Math.cos(a)*d,1+8*Math.sin(a)*d)}c.closePath();c.stroke()}},
  tape:"#77784a",tapeHi:"#a9a97a",glove:"#3b3f2a",flap:"#696b40",scraps:["#f6f6f2","#0038b8","#77784a"],patch:c=>B(c,-22,5,9,6,"#f6f6f2",.7),helm:{tor:"mitz",kaska:"mitz",ach:"mitz",fast:"mitz"}},
 ps:{rifle:"ak",base:"#f4f4ef",mm:["#59613d","#4b5334","#3d452c","#30372a","#6a6a48"],tile:{seed:41,n:120,len:5},
  flag:c=>{rc(c,-25,-25,50,17,"#111");rc(c,-25,9,50,16,"#007a3d");c.fillStyle="#ce1126";c.beginPath();c.moveTo(-26,-24);c.lineTo(1,0);c.lineTo(-26,24);c.fill()},
  tape:"#e8e6dc",tapeHi:"#fff",glove:"#2b2e24",flap:"#4b5334",scraps:["#111","#f4f4ef","#007a3d","#ce1126"],patch:c=>B(c,-22,5,9,6,"#007a3d",.7),helm:{}},
 ir:{rifle:"ak",base:"#f4f4ef",mm:["#9c8f66","#7d7650","#5f603f","#454a32","#b0a175"],tile:{seed:63,n:260,len:4},
  flag:c=>{rc(c,-25,-25,50,17,"#239f40");rc(c,-25,9,50,16,"#da0000");c.strokeStyle="#da0000";c.lineWidth=1.6;for(const r of[3,6]){c.beginPath();c.ellipse(-11,0,r,6,0,0,T);c.stroke()}rc(c,-11.8,-7,1.6,14,"#da0000")},
  tape:"#7d7650",tapeHi:"#c9bd92",glove:"#3b3a29",flap:"#7d7650",scraps:["#239f40","#f4f4ef","#da0000"],patch:c=>B(c,-22,5,9,6,"#239f40",.7),helm:{}}};
for(const [id,n] of Object.entries(NAT)){n.id=id;n.canvas=camoTile(n.mm,n.tile)}
/* nation being painted; every cached layer key carries its id */
let N=NAT.ua,camo;
const use=f=>N=NAT[f]||NAT.ua;
function P(c,pts,f,lw=1.3){c.beginPath();pts.forEach((p,i)=>p.length>2?c.quadraticCurveTo(...p):c[i?"lineTo":"moveTo"](...p));c.closePath();if(f==="camo"){camo||(camo=c.createPattern(N.canvas,"repeat"),camo.setTransform(new DOMMatrix().scale(.42)));f=camo}c.fillStyle=f;c.fill();if(lw){c.lineWidth=lw;c.strokeStyle=INK;c.lineJoin="round";c.stroke()}}
const B=(c,x,y,w,h,f,lw=1)=>P(c,[[x,y],[x+w,y],[x+w,y+h],[x,y+h]],f,lw);
const O=(c,x,y,r,f,lw=1.2)=>{c.beginPath();c.arc(x,y,r,0,T);c.fillStyle=f;c.fill();if(lw){c.lineWidth=lw;c.strokeStyle=INK;c.stroke()}};
const L=(c,a,f,w=1)=>{c.beginPath();c.moveTo(a[0],a[1]);for(let i=2;i<a.length;i+=2)c.lineTo(a[i],a[i+1]);c.strokeStyle=f;c.lineWidth=w;c.stroke()};
function shade(c,x,y,r){c.save();c.globalCompositeOperation="source-atop";const g=c.createRadialGradient(x+r*.35,y-r*.5,1,x,y,r*1.25);g.addColorStop(0,"#fff5d644");g.addColorStop(.45,"#0000");g.addColorStop(1,"#080a18aa");c.fillStyle=g;c.fillRect(x-60,y-60,120,120);c.restore()}
function layer(fn,w=90){const cv=mk(w*Q,90*Q),c=cv.getContext("2d");c.scale(Q,Q);c.translate(45,45);camo=null;fn(c);return cv}
const parts=new Map(),part=(k,f,w)=>{k=N.id+":"+k;return parts.get(k)||(parts.set(k,layer(f,w)),parts.get(k))};
/* one owner for weapon layers, so the muzzle point is recorded whoever draws the gun first */
const muzzles=new Map(),GW=130;
function gunPart(w){const g=model(N.id,w);const img=part("g"+g,x=>muzzles.set(N.id+":"+g,gun(x,g)),GW);return{img,mz:muzzles.get(N.id+":"+g),g}}
const KIT={rifle:"tor",assault:"fast",sf:"tan",mg:"kaska",at:"ach",atgm:"ach",sniper:"boonie",recon:"boonie",drone:"cap",medic:"med",eng:"visor",hkvol:"cap"};
function body(c,k,part){const r=25;if(part!=="ball"){
 if(k==="ach"){B(c,-33,-13,13,30,"camo");B(c,-31,-19,8,7,"#44483f");L(c,[-33,0,-20,0],INK,2)}
 if(k==="med"||k==="kaska"){P(c,[[-31,-4],[-19,-8],[-17,16],[-30,14]],"camo")}
 }if(part==="back")return;if(part!=="rig"){
 O(c,0,0,r,N.base,0);c.save();c.beginPath();c.arc(0,0,r,0,T);c.clip();N.flag(c);
 const R=rng(7);for(let i=0;i<130;i++){const x=R()*50-25,y=R()*50-25;L(c,[x,y,x+3+R()*4,y-1-R()*3],R()<.5?"#ffffff1d":"#08153020",.7+R()*1.8)}
 c.restore();c.beginPath();c.arc(0,0,r,0,T);c.lineWidth=2.4;c.strokeStyle=INK;c.stroke();shade(c,0,0,r);return}
 c.save();c.beginPath();c.arc(0,0,r,0,T);c.clip();
 /* plate carrier */
 P(c,[[-27,12],[-13,8],[-9,12],[13,12],[17,8],[28,11],[28,28],[-27,28]],"camo");
 for(const y of[15,19])for(let x=-24;x<24;x+=7)B(c,x,y,5.5,1.8,"#3b402f90",0);
 c.restore();
 if(N.id==="ru"){/* 6B45: high collar and groin flap */P(c,[[-20,9],[-11,6],[-9,13],[-19,15]],"camo");P(c,[[11,6],[21,9],[20,15],[9,13]],"camo");P(c,[[-8,22],[9,22],[5,30],[-4,30]],"camo")}
 if(N.id==="us"){/* shoulder pads and a radio with whip antenna */B(c,-30,9,8,12,"#8b8862");B(c,22,9,8,12,"#8b8862");B(c,-25,11,6,11,"#5b533c");L(c,[-22,11,-27,-12],INK,1.3)}
 if(N.id==="tw"){/* canteen and a wide belt */B(c,-27,19,54,4,"#343d29");B(c,17,12,8,12,"#4d5c34")}
 const pouch=(x,w,h)=>{B(c,x,13,w,h,"camo");P(c,[[x,13],[x+w,13],[x+w-1,16],[x+1,16]],N.flap,.8);B(c,x+w/2-1,15,2,3,"#2c2f26",0)};
 if(k==="kaska"){B(c,-15,12,17,12,"camo");for(let x=-13;x<2;x+=3){B(c,x,10,2,5,"#c9962f",.5)}B(c,5,13,10,9,"camo")}
 else if(k==="med"){pouch(-14,13,11);B(c,-11,16,7,7,"#eee8da");B(c,-8.6,17,2.2,5,"#b3261e",0);B(c,-10,18.4,5,2.2,"#b3261e",0);pouch(3,8,9)}
 else if(N.id==="cn")for(let i=0;i<4;i++)pouch(-15+i*7.6,6.4,11);
 else if(N.id==="tw"){pouch(-13,11.5,10);pouch(1,11.5,10)}
 else for(let i=0;i<3;i++)pouch(-13+i*8.5,7.5,10);
 if(k==="tor"||k==="fast"){O(c,17,15,3.4,k==="fast"?"#4d5a38":"#596344");B(c,15.5,10,3,2,"#222")}
 if(k==="tan"){B(c,-23,8,6,15,"#8a7652");L(c,[-20,8,-23,-6],INK,1.2)}
 N.patch(c);
 shade(c,0,0,r)}
function helmet(c,kit){const k=N.helm[kit]||kit;
 const tape=()=>{if(!N.band)return;P(c,[[-24,-18],[0,-29,24,-19],[23,-15],[0,-25,-24,-14]],N.tape,.8);L(c,[-18,-19,-10,-22],N.tapeHi,.8)};
 const shell=(pts,f)=>{P(c,pts,f,2);c.save();c.clip();const g=c.createRadialGradient(9,-32,1,0,-20,34);g.addColorStop(0,"#fff8d855");g.addColorStop(.5,"#0000");g.addColorStop(1,"#05060acc");c.fillStyle=g;c.fillRect(-32,-42,64,40);c.restore()};
 const strap=()=>{L(c,[-17,-11,-13,4,-6,9],"#2c2f26",2);B(c,-15,2,4,4,"#222",.5)};
 if(k==="cap"){shell([[-18,-17],[-17,-32,2,-32],[18,-32,18,-18]],"camo");P(c,[[13,-20],[30,-18],[29,-15],[13,-16]],"camo");B(c,-18,-20,36,3,"#23272a");B(c,9,-24,13,8,"#1b1e21");O(c,13,-20,2,"#59c7e0",.6);O(c,19,-20,2,"#59c7e0",.6);L(c,[-14,-19,-19,-31],INK,1.2);return}
 if(k==="boonie"){shell([[-18,-17],[-16,-33,0,-33],[17,-33,18,-18]],"camo");P(c,[[-31,-15],[0,-25,31,-16],[25,-12],[0,-18,-27,-10]],"camo",1.8);const R=rng(3);for(let i=0;i<34;i++){const x=R()*52-26,y=-18-R()*13*(1-Math.abs(x)/34);L(c,[x,y,x-2+R()*3,y+4+R()*6],N.mm[i%4],1.6)}return}
 if(k==="mitz"){shell([[-24,-15],[-27,-36,-4,-34],[20,-40,25,-22],[23,-13],[0,-23,-24,-15]],"camo");L(c,[-12,-31,-7,-22],INK,.7);L(c,[8,-33,12,-22],INK,.7);return}
 strap();
 const role=()=>{/* role markers shared by the national shells */
  if(kit==="med"){B(c,-6,-36,11,11,"#eee8da");B(c,-2,-34.5,3,8,"#b3261e",0);B(c,-4.5,-32,8,3,"#b3261e",0)}
  if(kit==="kaska"){for(let i=0;i<5;i++)B(c,-19+i*3.2,-30,2,6,"#d4a63a",.6);L(c,[-20,-27,-4,-27],"#3a3f2c",1.6)}
  if(kit==="ach"){B(c,-14,-43,22,5,"#3f4a34",1.2);O(c,9,-40.5,2.6,"#8fe3ff",1)}};
 if(k==="b47"){/* Russian 6B47: deep round shell over the ears, goggles strapped to the cover, no rails */
  shell([[-28,-3],[-33,-43,0,-43],[33,-43,28,-12],[19,-18,6,-18],[-10,-18],[-16,-2,-28,-3]],"camo");
  L(c,[-30,-24,0,-31,29,-25],"#1d211a",3.6);P(c,[[2,-33],[24,-31],[23,-23],[3,-24]],"#20262c",1.3);L(c,[6,-30,15,-29],"#bfe6ff",1.3);tape();role();return}
 if(k==="rocm"){/* ROC ballistic helmet: cloth cover, short all-round brim, clear goggles parked in front */
  shell([[-27,-13],[-28,-37,0,-37],[28,-37,26,-18],[-12,-18]],"camo");P(c,[[-31,-13],[-22,-19],[0,-21,24,-20],[31,-16],[27,-13],[0,-18,-25,-9]],"camo",1.7);
  L(c,[-27,-24,0,-29,27,-25],"#23271d",2.4);for(const x of[-2,12]){P(c,[[x,-33],[x+12,-33],[x+11,-25],[x+1,-25]],"#8fc7d6",1.5);L(c,[x+3,-31,x+7,-31],"#eaffff",1.1)}tape();role();return}
 if(k==="qgf"){/* PLA QGF-series: smooth high-cut shell, side rails, front mount, red recognition band */
  shell([[-26,-9],[-29,-40,0,-40],[28,-40,27,-16],[15,-17],[9,-13],[2,-20],[-12,-19],[-17,-9]],"camo");
  tape();P(c,[[-22,-24],[-4,-25],[-4,-21],[-22,-19]],"#2a2f28",.9);for(let x=-19;x<-6;x+=4)B(c,x,-23,2,1.5,"#8b918a",0);
  B(c,17,-33,8,8,"#22271f",1);B(c,19,-31,4,2,"#6d746c",0);L(c,[-13,-37,4,-39,16,-36],"#0005",1.2);O(c,-20,-11,4.4,"#2f382e",1.2);L(c,[-18,-8,-8,-1,4,0],INK,1.5);B(c,3,-2,5,3.5,"#111");role();return}
 if(k==="ihps"){/* US high-cut shell with NVG shroud, rails and a headset set well back, so the canton stays readable */
  shell([[-25,-12],[-28,-39,0,-39],[28,-39,26,-17],[14,-17],[9,-12],[2,-19],[-13,-19],[-17,-10]],"camo");
  tape();B(c,-21,-23,19,3.5,"#4a4334");for(let x=-19;x<-4;x+=5)B(c,x,-22,2,1.5,"#b7a57e",0);
  B(c,14,-35,9,9,"#2b2a22",1.1);B(c,17,-33,3,5,"#6a6a58",0);L(c,[-16,-32,2,-37,20,-34],"#4a433499",1.6);
  O(c,-21,-11,5.2,"#4a4334",1.3);O(c,-21,-11,2,"#2b2a22",0);
  if(kit!=="med"){/* dual-tube night vision flipped up on the shroud */B(c,9,-43,7,11,"#23251f",1.2);B(c,18,-43,7,11,"#23251f",1.2);B(c,10,-33,14,3,"#111",0);O(c,12.5,-41.5,2.6,"#4fdc9a",.8);O(c,21.5,-41.5,2.6,"#4fdc9a",.8)}role();return}
 if(k==="fast"||k==="tan"){const f=k==="tan"&&(N.id==="ua"||N.id==="us")?"#9b8559":"camo";shell([[-24,-13],[-27,-38,1,-38],[27,-38,25,-17],[13,-17],[8,-12],[1,-19],[-12,-19],[-15,-11]],f);
  B(c,-19,-21,34,3.5,"#2a2d26");for(let x=-16;x<13;x+=5)B(c,x,-20,2,1.5,"#777",0);B(c,18,-31,7,8,"#1d201c");B(c,23,-35,4,7,"#2d312b");
  if(k==="tan"){B(c,10,-42,16,7,"#22251f",1.2);O(c,27,-38.5,3.6,"#111");O(c,28,-38.5,1.6,"#4fdc9a",0);L(c,[-24,-28,-28,-31,-28,-24],"#222",3)}
  else{P(c,[[-21,-13],[-8,-14],[-7,1],[-19,1]],"#3a3f31");O(c,-13,-6,3,"#23261f");L(c,[-9,-1,8,7],INK,1.4);B(c,7,5,5,3,"#111")}tape();return}
 const deep=k==="kaska"?1:0;
 shell([[-26-deep*2,-9+deep*3],[-30,-42,2,-40-deep*2],[28,-39,27+deep,-13],[14,-19,0,-19],[-12,-18,-26-deep*2,-9+deep*3]],"camo");
 L(c,[-26,-11,-13,-20,0,-21,14,-21,27,-14],"#2c3022",2.4);
 if(k==="kaska"){for(const x of[-13,3])L(c,[x,-39,x+4,-24],"#3a3f2c",2);O(c,-18,-17,1.6,"#999")}
 else tape();
 if(k==="kaska"&&N.band)P(c,[[-27,-17],[-8,-22],[-8,-18],[-27,-12]],N.tape,.8);
 if(k==="tor"){B(c,15,-30,6,5,"#3b402f");B(c,-6,-37,12,4,"#2c2f26")}
 if(k==="ach"){P(c,[[-18,-37],[12,-37],[13,-33],[-19,-33]],"#44483f");O(c,-19,-24,4,"#2c2f26")}
 if(k==="med"){B(c,-7,-36,11,11,"#eee8da");B(c,-3,-34.5,3,8,"#b3261e",0);B(c,-5.5,-32,8,3,"#b3261e",0)}
 if(k==="visor"){P(c,[[-22,-21],[26,-22],[28,-4],[18,0],[14,-17],[-22,-17]],"#bfe4ee55");B(c,18,-26,6,6,"#222")}}
const rail=(c,x,y,n)=>{for(let i=0;i<n;i++)B(c,x+i*2.4,y,1.5,1.5,"#111",0)};
const hi=(c,x,y,w)=>L(c,[x,y,x+w,y],"#ffffff55",.6);
const mag=(c,x,f,curve)=>{P(c,[[x,2],[x+6,2],[x+7+curve*.4,9,x+7+curve,16],[x+1+curve,18],[x+curve*.3,10,x,2]],f);for(let i=1;i<4;i++)L(c,[x+1+curve*i/5,2+i*3.6,x+5+curve*i/4,1+i*3.6],"#0006",.8)};
const grip=(c,x,f)=>P(c,[[x,2],[x+5,2],[x+2,12],[x-3,11]],f);
const scope=(c,x,l)=>{B(c,x+3,-7,2,3,"#222");B(c,x+l-5,-7,2,3,"#222");B(c,x,-11,l,4.5,"#1c1f22");B(c,x-3,-12,4,6.5,"#111");B(c,x+l,-12.5,5,7.5,"#111");B(c,x+l/2-2,-14,4,3,"#333");L(c,[x+l+4,-11,x+l+4,-7],"#8fe3ff",1.2)};
const bipod=(c,x)=>{L(c,[x,2,x-4,14],"#1b1d1f",2);L(c,[x,2,x+5,14],"#1b1d1f",2)};
/* A weapon reaches the renderer either as the member's real weapon id (t75, qbu191 ...) or, from menus and
   older call sites, as a generic sprite key (lmg, dmr ...). Both resolve to the model that nation carries. */
const MODEL={
 ua:{ak:"ak74m",rpk:"rpk74",gp:"gp25",gl:"gp25",gp25:"gp25",pkm:"pkm",rpg:"rpg7",rpg7v:"rpg7",javelin:"stugna",dmr:"uar10",m4:"m4a1",lmg:"rpk74",at4:"at4"},
 us:{ak:"m4a1",m4:"m4a1",lmg:"m249",pkm:"m240",m240b:"m240",at4:"at4",rpg:"m3",javelin:"javelin",dmr:"m110",m110:"m110",gp:"m203",gl:"m203"},
 ru:{ak:"ak12",rpk:"rpk74",lmg:"rpk74",gp:"gp12",gl:"gp12",gp25:"gp12",pkm:"pkm",pkp:"pkp",rpg:"rpg7",rpg7v:"rpg7",rshg2:"rshg",kornet:"kornet",javelin:"kornet",dmr:"svd"},
 cn:{ak:"qbz",qbz:"qbz",qbz191:"qbz",lmg:"q201",qjb201:"q201",dmr:"qbu191",pkm:"qjy",qjy201:"qjy",rpg:"pf89",hj:"hj12",javelin:"hj12",gp:"qbzgl",gl:"qbzgl",m4:"qbz"},
 tw:{ak:"t91",t91:"t91",lmg:"t75",pkm:"t74",at4:"kestrel",rpg:"kestrel",javelin:"javelin",dmr:"t93",t85:"t85",gl:"t85",gp:"t85",m4:"t91"}};
 const alias=(map)=>{const o={};for(const [to,from] of Object.entries(map))for(const k of from.split(" "))o[k]=to;return o};
 MODEL.il={...MODEL.us,...alias({x95:"ak m4 m4a1 ak74m",negev:"lmg rpk rpk74 m249",matador:"rpg rpg7 at4 m3",spike:"javelin kornet",x95gl:"gp gl gp25 m203"})};
 MODEL.ps={...MODEL.ru,...alias({akm:"ak ak74m ak12 m4",pkm:"lmg rpk rpk74 pkm pkp",yassin:"rpg rpg7 rpg7v rshg rshg2",svd:"dmr"})};
 MODEL.ir={...MODEL.ru,...alias({g3:"ak ak74m ak12 m4",mg3:"lmg rpk rpk74 pkm pkp",rpg7:"rpg rpg7v rshg rshg2",toophan:"javelin kornet",svd:"dmr"})};
const OWN=/^(ak74m|ak12|rpk74|pkm|pkp|rpg7|gp25|gp12|stugna|kornet|m4a1|m249|m240|at4|m3|javelin|m110|m203|uar10|svd|qbz|q201|qbu191|qbu202|qjy|pf89|hj12|qbzgl|t91|t75|t74|kestrel|t93|t85|remote|rshg|x95|x95gl|negev|spike|matador|akm|yassin|g3|mg3|toophan)$/;
const model=(fac,w)=>{const m=MODEL[fac]||MODEL.ua;if(m[w])return m[w];if(/fpv|babayaga|rq|skylark|shahed|lancet|ch901|albatross|remote|uav|drone/.test(w))return"remote";return OWN.test(w)?w:m.ak};
const LAUNCH=/^(javelin|kornet|hj12|stugna|rpg7|rshg|at4|kestrel|pf89|m3|spike|matador|yassin|toophan)$/,GUIDED=/^(javelin|kornet|hj12|stugna|spike|toophan)$/,BELT=/^(m249|m240|pkm|pkp|qjy|t75|t74|q201|rpk74|negev|mg3)$/;
/* draws gun with grip near x=0; returns [muzzle,foregrip] */
function gun(c,w){const M="#41474d",D="#202326",OL="#56633b",OD="#3c4529",WD="#8c4a22",WL="#b0662c",PL="#2b2a27",TN="#a08b63",TD="#6f5f41",CG="#44463c";
 const poly=(p,f,lw)=>P(c,p,f,lw),box=(x,y,a,b,f,lw)=>B(c,x,y,a,b,f,lw),slots=(x,y,n,step,a,b,f)=>{for(let i=0;i<n;i++)box(x+i*step,y,a,b,f,0)};
 const brake=(x,len=6,h=4.4)=>{box(x,-h/2-.8,len,h,"#14161a");L(c,[x+len*.35,-h/2,x+len*.35,h/2-1],"#777",.7);L(c,[x+len*.7,-h/2,x+len*.7,h/2-1],"#777",.7)};
 const redDot=(x,y)=>{box(x,y,9,5,D);O(c,x+8.5,y+2.4,2.2,"#7a1d1d",.8)};
 const belt=(x,boxCol,bw=14,bh=12)=>{box(x,6,bw,bh,boxCol,1.3);hi(c,x+1,8,bw-3);for(let i=0;i<6;i++)box(x+2+i*1.3,-1+i*1.1,4.5,1.8,"#d4a63a",.4)};
 if(w==="remote"){poly([[-6,-3],[20,-5],[25,3],[20,10],[13,6],[2,6],[-5,10],[-9,3]],"#2d3135");box(0,-12,15,9,D);box(1.5,-10.5,12,6,"#6fc9d8",0);L(c,[3,-8,8,-6,12,-9],"#1b5a3a",.8);for(const x of[-2,18]){O(c,x,1,2.4,"#111");L(c,[x,1,x,-2],"#bbb",.8);L(c,[x+3,-4,x+5,-16],D,1.4)}return[0,18]}
 /* ---- anti-armour ---- */
 if(w==="stugna"){for(const x of[-9,8,23])L(c,[6,3,x,x===23?18:20],"#22251f",2.6);box(-24,-10,56,10,OL,1.5);box(-28,-11,6,12,OD);box(30,-12,7,14,OD);for(const x of[-14,2,18])box(x,-10,2.5,10,OD,.5);box(-6,-19,17,10,"#4a5236",1.3);O(c,9,-14,3.2,"#111");O(c,10,-14,1.4,"#8fe3ff",0);box(-2,0,13,6,PL);hi(c,-20,-8,46);return[38,14]}
 if(w==="kornet"){for(const x of[-8,9,22])L(c,[6,4,x,20],D,2.8);box(-30,-12,62,11,"#4f5530",1.5);box(30,-14,8,15,OD,1.4);box(-34,-13,6,13,OD);for(let x=-22;x<28;x+=12)box(x,-12,2,11,OD,.4);box(-12,-1,19,9,"#31342a",1.3);O(c,8,3,3.6,"#111");O(c,9,3,1.6,"#e2563b",0);hi(c,-26,-10,52);return[39,8]}
 if(w==="javelin"){box(-28,-13,54,13,OL,1.5);box(-34,-16,10,19,OD,1.5);box(24,-16,10,19,OD,1.5);for(const x of[-18,-2,15])box(x,-13,2.5,13,OD,.5);box(-13,-9,9,2,"#e2b93b",0);hi(c,-22,-11,44);box(-4,0,22,9,TN,1.3);box(17,1,6,7,D);O(c,20,4.5,2,"#7a3fa0",.6);box(-7,1,4,7,D);grip(c,2,D);return[34,15]}
 if(w==="hj12"){box(-30,-12,60,11,"#6b6f52",1.5);box(-35,-14,8,15,"#454a36",1.4);box(29,-14,8,15,"#454a36",1.4);for(const x of[-20,-8,16])box(x,-12,2,11,"#454a36",.4);poly([[-8,-1],[17,-1],[17,8],[11,12],[-8,12]],"#55593f",1.4);box(11,1,9,6,D);O(c,18,4,2.1,"#4fdc9a",.6);box(-5,2,9,3,D,0);grip(c,-12,D);hi(c,-24,-10,50);return[37,13]}
 if(w==="rpg7"){box(-20,-4,44,6,"#4c5434");box(-7,-5,17,8,WD);hi(c,-6,-3,14);poly([[-20,-4],[-31,-9],[-31,7],[-20,2]],"#3c4029");poly([[24,-4],[31,-8],[41,-7],[51,-1],[41,5],[31,6],[24,2]],"#5d6b3a",1.5);L(c,[41,-7,41,5],"#2d351d",1);box(4,-11,8,6,D);grip(c,0,WD);grip(c,11,WD);return[50,14]}
 if(w==="rshg"){box(-28,-9,56,12,"#4b5236",1.6);box(-33,-11,9,16,"#33391f",1.4);box(24,-12,12,18,"#33391f",1.4);box(-16,-9,3,12,"#c9372c",.5);box(2,-14,4,5,D);box(14,-13,3,4,D);grip(c,-2,D);grip(c,11,D);hi(c,-22,-7,40);return[36,13]}
 if(w==="at4"){box(-30,-7,62,9,OL,1.5);box(-33,-8,5,11,D);box(29,-8,5,11,D);box(-4,-9,3,3,D);box(14,-9,3,3,D);box(6,-3,10,2,"#e2b93b",0);box(-18,-7,7,9,"#2f3522",.6);grip(c,1,D);return[35,15]}
 if(w==="m3"){/* M3E1 Carl Gustaf: fat reusable recoilless tube with flared venturi */
  poly([[-22,-8],[-36,-13],[-36,8],[-22,3]],"#2b2d2a",1.4);box(-23,-9,54,13,"#7d7356",1.6);box(30,-10,6,15,D);for(const x of[-14,20])box(x,-9,3,13,D,.5);box(-3,-16,13,7,D);O(c,9,-12.5,2,"#8fe3ff",.5);box(-8,4,9,3,D);grip(c,-4,D);grip(c,10,D);hi(c,-18,-7,44);return[37,15]}
 if(w==="pf89"){box(-28,-8,60,10,"#6d7a55",1.5);box(-33,-10,7,14,"#3f4a34",1.3);box(30,-10,8,14,"#3f4a34",1.3);for(const x of[-17,14])box(x,-8,3,10,"#4c5840",.5);box(0,-13,7,5,D);box(2,-12,3,2,"#8fe3ff",0);box(-6,-3,8,2,"#e2b93b",0);hi(c,-24,-6,50);grip(c,0,D);grip(c,12,D);return[37,14]}
 if(w==="kestrel"){/* Kestrel 66 mm: short stubby disposable tube with reflex sight */
  box(-19,-8,42,11,"#5b6433",1.6);box(-24,-10,7,15,D,1.3);box(21,-10,9,15,D,1.3);box(-10,-8,2.5,11,"#e2b93b",0);box(1,-15,11,7,"#30332a");O(c,11,-11.5,2.4,"#d9483b",.6);grip(c,-1,D);grip(c,13,D);hi(c,-14,-6,30);return[30,15]}
 /* ---- Taiwan ---- */
 if(w==="t91"||w==="t85"){poly([[-23,-4],[-11,-3],[-11,3],[-15,3],[-21,7],[-24,6]],D);box(-12,-2,8,3,M);box(-5,-5,18,7,M);rail(c,-3,-6.5,6);box(-3,-11,14,3,D);box(-2,-9,2,4,D,0);box(8,-9,2,4,D,0);box(13,-4.5,15,6.5,"#2a2d2f");for(let x=15;x<27;x+=3)L(c,[x,-4,x,1.5],"#666c70",.8);box(28,-2,10,2.2,D);poly([[30,-2],[33,-9],[35,-9],[34,-2]],D);brake(38);mag(c,5,"#3a3f44",5);grip(c,-2,D);hi(c,-4,-4,16);
  if(w==="t85"){box(13,3,19,7.5,"#565c5f");box(30,2.5,5,8.5,D);grip(c,17,D)}return[44,19]}
 if(w==="t75"){/* T75 squad automatic weapon: Minimi pattern */
  poly([[-24,-4],[-6,-4],[-6,4],[-12,4],[-13,0],[-20,0],[-20,8],[-25,8]],D);box(-6,-6,23,10,"#34383b");poly([[-3,-6],[0,-9],[11,-9],[13,-6]],D);box(17,-5,13,7,"#2b2e30");slots(19,-3,4,3,1.5,3,"#777");box(30,-2,15,2.8,D);brake(45);L(c,[18,-6,23,-11,31,-6],D,2);belt(0,"#4b5a32",16,13);grip(c,-3,D);bipod(c,33);hi(c,-4,-4,19);return[51,21]}
 if(w==="t74"){/* T74 general purpose machine gun: MAG pattern, long slotted gas tube */
  poly([[-25,-5],[-6,-4],[-6,4],[-25,8]],"#232528");box(-6,-7,24,11,"#3b4044");box(-1,-10,13,4,D);box(18,-5,12,4,"#4a5054");box(18,0,20,3,"#4a5054");slots(20,-4,4,2.6,1.4,2.2,D);box(30,-3,18,3,D);brake(48,8,5.5);box(27,-10,2.5,8,D);L(c,[14,-10,23,-15,31,-10],D,2.2);belt(1,"#5a5238");grip(c,-3,D);bipod(c,39);hi(c,-4,-5,20);return[56,22]}
 if(w==="t93"){/* T93 bolt-action sniper rifle in a green synthetic stock */
  poly([[-27,-5],[-14,-6],[-5,-4],[18,-3],[18,2],[0,3],[-4,9],[-10,8],[-12,3],[-27,6]],"#566044",1.4);box(-27,-6,4,13,D);box(-4,-6,18,3.5,D);L(c,[4,-4,1,0],D,2);O(c,1,0,1.6,D,0);box(18,-3,28,2.8,D);brake(46,7);scope(c,-4,20);bipod(c,24);return[53,18]}
 /* ---- China ---- */
 if(w==="qbz"||w==="qbzgl"||w==="qbu191"){const long=w==="qbu191",ex=long?9:0;poly([[-23,-5],[-18,-5],[-17,-1],[-8,-3],[-8,1],[-17,3],[-19,9],[-23,9]],"#33372f");box(-8,-5,21,7.5,CG);rail(c,-5,-6.6,7);poly([[13,-4.5],[31+ex,-4.5],[31+ex,-.5],[28+ex,2.5],[13,2.5]],"#565849");slots(16,-2.3,long?5:3,4,2.6,1.4,"#25271f");box(31+ex,-2,9,2.2,D);brake(40+ex,long?8:6);mag(c,5,"#3c3f36",long?3:5);grip(c,-2,"#2c2f28");hi(c,-6,-4,17);
  if(long){scope(c,-4,20);bipod(c,33);return[56,22]}box(-1,-12,9,5,D);O(c,8,-9.5,2,"#5ad0c0",.7);box(29,-10,3,4,D);if(w==="qbzgl"){box(14,3,17,7,"#6a6f5a");box(29,2.5,5,8,D);grip(c,18,"#2c2f28")}return[46,19]}
 if(w==="q201"){poly([[-23,-5],[-17,-5],[-15,-1],[-7,-3],[-7,2],[-18,4],[-20,10],[-23,10]],"#33372f");box(-7,-6,22,9,CG);rail(c,-5,-7.6,6);box(15,-4.5,17,7,"#4d4f43");slots(18,-2,3,4,2.6,1.5,"#25271f");box(32,-2,14,2.6,D);brake(45,7,5);O(c,10,10,8.5,"#3c4034",1.4);O(c,10,10,3,"#272a22",.8);hi(c,4,4,8);box(-1,-13,9,5,D);O(c,8,-10.5,2,"#5ad0c0",.7);grip(c,-4,"#2c2f28");bipod(c,30);hi(c,-5,-5,19);return[52,22]}
 if(w==="qbu202"){poly([[-27,-6],[-14,-7],[-5,-5],[16,-5],[16,3],[-4,3],[-8,10],[-13,8],[-14,2],[-27,7]],CG,1.4);box(-28,-7,5,15,D);box(16,-4,14,6,"#565849");box(30,-2.4,19,3.4,D);brake(49,9,7);mag(c,4,D,0);grip(c,-4,D);scope(c,-4,22);bipod(c,27);return[58,19]}
 if(w==="qjy"){poly([[-24,-4],[-5,-4],[-5,4],[-16,4],[-22,9],[-25,8]],"#33372f");box(-5,-6,23,10,"#4a4c40");poly([[-2,-6],[2,-9],[13,-9],[15,-6]],D);rail(c,0,-10.5,6);box(18,-4,12,6,"#55584a");slots(20,-3,3,3,1.2,4,"#888");box(30,-2,17,2.8,D);brake(46,7,5.5);poly([[37,-2],[40,-8],[42,-8],[41,-2]],D);L(c,[14,-9,22,-13,30,-9],D,2);belt(3,"#59634a");grip(c,-3,"#33372f");bipod(c,36);hi(c,-4,-4,20);return[53,21]}
 /* ---- United States ---- */
 if(w==="m4a1"||w==="m203"){box(-21,-4,4,11,D,1.2);poly([[-18,-4],[-12,-3],[-12,1],[-18,6]],D);box(-13,-2,9,3,M);box(-5,-5,17,7,M);rail(c,-4,-6.5,7);box(12,-4.5,17,6.5,TN);rail(c,13,-6,6);slots(15,-2,4,4,2.4,1.6,TD);box(29,-2,10,2.2,D);brake(38,7);mag(c,5,"#8d7a55",3);grip(c,-2,TD);
  box(-2,-13,12,5.5,D);box(9,-13.5,4,6.5,"#111");box(20,-10,8,4,TN);hi(c,-4,-4,15);if(w==="m203"){box(12,3,18,8,"#4a4f54");box(28,2.5,5,9,D);grip(c,17,D)}else box(23,2,4,7,TD);return[45,22]}
 if(w==="m249"){poly([[-25,-5],[-20,-5],[-20,-2],[-7,-3],[-7,3],[-20,3],[-20,8],[-25,8]],D);box(-7,-6,24,10,"#3a3f43");rail(c,-4,-7.5,7);box(17,-6,14,8,TN);slots(19,-4,4,3,1.5,4,TD);box(31,-2,13,3,D);brake(44,7);belt(-1,"#77704c",17,14);redDot(-1,-13);grip(c,-4,D);bipod(c,34);hi(c,-5,-5,20);return[50,21]}
 if(w==="m240"){poly([[-25,-4],[-6,-4],[-6,4],[-17,4],[-23,9],[-26,8]],D);box(-6,-7,24,11,"#383d42");box(-2,-10,15,4,D);rail(c,0,-11.5,6);box(18,-5,13,7,"#2d3033");slots(20,-3,4,3,1.6,3,"#8a9095");box(31,-2,17,3,D);brake(48,8,5.5);box(40,-9,2.5,7,D);belt(2,"#8a7f55",15,13);grip(c,-3,D);bipod(c,37);hi(c,-4,-5,21);return[55,21]}
 if(w==="m110"){poly([[-24,-5],[-13,-5],[-13,-2],[-5,-4],[-5,2],[-13,3],[-17,9],[-24,8]],TN);box(-5,-5,19,8,TN);box(14,-4,19,6,TN);rail(c,-4,-6,15);slots(17,-2,4,4,2.4,1.6,TD);box(33,-2,6,2.3,D);box(39,-3.8,17,6,TD,1.3);mag(c,6,TD,1);grip(c,-2,TD);scope(c,-3,19);bipod(c,28);return[56,20]}
 if(w==="x95"||w==="x95gl"){/* bullpup: magazine behind the grip */
  poly([[-27,-6],[-4,-8],[18,-7],[24,-3],[24,3],[8,3],[6,9],[-2,9],[-4,3],[-14,4],[-27,7]],"#8f7d56",1.5);box(-28,-6,3,13,D);rail(c,-8,-9.5,12);box(2,-14,10,5,D);O(c,11,-11.5,2,"#d9483b",.6);box(24,-2,7,2.6,D);brake(31,6);mag(c,-17,"#4a4d50",3);grip(c,0,D);poly([[5,3],[11,9],[14,3]],D);hi(c,-22,-5,38);
  if(w==="x95gl"){box(12,3,18,7,"#4a4f54");box(28,2.5,5,8,D);grip(c,17,D)}return[37,17]}
 if(w==="negev"){box(-25,-5,3,13,D);L(c,[-23,-3,-7,-2],D,2.4);L(c,[-23,6,-7,2],D,2.4);box(-7,-7,26,11,"#2f3336");rail(c,-4,-8.5,9);box(19,-4,11,7,D);slots(21,-2,3,3,1.5,3,"#777");box(30,-2,13,3,D);brake(43,7);L(c,[10,-7,15,-13,24,-12,26,-4],D,2);belt(-1,"#8a7a50",17,13);grip(c,-3,D);bipod(c,31);hi(c,-5,-5,21);return[50,22]}
 if(w==="spike"){for(const x of[-8,6,18])L(c,[5,4,x,20],D,2.4);box(-24,-13,50,12,"#9a8a62",1.6);box(-29,-15,8,16,"#6d5f43",1.4);box(23,-15,8,16,"#6d5f43",1.4);box(-13,-1,26,10,"#8a7a55",1.5);box(13,1,6,7,D);O(c,17,4.5,2.2,"#8fe3ff",.6);box(-19,1,6,5,D);hi(c,-18,-11,40);return[31,9]}
 if(w==="matador"){box(-29,-9,56,12,"#8b7b52",1.6);box(-35,-11,8,16,"#55492f",1.4);box(26,-10,12,14,"#55492f",1.4);box(38,-6,5,6,"#3c3424");box(-4,-15,12,6,D);O(c,8,-12,2,"#8fe3ff",.5);box(-18,-9,3,12,"#e2b93b",0);grip(c,-1,D);grip(c,13,D);hi(c,-24,-7,44);return[43,15]}
 /* ---- Palestinian forces and Iran ---- */
 if(w==="akm"){/* stamped AKM: wooden stock and handguard */
  poly([[-24,-3],[-4,-4],[-4,3],[-21,8],[-25,6]],WD,1.4);box(-4,-4,19,7,D);L(c,[-3,-1,14,-1],"#666",.7);box(15,-3,12,6,WL);box(16,-6,11,3,WD);box(27,-2,13,2.4,D);box(34,-7,3,6,D);brake(40,5,3.5);mag(c,6,"#34363a",8);grip(c,-1,WD);hi(c,-21,-1,15);return[45,19]}
 if(w==="yassin"){/* RPG-7 with tandem warhead and long probe */
  box(-20,-4,44,6,"#3f4630");box(-7,-5,17,8,WD);poly([[-20,-4],[-31,-9],[-31,7],[-20,2]],"#33372a");box(24,-4,8,6,D);poly([[32,-5],[36,-7],[43,-5],[46,-1],[43,3],[36,5],[32,3]],"#4f6338",1.5);box(46,-2.5,9,3,"#222",.6);O(c,56,-1,2,"#c9372c",.6);box(4,-10,7,5,D);grip(c,0,WD);grip(c,11,WD);return[56,14]}
 if(w==="g3"){/* G3A6: slim straight magazine, hooded front sight */
  poly([[-27,-4],[-6,-4],[-6,3],[-26,7]],"#37402c",1.4);box(-6,-5,23,8,D);box(-4,-8,4,3,D);box(17,-3,14,7,"#4a5538");slots(20,-1,3,3.5,1.5,3,"#222");box(17,-7,17,2.6,D);box(31,-2,11,2.4,D);O(c,35,-7,2.8,D,.8);brake(42,6);mag(c,6,"#2a2c2e",2);grip(c,-2,"#37402c");hi(c,-4,-4,19);return[48,23]}
 if(w==="mg3"){/* MG3: square perforated jacket and flared muzzle */
  poly([[-27,-4],[-13,-2],[-7,-5],[-7,4],[-17,3],[-27,8]],D);box(-7,-6,23,10,"#34383b");box(16,-5,29,8,"#41474d",1.4);for(let x=19;x<42;x+=7)box(x,-3,4.5,3,"#14161a",0);poly([[45,-3],[52,-6],[52,4],[45,1]],D);L(c,[5,-6,9,-10,14,-6],D,2);belt(0,"#59634a",15,12);grip(c,-3,D);bipod(c,36);hi(c,-5,-5,48);return[53,22]}
 if(w==="toophan"){/* TOW pattern tube on tripod */
  for(const x of[-13,4,21])L(c,[4,3,x,20],"#3a3526",2.8);box(-28,-12,60,11,"#8a7a50",1.6);box(32,-14,9,15,"#6a5c3a",1.4);box(-33,-11,6,9,D);box(-12,-1,20,8,"#5c5134",1.4);box(-7,-19,14,7,D);O(c,7,-15.5,2.6,"#8fe3ff",.6);for(const x of[-15,4,19])box(x,-12,3,11,"#6a5c3a",.5);grip(c,-4,D);hi(c,-23,-10,50);return[41,8]}
 /* ---- Kalashnikov family: Russia and Ukraine ---- */
 if(w==="ak12"){poly([[-23,-5],[-17,-5],[-16,-2],[-4,-3],[-4,2],[-15,3],[-18,8],[-23,8]],D);box(-4,-5,19,8,"#33373b");rail(c,-3,-7,13);box(15,-4,13,7,D);slots(17,-2,3,3.6,2,3,"#555b60");box(28,-2,10,2.4,D);box(31,-7,3,6,D);brake(38,8,5);mag(c,7,"#2a2c2e",6);grip(c,-1,D);box(1,-12,9,5,D);O(c,9,-9.5,2,"#c9372c",.6);hi(c,-3,-4,17);return[45,19]}
 if(w==="ak74m"||w==="gp25"||w==="gp12"||w==="rpk74"){const r=w==="rpk74",ua=N.id==="ua",st=r&&!ua?PL:ua?"#3a352c":PL;
  poly(r?[[-25,-3],[-4,-3],[-4,3],[-15,3],[-23,10],[-26,8]]:[[-22,-3],[-4,-3],[-4,3],[-19,8],[-22,7]],st);box(-4,-4,19,7,M);L(c,[-3,-1,14,-1],INK,.7);box(8,1,6,1.5,"#15171a",0);box(15,-3,11,6,ua?"#6d5130":PL);slots(17,-2,3,3.5,.8,4,"#999");box(16,-6,12,3,D);box(26,-2,r?19:11,r?3.2:2.4,D);box(31,-7,3,6,D);box(12,-7,4,3,D);brake(r?44:37,r?6:8,r?4:5);
  mag(c,7,ua?"#a2501f":"#3a2622",r?11:7);if(ua){box(-15,-3,4,7,"#2383ef",0);box(20,-3,3,6,"#ffd21f",0)}grip(c,-1,PL);hi(c,-3,-3,17);if(r){bipod(c,33);return[50,19]}if(w!=="ak74m"){box(16,4,17,6.5,D);box(31,3,3,8.5,M);grip(c,18,D)}return[45,19]}
 if(w==="pkm"){poly([[-24,-3],[-5,-3],[-5,4],[-22,10],[-25,8]],WD);poly([[-18,1],[-10,0],[-17,5]],"#2a180c",.6);box(-5,-5,22,9,M);poly([[-2,-5],[2,-8],[13,-8],[15,-5]],D);box(17,-3,11,5,D);box(28,-2,18,2.6,D);for(let x=29;x<39;x+=2.5)L(c,[x,-3,x,2],"#0008",.8);brake(45,8,5);box(40,-8,2.5,6,D);L(c,[14,-8,22,-12,30,-8],D,2);belt(3,OL);grip(c,-3,WD);bipod(c,36);hi(c,-4,-3,19);return[53,21]}
 if(w==="pkp"){/* PKP Pecheneg: polymer stock, ribbed cooling jacket, carry handle over the barrel */
  poly([[-24,-3],[-5,-3],[-5,4],[-22,10],[-25,8]],PL);poly([[-19,1],[-11,0],[-18,5]],"#111",.4);box(-5,-5,22,9,"#35393d");box(-1,-8,14,3,D);box(17,-5,27,7,"#2a2e31",1.3);slots(20,-4,8,3,1,5,"#7b8186");brake(44,9,6);box(40,-9,2.5,5,D);L(c,[19,-5,23,-13,33,-13,36,-5],D,2.4);belt(3,OD);grip(c,-3,PL);bipod(c,37);hi(c,-4,-3,19);return[53,21]}
 if(w==="svd"){poly([[-28,-4],[-18,-4],[-5,-3],[-5,3],[-10,4],[-14,9],[-19,8],[-18,3],[-22,3],[-28,8]],WD,1.3);poly([[-24,0],[-16,0],[-18,3],[-24,4]],"#8a8466",.8);box(-5,-4,19,7,M);box(14,-3.5,16,6,WL);slots(17,-2,4,3.5,.9,3.5,"#5d2f14");box(30,-2,20,2.2,D);box(42,-6,2.5,5,D);brake(49,8);mag(c,5,D,4);grip(c,-3,D);scope(c,-2,15);return[57,20]}
 if(w==="uar10"){poly([[-25,-5],[-19,-5],[-18,-1],[-5,-3],[-5,2],[-18,3],[-20,9],[-25,9]],D);box(-5,-5,19,8,"#3c4146");box(14,-4.5,21,7,"#24272a");rail(c,-4,-6.3,16);slots(17,-2,4,4.5,3,1.6,"#6a7075");box(35,-2,11,2.4,D);box(46,-3.8,13,6,"#6b7a4a",1.2);mag(c,6,D,2);grip(c,-2,D);scope(c,-3,21);bipod(c,30);return[59,21]}
 box(-16,-4,30,8,D);box(14,-2,18,2.6,D);mag(c,-8,D,3);grip(c,1,D);return[33,15]}
const shades=(c,loose)=>{if(!loose)L(c,[-6,-8,-20,-10],INK,1.8);for(const x of[0,13]){P(c,[[x-6.5,-10],[x+6.5,-10],[x+6,-2,x+1,0],[x-6,-.5,x-6.5,-10]],"#1b2430",1.4);L(c,[x-3.5,-8,x+1,-8],"#bfe6ff",1.3);L(c,[x-4,-5.5,x-2,-5.5],"#bfe6ff99",1)}L(c,[-6,-10,19.5,-10],"#d9b24a",1.4);L(c,[5,-9,8,-9],"#d9b24a",1.6)};
const eye=(c,m)=>{if(N.shades&&(m==="idle"||m==="aim"))return shades(c);for(const x of[0,13]){
 if(m==="x"){L(c,[x-4,-9,x+4,-2],INK,2.4);L(c,[x+4,-9,x-4,-2],INK,2.4)}
 else if(m==="shut"){L(c,x?[x+4,-9,x-3,-5.5,x+4,-2]:[x-4,-9,x+3,-5.5,x-4,-2],INK,2.4)}
 else if(m==="wide")O(c,x,-7,6,"#fff",1.6);
 else{const a=m==="aim"&&!x?-3:-8;P(c,[[x-5,a],[x+5,a-(m==="angry"?-3:1)],[x+6,-1,x,-1],[x-6,-1,x-5,a]],"#fff",1.6)}}};
function frame(role,w,st,f,aim=0,v=0,fac="ua"){use(fac);
 const key=[fac,role,w,st,f,aim,v].join();let cv=cache.get(key);if(cv)return cv;
 cv=mk(W*Q,H*Q);const c=cv.getContext("2d");c.scale(Q,Q);c.translate(60,112);
 const k=KIT[role]||"tor",R=rng(v*97+13),p=f/12*T,move=st==="walk"||st==="run";
 let hop=move?Math.abs(Math.sin(p))*(st==="run"?8:4):0,sq=move?(Math.abs(Math.sin(p))-.5)*.09:0,br=Math.sin(p)*.04,lean=st==="run"?.14:st==="walk"?.05:0,dx=0,rec=0,hx=0,hy=move?Math.sin(p*2-1)*1.5:0,hr=0,ga=move?.16+Math.sin(p*2)*.05:.08+Math.sin(p)*.015,mood="idle",type=-1,t=f/11,sink=0;
 const pr=st.startsWith("p:");if(pr)st=st.slice(2);
 const wounded=st==="wound"||st==="drag";if(wounded)st=st==="drag"?"crawl":"idle";
 if(st==="death")return death(cv,c,k,w,f,v,key);
 const A=aim*Math.PI/24;
 if(!/idle|crouch/.test(st))br=0;
 if(st==="crouch"){sink=6;sq=0;mood="aim";ga=0}
 if(pr){sink=9;sq=0;lean=.06;ga=0;mood="aim"}
 if(wounded){mood=f%12<8?"shut":"x";lean=-.1;ga=.22}
 if(st==="crawl"){dx=Math.sin(p)*3;hop=Math.abs(Math.sin(p))*2;lean=.06+Math.sin(p)*.09;ga=.05}
 if(st==="ready"){mood="aim";ga=A;br=0}
 if((st==="fire"||st==="ready")&&v===1&&!pr){sink=6}
 if(st==="reload"){ga=(pr?.12:.45)*Math.sin(Math.PI*t)-(pr?.1:0);mood="aim";hy=Math.sin(Math.PI*t)*2}
 if(st==="fire"){rec=[7,5,3,1.5,.5,0][f%6]*(BELT.test(model(fac,w))?1:1.2);dx=(f%2?1:-1)*rec*.3;sq=f%6?0:-.05;lean=-.012*rec;hy=f%2*1.2;mood="aim";ga=A-rec*.018}
 if(st==="hit"){type=v%6;const d=1-t,s=.7+R()*.6,sh=Math.sin(t*(14+R()*10))*d;mood=["shut","x","wide","shut","angry","wide"][(type+(v/6|0))%6];ga=.2+d*(R()-.3);
  if(type===0){dx=-7*d*s;lean=-.25*d*s;sq=sh*.14}
  if(type===1){dx=-4*d;lean=-.2*d;hx=-30*t*s;hy=-70*t*s*(1-t*.9);hr=-6*t*s}
  if(type===2){dx=-20*Math.sin(t*2.6)*s;hop=Math.sin(t*3.14)*13*s;lean=-.7*Math.sin(t*3.14)*s;ga+=d}
  if(type===3){lean=-T*t*(t<.99);hop=Math.sin(t*3.14)*20;dx=-9*Math.sin(t*3.14)}
  if(type===4){sq=-.34*Math.sin(t*3.14);dx=sh*4;hy=-9*Math.sin(t*9)*d;ga=.55*d}
  if(type===5){dx=sh*9;lean=sh*.35;sq=-sh*.12;ga+=sh}}
 if(sink){c.beginPath();c.rect(-60,-112,150,119);c.clip()}c.translate(dx,sink-hop);c.translate(0,-25);c.rotate(lean);c.scale(1-sq,1+sq);
 const put=(img)=>c.drawImage(img,-45,-45,90,90);
 const layerOf=q=>part(q+k,x=>body(x,k,q));put(layerOf("back"));
 c.save();c.translate(0,25);c.scale(1-br*.7,1+br);c.translate(0,-25);put(layerOf("ball"));eye(c,mood);c.restore();put(layerOf("rig"));
 if(wounded){/* wounded must read differently from a soldier who is only prone */
  c.save();c.beginPath();c.arc(0,0,25,0,T);c.clip();for(const [x,y,a,b] of[[-13,3,6,4],[-9,9,3,5],[17,4,4,3],[9,-15,3,2]]){c.beginPath();c.ellipse(x,y,a,b,.5,0,T);c.fillStyle="#a80f14";c.fill()}c.restore();
  P(c,[[-23,-9],[-19,-14],[21,3],[18,8]],"#e9e2cf",1);c.beginPath();c.ellipse(-6,-1,3.5,2.5,.4,0,T);c.fillStyle="#b3171c";c.fill()}
 c.save();c.translate(hx,hy-22);c.rotate(hr);c.translate(0,22);put(part("h"+k,x=>helmet(x,k)));c.restore();
 c.save();c.translate(4,9);c.rotate(ga);c.translate(-rec,0);c.scale(WS,WS);
 const G=gunPart(w),mz=G.mz,gw=G.g;c.drawImage(G.img,-45,-45,GW,90);
 const launcher=LAUNCH.test(gw);let hand=[mz[1],6];
 if(st==="reload"){const u=t<.5?t*2:(1-t)*2;hand=[mz[1]-(mz[1]-4)*u,6+13*u];
  if(t<.5){c.globalAlpha=1-t;B(c,7,8+t*t*90,6,12,"#33383d");c.globalAlpha=1}
  else if(launcher){B(c,hand[0],hand[1]-4,22,7,"#56633b");B(c,hand[0]+20,hand[1]-5,7,9,"#3c4529")}else B(c,hand[0]-3,hand[1]-10,6,12,/^ak|^rpk|^gp/.test(gw)?"#8a4a2a":"#33383d")}
 if(pr&&!launcher&&gw!=="remote")bipod(c,mz[1]+6);
 for(const [x,y] of[[1,6],hand]){O(c,x,y,4.3,N.glove,1.5);B(c,x-2.5,y-2.5,5,2,N.flap,0)}
 if(st==="fire"&&mz[0]&&!GUIDED.test(gw)){if(f%6<2){const s=(f%6?.65:1)*(.85+R()*.3),pts=[];for(let i=0;i<14;i++){const a=i/14*T,r=(i%2?3.5:i?8+R()*6:20)*s;pts.push([mz[0]+5+Math.cos(a)*r,-1+Math.sin(a)*r*.55])}P(c,pts,"#ff9d1e",0);O(c,mz[0]+5,-1,4*s,"#fff4bd",0)}
  for(let i=0;i<4;i++)O(c,mz[0]+4+f*3+i*3,-2-f*1.6-R()*5,1.5+f*.8,`rgba(210,205,190,${.35-f*.055})`,0);
  if(!launcher){c.save();c.translate(5-f*4,-7-f*5+f*f*1.4);c.rotate(f*1.7);B(c,0,0,4.5,1.8,"#e0b64a",.5);c.restore()}}
 c.restore();c.restore();
 if(st==="hit"){c.setTransform(Q,0,0,Q,60*Q,112*Q);const ix=8+R()*14,iy=-40+R()*22;
  if(f<3){const pts=[];for(let i=0;i<10;i++){const a=i/10*T+v,r=i%2?3:13-f*2+R()*6;pts.push([ix+Math.cos(a)*r,iy+Math.sin(a)*r])}P(c,pts,"#fff1a8",.8)}
  for(let i=0;i<9;i++){const vx=-30+R()*55,vy=-40+R()*35,x=ix+vx*t,y=iy+vy*t+45*t*t;c.globalAlpha=1-t*.8;B(c,x,y,1.5+R()*3,1.5+R()*2,i<5?N.mm[i]:"#ffd46a",0)}
  if(N.shades&&t<.7){/* aviators knocked off */c.save();c.globalAlpha=1;c.translate(10+40*t,-36-50*t+90*t*t);c.rotate(t*7);c.translate(-6.5,6);shades(c,true);c.restore();c.globalAlpha=1-t*.8}
  for(let i=0;i<5;i++)O(c,dx-18+i*9+(i-2)*t*10,-3-R()*5,2+t*6,`rgba(150,128,92,${.55*(1-t)})`,0);c.globalAlpha=1}
 return keep(key,cv)}
function keep(key,cv){cache.set(key,cv);if(cache.size>360)cache.delete(cache.keys().next().value);return cv}
/* swell, burst, collapse. Frame 15 is the resting body */
function death(cv,c,k,w,f,v,key){const R=rng(v*31+5),t=Math.max(0,(f-4)/11),e=1-(1-t)*(1-t),RED=["#c4121c","#8e0b14","#e3282b"],img=q=>part(q+k,x=>body(x,k,q));
 const blob=(x,y,rx,ry,col)=>{c.beginPath();c.ellipse(x,y,rx,ry,0,0,T);c.fillStyle=col;c.fill()};
 const star=(x,y,r,n,col,lw)=>{const q=[];for(let i=0;i<n*2;i++){const g=i/n*Math.PI,d=(i%2?.55:1)*r*(.75+R()*.5);q.push([x+Math.cos(g)*d,y+Math.sin(g)*d*.75])}P(c,q,col,lw)};
 if(f<4){const z=1+f*.13;c.save();c.translate((f%2?2.5:-2.5),-25*z);c.scale(z*(1+f*.02),z);for(const q of["ball","rig"])c.drawImage(img(q),-45,-45,90,90);eye(c,"wide");for(let i=0;i<f*2;i++){const g=R()*T;L(c,[Math.cos(g)*25,Math.sin(g)*25,Math.cos(g+.2)*15,Math.sin(g+.2)*15,Math.cos(g)*8,Math.sin(g)*8],RED[1],1.6)}c.restore();
  c.save();c.translate(0,-25-(z-1)*30);c.drawImage(part("h"+k,x=>helmet(x,k)),-45,-45,90,90);c.restore();
  c.save();c.translate(4,-16);c.drawImage(gunPart(w).img,-45,-45,GW,90);c.restore();return keep(key,cv)}
 /* pool */
 blob(0,-2,18+30*e,5+6*e,RED[1]);for(let i=0;i<11;i++)blob((R()*2-1)*52*e,-2+(R()*2-1)*8,3+R()*8*e,1.5+R()*3,RED[i%3]);
 /* deflated skin */
 const h=30*(1-e)+8,wd=24+12*e;c.save();const skin=()=>{c.beginPath();c.moveTo(-wd,0);c.quadraticCurveTo(-wd*.8,-h*1.5,-8,-h);c.lineTo(-2,-h*.5);c.lineTo(5,-h*1.15);c.quadraticCurveTo(wd*.9,-h*1.3,wd,0);c.quadraticCurveTo(0,6,-wd,0)};skin();c.fillStyle=N.id==="ua"?"#ffd21f":N.base;c.fill();c.save();c.clip();if(N.id==="ua")B(c,-40,-60,80,60-h*.45,"#1765c0",0);else{c.translate(0,-h*.55);c.scale(wd/25,h*.75/25);N.flag(c)}c.restore();skin();c.lineWidth=2.2;c.strokeStyle=INK;c.stroke();c.restore();
 c.save();c.translate(-6,-h*.55+8);c.scale(.75,.6);eye(c,"x");c.restore();
 for(let i=0;i<7;i++)blob((R()-.5)*wd*1.4,-R()*h*.8,2+R()*4,1+R()*2,RED[i%3]);
 /* flying drops and flag scraps */
 for(let i=0;i<34;i++){const g=-R()*Math.PI,d=30+R()*45,x=Math.cos(g)*d*e*1.3,land=-R()*7,y=Math.min(land,-25+Math.sin(g)*d*e+95*t*t),sz=1.5+R()*4;
  if(i%5)blob(x,y,sz,y>=land?sz*.4:sz,RED[i%3]);else{c.save();c.translate(x,y);c.rotate(y>=land?0:t*9+i);P(c,[[-4,-2],[5,-3],[1,4]],N.scraps[i%2?0:1],1);c.restore()}}
 if(f<8){const s=(f-3)/4;star(0,-28,30+26*s,11,RED[2],2);if(f<6){star(0,-28,22+8*s,9,"#fff3b0",0);c.beginPath();c.arc(0,-28,30+40*s,0,T);c.lineWidth=5-s*3;c.strokeStyle="#ffffffaa";c.stroke()}}
 const air=Math.sin(Math.PI*Math.min(1,t*1.15)),side=v%2?1:-1;
 c.save();c.translate(side*30*e,-47+44*e-air*(34+R()*10));c.rotate(side*(T+2.9)*e);c.translate(0,24);c.drawImage(part("h"+k,x=>helmet(x,k)),-45,-45,90,90);c.restore();
 c.save();c.translate(4-side*22*e,-16+13*e-air*16);c.rotate(.12*e-side*air);c.drawImage(gunPart(w).img,-45,-45,GW,90);c.restore();
 return keep(key,cv)}
function pick(pose,flash,m,w,fac){const t=performance.now()/1000;let s=m&&seen.get(m);
 if(m){if(!s)seen.set(m,s={hp:m.hp,t:-9,o:Math.random()*9,v:0,n:0,f:false,r:-9});if(m.hp<s.hp){s.t=t;s.v=Math.random()*36|0}s.hp=m.hp;
  if(flash&&!s.f)s.n++;s.f=flash;
  if(t-s.t<.72)return["hit",Math.min(11,(t-s.t)/.06|0),0,s.v];
  const mw=model(fac,w),cap=LAUNCH.test(mw)?1:BELT.test(mw)?20:8;
  if(!flash&&s.n>=cap&&mw!=="remote"){s.n=0;s.r=t}
  if(!flash&&t-s.r<1.4)return["reload",Math.min(11,(t-s.r)/1.4*12|0),0,0]}
 let st=flash?"fire":pose[0]==="w"?"walk":pose==="r"?"run":pose==="k"?"crouch":"idle";const o=s?s.o:0,kneel=pose==="k"?1:0;
 if(s){if(flash)s.ft=t;else if((st==="idle"||st==="crouch")&&t-(s.ft??-9)<.6&&model(fac,w)!=="remote")st="ready"}
 const aiming=st==="fire"||st==="ready",aim=aiming?Math.max(-9,Math.min(9,Math.round((m?.aim||0)*24/Math.PI))):0;
 return[st,st==="fire"?Math.floor((t+o)*30)%6:st==="ready"?0:Math.floor((t+o)*(st==="run"?24:st==="walk"?16:6))%12,aim,aiming?kneel:0]}
/* used by armory, title screen and any other UI through render-primitives */
function sprite(w,pose,flash,role,fac){const st=flash?"fire":pose[0]==="w"?"walk":pose==="r"?"run":pose==="k"?"crouch":"idle";return frame(role||"rifle",w,st,st==="walk"?(parseInt(pose.slice(1))||0)*3%12:0,0,0,fac)}
function low(key,src){let c=cache.get(key);if(c)return c;c=mk(150*Q,70*Q);c.getContext("2d").drawImage(src,10*Q,-54*Q);return keep(key,c)}
function prone(mode,flash,w,role="rifle",fac="ua"){const g=w||(NAT[fac]||NAT.ua).rifle,st=mode==="dead"?"death":mode==="crawl2"?"p:drag":mode==="down"?"p:wound":flash?"p:fire":"p:idle",f=mode==="dead"?15:mode==="crawl2"?3:0;return low("low"+[fac,role,g,st,f],frame(role,g,st,f,0,0,fac))}
window.PB={kit:{part,body,helmet,gunPart,GW,eye,KIT,use,nation:()=>N},nations:NAT,has:f=>Object.hasOwn(NAT,f),frame,pick,sprite,prone,m:null};
if(typeof window.drawProne==="function"){const old=window.drawProne;
 window.drawProne=function(fac,mode,weapon,flash,x,y,dir,alpha=1){const m=PB.m;PB.m=null;if(!PB.has(fac))return old.apply(this,arguments);
  const k=U/21,t=performance.now()/1000,role=m?.squadKind||m?.m?.squadKind||"rifle",w=m?.w||m?.m?.w||weapon||m?.s||m?.m?.s||PB.nations[fac].rifle;let a;
  if(mode==="dead"){let b=m&&seen.get(m);if(m&&!b)seen.set(m,b={d:t,style:Math.random()*2|0,seed:Math.random()*2|0});const z=PB.corpseSize;
   blit(PB.corpse(role,w,b?(t-b.d)*20|0:z.LAST,b?b.style:0,b?b.seed:0,fac),x,y,z.W*k,z.H*k,z.AX*k,z.AY*k,dir,alpha,1,true);return}
  if(mode==="fire"){const [st,f,aim,v]=pick("s",flash,m,w,fac);a=["p:"+st,f,Math.max(-2,Math.min(3,aim)),v]}
  else a=mode==="crawl2"?["p:drag",Math.floor(t*10)%12]:["p:wound",Math.floor(t*4)%12];
  blit(frame(role,w,...a,fac),x,y,150*k,124*k,60*k,112*k,dir,alpha,1,true)}}
if(typeof window.drawSoldier==="function"){const old=window.drawSoldier;
 window.drawSoldier=function(fac,weapon,pose,flash,x,y,dir,alpha,kit,role,crop=1){const m=PB.m;PB.m=null;if(!PB.has(fac))return old.apply(this,arguments);
  const k=U/21;weapon=m?.w||weapon;const a=pick(String(pose||"s"),flash,m,weapon,fac);blit(frame(role||"rifle",weapon,...a,fac),x,y,150*k,124*k,60*k,112*k,dir,alpha,crop,true)}}
})();

/* in-game deaths: A = balloon pop, B = shell shatter, baked to frames on demand */
(()=>{"use strict";
const K=window.PB.kit,T=Math.PI*2,INK="#14110d",RED=["#d5121d","#a50c15","#6e060c","#ee3a2e"];
const rng=s=>()=>(s=s*16807%2147483647)/2147483647,cl=x=>Math.max(0,Math.min(1,x));
const ROLES=[["rifle","ak74m","步槍手"],["assault","m4a1","突擊兵"],["mg","pkm","機槍手"],["atgm","stugna","反坦克"],["sniper","uar10","狙擊手"],["sf","m4a1","特種兵"],["drone","fpv","無人機手"],["medic","ak74m","醫療兵"]];
let c;
const img=(k,q,fn)=>c.drawImage(K.part(q+k,fn),-45,-45,90,90);
const ball=k=>{for(const q of["back","ball","rig"])img(k,q,x=>K.body(x,k,q))};
const hat=k=>img(k,"h",x=>K.helmet(x,k));
const gun=w=>c.drawImage(K.gunPart(w).img,-45,-45,K.GW,90);
const at=(x,y,r,f)=>{c.save();c.translate(x,y);c.rotate(r);f();c.restore()};
const oval=(x,y,a,b,f,r=0)=>{c.beginPath();c.ellipse(x,y,Math.max(.1,a),Math.max(.1,b),r,0,T);c.fillStyle=f;c.fill()};
const poly=(p,f,lw=1.4)=>{c.beginPath();p.forEach((q,i)=>c[i?"lineTo":"moveTo"](...q));c.closePath();c.fillStyle=f;c.fill();if(lw){c.lineWidth=lw;c.strokeStyle=INK;c.stroke()}};
const line=(p,f,w)=>{c.beginPath();p.forEach((q,i)=>c[i?"lineTo":"moveTo"](...q));c.strokeStyle=f;c.lineWidth=w;c.lineCap="round";c.stroke()};
/* ballistic flight: returns position, landed flag and time of flight */
function fly(t,x,y,vx,vy,land,g=420){const tl=(-vy+Math.sqrt(vy*vy-2*g*(y-land)))/g,u=Math.min(t,tl);return{x:x+vx*u,y:t>=tl?land:y+vy*u+g*u*u/2,down:t>=tl,u,vx,vy:vy+g*u,after:Math.max(0,t-tl)}}
function spray(t,R,n,dir,spread,sp,sz){for(let i=0;i<n;i++){const a=dir+(R()-.5)*spread,v=sp*(.25+R()),s=sz*(.35+R()*R()*1.8),col=RED[i%4],p=fly(t,(R()-.5)*16,-30+(R()-.5)*16,Math.cos(a)*v,Math.sin(a)*v,-8+R()*18);
 if(p.down)oval(p.x,p.y,s*(1.4+Math.min(1,p.after*6)),s*.55,col);else{line([[p.x-p.vx*.035,p.y-p.vy*.035],[p.x,p.y]],col,s);oval(p.x,p.y,s*.75,s*.75,col)}}}
function pool(t,R,r){const e=1-Math.exp(-t*1.6);oval(0,0,r*e,r*.22*e,RED[2]);for(let i=0;i<9;i++){const a=R()*T,d=r*e*(.7+R()*.5);oval(Math.cos(a)*d,Math.sin(a)*d*.22,8*e+R()*8*e,3*e+R()*2,RED[2])}oval(-r*.2,-1,r*.55*e,r*.1*e,RED[1]);oval(r*.25,-3,r*.18*e,1.6*e,"#ff8a7a66")}
/* each role leaves its own remains */
function remains(k,t,R){const toss=(f,sp=80)=>{const a=-Math.PI*(.1+R()*.8),p=fly(t,0,-28,Math.cos(a)*sp*(.6+R()),Math.sin(a)*sp*2,-4+R()*12);at(p.x,p.y,p.down?(R()-.5):p.u*11,f)};
 const mag=()=>poly([[-3,-7],[3,-7],[6,7],[0,8]],"#8a4a2a"),box=(w,h,f)=>poly([[-w,-h],[w,-h],[w,h],[-w,h]],f);
 if(k==="kaska"){for(let i=0;i<9;i++)toss(()=>box(3.5,1.3,"#d4a63a"));toss(()=>box(8,6,"#56633b"))}
 else if(k==="ach"){toss(()=>{box(20,4,"#56633b");box(3,5,"#2f3822")})}
 else if(k==="med"){toss(()=>{box(8,7,"#eee8da");box(1.6,5,"#b3261e");box(5,1.6,"#b3261e")});for(let i=0;i<3;i++)toss(()=>{line([[-9,0],[-2,-4],[4,2],[11,-1]],"#efeada",3)})}
 else if(k==="cap"){for(let i=0;i<4;i++)toss(()=>{line([[-8,0],[8,0]],"#222",2.5);oval(8,0,5,1.5,"#999")});toss(()=>box(9,6,"#2d3135"))}
 else if(k==="boonie"){toss(()=>{box(9,3,"#1c1f22");oval(9,0,2,4,"#8fe3ff")});toss(mag)}
 else if(k==="tan"){toss(()=>{box(9,4,"#22251f");oval(10,0,3,3,"#4fdc9a")});toss(mag)}
 else{toss(mag);toss(mag);toss(()=>{oval(0,0,5,6,"#596344");box(2,8,"#333")},60)}}
function gear(k,w,t,R,roll){const h=fly(t,0,-47,-45-R()*35,-190-R()*60,-6),b=h.down?Math.abs(Math.sin(h.after*11))*9*Math.exp(-h.after*4):0;
 const hx=h.x-(h.down?roll*(1-Math.exp(-h.after*3))*26:0);at(hx,h.y-b,h.down?-3.6-roll*(1-Math.exp(-h.after*3))*2+Math.sin(h.after*9)*.5*Math.exp(-h.after*2):-t*8,()=>{c.translate(0,24);hat(k)});
 const g=fly(t,4,-16,40+R()*30,-120,-5);at(g.x,g.y,g.down?.12:t*7,()=>gun(w))}
function scrap(t,R,n){for(let i=0;i<n;i++){const a=R()*T,v=60+R()*130,p=fly(t,Math.cos(a)*14,-28+Math.sin(a)*14,Math.cos(a)*v,Math.sin(a)*v-90,-6+R()*14),s=3+R()*5;at(p.x,p.y,p.down?R()*3:p.u*14,()=>poly([[-s,-s*.5],[s,-s*.3],[s*.2,s*.7],[-s*.4,s*.3]],K.nation().scraps[i%4],1))}}
const skin=(e,w,h)=>{const p=[[-w,0],[-w*.8,-h*.8],[-w*.4,-h*.35],[-8,-h],[-1,-h*.4],[8,-h*1.1],[w*.5,-h*.45],[w*.85,-h*.7],[w,0],[w*.4,5],[-w*.5,4]];poly(p,K.nation().id==="ua"?"#ffd21f":K.nation().base,2);c.save();c.clip();const n=K.nation();if(n.id==="ua"){c.fillStyle="#1765c0";c.fillRect(-w,-h*2,w*2,h*1.45)}else{c.save();c.translate(0,-h*.5);c.scale(w/25,h*.7/25);c.fillStyle=n.base;c.fillRect(-27,-40,54,80);n.flag(c);c.restore()}oval(-6,-h*.3,w*.4,h*.2,RED[1]);oval(12,-h*.5,w*.2,h*.25,RED[0]);c.restore()};
/* timeline: 0 hit, .12 swell, .34 cracks, .72 freeze, .8 burst */
const BURST=.8;
function charge(t,k,w,style){const s=cl((t-.12)/.6),hit=cl(1-t/.16),z=1+s*s*(style===1?.22:.48),sh=t<.72?s*s*4.5:0,dx=-13*hit+Math.sin(t*95)*sh;
 at(4+dx-hit*8,-16,hit*.7,()=>gun(w));
 c.save();c.translate(dx,-25*z+Math.cos(t*83)*sh*.6);c.rotate(-.35*hit);c.scale(z*(1+.18*hit),z*(1-.2*hit));ball(k);
 if(t<.72)K.eye(c,t<.16?"shut":"wide");else K.eye(c,"x");
 const cr=cl((t-.34)/.4),R=rng(9);for(let i=0;i<7;i++){const a=i*.9+R()*.4,p=[[Math.cos(a)*25,Math.sin(a)*25]];for(let j=1;j<=4;j++){const d=25-j*5.5*cr,q=a+(R()-.5)*.9;p.push([Math.cos(q)*d,Math.sin(q)*d])}if(cr){line(p,INK,1+3*cr);line(p,t>.66?"#fff1a0":RED[3],.4+1.8*cr)}}
 if(s>.3)for(let i=0;i<5;i++){const u=(t*3+i*.21)%1,a=i*1.7;oval(Math.cos(a)*(25+u*20),Math.sin(a)*(25+u*20),2.4*(1-u),2.4*(1-u),RED[0])}
 c.restore();
 at(dx*.4,-25-(z-1)*46-hit*6,-.25*hit,()=>hat(k));
 if(hit){line([[95,-34],[22,-28]],"#fff3b0",3*hit);const p=[];for(let i=0;i<14;i++){const a=i/14*T,r=(i%2?6:24)*hit+3;p.push([20+Math.cos(a)*r,-28+Math.sin(a)*r])}poly(p,"#fff",1)}}
function flash(u,big){if(u>.3)return;const k=u/.3,p=[],R=rng(4);for(let i=0;i<26;i++){const a=i/26*T,r=(i%2?20:big)*(.45+k*.8)*(.8+R()*.4);p.push([Math.cos(a)*r,-30+Math.sin(a)*r*.8])}c.globalAlpha=1-k;poly(p,RED[0],2);c.globalAlpha=cl(1-k*2.4);oval(0,-30,30+k*30,26+k*26,"#fffbe0");c.globalAlpha=1-k;c.beginPath();c.arc(0,-30,30+k*110,0,T);c.lineWidth=7*(1-k)+1;c.strokeStyle="#fff";c.stroke();c.globalAlpha=1}
const STYLES=[
/* A: juicy balloon pop */(t,u,k,w,R)=>{pool(u,R,66);spray(u,R,110,-Math.PI/2,T,170,3.4);const h=10+34*Math.exp(-u*5);skin(u,30+16*cl(u*4),h);at(-8,-h*.45,-.3,()=>{c.scale(.8,.55);K.eye(c,"x")});remains(k,u,R);gear(k,w,u,R,1);scrap(u,R,16);flash(u,85)},
/* B: the ball shatters into shell pieces */(t,u,k,w,R)=>{pool(u,R,50);spray(u,R,75,-Math.PI/2,T,220,2.6);for(let i=0;i<11;i++){const a=i/11*T,b=(i+1.15)/11*T,m=(a+b)/2,v=90+R()*120,p=fly(u,Math.cos(m)*14,-32+Math.sin(m)*14,Math.cos(m)*v,Math.sin(m)*v-110,-9+R()*16),cx=Math.cos(m)*17,cy=Math.sin(m)*17;
 at(p.x,p.y,p.down?(R()-.5)*3:p.u*(R()*16-8),()=>{c.translate(-cx,-cy);const q=[[Math.cos(m)*5,Math.sin(m)*5],[Math.cos(a)*27,Math.sin(a)*27],[Math.cos(m)*(21+R()*7),Math.sin(m)*(21+R()*7)],[Math.cos(b)*27,Math.sin(b)*27]];poly(q,RED[2],3.5);c.save();c.clip();ball(k);c.restore();line([q[1],q[0],q[3]],RED[0],2.6)})}
 const e=fly(u,6,-34,70,-200,-4);at(e.x,e.y,e.down?.4:u*12,()=>{c.translate(-6,6);K.eye(c,"x")});remains(k,u,R);gear(k,w,u,R,.4);flash(u,100)}];
const done=new Map(),S=1.5,W=260,H=170,AX=130,AY=145,LAST=52;
window.PB.corpse=(role,w,f,style,seed,fac="ua")=>{K.use(fac);f=Math.max(0,Math.min(LAST,f));const key=[fac,role,w,f,style,seed].join();let cv=done.get(key);
 if(!cv){cv=document.createElement("canvas");cv.width=W*S;cv.height=H*S;c=cv.getContext("2d");c.scale(S,S);c.translate(AX,AY);c.scale(.85,.85);
  const k=K.KIT[role]||"tor",R=rng(seed*977+style*131+role.length*7+11),t=f/20,u=t-BURST;oval(0,0,34,6,"#0004");if(u<0)charge(t,k,w,style);else STYLES[style](t,u,k,w,R);
  done.set(key,cv);if(done.size>260)done.delete(done.keys().next().value)}
 return cv};
window.PB.corpseSize={W,H,AX,AY,LAST};
})();
