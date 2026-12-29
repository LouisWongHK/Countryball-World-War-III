/* Countryball WW3 menu layer. Adds to existing DOM; keeps every game ID and handler. */
(()=>{
const $=s=>document.querySelector(s),r=(y,h,f,x=0,w=100)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"/>`;
const F={ua:r(0,50,'#1f6fd0')+r(50,50,'#ffd42a'),us:r(0,100,'#fff')+[0,30,60,88].map(y=>r(y,13,'#c8313e')).join('')+r(0,45,'#2b4a86',0,55),
tw:r(0,100,'#d92b2b')+r(0,50,'#1c3f94',0,55)+'<circle cx="27" cy="25" r="12" fill="#fff"/>',pl:r(0,50,'#d9273d')+r(50,50,'#fff'),
de:r(0,34,'#222')+r(34,32,'#d92b2b')+r(66,34,'#f6c32e'),fr:r(0,100,'#fff')+r(0,100,'#2b4a9b',0,34)+r(0,100,'#d93640',66,34),
jp:r(0,100,'#fff')+'<circle cx="50" cy="50" r="24" fill="#c8243b"/>'};
let n=0;const K=Object.keys(F);
const ball=(k,d)=>{const i='w3b'+n++;return `<svg width="${d}" height="${d}" viewBox="-3 -3 106 106" aria-hidden="true"><clipPath id="${i}"><circle cx="50" cy="50" r="48"/></clipPath><g clip-path="url(#${i})">${F[k]}</g><circle cx="50" cy="50" r="48" fill="none" stroke="#1b1712" stroke-width="4"/><g class="w3eyes" fill="#fff" stroke="#1b1712" stroke-width="2.5"><ellipse cx="37" cy="40" rx="9" ry="11"/><ellipse cx="66" cy="40" rx="9" ry="11"/></g></svg>`};
/* rebrand */
document.title='Countryball World War III';
const rename=()=>{const w=document.createTreeWalker(document.body,4);let t;while(t=w.nextNode())if(!/SCRIPT|STYLE/.test(t.parentNode.nodeName)&&/iron line/i.test(t.data))t.data=t.data.replace(/iron line/gi,'Countryball WW3')};
const title=$('#landing .heroTitle');if(title)title.innerHTML='Countryball<br>World War<br><em>III</em>';
const enter=$('#enterGame');if(enter)enter.textContent='Play';
const foot=$('#landing .heroFoot');if(foot)foot.textContent='Small balls. Very big war.';
const sub=$('#landing .heroSub');if(sub)sub.remove();
/* menu mascots */
[['openCampaign','ua'],['openConquest','de'],['openQuick','us'],['openBarracks','pl'],['openArmory','fr'],['openRemembrance','jp']].forEach(([id,k])=>$('#'+id)?.insertAdjacentHTML('beforeend',ball(k,64)));
/* tabs */
function tabs(sel,before,names){const s=$(sel),at=s?.querySelector(before);if(!at)return;s.dataset.step=0;const bar=document.createElement('div');bar.className='ww3tabs';
names.forEach((t,i)=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.setAttribute('aria-pressed',!i);b.onclick=()=>{s.dataset.step=i;[...bar.children].forEach((c,j)=>c.setAttribute('aria-pressed',i==j))};bar.append(b)});at.before(bar)}
tabs('#quickScreen','.lobbyTheatre',['Theatre','Battlefield','Sides and rules','Forces']);
tabs('#remembranceScreen','.remembranceSection',['Most valuable','The fallen','All personnel']);
/* title balls with gravity */
const land=$('#landing');let balls=[],pit;
if(land){pit=document.createElement('div');pit.id='ww3pit';land.append(pit);
balls=K.map((k,i)=>{const d=[150,130,115][i%3],el=document.createElement('button');el.type='button';el.innerHTML=ball(k,d);el.setAttribute('aria-label','Bounce ball');pit.append(el);const b={el,R:d/2,x:80+(i%4)*140,y:-i*120,vx:i%2?40:-40,vy:0};el.onclick=()=>{b.vy=-900;b.vx=(Math.random()-.5)*600};return b})}
let last=0,intro=false;
function tick(t){const dt=Math.min((t-last)/1000,.016);last=t;const W=pit.clientWidth,H=pit.clientHeight-20;
if(W&&!intro){for(const b of balls){b.vy+=1500*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;if(b.y>H-b.R){b.y=H-b.R;b.vy=b.vy>90?-b.vy*.4:0;b.vx*=.98}if(b.x<b.R||b.x>W-b.R){b.x=Math.max(b.R,Math.min(W-b.R,b.x));b.vx*=-.5}}
for(let p=0;p<3;p++)balls.forEach((a,i)=>balls.slice(i+1).forEach(b=>{const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1,o=a.R+b.R-d;if(o>0){const x=dx/d,y=dy/d;a.x-=x*o/2;a.y-=y*o/2;b.x+=x*o/2;b.y+=y*o/2;const v=(b.vx-a.vx)*x+(b.vy-a.vy)*y;if(v<0){a.vx+=v*x*.6;a.vy+=v*y*.6;b.vx-=v*x*.6;b.vy-=v*y*.6}}}));
for(const b of balls){b.y=Math.min(b.y,H-b.R);b.el.style.transform=`translate(${b.x-b.R}px,${b.y-b.R}px)`}}
requestAnimationFrame(tick)}
if(pit)requestAnimationFrame(tick);
addEventListener('pointermove',e=>document.querySelectorAll('.w3eyes').forEach(g=>{const c=g.ownerSVGElement.getBoundingClientRect();if(!c.width)return;const x=e.clientX-c.x-c.width/2,y=e.clientY-c.y-c.height/2,d=Math.hypot(x,y)||1;g.setAttribute('transform',`translate(${x/d*6} ${y/d*5})`)}));
/* fit each menu screen to the window: shrink, never below 70% */
function fit(){document.querySelectorAll('.scr:not(#landing)').forEach(s=>{if(!s.offsetHeight)return;s.style.zoom=1;const k=s.clientHeight/s.scrollHeight;if(k<.995){s.style.zoom=Math.max(.7,k);s.style.height=100/Math.max(.7,k)+'%'}else s.style.height=''})}
let q;const later=()=>{clearTimeout(q);q=setTimeout(()=>{mo.disconnect();rename();document.querySelectorAll('.scr').forEach(s=>s.style.height='');fit();watch()},60)};
const mo=new MutationObserver(later),watch=()=>mo.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['style','data-step']});
addEventListener('resize',later);rename();watch();
/* intro, once per tab */
let seen;try{seen=sessionStorage.ww3intro}catch(e){}
if(!seen&&!matchMedia('(prefers-reduced-motion: reduce)').matches){intro=true;const o=document.createElement('button');o.id='ww3intro';o.style.border=0;
o.innerHTML=`<div>${K.map((k,i)=>`<span style="animation-delay:${i*.18}s">${ball(k,100)}</span>`).join('')}</div><p>The world was at peace.</p><small>Click to skip</small>`;document.body.append(o);
const p=o.querySelector('p'),T=[setTimeout(()=>p.textContent='Then someone moved a fence.',1700),setTimeout(()=>p.textContent='World War III',3300),setTimeout(()=>end(),4800)];
function end(){T.forEach(clearTimeout);o.remove();intro=false;try{sessionStorage.ww3intro=1}catch(e){}}o.onclick=end;o.focus()}
})();
