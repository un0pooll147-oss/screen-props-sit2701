// ===== 設定（URLパラメータ・ハッシュ）=====
const Q=new URLSearchParams(location.search);
(function(){const h=decodeURIComponent(location.hash.replace('#',''));if(!h)return;
 h.split(/[-&]/).forEach((p,i)=>{if(i===0&&/^G\d+/i.test(p)){Q.set('s',p.toUpperCase());return}
  if(p==='ios'||p==='android')Q.set('device',p);else if(p==='gb')Q.set('gb','1');else if(/^\d+$/.test(p))Q.set('step',String(+p-1));else if(p==='play')Q.set('play','1')})})();
let DEV=Q.get('device')||(/Android/i.test(navigator.userAgent)?'android':'ios');
let GB=Q.get('gb')==='1';let GBC='#'+(Q.get('gbc')||'00FF00');
let SOUND=Q.get('sound')!=='0';let SBM=Q.get('sb')||'auto';
const STATIC=!!Q.get('s')&&Q.get('play')!=='1';
document.body.classList.add(DEV);if(STATIC)document.body.classList.add('STATIC');
const STANDALONE=(navigator.standalone===true)||matchMedia('(display-mode: standalone)').matches||matchMedia('(display-mode: fullscreen)').matches;
// ===== アイコン（24グリッド・線2px）=====
const FC='fill="currentColor" stroke="none"';
const P={
 back:'<path d="M15 4 7 12l8 8"/>',chevDown:'<path d="m6 9 6 6 6-6"/>',chevR:'<path d="m9 5 7 7-7 7"/>',menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
 more:`<circle cx="5" cy="12" r="1.6" ${FC}/><circle cx="12" cy="12" r="1.6" ${FC}/><circle cx="19" cy="12" r="1.6" ${FC}/>`,
 search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/>',close:'<path d="M6 6l12 12M18 6 6 18"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',plusSq:'<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><path d="M12 8.5v7M8.5 12h7"/>',
 home:'<path d="M4 10.5 12 4l8 6.5V20h-5v-5.5h-6V20H4z"/>',
 heart:'<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.3a4.3 4.3 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20z"/>',
 heartF:`<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.3a4.3 4.3 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20z" ${FC}/>`,
 comment:'<path d="M20 11.5a8 8 0 0 1-11.7 7.1L4 20l1.4-4.1A8 8 0 1 1 20 11.5z"/>',
 send:'<path d="M20.5 3.5 10.5 13.5M20.5 3.5 14.2 20.5l-3.7-7-7-3.7z"/>',bookmark:'<path d="M6.5 3.5h11v17L12 16.2l-5.5 4.3z"/>',
 bell:'<path d="M6.5 16v-5a5.5 5.5 0 0 1 11 0v5l1.5 2H5z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
 mail:'<rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="m3.8 7.2 8.2 6.3 8.2-6.3"/>',
 share:'<path d="M12 14.5V3.5M8 7.5l4-4 4 4"/><path d="M8.5 10.5H6v10h12v-10h-2.5"/>',
 trash:'<path d="M4 6.5h16M9.5 6.5V4h5v2.5M6 6.5l1 14h10l1-14M10 10.5v6M14 10.5v6"/>',
 micOff:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M4 4l16 16"/>',
 mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/>',
 speaker:'<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9.2a4 4 0 0 1 0 5.6M18.2 6.6a7.6 7.6 0 0 1 0 10.8"/>',
 video:'<rect x="3" y="6.5" width="12.5" height="11" rx="2.5"/><path d="m15.5 10.5 5.5-3v9l-5.5-3z"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5a7.5 7.5 0 0 1 15 0"/>',
 users:'<circle cx="9" cy="8.5" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M15.5 5.2a3.5 3.5 0 0 1 0 6.6M17.5 14.2A6.5 6.5 0 0 1 21.5 20"/>',
 chat:'<path d="M12 4c4.7 0 8.5 3 8.5 6.8s-3.8 6.8-8.5 6.8c-.8 0-1.6-.1-2.3-.3L5.5 20l.6-3.6c-1.6-1.3-2.6-3.3-2.6-5.6C3.5 7 7.3 4 12 4z"/>',
 phone:`<path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z" ${FC}/>`,
 phoneL:'<path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z"/>',
 pin:'<path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
 lock:'<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',
 check:'<path d="m5 12.5 4.5 4.5L19 7.5"/>',
 checkC:'<circle cx="12" cy="12" r="9"/><path d="m7.8 12.3 2.9 2.9 5.5-5.7"/>',
 keypad:`<circle cx="6" cy="5" r="1.5" ${FC}/><circle cx="12" cy="5" r="1.5" ${FC}/><circle cx="18" cy="5" r="1.5" ${FC}/><circle cx="6" cy="11" r="1.5" ${FC}/><circle cx="12" cy="11" r="1.5" ${FC}/><circle cx="18" cy="11" r="1.5" ${FC}/><circle cx="6" cy="17" r="1.5" ${FC}/><circle cx="12" cy="17" r="1.5" ${FC}/><circle cx="18" cy="17" r="1.5" ${FC}/><circle cx="12" cy="22" r="1.5" ${FC}/>`,
 play:`<path d="M8 5.5v13l10.5-6.5z" ${FC}/>`,pause:`<rect x="6.5" y="5" width="4" height="14" rx="1" ${FC}/><rect x="13.5" y="5" width="4" height="14" rx="1" ${FC}/>`,
 stop:`<rect x="6" y="6" width="12" height="12" rx="2" ${FC}/>`,
 repost:'<path d="M7 7.5h10.5V13M17.5 7.5 15 5M17.5 7.5 20 10M17 16.5H6.5V11M6.5 16.5 9 19M6.5 16.5 4 14"/>',
 chart:'<path d="M5 20V12M10 20V6M15 20v-9M20 20V9"/>',
 calendar:'<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
 folder:'<path d="M3.5 7.5a2 2 0 0 1 2-2h4l2 2.5h7a2 2 0 0 1 2 2v7.5a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"/>',
 file:'<path d="M6 3.5h8l4.5 4.5v12.5H6z"/><path d="M14 3.5V8h4.5"/>',
 wave:'<path d="M3 12h2M7 8v8M11 5v14M15 9v6M19 7v10M21 12h0"/>',
 scissors:'<circle cx="6" cy="7" r="2.6"/><circle cx="6" cy="17" r="2.6"/><path d="M8.3 8.4 20 17M8.3 15.6 20 7"/>',
 copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5.5a1.5 1.5 0 0 0-1.5-1.5h-9A1.5 1.5 0 0 0 4 5.5v9A1.5 1.5 0 0 0 5.5 16H8"/>',
 undo:'<path d="M9 7 4.5 11.5 9 16"/><path d="M4.5 11.5H15a5 5 0 0 1 0 10h-3"/>',
 download:'<path d="M12 3.5v12M7.5 11 12 15.5 16.5 11M4.5 20.5h15"/>',
 clip:'<path d="m20 11.5-8.2 8.2a5 5 0 0 1-7.1-7.1l8.2-8.2a3.4 3.4 0 0 1 4.8 4.8l-8 8a1.7 1.7 0 0 1-2.4-2.4l7.3-7.3"/>',
 globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
 image:'<rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><circle cx="9" cy="10" r="2"/><path d="m4 18 5.5-5 4 3.5 3-2.5 3.5 3"/>',
 pen:'<path d="M15.5 4.5 19.5 8.5 8.5 19.5H4.5v-4z"/>',
 star:'<path d="m12 3.8 2.5 5.2 5.7.8-4.1 4 1 5.7L12 16.8l-5.1 2.7 1-5.7-4.1-4 5.7-.8z"/>',
 clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
 grid:'<rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/>',
 refresh:'<path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3M19.5 4.5v4h-4"/>',
 tabs:'<rect x="4" y="7" width="13" height="13" rx="2.5"/><path d="M8 4h9.5A2.5 2.5 0 0 1 20 6.5V16"/>',
 flash:'<path d="M13 3 5.5 13.5H11L10 21l7.5-10.5H12z"/>',
 camera:'<path d="M4 8.5a2 2 0 0 1 2-2h2l1.5-2h5l1.5 2h2a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><circle cx="12" cy="13" r="3.5"/>',
 headset:'<path d="M4.5 14v-2a7.5 7.5 0 0 1 15 0v2"/><rect x="3.5" y="13.5" width="4" height="6.5" rx="1.5"/><rect x="16.5" y="13.5" width="4" height="6.5" rx="1.5"/>',
 utensils:'<path d="M7 3.5v17M4.5 3.5v5a2.5 2.5 0 0 0 5 0v-5M17 20.5V3.5c-2.2 1-3.5 3.6-3.5 7h3.5"/>',
 edit:'<path d="M4.5 19.5h15M14.5 5.5l3 3-8.5 8.5H6v-3z"/>',
 reply:'<path d="M10 6 4 12l6 6"/><path d="M4 12h10a6 6 0 0 1 6 6v1"/>',
 inbox:'<path d="M3.5 13.5 6 5.5h12l2.5 8V19a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 19z"/><path d="M3.5 13.5h5l1.5 2.5h4l1.5-2.5h5"/>',
 draft:'<path d="M6 3.5h8l4.5 4.5v12.5H6z"/><path d="M9 13h6M9 16.5h4"/>',
 sendL:'<path d="M20.5 3.5 10.5 13.5M20.5 3.5 14.2 20.5l-3.7-7-7-3.7z"/>',
 warn:'<path d="M12 4 2.5 20h19z"/><path d="M12 10v4.5M12 17.5v.3"/>'
};
function ic(n,sz,c,w){return `<svg class="ico" ${c?`style="color:${c}"`:''} width="${sz||24}" height="${sz||24}" viewBox="0 0 24 24" fill="none" stroke="${c||'currentColor'}" stroke-width="${w||2}" stroke-linecap="round" stroke-linejoin="round">${P[n]||''}</svg>`}
// ===== 写真枠（グリーンバック対応）=====
function photo(key,label,style='',cls=''){if(GB)return `<div class="ph ${cls}" style="${style};background:${GBC}"></div>`;
 return `<div class="ph ${cls}" style="${style}"><img src="assets/${key}.jpg" onload="this.nextElementSibling&&this.nextElementSibling.remove()" onerror="this.remove()"><div class="lb">${label}</div></div>`}
