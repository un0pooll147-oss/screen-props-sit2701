// ===== 追加スタイル =====
document.head.insertAdjacentHTML('beforeend',`<style>
@keyframes flash{0%{opacity:1}100%{opacity:0}}@keyframes spin{to{transform:rotate(360deg)}}
.blinkd{animation:blk 1s steps(1) infinite}
.xs{stroke-dasharray:1;stroke-dashoffset:1;animation:xdraw 1.6s ease-out forwards}
@keyframes xdraw{to{stroke-dashoffset:0}}
.STATIC .xs{stroke-dashoffset:0;animation:none}
</style>`);
// ===== 実行時 =====
const $=s=>document.querySelector(s);let CUR=null,STEP=0,TIMERS=[];
// 点灯タイマー（黒画面→何秒後に点灯）。端末ごとに保存
function ls(k,d){try{const v=localStorage.getItem('sp_'+k);return v==null?d:v}catch(e){return d}}
function lsset(k,v){try{localStorage.setItem('sp_'+k,v)}catch(e){}}
let TMR=+(Q.get('t')||ls('tmr','0'))||0;let TMODE=Q.get('tm')||ls('tmode','open');let ARMED=false,LIT=false,WAIT=false;let NTMR=+(Q.get('nt')||ls('ntmr','0'))||0;let MTMR=+(Q.get('mt')||ls('mtmr','0'))||0;
function isBlack(){return CUR&&CUR.r(STEP).startsWith('<div class="full nosb"')}
function clearT(){TIMERS.forEach(t=>{clearInterval(t);clearTimeout(t)});TIMERS=[];stopRing()}
function every(f,ms){const t=setInterval(f,ms);TIMERS.push(t);return t}
function later(f,ms){const t=setTimeout(f,ms);TIMERS.push(t);return t}
// 着信音（自作の電子音。既存曲は使わない）
let AC=null,ringNodes=[];
function ring(){if(!SOUND||STATIC)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const pat=()=>{const t0=AC.currentTime;[[0,880],[.18,1175],[.36,988],[.54,1319]].forEach(([d,f])=>{const o=AC.createOscillator(),g=AC.createGain();o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(0,t0+d);g.gain.linearRampToValueAtTime(.18,t0+d+.02);g.gain.exponentialRampToValueAtTime(.001,t0+d+.17);o.connect(g).connect(AC.destination);o.start(t0+d);o.stop(t0+d+.2);ringNodes.push(o)})};pat();every(pat,1600)}catch(e){}
 try{navigator.vibrate&&navigator.vibrate([400,300,400,900])}catch(e){}}
