/* Settings and in-battle pause menu */
addEventListener('DOMContentLoaded',()=>setTimeout(()=>{
const el=id=>document.getElementById(id),I=window.IRON_LINE_I18N,d=document.createElement('dialog');d.id='settings';document.body.append(d);
let battle=false,wasPaused=false,leaving=false;
const t=(a,b)=>I.getLanguage()==='zh'?b:a;
function draw(){const muted=el('snd').textContent!=='Sound'&&el('snd').textContent!=='音效';
d.innerHTML=`<h2>${battle?t('Paused','已暫停'):t('Settings','設定')}</h2>`+
(battle?`<button data-a="close">${t('Resume battle','返回戰鬥')}</button>`:'')+
`<button data-a="lang">${t('Language: English','語言：繁體中文')}</button><button data-a="snd">${muted?t('Audio: off','音效：關'):t('Audio: on','音效：開')}</button><button data-a="full">${t('Toggle full screen','切換全螢幕')}</button>`+
(battle?`<button data-a="leave">${t('Leave mission','離開任務')}</button>`:`<button data-a="close">${t('Done','完成')}</button>`)}
function open(inBattle){battle=inBattle;if(battle){wasPaused=G.pause;G.pause=true}draw();d.showModal()}
d.addEventListener('close',()=>{if(battle&&!leaving)G.pause=wasPaused});
d.onclick=e=>{const a=e.target.dataset.a;if(!a)return;
if(a==='close')return d.close();
if(a==='lang')I.setLanguage(I.getLanguage()==='zh'?'en':'zh');
if(a==='snd')el('snd').click();
if(a==='full')document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.();
if(a==='leave'){leaving=true;d.close();el('quit').click();leaving=false;if(el('hud').style.display!=='none')G.pause=wasPaused;return}
draw()};
document.addEventListener('click',e=>{if(!leaving&&e.target.closest('#quit')&&G&&!G.over){e.stopImmediatePropagation();e.preventDefault();open(true)}},true);
const b=document.createElement('button');b.id='openSettings';b.textContent='Settings';b.onclick=()=>open(false);el('mainMenu').prepend(b);
}));