const AVC={'浜':'#4b6584','拓':'#2d8a6e','凪':'#d6608a','澪':'#7a5cc4','和':'#b07b2c','丸':'#5c5c5c','佐':'#3f7fbf','れ':'#222','マ':'#c0567a','エ':'#d24a2e','桐':'#d6608a'};
function av(name,size,bg,key){size=size||40;const ch=(name||'?').trim()[0];
 if(key){if(GB)return `<div class="av" style="width:${size}px;height:${size}px;background:${GBC}"></div>`;
  return `<div class="av" style="width:${size}px;height:${size}px;background:${bg||'#888'}"><img src="assets/${key}.jpg" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover" onerror="this.remove()"><span style="font-size:${size*.42}px">${ch}</span></div>`}
 return `<div class="av" style="width:${size}px;height:${size}px;background:${bg||AVC[ch]||'#8a94a3'};font-size:${size*.42}px">${ch}</div>`}
// ===== ステータスバー =====
function sigIcons(c){return `<svg width="18" height="12" viewBox="0 0 18 12"><rect x="0" y="8" width="3" height="4" rx="1" fill="${c}"/><rect x="5" y="5.5" width="3" height="6.5" rx="1" fill="${c}"/><rect x="10" y="3" width="3" height="9" rx="1" fill="${c}"/><rect x="15" y="0" width="3" height="12" rx="1" fill="${c}"/></svg>
<svg width="16" height="12" viewBox="0 0 16 12"><path d="M8 11.5 5.6 8.9a3.4 3.4 0 0 1 4.8 0z" fill="${c}"/><path d="M3.3 6.6a6.6 6.6 0 0 1 9.4 0" stroke="${c}" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="M1 4.2a9.9 9.9 0 0 1 14 0" stroke="${c}" stroke-width="1.8" fill="none" stroke-linecap="round"/></svg>
<svg width="27" height="13" viewBox="0 0 27 13"><rect x=".5" y=".5" width="23" height="12" rx="3.5" fill="none" stroke="${c}" opacity=".45"/><rect x="2.5" y="2.5" width="16" height="8" rx="2" fill="${c}"/><path d="M25 4.5v4" stroke="${c}" stroke-width="1.6" stroke-linecap="round" opacity=".5"/></svg>`}
function sb(t,light){const c=light?'#fff':'#000';const cls=light?'w':'k';
 if(DEV==='android')return `<div class="sb ${cls}"><span>${t}</span><span class="ri">${sigIcons(c).replace('width="27"','width="22"')}</span></div><div class="hb ${cls}"></div>`;
 return `<div class="sb ${cls}"><span>${t}</span><span class="ri">${sigIcons(c)}</span></div><div class="hb ${cls}"></div>`}
