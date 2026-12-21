'use strict';
(()=>{
const $=id=>document.getElementById(id),data=window.NHWG224_STORIES,a=$('audio');let book=1,rec=null,idx=0,limit=null,pending=null,token=0,activeCue=-1;
const clock=t=>Number.isFinite(t)?Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0'):'--:--';
if(!data||Object.keys(data).length!==28){$('loadError').textContent='故事目錄載入失敗，請確認 stories224-data.js 已上傳。';return;}
$('loadError').textContent='四冊 · 每冊七課 · 28 個故事';
function button(text,click,pressed){const b=document.createElement('button');b.type='button';b.textContent=text;b.onclick=click;if(pressed!==undefined)b.setAttribute('aria-pressed',String(pressed));return b;}
function selectBook(n){book=n;$('books').replaceChildren();for(let i=1;i<=4;i++)$('books').append(button('BOOK '+i,()=>open(i,1),i===book));$('units').replaceChildren();for(let u=1;u<=7;u++){const r=data[book+'-'+u],b=button('Unit '+u+' · '+r.title,()=>open(book,u),rec?.book===book&&rec.unit===u);const sub=document.createElement('small');sub.textContent=r.scenes.length+' 幕';b.append(sub);$('units').append(b);}}
function paint(i){if(!rec)return;i=Math.max(0,Math.min(rec.scenes.length-1,i));idx=i;const s=rec.scenes[i];$('sceneTitle').textContent=s.title;$('sceneText').textContent=s.summary;$('english').textContent=s.english||'';const im=$('image');im.hidden=false;im.src=s.image;im.alt=s.title;$('count').textContent=(i+1)+' / '+rec.scenes.length;$('prev').disabled=i===0;$('next').disabled=i===rec.scenes.length-1;[...$('dots').children].forEach((b,n)=>b.setAttribute('aria-pressed',String(n===i)));}
function seek(t){if(Number.isFinite(a.duration)&&a.duration>0){a.currentTime=Math.min(t,a.duration);pending=null;}else{pending={token,t};}}
function go(i){if(!rec)return;limit=null;paint(i);seek(rec.scenes[idx].start);}
function highlight(){if(!rec)return;const cues=rec.cues;let i=cues.findIndex(c=>a.currentTime>=c.start&&a.currentTime<c.end);if(i!==activeCue){activeCue=i;$('cue').textContent=i<0?'':cues[i].text;[...$('cueList').children].forEach((btn,j)=>btn.setAttribute('aria-current',String(i===j)));}}
function sync(){if(!rec)return;if(limit!==null&&a.currentTime>=limit){a.pause();limit=null;}if($('auto').checked&&!pending){let i=0;for(let j=0;j<rec.scenes.length&&rec.scenes[j].start<=a.currentTime+.01;j++)i=j;if(i!==idx)paint(i);}highlight();}
function open(b,u){const r=data[b+'-'+u];if(!r)return;token++;a.pause();limit=null;pending=null;activeCue=-1;rec=r;book=b;selectBook(b);$('player').hidden=false;$('title').textContent='BOOK '+b+' · Unit '+u+'｜'+r.title;$('source').textContent=r.source+'；圖片為既有參考插畫，時間碼尚待逐句聽核。';$('dots').replaceChildren();r.scenes.forEach((_,i)=>$('dots').append(button(String(i+1),()=>go(i),i===0)));$('cueList').replaceChildren();r.cues.forEach(c=>$('cueList').append(button(clock(c.start)+' '+c.text,()=>{limit=null;seek(c.start);sync();})));$('captionWrap').hidden=!r.cues.length;$('cue').textContent='';a.src=r.audioPath;a.playbackRate=Number($('speed').value);a.load();paint(0);$('status').className='note';$('status').textContent='載入原版錄音：'+r.audioPath;try{history.replaceState(null,'','?book='+b+'&unit='+u);}catch{}}
async function play(){if(!rec)return;const g=token;try{await a.play();}catch{if(g===token){$('status').className='error';$('status').textContent='無法播放原音，請確認音檔已上傳，或按重新載入錄音。';}}}
$('play').onclick=()=>{if(a.paused){limit=null;if(a.ended)seek(0);play();}else a.pause();};
$('prev').onclick=()=>go(idx-1);$('next').onclick=()=>go(idx+1);
$('replay').onclick=()=>{if(!rec)return;seek(rec.scenes[idx].start);limit=rec.scenes[idx].end;play();};
$('retry').onclick=()=>{if(!rec)return;const t=a.currentTime||rec.scenes[idx].start;limit=null;a.load();seek(t);};
$('auto').onchange=()=>sync();$('speed').onchange=e=>a.playbackRate=Number(e.target.value);
$('zoom').onclick=()=>{const on=$('player').classList.toggle('large');$('zoom').setAttribute('aria-pressed',String(on));$('zoom').textContent=on?'恢復圖片':'放大圖片';};
a.addEventListener('loadedmetadata',()=>{if(pending&&pending.token===token){const t=pending.t;pending=null;seek(t);}$('status').className='note';$('status').textContent='原音已載入 · '+clock(a.duration);sync();});
a.addEventListener('error',()=>{$('status').className='error';$('status').textContent='原版錄音載入失敗：'+(rec?.audioPath||'')+'。請確認 GitHub 上的檔案路徑。';});
for(const e of ['timeupdate','seeked','ended'])a.addEventListener(e,sync);
for(const e of ['play','pause','ended'])a.addEventListener(e,()=>{$('play').textContent=a.ended?'↺ 從頭重播':a.paused?'▶ 播放原音':'Ⅱ 暫停原音';});
$('image').addEventListener('error',()=>{$('image').alt='這一幕圖片無法載入：'+(rec?.scenes[idx].image||'');});
window.addEventListener('pagehide',()=>a.pause());
const q=new URLSearchParams(location.search);open(Math.min(4,Math.max(1,Number(q.get('book'))||1)),Math.min(7,Math.max(1,Number(q.get('unit'))||1)));
if('serviceWorker' in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).catch(()=>{});
})();