function stopRing(){ringNodes.forEach(o=>{try{o.stop()}catch(e){}});ringNodes=[];if(!STATIC)try{navigator.vibrate&&navigator.vibrate(0)}catch(e){}}
function chime(){if(!SOUND||STATIC)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const t0=AC.currentTime;[[0,1047],[.12,1568]].forEach(([d,f])=>{const o=AC.createOscillator(),g=AC.createGain();o.frequency.value=f;g.gain.setValueAtTime(.15,t0+d);g.gain.exponentialRampToValueAtTime(.001,t0+d+.35);o.connect(g).connect(AC.destination);o.start(t0+d);o.stop(t0+d+.4)})}catch(e){};try{navigator.vibrate&&navigator.vibrate(200)}catch(e){}}
function sbMode(){const hide=SBM==='off'||(SBM==='auto'&&STANDALONE&&!STATIC);document.body.classList.toggle('nosb',hide)}
function render(){clearT();const sc=CUR;if(sc.device==='pc'){const iw=innerWidth,ih=innerHeight;let W=1920,H=1080;if(ih/iw>1080/1920)H=Math.round(1920*ih/iw);else W=Math.round(1080*iw/ih);const k=iw/W;$('#scr').innerHTML=`<div id="stage" style="position:absolute;width:${W}px;height:${H}px;left:0;top:0;transform:scale(${k});transform-origin:0 0;overflow:hidden">${sc.r(STEP)}</div>`;$('#scr').style.background='#000'}else{$('#scr').innerHTML=sc.r(STEP);$('#scr').style.background='#fff'}sbMode();
 const wasLit=LIT;WAIT=false;
 if(LIT){LIT=false;$('#scr').animate([{filter:'brightness(0)'},{filter:'brightness(1)'}],{duration:450,easing:'ease-out'})}
 ARMED=false;if(!STATIC&&TMR>0&&isBlack()&&STEP<CUR.steps-1){if(TMODE==='open')startTmr();else ARMED=true}
 const rootIsPC=sc.device==='pc';document.body.classList.toggle('isPC',rootIsPC);
 // 波形・キャンバス
 const wv=$('#wv');if(wv){const data=waveData(160,55);const lens=[[0,1],[.34,.48],[0,1],[0,1]];
  const d2=STEP>=2?data.slice(0,54).concat(data.slice(77)):data;
  const sel=STEP===1?[.34,.48]:null;drawWave(wv,d2,{col:'#4fd1c5',sel,selc:'rgba(255,159,10,.22)',selb:'#ff9f0a',head:STEP===1?.34:(STEP===2?.34:0)});
  if(!STATIC){let st=null,cur=sel;wv.onpointerdown=e=>{e.stopPropagation();const r=wv.getBoundingClientRect();st=(e.clientX-r.left)/r.width;cur=[st,st];wv.setPointerCapture(e.pointerId)};
   wv.onpointermove=e=>{if(st==null)return;e.stopPropagation();const r=wv.getBoundingClientRect();const x=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width));cur=[Math.min(st,x),Math.max(st,x)];drawWave(wv,d2,{col:'#4fd1c5',sel:cur,selc:'rgba(255,159,10,.22)',selb:'#ff9f0a',head:cur[0]});const s1=cur[0]*222,s2=cur[1]*222;$('#selinfo').textContent=`選択範囲 ${Math.floor(s1/60)}:${(s1%60).toFixed(1).padStart(4,'0')} 〜 ${Math.floor(s2/60)}:${(s2%60).toFixed(1).padStart(4,'0')}（${(s2-s1).toFixed(1)}秒）`};
   wv.onpointerup=e=>{e.stopPropagation();st=null};wv.onclick=e=>e.stopPropagation();
   document.querySelectorAll('[data-tool]').forEach(b=>b.onclick=e=>{e.stopPropagation();if(b.dataset.tool==='scissors'&&cur&&cur[1]-cur[0]>.01){const a=Math.floor(cur[0]*d2.length),z=Math.floor(cur[1]*d2.length);d2.splice(a,z-a);cur=null;drawWave(wv,d2,{col:'#4fd1c5'});$('#selinfo').textContent='切り取りました'}})}}
 const pw=$('#pwave');if(pw){const data=waveData(90,77);let p=STEP===2?.33:0;drawWave(pw,data,{col:'#3a3f4a',prog:p,pc:'#ff5a5f'});if(STEP===2&&!STATIC){const t0=Date.now();every(()=>{const sec=372+(Date.now()-t0)/1000;p=sec/1124;drawWave(pw,data,{col:'#3a3f4a',prog:p,pc:'#ff5a5f'});$('#ptime').textContent=`${Math.floor(sec/60)}:${String(Math.floor(sec%60)).padStart(2,'0')}`},200)}}
 const pc=$('#pcwave');if(pc)drawWave(pc,waveData(220,91),{col:'#4fd1c5',sel:[.31,.33],selc:'rgba(255,159,10,.25)',selb:'#ff9f0a'});
 const rw=$('#rwave');if(rw){let data=waveData(70,STEP+3);drawWave(rw,data,{col:'#ff5a5f'});if(!STATIC){const t0=Date.now();const base=sc.id==='G31'?872:0;every(()=>{data=data.slice(1).concat([.1+Math.random()*.9]);drawWave(rw,data,{col:'#ff5a5f'});const t=base+(Date.now()-t0)/1000;const el=$('#rtime');if(el)el.textContent=sc.id==='G31'?`00:${String(Math.floor(t/60)).padStart(2,'0')}:${String(Math.floor(t%60)).padStart(2,'0')}`:`${String(Math.floor(t/60)).padStart(2,'0')}:${(t%60).toFixed(2).padStart(5,'0')}`},90)}}
 const ec=$('#echo');if(ec)drawEcho(ec);
 const dc=$('#draw');if(dc&&!STATIC)enableDraw(dc);
 // 通話タイマー
 const ct=$('#ctimer');if(ct&&!STATIC&&/^\d\d:\d\d$/.test(ct.textContent)){let n=0;ct.textContent='00:00';every(()=>{n++;ct.textContent=`${String(Math.floor(n/60)).padStart(2,'0')}:${String(n%60).padStart(2,'0')}`},1000)}
 // 着信音・通知音
 if(!STATIC){if(document.querySelector('.call .shake'))ring();const arr=[...document.querySelectorAll('#scr .arrive')];
  const DLY=arr.some(el=>el.dataset.kind==='mail')?MTMR:NTMR;if(arr.length&&DLY>0&&!wasLit){WAIT=true;arr.forEach(el=>el.style.visibility='hidden');later(()=>{WAIT=false;arr.forEach(el=>{el.style.visibility='';el.querySelectorAll('.pop').forEach(b=>{b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop')});if(el.classList.contains('slidein')||el.classList.contains('pntf')){el.style.animation='none';void el.offsetWidth;el.style.animation=''}});chime()},DLY*1000)}
  else if(document.querySelector('.ntf.slidein,.bub.pop,.pntf'))chime()}
 // 文字入力（操作に反応して1文字ずつ）
 if(isTyping()){TYPED=0;PH={i:0,c:''};ST=CUR.typing.ime?buildStates(CUR.typing.ime):null;drawTyped()}
 // 再生中の動画バー
 if(sc.vid&&STEP===1&&!STATIC){const b=$('.vb'),t=$('.vt');let sec=18;every(()=>{sec=(sec+.2)%48;if(b)b.style.width=(sec/48*100)+'%';if(t)t.textContent=`0:${String(Math.floor(sec)).padStart(2,'0')}`},200)}
}
function drawEcho(cv){const dpr=1;const W=cv.clientWidth,H=cv.clientHeight;cv.width=W;cv.height=H;const c=cv.getContext('2d');c.fillStyle='#000';c.fillRect(0,0,W,H);
 const cx=W/2,cy=40,R=H-70,a0=Math.PI/2-0.62,a1=Math.PI/2+0.62;const img=c.createImageData(W,H);const r=rnd(4242);
 const sac={x:cx+20,y:cy+R*.52,rx:R*.2,ry:R*.14},emb={x:cx+40,y:cy+R*.56,rx:R*.075,ry:R*.04};
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const dx=x-cx,dy=y-cy,d=Math.hypot(dx,dy),a=Math.atan2(dy,dx);if(d<30||d>R||a<a0||a>a1)continue;
  let v=r();v=v*v;let base=.32+.25*Math.sin(d*.02+a*3)*.5;const e1=((x-sac.x)/sac.rx)**2+((y-sac.y)/sac.ry)**2;const e2=((x-emb.x)/emb.rx)**2+((y-emb.y)/emb.ry)**2;
  if(e1<1)base=.04;else if(e1<1.35)base=.85;if(e2<1)base=.62;if(d<70)base*=.5;
  const g=Math.min(255,255*base*(.4+v*1.4)*(1-d/R*.45));const i=(y*W+x)*4;img.data[i]=img.data[i+1]=img.data[i+2]=g;img.data[i+3]=255}
 c.putImageData(img,0,0);c.strokeStyle='#ffd76a';c.lineWidth=2;c.font='20px monospace';c.fillStyle='#ffd76a';
 [[emb.x-emb.rx,emb.y],[emb.x+emb.rx,emb.y]].forEach(([x,y])=>{c.beginPath();c.moveTo(x-9,y);c.lineTo(x+9,y);c.moveTo(x,y-9);c.lineTo(x,y+9);c.stroke()});
 c.setLineDash([4,6]);c.beginPath();c.moveTo(emb.x-emb.rx,emb.y);c.lineTo(emb.x+emb.rx,emb.y);c.stroke();c.setLineDash([]);
 c.fillStyle='#8fb3e0';c.font='18px monospace';for(let i=0;i<=12;i+=2){const y=cy+R*i/12;c.fillRect(cx-R*.62-30,y,10,2);c.fillText(String(i),cx-R*.62-58,y+6)}}
function enableDraw(cv){const r=cv.getBoundingClientRect();cv.width=r.width*2;cv.height=r.height*2;const c=cv.getContext('2d');c.scale(2,2);c.strokeStyle='#ff2d2d';c.lineWidth=5;c.lineCap='round';c.lineJoin='round';let on=false;
 cv.onpointerdown=e=>{e.stopPropagation();on=true;const b=cv.getBoundingClientRect();c.beginPath();c.moveTo(e.clientX-b.left,e.clientY-b.top);cv.setPointerCapture(e.pointerId)};
 cv.onpointermove=e=>{if(!on)return;e.stopPropagation();const b=cv.getBoundingClientRect();c.lineTo(e.clientX-b.left,e.clientY-b.top);c.stroke()};
 cv.onpointerup=e=>{e.stopPropagation();on=false};cv.onclick=e=>e.stopPropagation()}
// ===== 全画面 =====
function goFS(){if(document.fullscreenElement||document.webkitFullscreenElement)return;const d=document.documentElement;
 try{const r=(d.requestFullscreen||d.webkitRequestFullscreen||function(){}).call(d,{navigationUI:'hide'});if(r&&r.catch)r.catch(()=>{})}catch(e){}}
// ===== 操作 =====
function show(id,step){CUR=SCREENS.find(x=>x.id===id)||SCREENS[0];STEP=Math.max(0,Math.min(step||0,CUR.steps-1));$('#idx').style.display='none';$('#scr').style.display='block';render()}
let TYPED=0,PH={i:0,c:''},ST=null;
// ローマ字入力→変換→確定（PC）／かな入力→予測変換（スマホ）
function buildStates(segs){const S=[{d:'',c:'',v:''}];let d='';for(const g of segs){if(g.nl){d+='\n';S.push({d,c:'',v:''});continue}let c='';
 for(const [k,r] of g.u){for(let i=1;i<r.length;i++)S.push({d,c:c+r.slice(0,i),v:''});c+=k;S.push({d,c,v:''})}
 if(g.o!==g.k)S.push({d,c:'',v:g.o});d+=g.o;S.push({d,c:'',v:''})}return S}
function isTyping(){return !STATIC&&CUR&&CUR.typing&&CUR.typing.step===STEP}
function esc(s){return s.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c])).replace(/\n/g,'<br>')}
function phD(){return CUR.typing.segs.slice(0,PH.i).map(g=>g[1]).join('')}
function curState(){const ty=CUR.typing;if(ty.phone)return {d:phD(),c:PH.c,v:''};return ST[TYPED]}
function drawTyped(){const el=$(CUR.typing.el);if(!el)return;const s=curState();el.classList.remove('ph0');
 el.innerHTML=esc(s.d)+(s.c?`<span class="cmp">${esc(s.c)}</span>`:'')+(s.v?`<span class="cnv">${esc(s.v)}</span>`:'')+'<span class="caret"></span>';
 if(el.scrollHeight>el.clientHeight)el.scrollTop=el.scrollHeight;if(CUR.typing.phone)drawCand()}
function drawCand(){let b=$('#cand');const k=$('.kbd');if(!k)return;if(!b){b=document.createElement('div');b.id='cand';k.parentNode.insertBefore(b,k)}
 const c=PH.c,g=CUR.typing.segs[PH.i];const list=[];if(c){list.push(['c',c]);if(c.length>=2){if(g[1]!==c)list.push(['seg',g[1]]);const rest=CUR.typing.text.slice(phD().length);if(rest!==g[1])list.push(['full',rest])}}
 b.innerHTML=list.map(x=>`<span data-cand="${x[0]}">${x[1]}</span>`).join('')}
function typeOne(){const ty=CUR.typing;if(ty.phone){const g=ty.segs[PH.i];if(!g)return;if(PH.c.length<g[0].length)PH.c+=g[0][PH.c.length];else{PH.i++;PH.c='';const n=ty.segs[PH.i];if(n)PH.c=n[0][0]}drawTyped();return}
 if(TYPED<ST.length-1){TYPED++;drawTyped()}}
function typeCommit(kind){const ty=CUR.typing,g=ty.segs[PH.i];if(!g)return;if(kind==='full')PH={i:ty.segs.length,c:''};else if(kind==='seg'||PH.c===g[0])PH={i:PH.i+1,c:''};drawTyped()}
function typeBack(){if(CUR.typing.phone){if(PH.c)PH.c=PH.c.slice(0,-1);else if(PH.i>0){PH.i--;PH.c=CUR.typing.segs[PH.i][0].slice(0,-1)}drawTyped();return}if(TYPED>0){TYPED--;drawTyped()}}
function typeDone(){const ty=CUR.typing;if(ty.phone)return PH.i>=ty.segs.length;return TYPED>=ST.length-1}
function typeSend(){if(!typeDone())return;if(CUR.typing.press){STEP++;render();later(next,450)}else next()}
function startTmr(){ARMED=false;later(()=>{LIT=true;next()},TMR*1000)}
function endCall(name){clearT();const dur=($('#ctimer')||{}).textContent;const tm=(document.querySelector('.sb span')||{}).textContent||'';$('#scr').innerHTML=callEnded(name,/^\d\d:\d\d$/.test(dur||'')?dur:'',tm);sbMode();later(()=>{$('#scr').innerHTML=black();sbMode()},1800)}
let RZ=null;addEventListener('resize',()=>{if(!CUR||$('#scr').style.display==='none'||CUR.device!=='pc')return;clearTimeout(RZ);RZ=setTimeout(()=>{const t=TYPED,ph=PH;render();if(isTyping()){TYPED=t;PH=ph;drawTyped()}},200)});
function next(){if(STEP<CUR.steps-1){STEP++;render()}}
function prev(){if(STEP>0){STEP--;render()}}
function hint(t){const h=document.createElement('div');h.className='hint';h.textContent=t;document.body.appendChild(h);setTimeout(()=>h.style.opacity=0,1800);setTimeout(()=>h.remove(),2500)}
if(!STATIC){let pt=null;
 $('#scr').addEventListener('pointerdown',e=>{pt=later(()=>{if(e.clientY<90){clearT();index()}},700)});
 $('#scr').addEventListener('pointerup',()=>{if(pt){clearTimeout(pt)}});
 // 一覧に戻る：①左上の角を3回タップ ②2本指で長押し ③上端を長押し（従来）
 let CT=[];function inCorner(e){return e.clientX<90&&e.clientY<110}
 function toIndex(){clearT();index()}
 $('#scr').addEventListener('touchstart',e=>{if(e.touches.length>=2){const t=setTimeout(toIndex,600);const c=()=>{clearTimeout(t);removeEventListener('touchend',c)};addEventListener('touchend',c)}},{passive:true});
 $('#scr').addEventListener('click',e=>{goFS();if($('#idx').style.display!=='none')return;const w=innerWidth;
  if(inCorner(e)){const now=Date.now();CT=CT.filter(t=>now-t<900);CT.push(now);if(CT.length>=3){CT=[];toIndex()}return}
  if(WAIT){if(e.clientX<w*.18)prev();return}
  if(isTyping()){const cd=e.target.closest('#cand span');if(cd){typeCommit(cd.dataset.cand);return}const k=e.target.closest('.kbd span');if(k){if(k.dataset.k==='bs')typeBack();else if(k.dataset.k==='ent'){if(PH.c)typeCommit('c')}else typeOne();k.animate([{transform:'scale(1.25)',background:'#cfd5de'},{transform:'scale(1)'}],{duration:160});return}
   if(e.target.closest('[data-act="send"]')){typeSend();return}
   if(e.clientX<w*.18){prev();return}
   if(CUR.device!=='pc')return;return}
  const a=e.target.closest('[data-act]');if(a){const k=a.dataset.act;if(k==='answer'){clearT();next();return}if(k==='decline'||k==='hangup'){endCall(a.dataset.name);return}}
  if(e.clientX<w*.18){prev();return}
  if(TMR>0&&isBlack()&&STEP<CUR.steps-1&&$('#scr').querySelector('.nosb')){if(ARMED)startTmr();return}
  next()});
 addEventListener('keydown',e=>{if($('#idx').style.display!=='none')return;
  if(isTyping()){if(e.key==='Escape'){clearT();index();return}if(e.key==='ArrowLeft'){prev();return}if(e.key==='ArrowRight'){next();return}
   e.preventDefault();if(e.key==='Backspace'){typeBack();return}if(e.key==='Enter'&&typeDone()&&(e.metaKey||e.ctrlKey||CUR.device!=='pc'||true)){typeSend();return}
   if(e.key.length===1||e.key==='Enter'||e.key==='Process'||e.key==='Unidentified')typeOne();return}if(e.key==='ArrowRight'||e.key===' ')next();if(e.key==='ArrowLeft')prev();if(e.key==='Escape'){clearT();index()}})}
function index(){$('#scr').style.display='none';const I=$('#idx');I.style.display='block';
 const bt=(k,v,l,cur)=>`<button data-k="${k}" data-v="${v}" class="${cur?'on':''}">${l}</button>`;
 I.innerHTML=`<h1>嫉妬が終わるとき　劇用画面（デジ美）</h1><div class="note">画面名をタップ → 全画面で表示。画面の右側をタップで次へ／左端で戻る／<b>一覧に戻るのは「左上の角を3回タップ」か「2本指で長押し」</b>（PCは ← → キー、Escで一覧）。<br>店名・会社名・アカウント・日付など、仮で入れている値はスプシ（デジ美引継ぎ用のL列）にまとめています。</div>
 <div class="opt">端末 ${bt('device','ios','iPhone',DEV==='ios')}${bt('device','android','Android',DEV==='android')}</div>
 <div class="opt">写真 ${bt('gb','0','仮写真',!GB)}${bt('gb','1','グリーンバック',GB)}　音 ${bt('sound','1','あり',SOUND)}${bt('sound','0','なし',!SOUND)}</div>
 <div class="opt">黒画面→点灯 ${[0,3,5,10,15,20,30].map(n=>bt('tmr',n,n?n+'秒後':'手動（タップ）',TMR===n)).join('')}<span style="display:inline-flex;align-items:center;gap:4px">その他<input id="tmrc" type="number" min="1" max="600" inputmode="numeric" value="${[0,3,5,10,15,20,30].includes(TMR)?'':TMR}" style="width:64px;font-size:16px;border-radius:12px;border:1px solid #39414e;background:#222833;color:#fff;padding:5px 8px">秒</span></div>
 <div class="opt">通知が届くまで ${[0,3,5,10,15,20,30].map(n=>bt('ntmr',n,n?n+'秒後':'すぐ',NTMR===n)).join('')}<span style="display:inline-flex;align-items:center;gap:4px">その他<input id="ntmrc" type="number" min="1" max="600" inputmode="numeric" value="${[0,3,5,10,15,20,30].includes(NTMR)?'':NTMR}" style="width:64px;font-size:16px;border-radius:12px;border:1px solid #39414e;background:#222833;color:#fff;padding:5px 8px">秒</span></div>
 <div class="opt">メールが届くまで（PC） ${[0,3,5,10,15,20,30].map(n=>bt('mtmr',n,n?n+'秒後':'すぐ',MTMR===n)).join('')}<span style="display:inline-flex;align-items:center;gap:4px">その他<input id="mtmrc" type="number" min="1" max="600" inputmode="numeric" value="${[0,3,5,10,15,20,30].includes(MTMR)?'':MTMR}" style="width:64px;font-size:16px;border-radius:12px;border:1px solid #39414e;background:#222833;color:#fff;padding:5px 8px">秒</span></div>
 <div class="opt">タイマー開始 ${bt('tmode','open','画面を開いたとき',TMODE==='open')}${bt('tmode','tap','黒画面をタップしたとき',TMODE==='tap')}</div>
 <div class="note" style="padding-top:0">点灯タイマーは黒画面から始まる画面（着信・通知）に効きます。通知タイマーは、画面を表示してからスマホの通知・LIMEの新着が届くまでの秒数です。メールのタイマーは、PCのカレンダー画面（G09）を表示してから和田のメール通知が届くまでの秒数です。黒画面から点灯した直後の通知は、点灯と同時に出ます。タイマー中は黒画面をタップしても進みません（左端タップで戻る、上端長押しで一覧）。入力する画面（G03・G09・G14・G15）は、スマホはキーボードのキーをタップ、PCはキーボードのどのキーを押しても1文字ずつ入ります。入力し終わったら送信ボタン（PCはEnterでも可）で送信。着信画面は「応答」で通話中へ、「拒否」や通話中の赤いボタンで通話終了→画面オフになります。</div>
 <div class="opt">画面上の時計 ${bt('sb','auto','自動',SBM==='auto')}${bt('sb','on','劇用を表示',SBM==='on')}${bt('sb','off','隠す',SBM==='off')}</div>
 ${SCREENS.map(s=>`<div class="it" data-id="${s.id}"><span class="id">${s.id}</span><span class="tt"><b>${s.s}</b> ${s.who}｜${s.t}</span><span class="st">${s.device==='pc'?'横長':'縦'} ${s.steps}段階</span></div>`).join('')}<div style="height:40px"></div>`;
 I.querySelectorAll('button').forEach(b=>b.onclick=()=>{const k=b.dataset.k,v=b.dataset.v;if(k==='device'){document.body.classList.remove(DEV);DEV=v;document.body.classList.add(DEV)}if(k==='gb')GB=v==='1';if(k==='sound')SOUND=v==='1';if(k==='sb')SBM=v;if(k==='tmr'){TMR=+v;lsset('tmr',v)}if(k==='tmode'){TMODE=v;lsset('tmode',v)}if(k==='ntmr'){NTMR=+v;lsset('ntmr',v)}if(k==='mtmr'){MTMR=+v;lsset('mtmr',v)}index()});
 const mc=$('#mtmrc');if(mc)mc.onchange=()=>{const n=Math.max(0,Math.min(600,+mc.value||0));MTMR=n;lsset('mtmr',String(n));index()};
 const nc=$('#ntmrc');if(nc)nc.onchange=()=>{const n=Math.max(0,Math.min(600,+nc.value||0));NTMR=n;lsset('ntmr',String(n));index()};
 const tc=$('#tmrc');if(tc)tc.onchange=()=>{const n=Math.max(0,Math.min(600,+tc.value||0));TMR=n;lsset('tmr',String(n));index()};
 I.querySelectorAll('.it').forEach(r=>r.onclick=()=>{goFS();try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();AC.resume&&AC.resume()}catch(e){}show(r.dataset.id,0);hint('右タップで次へ／上端長押しで一覧')})}
window.__SCREENS=SCREENS.map(s=>({id:s.id,t:s.t,steps:s.steps,exp:s.exp||[...Array(s.steps).keys()].filter(k=>!s.r(k).startsWith('<div class="full nosb"')),size:s.device==='pc'?'landscape':'phone'}));
if(Q.get('s'))show(Q.get('s'),+(Q.get('step')||0));else index();
</script>
</body>
</html>