// ===== 汎用コンポーネント =====
function black(){return `<div class="full nosb" style="background:#000"></div>`}
function lockScr(o){// o:{tm,dt,ntfs:[{app,ic,col,t,b,when}],bg(photo html)}
 const n=(o.ntfs||[]).map((x,i)=>`<div class="ntf ${x.anim?'slidein arrive':''}" style="top:${(DEV==='android'?318:300)+i*96}px"><div class="ap" style="background:${x.col}">${x.ic}</div><div style="flex:1;min-width:0"><div class="hd"><span>${x.app}</span><span>${x.when||'今'}</span></div><div class="tt">${x.t}</div><div class="bd">${x.b}</div></div></div>`).join('');
 return `<div class="full lock">${o.bg||''}${o.bg?'<div class="full" style="background:linear-gradient(rgba(0,0,0,.25),rgba(0,0,0,0) 40%,rgba(0,0,0,.25))"></div>':''}${sb(o.tm,1)}
 <div class="clk">${DEV==='android'?`<div class="tm">${o.tm}</div><div class="dt">${o.dt}</div>`:`<div class="dt">${o.dt}</div><div class="tm">${o.tm}</div>`}</div>${n}
 <div class="lockbtm"><span>${ic('flash',24,'#fff')}</span><span>${ic('camera',24,'#fff')}</span></div></div>`}
const LIMEIC=`<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linejoin="round"><path d="M12 4c4.7 0 8.5 3 8.5 6.8s-3.8 6.8-8.5 6.8c-.8 0-1.6-.1-2.3-.3L5.5 20l.6-3.6c-1.6-1.3-2.6-3.3-2.6-5.6C3.5 7 7.3 4 12 4z"/></svg>`;
const LIMECOL='#5fbf2a';
function incoming(name,sub,tm){return `<div class="full call">${sb(tm,1)}<div class="avw"><div class="rip"></div><div class="rip b"></div>${av(name,110,'#58627a')}</div>
 <div class="nm">${name}</div><div class="sub">${sub||'携帯電話'}<span class="dots"></span></div>
 <div class="cbtns"><div class="cb" data-act="decline" data-name="${name}"><i class="red">${ic('phone',32,'#fff').replace('<svg','<svg style="transform:rotate(135deg)"')}</i>拒否</div><div class="cb" data-act="answer"><i class="grn shake">${ic('phone',32,'#fff')}</i>応答</div></div></div>`}
function inCall(name,state,tm,opts={}){const g=[['micOff','消音'],['keypad','キーパッド'],['speaker','スピーカー'],['plus','通話を追加'],['video','ビデオ'],['user','連絡先']];
 return `<div class="full call">${sb(tm,1)}<div style="margin-top:${DEV==='android'?80:92}px;display:flex;justify-content:center">${av(name,84,'#58627a')}</div>
 <div class="nm" style="font-size:30px">${name}</div><div class="sub" id="ctimer">${state}</div>
 <div class="cgrid">${g.map(x=>`<div class="cg ${opts.on===x[0]?'on':''}"><i>${ic(x[0],30)}</i>${x[1]}</div>`).join('')}</div>
<div class="endb" data-act="hangup" data-name="${name}">${ic('phone',32,'#fff').replace('<svg','<svg style="transform:rotate(135deg)"')}</div></div>`}
function callEnded(name,dur,tm){return `<div class="full call fade">${sb(tm,1)}<div style="margin-top:${DEV==='android'?80:92}px;display:flex;justify-content:center;opacity:.55">${av(name,84,'#58627a')}</div>
 <div class="nm" style="font-size:30px;opacity:.7">${name}</div><div class="sub">通話終了${dur?'　'+dur:''}</div>
 <div class="cgrid" style="opacity:.35">${[['micOff','消音'],['keypad','キーパッド'],['speaker','スピーカー'],['plus','通話を追加'],['video','ビデオ'],['user','連絡先']].map(x=>`<div class="cg"><i>${ic(x[0],30)}</i>${x[1]}</div>`).join('')}</div>
 <div class="endb" style="opacity:.35">${ic('phone',32,'#fff').replace('<svg','<svg style="transform:rotate(135deg)"')}</div></div>`}
function contactCard(name,tel,tm,press){return `<div class="full cont">${sb(tm,0)}<div class="top"><div class="hdr"><span>${DEV==='android'?ic('back',22):'<span style="display:flex;align-items:center">'+ic('back',22)+'連絡先</span>'}</span><span>${DEV==='android'?ic('more',22):'編集'}</span></div>
 <div class="big">${av(name,96)}<div class="nm">${name}</div></div>
 <div class="cact"><div>${ic('chat',22)}メッセージ</div><div class="${press?'press':''}">${ic('phoneL',22)}電話</div><div>${ic('video',22)}ビデオ</div><div>${ic('mail',22)}メール</div></div>
 <div class="cinfo"><div><small>携帯</small><b>${tel}</b></div><div><small>メール</small><b style="color:#888">（未登録）</b></div></div>
 <div class="cinfo"><div style="color:#0a7cff">メッセージを送信</div><div style="color:#0a7cff">連絡先を共有</div><div style="color:#0a7cff">よく使う項目に追加</div></div></div></div>`}
const LIMEAV={'浜田社長':'lime_hamada','拓海さん':'lime_takumi','桐島凪':'lime_nagi'};
function chatScr(o){// o:{tm,name,msgs:[{me,t,time,read,anim,link}],inp,caret,kbd,date}
 const m=(o.msgs||[]).map(x=>{if(x.sep)return `<div class="dsep">${x.sep}</div>`;
  const body=x.link?`<div class="lnk ${x.anim?'bub pop':''}" style="padding:0">${photo(x.link.key,x.link.label,'height:120px')}<div class="lt">${x.link.title}</div><div class="ld">${x.link.dom}</div></div>`:`<div class="bub ${x.anim?'pop':''}">${x.t}</div>`;
  return `<div class="mrow ${x.me?'me':'th'} ${x.anim&&!x.me?'arrive':''}">${x.me?'':(LIMEAV[o.name]?avImg(o.name,34,null,LIMEAV[o.name]):av(o.name,34))}${body}<div class="meta">${x.me&&x.read?x.read+'<br>':''}${x.time||''}</div></div>`}).join('');
 const inp=o.inp?`<div class="f">${o.inp}${o.caret?'<span class="caret"></span>':''}</div>`:`<div class="f ph0">${o.caret?'<span class="caret" style="margin:0 2px 0 -2px"></span>':''}メッセージを入力</div>`;
 const K=[['g','→'],['','あ'],['','か'],['','さ'],['bs',ic('back',18)],['g',ic('undo',18)],['','た'],['','な'],['','は'],['g','空白'],['g','ABC'],['','ま'],['','や'],['','ら'],['b ent','改行'],['g',ic('globe',18)],['','゛゜'],['','わ'],['','、。?!']];
 const kb=o.kbd?`<div class="kbd" style="grid-template-columns:1fr 1.25fr 1.25fr 1.25fr 1fr;grid-auto-rows:50px;gap:7px 6px;height:auto;padding:8px 6px 10px">${K.map(k=>`<span ${k[0]==='bs'?'data-k="bs"':''}${k[0]==='b ent'?'data-k="ent"':''} class="${k[0]==='g'||k[0]==='b ent'||k[0]==='bs'?'g':''}" style="${k[0]==='b ent'?'grid-row:span 2;background:#2b7cff;color:#fff':''}">${k[1]}</span>`).join('')}</div>`:'';
 return `<div class="full chat col">${sb(o.tm,0)}<div class="top" style="background:#fff"></div><div class="ch">${ic('back',24)}<span class="n">${o.name}</span>${ic('search',22)}${ic('phoneL',22)}${ic('menu',22)}</div>
 <div class="msgs grow" style="justify-content:flex-end">${o.date?`<div class="dsep">${o.date}</div>`:''}${m}</div>
 <div class="cin">${ic('plus',24,'#6b7684')}${ic('camera',24,'#6b7684')}${inp}${o.inp?`<span data-act="send" style="width:34px;height:34px;border-radius:50%;background:${LIMECOL};display:flex;align-items:center;justify-content:center">${ic('send',18,'#fff')}</span>`:ic('mic',24,'#6b7684')}</div>${kb}<div class="bot" style="background:${o.kbd?(DEV==='android'?'#e9ecf1':'#d3d6dc'):'#fff'}"></div></div>`}
// ===== Tsuotter（X風・架空）=====
function tsTop(tm,title,tabs,on,me){return `${sb(tm,0)}<div class="top"></div><div class="tb">${title?`<span style="display:flex;align-items:center;gap:14px">${ic('back',22)}<b style="font-size:18px">${title}</b></span>`:`${me?av(me,32):`<div class="av" style="width:32px;height:32px;background:#cfd6de">${ic('user',20,'#fff')}</div>`}<div class="logo-ts">t</div>${ic('more',22)}`}</div>${tabs?`<div class="tabs">${tabs.map((t,i)=>`<div class="${i===on?'on':''}">${t}</div>`).join('')}</div>`:''}`}
function avImg(name,size,bg,key){const ch=(name||'?').trim()[0];return `<div class="av" style="width:${size}px;height:${size}px;background:${bg||AVC[ch]||'#8a94a3'}"><img src="assets/${key}.jpg" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover" onerror="this.remove()"><span style="font-size:${size*.42}px">${ch}</span></div>`}
function tsPost(p){return `<div class="post">${p.avk?av(p.name,42,p.avbg,p.avk):(p.ak?avImg(p.name,42,p.avbg,p.ak):av(p.name,42,p.avbg))}<div style="flex:1;min-width:0"><div class="pn"><b>${p.name}</b> <span>${p.handle} · ${p.when}</span></div>
 ${p.reply?`<div style="font-size:14px;color:#536471;margin-top:2px">返信先: <span style="color:#e2365b">${p.reply}</span></div>`:''}<div class="tx">${p.text}</div>${p.media||''}
 <div class="pact"><span>${ic('comment',18)}${p.c||''}</span><span>${ic('repost',18)}${p.r||''}</span><span class="${p.liked?'lk':''}">${ic(p.liked?'heartF':'heart',18)}${p.l||''}</span><span>${ic('chart',18)}${p.v||''}</span><span>${ic('share',18)}</span></div></div></div>`}
function tsBottom(){return `<div style="position:absolute;left:0;right:0;bottom:0;background:#fff;border-top:.5px solid #e6e9ec;display:flex;justify-content:space-around;padding:11px 0 ${DEV==='android'?26:32}px">${['home','search','bell','mail'].map(n=>ic(n,25,'#0f1419')).join('')}</div>`}
function vidBox(key,label,playing,pct,t){return `<div class="vid">${photo(key,label,'position:absolute;inset:0')}${playing?'':`<div class="pl">${ic('play',28,'#fff')}</div>`}
 <div class="ctl">${ic(playing?'pause':'play',16,'#fff')}<span class="vt">${t||'0:00'}</span><div class="bar"><i class="vb" style="width:${pct||0}%"></i></div><span>0:48</span>${ic('speaker',16,'#fff')}</div></div>`}
// ===== 記事（スマホ）=====
const MIRROR=`<span class="mirror">週刊ミラーズ<small>ONLINE</small></span>`;
const NWAVE=`<span class="wave-logo">NEWS WAVE</span>`;
function phoneArticle(o){// o:{tm,site,dom,cat,h1,meta,photo,cap,paras,quote}
 const br=`<div class="brw" style="${DEV==='android'?'':'position:absolute;left:0;right:0;bottom:0;padding-bottom:30px'}">${DEV==='android'?'':''}<div class="url">${ic('lock',13)}${o.dom}</div>${DEV==='android'?'':`<div class="nav">${ic('back',22)}${ic('chevR',22,'#bbb')}${ic('share',22)}${ic('bookmark',22)}${ic('tabs',22)}</div>`}</div>`;
 return `<div class="full art col">${sb(o.tm,0)}<div class="top" style="background:${DEV==='android'?'#fff':'#f6f6f6'}"></div>${DEV==='android'?br:''}
 <div class="grow" style="overflow:hidden"><div class="site">${o.site==='wave'?NWAVE:MIRROR}${ic('menu',22)}</div>
 <span class="cat" style="${o.site==='wave'?'background:#0b4ea2':''}">${o.cat}</span><h1>${o.h1}</h1><div class="meta">${o.meta}</div>
 ${o.photo||''}${o.cap?`<div class="cap">${o.cap}</div>`:''}${o.lead||''}${(o.paras||[]).map(p=>`<p>${p}</p>`).join('')}${o.quote?`<div class="q">${o.quote}</div>`:''}${(o.paras2||[]).map(p=>`<p>${p}</p>`).join('')}</div>${DEV==='android'?'<div class="bot" style="background:#fff"></div>':br}</div>`}
// ===== 記事（横長・ブラウザ）=====
function pcArticle(o){return `<div class="full" style="background:#dfe3e8">
 <div style="height:44px;background:#d5d9df;display:flex;align-items:flex-end;padding:0 12px;gap:8px"><span style="display:flex;gap:8px;align-self:center;margin-right:10px"><i style="width:13px;height:13px;border-radius:50%;background:#ff5f57;display:inline-block"></i><i style="width:13px;height:13px;border-radius:50%;background:#febc2e;display:inline-block"></i><i style="width:13px;height:13px;border-radius:50%;background:#28c840;display:inline-block"></i></span>
 <div style="background:#fff;border-radius:10px 10px 0 0;height:36px;padding:0 16px;display:flex;align-items:center;gap:8px;font-size:14px;width:330px;white-space:nowrap;overflow:hidden">${o.site==='wave'?ic('globe',16,'#0b4ea2'):ic('globe',16,'#c8102e')}${o.tab}</div></div>
 <div style="height:50px;background:#fff;display:flex;align-items:center;gap:16px;padding:0 18px;border-bottom:1px solid #e2e5e9;color:#555">${ic('back',20)}${ic('chevR',20,'#bbb')}${ic('refresh',20)}<div style="flex:1;height:34px;border-radius:17px;background:#f1f3f5;display:flex;align-items:center;gap:8px;padding:0 16px;font-size:15px;color:#333">${ic('lock',14)}${o.url}</div>${ic('star',20)}${ic('more',20)}</div>
 <div style="position:absolute;top:94px;left:0;right:0;bottom:0;background:#fff;overflow:hidden">
 <div style="height:76px;border-bottom:4px solid ${o.site==='wave'?'#0b4ea2':'#c8102e'};display:flex;align-items:center;padding:0 160px;gap:40px">${o.site==='wave'?NWAVE.replace('font-size:20px','').replace('class="wave-logo"','class="wave-logo" style="font-size:32px"'):MIRROR.replace('class="mirror"','class="mirror" style="font-size:34px"')}<span style="display:flex;gap:30px;font-size:16px;color:#333;font-weight:600">${(o.site==='wave'?['トップ','国内','エンタメ','スポーツ','経済','IT']:['トップ','芸能','スクープ','社会','グラビア','動画']).map((x,i)=>`<span style="${i===2?'color:'+(o.site==='wave'?'#0b4ea2':'#c8102e'):''}">${x}</span>`).join('')}</span><span style="margin-left:auto">${ic('search',24,'#333')}</span></div>
 <div style="display:flex;gap:56px;padding:34px 160px 0">
 <div style="flex:1;min-width:0"><span style="display:inline-block;background:${o.site==='wave'?'#0b4ea2':'#c8102e'};color:#fff;font-weight:700;font-size:15px;padding:4px 12px">${o.cat}</span>
 <div style="font-size:${o.h1size||46}px;font-weight:900;line-height:1.38;margin-top:16px;letter-spacing:.5px">${o.h1}</div><div style="font-size:15px;color:#777;margin-top:14px">${o.meta}</div>
 <div style="display:flex;gap:28px;margin-top:22px">${o.photo}<div style="flex:1;font-size:18px;line-height:1.95;color:#222">${o.body}</div></div></div>
 <div style="width:330px;flex:none;border-left:1px solid #eee;padding-left:30px"><div style="font-weight:800;font-size:18px;border-bottom:2px solid #111;padding-bottom:8px">アクセスランキング</div>${(o.rank||[]).map((r,i)=>`<div style="display:flex;gap:12px;padding:14px 0;border-bottom:1px solid #eee;font-size:15px;line-height:1.5"><b style="color:${i<3?(o.site==='wave'?'#0b4ea2':'#c8102e'):'#999'};font-size:22px;width:20px">${i+1}</b>${r}</div>`).join('')}</div></div></div></div>`}
// ===== PCデスクトップ =====
function desk(content,tm,opt={}){return `<div class="full pc" style="background:${opt.bg||'linear-gradient(135deg,#2a3d5c,#4c5f7a 55%,#7a6f83)'}"><div class="menubar"><b>${opt.app||'Finder'}</b><span>ファイル</span><span>編集</span><span>表示</span><span>ウインドウ</span><span>ヘルプ</span><span class="r">${ic('search',16,'#fff')}<span>${opt.date||''}  ${tm}</span></span></div>${content}</div>`}
function win(x,y,w,h,title,inner,st=''){return `<div class="win" style="left:calc(50% + ${x-960}px);top:${y}px;width:${w}px;bottom:${Math.max(20,1080-y-h)}px;${st}"><div class="wt"><i style="background:#ff5f57"></i><i style="background:#febc2e"></i><i style="background:#28c840"></i><span style="flex:1;text-align:center;margin-right:60px;font-weight:600">${title}</span></div><div style="flex:1;position:relative;overflow:hidden;zoom:1.38">${inner}</div></div>`}
// ===== 波形（決定的な擬似乱数）=====
function rnd(seed){let s=seed>>>0||1;return()=>{s^=s<<13;s^=s>>>17;s^=s<<5;return((s>>>0)%100000)/100000}}
function waveData(n,seed){const r=rnd(seed);const a=[];let env=.5;for(let i=0;i<n;i++){env+= (r()-.5)*.18;env=Math.max(.12,Math.min(1,env));const gap=(i%57<4)?.12:1;a.push(Math.max(.04,env*gap*(.35+r()*.65)))}return a}
function drawWave(cv,data,opt={}){const dpr=window.devicePixelRatio||1;const W=cv.clientWidth,H=cv.clientHeight;cv.width=W*dpr;cv.height=H*dpr;const c=cv.getContext('2d');c.scale(dpr,dpr);c.clearRect(0,0,W,H);
 const n=data.length,bw=W/n;if(opt.sel){c.fillStyle=opt.selc||'rgba(226,54,91,.18)';c.fillRect(opt.sel[0]*W,0,(opt.sel[1]-opt.sel[0])*W,H)}
 for(let i=0;i<n;i++){const x=i*bw,h=data[i]*H*.92;const f=i/n;let col=opt.col||'#4a90e2';if(opt.sel&&f>=opt.sel[0]&&f<=opt.sel[1])col=opt.selb||'#e2365b';else if(opt.prog!=null&&f<=opt.prog)col=opt.pc||'#e2365b';c.fillStyle=col;c.fillRect(x+bw*.18,(H-h)/2,Math.max(1,bw*.64),h)}
 if(opt.sel){c.fillStyle=opt.selb||'#e2365b';[opt.sel[0],opt.sel[1]].forEach(v=>{c.fillRect(v*W-1.5,0,3,H);c.beginPath();c.arc(v*W,H-6,7,0,7);c.fill()})}
 if(opt.head!=null){c.fillStyle='#ff9f0a';c.fillRect(opt.head*W-1,0,2,H)}}
