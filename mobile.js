/* ECU TL mobile v2: Blink-Redleo-inspired touch editor, original ECU TL write gates. */
(function(){
'use strict';
const $m=id=>document.getElementById(id),root=document.documentElement;
const mq=matchMedia('(max-width:950px), (max-height:520px) and (pointer:coarse)');
const nav=document.querySelector('.topbar-actions'),toolbar=document.querySelector('.map-toolbar'),rail=$m('tabRail');
function uiGet(k,fallback){try{return JSON.parse(sessionStorage.getItem('tl-pb9-ui:'+k)??'null')??fallback}catch{return fallback}}
function uiSet(k,v){try{sessionStorage.setItem('tl-pb9-ui:'+k,JSON.stringify(v))}catch{}}
const sizes=[[43,28,11],[54,32,12],[67,38,14],[84,45,16]];
let mobile=false,scan=false,selected=false,corner=false,gesture=null,context='',lastTap=0,zoom=Math.max(0,Math.min(3,Number.isInteger(uiGet('zoom',1))?uiGet('zoom',1):1)),autoFollow=false,pauseUntil=0,followKey='',keypadKey='',draft='',oldHost=null,readyLast=false;
function btn(id,label,title,fn){const b=document.createElement('button');b.id=id;b.type='button';b.textContent=label;b.title=title;b.setAttribute('aria-label',title);b.addEventListener('click',fn);return b;}
function orig(id){const b=$m(id);if(b&&!b.disabled&&!b.hidden){b.click();return true}return false}
function show(el,on){if(el.hidden===on)el.hidden=!on}
function pressed(el,on){const v=String(on);if(el.getAttribute('aria-pressed')!==v)el.setAttribute('aria-pressed',v)}
function put(el,s){if(el.textContent!==s)el.textContent=s}
function editable(){return mobile&&!linkConnecting&&!window.tlAutoTune333EditLocked?.()&&activeTab()?.type==='grid'&&state.active!=='ignTime'&&hasReadTab()&&!!$m('gridWrap')?.getClientRects().length&&!state.editing}
function canEdit(){return editable()&&selected&&!nvBulkOperation&&!$m('fillRangeBtn').disabled}
function currentKey(){const s=state.selection;return benchUSB._epoch+':'+Number(benchUSB.connected)+':'+state.profile+':'+state.active+':'+s.r+':'+s.c+':'+s.r2+':'+s.c2}
const menu=btn('tlMore','Menu','Mở tất cả chức năng',()=>{const on=nav.classList.toggle('tl-more-open');menu.setAttribute('aria-expanded',String(on));put(menu,on?'Đóng':'Menu')});menu.className='topbtn';menu.setAttribute('aria-expanded','false');nav.append(menu);
const live=btn('tlLiveToggle','Live +','Mở hoặc thu gọn cảm biến',()=>{const on=root.classList.toggle('tl-live-expanded');put(live,on?'Live −':'Live +');requestAnimationFrame(paintLiveCursor)});live.className='topbtn';nav.append(live);
nav.addEventListener('click',e=>{const b=e.target.closest('button');if(mobile&&b&&b!==menu){nav.classList.remove('tl-more-open');put(menu,'Menu');menu.setAttribute('aria-expanded','false')}});
const notice=document.createElement('div');notice.id='tlMobileNotice';notice.hidden=true;notice.textContent='Mở trang HTTPS bằng Bluefy và cấp quyền Bluetooth BLE.';document.querySelector('.topbar').after(notice);
// All non-modal notifications occupy an actual layout row; never overlay the map.
const status=btn('tlStatus','Sẵn sàng · nhấn để xem thông báo','Xem đầy đủ thông báo đọc, ghi và RAM / FRAM',()=>{const items=messages.map(s=>'<p>'+safeText(s)+'</p>').join('');showModal('Nhật ký thông báo',items||'<p>Chưa có thông báo.</p>')});status.setAttribute('aria-live','polite');document.querySelector('.main').append(status);
const messages=[];let lastNotice='';
function report(s){s=String(s||'').trim();if(!s||s===lastNotice)return;lastNotice=s;messages.unshift(s);if(messages.length>30)messages.pop();put(status,s);status.title=s+' · nhấn để xem đầy đủ';status.classList.toggle('tl-warning',/lỗi|thất bại|gián đoạn|chưa xác nhận|mất kết nối/i.test(s));}
const toastBox=$m('toast'),transfer=$m('mapTransferStrip');
new MutationObserver(()=>{if(toastBox.classList.contains('show'))report(toastBox.textContent)}).observe(toastBox,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['class']});
new MutationObserver(()=>{if(!transfer.hidden&&transfer.dataset.status!=='progress')report($m('mapTransferStatus').textContent)}).observe(transfer,{subtree:true,childList:true,attributes:true,attributeFilter:['hidden','data-status']});
// Compact map/bank picker delegates selection to the original buttons, including ECU acknowledgement.
const picker=document.createElement('div');picker.id='tlPicker';
const mapSelect=document.createElement('select');mapSelect.id='tlMapSelect';mapSelect.setAttribute('aria-label','Chọn bản đồ hoặc chức năng');
for(const t of TABS.filter(t=>t.id!=='ignTime')){const o=document.createElement('option');o.value=t.id;o.textContent=t.label;mapSelect.append(o)}
mapSelect.addEventListener('change',()=>{const b=rail.querySelector('[data-id="'+mapSelect.value+'"]');if(b)b.click();sync()});
const bankSelect=document.createElement('select');bankSelect.id='tlBankSelect';bankSelect.setAttribute('aria-label','Chọn bộ map');for(let i=0;i<4;i++){const o=document.createElement('option');o.value=String(i);o.textContent='SỐ '+(i+1);bankSelect.append(o)}
bankSelect.addEventListener('change',()=>{const b=$m('presetButtons').children[Number(bankSelect.value)];if(b&&!b.disabled)b.click();bankSelect.value=String(state.profile)});
const tools=btn('tlTools','⚙','Công cụ gốc, giới hạn tua, nội suy, hoàn tác',()=>{const on=root.classList.toggle('tl-tools-open');tools.setAttribute('aria-expanded',String(on));requestAnimationFrame(paintLiveCursor)});tools.setAttribute('aria-expanded','false');
picker.append(mapSelect,bankSelect,tools);toolbar.prepend(picker);
const bar=document.createElement('div');bar.id='tlTouchBar';bar.hidden=true;toolbar.after(bar);
const stepLabel=document.createElement('span');stepLabel.textContent='Bước';bar.append(stepLabel);
const stepButtons=[1,.1,.01].map(v=>{const b=btn('tlStep'+String(v).replace('.','_'),String(v),'Bước chỉnh '+v,()=>{$m('stepSize').value=String(v);sync()});b.dataset.step=v;bar.append(b);return b});
const unit=btn('tlUnit','Unit','Cộng trừ theo đơn vị gốc',()=>setUnit('absolute')),pct=btn('tlPercent','%','Tăng giảm phần trăm từng ô',()=>setUnit('percent'));
function setUnit(v){$m('stepUnit').value=v;if(v==='absolute'&&storagePrecision()===0&&Number($m('stepSize').value)<1)$m('stepSize').value='1';sync()}
const scanBtn=btn('tlScan','▦ Quét','Bật quét chọn; tắt để chạm hai góc và cuộn',()=>{scan=!scan;corner=false;cancelGesture();sync()});
const follow=btn('tlFollow','◎ LIVE','Bật hoặc tắt tự cuộn theo con trỏ LIVE',()=>{autoFollow=!autoFollow;pauseUntil=0;followKey='';sync();followLive()});
const zoomButtons=sizes.map((_,i)=>btn('tlZoom'+(i+1),'A'+(i+1),'Cỡ ô map A'+(i+1),()=>{zoom=i;setZoom();}));
bar.append(unit,pct,scanBtn,follow,...zoomButtons);
function setZoom(){uiSet('zoom',zoom);const [w,h,f]=sizes[zoom];root.style.setProperty('--tl-cell-w',w+'px');root.style.setProperty('--tl-cell-h',h+'px');root.style.setProperty('--tl-cell-font',f+'px');zoomButtons.forEach((b,i)=>pressed(b,i===zoom));requestAnimationFrame(()=>{paintLiveCursor();if(selected){const w=$m('gridWrap'),s=state.selection,td=w?.querySelector('td[data-r="'+s.r2+'"][data-c="'+s.c2+'"]');if(td&&w){const a=td.getBoundingClientRect(),b=w.getBoundingClientRect(),h=w.querySelector('thead')?.getBoundingClientRect().height||0,x=w.querySelector('thead th')?.getBoundingClientRect().width||0;if(a.left<b.left+x)w.scrollLeft+=a.left-b.left-x;else if(a.right>b.right)w.scrollLeft+=a.right-b.right;if(a.top<b.top+h)w.scrollTop+=a.top-b.top-h;else if(a.bottom>b.bottom)w.scrollTop+=a.bottom-b.bottom;}}})}
// Right-hand selection pad, matching Blink actions without covering any cells.
const pad=document.createElement('aside');pad.id='tlSelectionPad';pad.hidden=true;
const save=btn('tlPadSave','↓','Lưu ngay qua xác nhận RAM / FRAM gốc',()=>{pause();orig('btnSaveCurrent')});
const plus=btn('tlPadPlus','＋','Tăng vùng chọn',()=>{if(canEdit()){pause();orig('increaseBtn');sync()}});
const minus=btn('tlPadMinus','−','Giảm vùng chọn',()=>{if(canEdit()){pause();orig('decreaseBtn');sync()}});
const smooth=btn('tlPadSmooth','I','Nội suy vùng phun xăng đã chọn',()=>{if(canEdit()){pause();orig('interpolateBtn');sync()}});
const keyboard=btn('tlPadKeyboard','⌨','Mở bàn phím số của map',()=>openKeypad());pad.append(save,plus,minus,smooth,keyboard);
const kp=document.createElement('section');kp.id='tlKeypad';kp.hidden=true;
const kh=document.createElement('div');kh.className='tl-kp-head';const km=document.createElement('span'),kv=document.createElement('strong');
const close=btn('tlKpClose','Hủy','Đóng bàn phím số',()=>closeKeypad());kh.append(km,kv,close);
const kg=document.createElement('div');kg.className='tl-kp-grid';
for(const k of ['1','2','3','C','4','5','6','⌫','7','8','9','±','0','.','Áp dụng RAM']){const b=btn('tlKp'+kg.children.length,k,k==='Áp dụng RAM'?'Áp dụng giá trị qua hàm RAM LIVE gốc':k,()=>key(k));if(k==='Áp dụng RAM')b.className='tl-kp-apply';kg.append(b)}
const mapActions=document.createElement('div');mapActions.className='tl-pb6-actions';const mapStop=btn('tlKpStop','DỪNG NGÕ RA','Dừng ngõ ra qua nút gốc',()=>{if(orig('btnEngineStop'))closeKeypad()});mapActions.append(mapStop,kg.lastElementChild);kp.append(kh,kg,mapActions);
function closeKeypad(){kp.hidden=true;root.classList.remove('tl-map-kp-open');keypadKey='';draft='';oldHost?.classList.remove('tl-keypad-open');requestAnimationFrame(paintLiveCursor)}
function openKeypad(){if(!canEdit())return;window.dispatchEvent(new Event('tl-close-form-keypad'));pause();root.classList.add('tl-map-kp-open');keypadKey=currentKey();draft='';kp.hidden=false;oldHost?.classList.add('tl-keypad-open');paintKeypad();requestAnimationFrame(paintLiveCursor)}
function paintKeypad(){if(kp.hidden)return;const s=state.selection,t=activeTab(),n=selectedCellCount();put(km,axesLabel(t.rows[s.r2])+' · '+t.cols[s.c2]+' RPM · '+n+' ô · Cũ: '+fmtGrid(currentMap()[s.r2][s.c2],t)+' '+t.unit);put(kv,(draft||fmtGrid(currentMap()[s.r2][s.c2],t))+' '+t.unit);kv.classList.toggle('tl-kp-draft',!!draft)}
function key(k){if(!canEdit()||keypadKey!==currentKey()){closeKeypad();return}pause();if(k==='Áp dụng RAM'){if(draft===''||draft==='-'||draft==='.'||draft==='-.'){report('Nhập giá trị mới trước khi áp dụng.');return}const ok=applySelectedValueAndEnterRam(draft);if(ok){closeKeypad();sync()}return}if(k==='C'){draft=''}else if(k==='⌫'){draft=draft.slice(0,-1)}else if(k==='±'){draft=draft.startsWith('-')?draft.slice(1):'-'+draft}else if(k==='.'){if(!draft.includes('.'))draft+=(draft===''?'0.':draft==='-'?'0.':'.')}else if(draft.length<10){draft+=k}paintKeypad()}
function mountPad(w){const host=w?.parentElement;if(!host||!host.getClientRects().length){if(oldHost)oldHost.classList.remove('tl-map-host','tl-keypad-open');pad.remove();kp.remove();oldHost=null;return}if(host!==oldHost||pad.parentElement!==host){oldHost?.classList.remove('tl-map-host','tl-keypad-open');oldHost=host;host.append(pad,kp)}host.classList.toggle('tl-map-host',editable()&&selected);host.classList.toggle('tl-keypad-open',!kp.hidden)}
function pause(){pauseUntil=performance.now()+3000;followKey=''}
function followLive(){if(!mobile||!autoFollow||!benchUSB.connected||!lastLiveReceivedAt||Date.now()-lastLiveReceivedAt>3000||performance.now()<pauseUntil||gesture||selected||!kp.hidden||root.classList.contains('tl-form-kp-open'))return;const w=$m('gridWrap'),m=$m('liveMapMarker');if(!w||!m||m.hidden||!w.getClientRects().length)return;const a=m.getBoundingClientRect(),b=w.getBoundingClientRect(),k=state.profile+':'+state.active+':'+Math.round(parseFloat(m.style.left)||0)+':'+Math.round(parseFloat(m.style.top)||0);if(k===followKey)return;followKey=k;const head=w.querySelector('thead')?.getBoundingClientRect().height||28,axis=w.querySelector('thead th')?.getBoundingClientRect().width||52;if(a.left<b.left+axis||a.right>b.right-3)w.scrollLeft+=a.left+a.width/2-(b.left+axis+(w.clientWidth-axis)/2);if(a.top<b.top+head||a.bottom>b.bottom-3)w.scrollTop+=a.top+a.height/2-(b.top+head+(w.clientHeight-head)/2)}
function sync(){mapStop.hidden=$m('btnEngineStop').hidden;mapStop.disabled=$m('btnEngineStop').disabled;const w=$m('gridWrap'),key=benchUSB._epoch+':'+Number(benchUSB.connected)+':'+state.profile+':'+state.active,ok=editable();
 if(context!==key||(!ok&&readyLast)){context=key;corner=false;selected=false;scan=false;cancelGesture();closeKeypad();root.classList.remove('tl-tools-open');if(mobile){$m('stepSize').value=storagePrecision()===0?'1':'0.1';$m('stepUnit').value='absolute'}}readyLast=ok;
 if(!mobile){mountPad(null);return}mapSelect.value=state.active;bankSelect.value=String(state.profile);bankSelect.disabled=!!window.tlAutoTune333EditLocked?.()||linkConnecting;const grid=activeTab().type==='grid'&&state.active!=='ignTime'&&!!w?.getClientRects().length;show(bar,grid);w?.classList.toggle('tl-scan',ok&&scan);root.classList.toggle('tl-has-selection',selected&&ok);
 if(!kp.hidden&&(!ok||keypadKey!==currentKey()))closeKeypad();mountPad(grid?w:null);show(pad,ok&&selected);save.disabled=$m('btnSaveCurrent').disabled;plus.disabled=minus.disabled=keyboard.disabled=!canEdit();show(smooth,state.active==='injVe');smooth.disabled=!canEdit()||selectedCellCount()<3||$m('interpolateBtn').disabled;scanBtn.disabled=!ok;pressed(scanBtn,scan);pressed(follow,autoFollow);put(follow,autoFollow?'◎ LIVE ON':'◎ LIVE');pressed(unit,$m('stepUnit').value==='absolute');pressed(pct,$m('stepUnit').value==='percent');for(const b of stepButtons){const n=Number(b.dataset.step);b.disabled=!ok||($m('stepUnit').value==='absolute'&&n<10**(-storagePrecision()));pressed(b,Number($m('stepSize').value)===n)}unit.disabled=pct.disabled=!ok;tools.disabled=false;pressed(tools,root.classList.contains('tl-tools-open'));paintKeypad();}
window.addEventListener('tl-close-map-keypad',closeKeypad);function setMobile(){const was=mobile;mobile=mq.matches;root.classList.toggle('tl-mobile',mobile);root.classList.toggle('tl-wifi',benchUSB.wifi);$m('btnReadCurrent').textContent=mobile?'↓ Đọc':'Đọc hiện tại';$m('btnSaveCurrent').textContent=mobile?'Lưu':'Lưu ngay';if($m('btnApplyLive'))$m('btnApplyLive').textContent=mobile?'RAM':'⚡ Áp dụng RAM LIVE';notice.hidden=!mobile||benchUSB.wifi||Boolean(navigator.bluetooth&&window.isSecureContext);if(was!==mobile){cancelGesture();if(!mobile)closeKeypad();}if(!mobile){root.classList.remove('tl-tools-open','tl-live-expanded','tl-has-selection');nav.classList.remove('tl-more-open');put(menu,'Menu');show(bar,false);mountPad(null)}sync();requestAnimationFrame(paintLiveCursor)}
function cellAt(x,y){return document.elementFromPoint(x,y)?.closest('#gridWrap td[data-r][data-c]')}
function cancelGesture(){if(gesture?.wrap?.hasPointerCapture?.(gesture.id)){try{gesture.wrap.releasePointerCapture(gesture.id)}catch(_){}}gesture=null;state.dragging=false}
function handleTap(r,c){const b=getSelectedRange(),s=state.selection;const inside=selected&&r>=b.minR&&r<=b.maxR&&c>=b.minC&&c<=b.maxC;
 // Blink normal mode: tap within selection collapses, top-left -> bottom-right makes range, reverse tap moves origin.
 if(inside||!selected||!corner||r<s.r||c<s.c){setSelection(r,c,false);corner=true}else{setSelection(r,c,true);corner=false}selected=true;closeKeypad();sync();}
function begin(e,id,x,y){if(!mobile)return;const td=e.target.closest('#gridWrap td[data-r][data-c]');if(!td)return;e.stopPropagation();if(!editable())return;pause();const w=$m('gridWrap');gesture={id,x,y,r:+td.dataset.r,c:+td.dataset.c,wrap:w,key:context,moved:false};if(scan){e.preventDefault();selected=true;corner=false;closeKeypad();setSelection(gesture.r,gesture.c,false);try{w.setPointerCapture(id)}catch(_){}sync()}}
function move(e,id,x,y){if(!gesture||gesture.id!==id)return;if(Math.hypot(x-gesture.x,y-gesture.y)>10)gesture.moved=true;if(!scan)return;e.preventDefault();e.stopPropagation();const td=cellAt(x,y);if(td&&gesture.wrap===$m('gridWrap')&&gesture.key===context&&editable())setSelection(+td.dataset.r,+td.dataset.c,true)}
function end(e,id,x,y){if(!gesture||gesture.id!==id)return;const g=gesture;cancelGesture();lastTap=performance.now();if(g.wrap!==$m('gridWrap')||g.key!==context||!editable())return;e.stopPropagation();if(scan){sync();return}if(g.moved)return;const td=cellAt(x,y);if(td&&+td.dataset.r===g.r&&+td.dataset.c===g.c)handleTap(g.r,g.c)}
if(window.PointerEvent){document.addEventListener('pointerdown',e=>{if(e.isPrimary&&e.button===0)begin(e,e.pointerId,e.clientX,e.clientY)},true);document.addEventListener('pointermove',e=>move(e,e.pointerId,e.clientX,e.clientY),{capture:true,passive:false});document.addEventListener('pointerup',e=>end(e,e.pointerId,e.clientX,e.clientY),true);document.addEventListener('pointercancel',e=>{if(gesture?.id===e.pointerId)cancelGesture()},true)}else{document.addEventListener('touchstart',e=>{if(e.touches.length!==1){cancelGesture();return}const t=e.changedTouches[0];begin(e,t.identifier,t.clientX,t.clientY)},{capture:true,passive:false});document.addEventListener('touchmove',e=>{const t=e.changedTouches[0];if(t)move(e,t.identifier,t.clientX,t.clientY)},{capture:true,passive:false});document.addEventListener('touchend',e=>{const t=e.changedTouches[0];if(t)end(e,t.identifier,t.clientX,t.clientY)},true);document.addEventListener('touchcancel',cancelGesture,true)}
document.addEventListener('click',e=>{if(!mobile||!e.target.closest('#gridWrap td[data-r]'))return;e.stopPropagation();if(!editable()||performance.now()-lastTap<450)return;const td=e.target.closest('td[data-r]');if(scan){setSelection(+td.dataset.r,+td.dataset.c,false);selected=true;sync()}else handleTap(+td.dataset.r,+td.dataset.c)},true);
for(const type of ['dblclick','contextmenu'])document.addEventListener(type,e=>{if(mobile&&e.target.closest('#gridWrap td[data-r]')){e.preventDefault();e.stopPropagation()}},true);
$m('btnBluetooth').addEventListener('click',e=>{if(mobile&&(!navigator.bluetooth||!window.isSecureContext)){e.preventDefault();e.stopImmediatePropagation();showModal('Mở bằng Bluefy','<p>Mở địa chỉ HTTPS bằng Bluefy – Web BLE Browser và cấp quyền Bluetooth.</p>')}},true);
new MutationObserver(()=>{requestAnimationFrame(sync)}).observe($m('tabContent'),{childList:true});
if(mq.addEventListener)mq.addEventListener('change',setMobile);else mq.addListener(setMobile);
setMobile();setZoom();window.addEventListener('pagehide',()=>closeKeypad());window.addEventListener('orientationchange',()=>setTimeout(()=>{setMobile();sync()},250));setInterval(()=>{sync();followLive()},250);
})();

/* Mobile V3: mirror existing verified display values (including missing/stale values). */
(function(){
'use strict';
const host=document.querySelector('.metric-cards');
if(!host||document.getElementById('tlLiveEct'))return;
const specs=[['ectLive','tlLiveEct','ECT','tl-ect','Nhiet do may (ECT)'],['injLive','tlLiveInj','PHUN','tl-inj','Thoi gian phun sau bu - lenh ECU (ms)'],['ignLive','tlLiveIgn','LUA','tl-ign','Goc danh lua cuoi - lenh ECU (do)']];
for(const [source,id,label,theme,title] of specs){
 const src=document.getElementById(source);if(!src)continue;
 const card=document.createElement('div');card.className='metric-card tl-extra-metric '+theme;card.title=title;
 const name=document.createElement('span');name.className='metric-label';name.textContent=label==='LUA'?'L\u1eecA':label;
 const value=document.createElement('strong');value.id=id;value.className='metric-value';value.textContent='—';
 card.append(name,value);host.append(card);
 const sync=()=>{if(value.innerHTML!==src.innerHTML)value.innerHTML=src.innerHTML;};
 new MutationObserver(sync).observe(src,{childList:true,subtree:true,characterData:true});sync();
}
})();

/* PB4: read only the existing LIVE battery display; never substitute demo or stale data. */
(function(){
'use strict';
const source=document.getElementById('batLive'),out=document.getElementById('tlBatteryValue'),link=document.getElementById('btnConnect');
if(!source||!out||!link)return;
function syncBattery(){
 const fresh=link.classList.contains('is-connected')&&typeof lastLiveReceivedAt==='number'&&lastLiveReceivedAt>0&&Date.now()-lastLiveReceivedAt<=3000;
 const raw=(source.textContent||'').trim(),m=raw.match(/^(-?\d+(?:[.,]\d+)?)\s*V$/i);
 const next=fresh&&m?m[1]+' V':'—';
 if(out.textContent!==next)out.textContent=next;
}
new MutationObserver(syncBattery).observe(source,{childList:true,subtree:true,characterData:true});
new MutationObserver(syncBattery).observe(link,{attributes:true,attributeFilter:['class']});
syncBattery();setInterval(syncBattery,500);
})();

/* PB5: mobile settings keypad. No native keyboard, no mutation until explicit confirmation. */
(function(){
'use strict';
const root=document.documentElement,content=document.getElementById('tabContent');
if(!content||document.getElementById('tlFormKeypad'))return;
const selector='input[type="number"], #fillValue, [data-sensor-cal], input[type="text"][inputmode="decimal"], input[type="text"][inputmode="numeric"], input[data-tl-number]';
const saved=new WeakMap();let editing=null,draft='',replaceFirst=true;
const el=(tag,id,text,cls)=>{const n=document.createElement(tag);if(id)n.id=id;if(text)n.textContent=text;if(cls)n.className=cls;return n;};
const button=(id,text,action)=>{const b=el('button',id,text);b.type='button';b.addEventListener('click',action);return b;};
const panel=el('section','tlFormKeypad');panel.hidden=true;panel.setAttribute('aria-label','Bàn phím chỉnh thông số');
const head=el('div','','','tl-form-head'),title=el('span','tlFormLabel'),cancel=button('tlFormCancel','Hủy',()=>close());head.append(title,cancel);
const values=el('div','','','tl-form-values'),old=el('small','tlFormOld'),value=el('strong','tlFormValue'),unit=el('small','tlFormUnit'),steps=el('div','','','tl-form-step');
const down=button('tlFormDown','−',()=>bump(-1)),up=button('tlFormUp','+',()=>bump(1));steps.append(down,up);values.append(old,value,unit,steps);
const grid=el('div','','','tl-form-grid');
for(const k of ['1','2','3','⌫','4','5','6','C','7','8','9','±','0','.','Xác nhận']){const b=button(k==='Xác nhận'?'tlFormApply':'tlFormKey'+grid.children.length,k,()=>press(k));b.dataset.key=k;grid.append(b);}
const hint=el('div','tlFormHint');hint.setAttribute('role','status');hint.setAttribute('aria-live','polite');const actions=el('div','','','tl-pb6-actions');const stop=button('tlFormStop','DỪNG NGÕ RA',()=>{const b=document.getElementById('btnEngineStop');if(b&&!b.hidden&&!b.disabled){close();b.click();}});actions.append(stop,grid.querySelector('#tlFormApply'));panel.append(head,values,grid,hint,actions);document.body.append(panel);
function mobile(){return root.classList.contains('tl-mobile');}
function ecuField(i){return !!i&&(i.matches('[data-model],[data-sensor-cal],#revLimitRpm,#fillValue,#stepSize,#fanOnC,#fanOffC')||!!i.closest('#compSwitchBar'))}
function inputLocked(i){return ecuField(i)&&(linkConnecting||!!window.tlAutoTune333EditLocked?.()||i.matches('[data-sensor-cal],#fanOnC,#fanOffC')&&!benchUSB.connected)}
function current(){const e=editing,i=e?.input;return !!(e&&!inputLocked(i)&&mobile()&&i.isConnected&&i.getClientRects().length&&!i.disabled&&i.hasAttribute('data-tl-number')&&(!i.dataset.model||hasReadTab())&&!nvBulkOperation&&state.profile===e.profile&&state.active===e.tab&&benchUSB._epoch===e.epoch&&benchUSB.connected===e.connected&&i.value===e.before);}
function labelFor(i){const row=i.closest('.setting-row'),cell=i.closest('td'),tr=cell?.parentElement;return i.getAttribute('aria-label')||i.labels?.[0]?.textContent?.trim()||row?.querySelector('label')?.textContent?.trim()||i.closest('label')?.textContent?.trim()||(tr?((tr.cells[0]?.textContent||'').trim()+' · '+(i.closest('table')?.tHead?.rows[0]?.cells[cell.cellIndex]?.textContent||'').trim()):i.dataset.key)||i.title||i.id||'Giá trị';}
function close(){if(editing)editing.input.classList.remove('tl-number-active');editing=null;draft='';panel.hidden=true;root.classList.remove('tl-form-kp-open');}
function prepare(){
 const on=mobile();
 for(const i of document.querySelectorAll(selector)){
   if(on&&!saved.has(i)&&!i.readOnly){saved.set(i,{mode:i.getAttribute('inputmode')});i.readOnly=true;i.setAttribute('inputmode','none');i.setAttribute('data-tl-number','');}
   else if(!on&&saved.has(i)){const previous=saved.get(i);i.readOnly=false;if(previous.mode===null)i.removeAttribute('inputmode');else i.setAttribute('inputmode',previous.mode);i.removeAttribute('data-tl-number');saved.delete(i);}
 }
 if(editing&&!current())close();
}
function open(i){
 if(!mobile()||inputLocked(i)||!i.hasAttribute('data-tl-number')||i.disabled||!i.getClientRects().length||(i.dataset.model&&!hasReadTab())||nvBulkOperation)return;
 if(editing?.input===i){return;}window.dispatchEvent(new Event('tl-close-map-keypad'));close();i.blur();
 const lo=i.min!==''?Number(i.min):null,hi=i.max!==''?Number(i.max):null,step=Number(i.step);
 editing={input:i,before:i.value,profile:state.profile,tab:state.active,epoch:benchUSB._epoch,connected:benchUSB.connected,lo,hi,step:Number.isFinite(step)&&step>0?step:1,unit:i.closest('.input-pack')?.querySelector('.unit')?.textContent?.trim()||'',integer:i.id==='revLimitRpm'||i.dataset.model==='idle'&&['idleCold','idleHot'].includes(i.dataset.key)||i.dataset.model==='accel'&&i.dataset.key==='fromToPct'};
 draft=i.value;replaceFirst=true;title.textContent=labelFor(i);old.textContent='Đang: '+(i.value||'—');unit.textContent=editing.unit;
 down.textContent='−'+editing.step;up.textContent='+'+editing.step;down.setAttribute('aria-label','Giảm '+editing.step);up.setAttribute('aria-label','Tăng '+editing.step);
 i.classList.add('tl-number-active');panel.hidden=false;root.classList.add('tl-form-kp-open');paint();
 requestAnimationFrame(()=>{if(editing?.input===i)i.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'});});
}
function paint(error){if(!editing)return;value.textContent=draft||'—';const e=editing;hint.dataset.error=error?'1':'0';hint.textContent=error||(e.lo!==null||e.hi!==null?'Dải: '+(e.lo??'—')+' – '+(e.hi??'—')+' '+e.unit+' · ':'')+(e.input.id==='fillValue'?'Xác nhận điền số; bấm Áp dụng để chỉnh vùng.':e.input.matches('[data-sensor-cal]')?'Xác nhận để gọi hiệu chuẩn gốc.':'Chỉ đổi khi xác nhận.');grid.querySelector('[data-key="±"]').disabled=e.lo!==null&&e.lo>=0;grid.querySelector('[data-key="."]').disabled=!!e.integer;}
function bump(sign){if(!current()){close();return;}let n=Number(draft);if(!Number.isFinite(n)||draft.trim()==='')n=Number(editing.before)||0;n=Number((n+sign*editing.step).toFixed(6));if(editing.lo!==null)n=Math.max(editing.lo,n);if(editing.hi!==null)n=Math.min(editing.hi,n);draft=String(n);replaceFirst=false;paint();}
function press(k){
 if(!current()){close();return;}
 if(k==='Xác nhận'){
   if(!/^-?(?:\d+(?:\.\d*)?|\.\d+)$/.test(draft)){paint('Nhập số hợp lệ trước khi xác nhận.');return;}
   const e=editing,n=Number(draft);if(!Number.isFinite(n)||e.integer&&!Number.isInteger(n)){paint('Giá trị không hợp lệ.');return;}
   if((e.lo!==null&&n<e.lo)||(e.hi!==null&&n>e.hi)){paint('Giá trị ngoài dải cho phép.');return;}
   const i=e.input,changed=e.before===''||n!==Number(e.before);close();if(!changed&&!i.matches('[data-sensor-cal]'))return;
   i.value=String(n);if(i.value===''){i.value=e.before;toast('Giá trị không hợp lệ.');return;}
   if(changed){i.dispatchEvent(new Event('input',{bubbles:true}));i.dispatchEvent(new Event('change',{bubbles:true}));}if(i.matches('[data-sensor-cal]')&&i.isConnected)i.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true,cancelable:true}));return;
 }
 if(k==='C'){draft='';replaceFirst=false;}else if(k==='⌫'){draft=draft.slice(0,-1);replaceFirst=false;}else if(k==='±'){if(editing.lo!==null&&editing.lo>=0)return;draft=draft.startsWith('-')?draft.slice(1):'-'+draft;replaceFirst=false;}else if(k==='.'){if(editing.integer)return;if(replaceFirst)draft='';replaceFirst=false;if(!draft.includes('.'))draft+=draft===''||draft==='-'?'0.':'.';}else{if(replaceFirst){draft='';replaceFirst=false;}if(draft.length<14)draft+=k;}
 paint();
}
function target(e){const i=e.target.closest?.(selector);return i&&i.hasAttribute('data-tl-number')?i:null;}
document.addEventListener('pointerdown',e=>{const i=target(e);if(!mobile()||!i||i.disabled||!document.getElementById('appConfirmOverlay')?.hidden)return;e.preventDefault();e.stopPropagation();open(i);},true);
document.addEventListener('click',e=>{const i=target(e);if(!mobile()||!i)return;e.preventDefault();e.stopPropagation();open(i);},true);
document.addEventListener('keydown',e=>{if(!mobile())return;const i=target(e);if(i?.matches('[data-sensor-cal]')&&!e.isTrusted&&e.key==='Enter')return;if(i&&(e.key==='Enter'||e.key===' ')){e.preventDefault();e.stopImmediatePropagation();open(i);}else if(editing&&e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();close();}},true);
let queued=false;const schedule=()=>{if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;prepare();});};
new MutationObserver(records=>{if(editing&&!current()){close();}if(records.some(r=>r.type==='childList'&&Array.from(r.addedNodes).some(n=>n.nodeType===1&&(n.matches?.(selector)||n.querySelector?.(selector)))))schedule();}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden','disabled']});
let lastMobile=mobile();new MutationObserver(()=>{const on=mobile();if(on!==lastMobile){lastMobile=on;schedule();}}).observe(root,{attributes:true,attributeFilter:['class']});
window.addEventListener('tl-close-form-keypad',close);window.addEventListener('pagehide',close);setInterval(()=>{const b=document.getElementById('btnEngineStop');if(stop.hidden!==b.hidden)stop.hidden=b.hidden;if(stop.disabled!==b.disabled)stop.disabled=b.disabled;if(editing&&!current())close();},300);prepare();
})();

/* PB6: size overlays from the actually visible viewport; no native numeric keyboard. */
(function(){
 const root=document.documentElement;
 function viewport(){const v=window.visualViewport;root.style.setProperty('--tl-vh',(v?.height||innerHeight)+'px');root.style.setProperty('--tl-vw',(v?.width||innerWidth)+'px');root.style.setProperty('--tl-vx',(v?.offsetLeft||0)+'px');root.style.setProperty('--tl-vy',(v?.offsetTop||0)+'px');}
 window.addEventListener('resize',viewport);window.visualViewport?.addEventListener('resize',viewport);window.visualViewport?.addEventListener('scroll',viewport);viewport();
})();

/* PB8: layout controls only. No ECU commands, no calibration changes. */
(function(){
 'use strict';
 const doc=document.documentElement,afr=document.getElementById('at334workspace'),size=document.getElementById('at334size'),mode=document.getElementById('at334mode');
 if(!afr||!size||!mode||document.getElementById('tlAfrSizes'))return;
 const display=mode.parentElement;
 const button=(id,label,desc,fn)=>{const b=document.createElement('button');b.id=id;b.type='button';b.textContent=label;b.title=desc;b.setAttribute('aria-label',desc);b.setAttribute('aria-pressed','false');b.addEventListener('click',fn);return b;};
 const sizes=document.createElement('div');sizes.id='tlAfrSizes';sizes.className='tl-afr-mobile-only';sizes.setAttribute('role','group');sizes.setAttribute('aria-label','Cỡ ô AFR và xăng');
 const keys=['overview','fit','large','xl'];
 try{const remembered=sessionStorage.getItem('tl-pb9-ui:afr-size');if(keys.includes(remembered)){size.value=remembered;size.dispatchEvent(new Event('change',{bubbles:true}));}}catch{}
 const buttons=keys.map((key,i)=>{const b=button('tlAfrA'+(i+1),'A'+(i+1),'Cỡ ô AFR A'+(i+1),()=>{if(size.value!==key){size.value=key;size.dispatchEvent(new Event('change',{bubbles:true}));}sync();});sizes.append(b);return b;});
 const live=button('tlAfrLive','LIVE +','Hiện hoặc ẩn đồng hồ LIVE đầy đủ',()=>{const on=doc.classList.toggle('tl-afr-dashboard');live.textContent=on?'LIVE −':'LIVE +';live.setAttribute('aria-pressed',String(on));});
 const detail=button('tlAfrDetail','Chi tiết','Hiện hoặc thu gọn chú giải, chẩn đoán và chi tiết ô',()=>{const on=afr.classList.toggle('tl-afr-details');detail.textContent=on?'Thu gọn':'Chi tiết';detail.setAttribute('aria-pressed',String(on));});
 live.className=detail.className='tl-afr-mobile-only';display.insertBefore(sizes,mode);display.append(live,detail);
 function sync(){
  const active=!afr.hidden;doc.classList.toggle('tl-afr-active',active);
  const view=afr.querySelector('[data-atview][aria-pressed="true"]')?.dataset.atview||'target';
  afr.dataset.tlAfrView=view;afr.dataset.tlAfrSize=size.value;
  sizes.hidden=view!=='measured'&&view!=='split';
  buttons.forEach((b,i)=>{const v=String(keys[i]===size.value);if(b.getAttribute('aria-pressed')!==v)b.setAttribute('aria-pressed',v);});
 }
 // Only observe the source view selectors, not the 840 cells repainted by Auto Tune.
 const observer=new MutationObserver(sync);observer.observe(afr,{attributes:true,attributeFilter:['hidden']});
 for(const b of afr.querySelectorAll('[data-atview]'))observer.observe(b,{attributes:true,attributeFilter:['aria-pressed']});
 size.addEventListener('change',()=>{try{sessionStorage.setItem('tl-pb9-ui:afr-size',size.value)}catch{}sync();});
 const diag=document.getElementById('at338diag');if(diag){const warn=()=>diag.classList.toggle('tl-afr-warning',/không ghi thử|gần trần ADC/i.test(diag.textContent));new MutationObserver(warn).observe(diag,{childList:true,characterData:true,subtree:true});warn();}
 sync();
})();

/* PB9: UI-only context, status, scroll memory and read progress. */
(function(){
 'use strict';
 const doc=document.documentElement,$=id=>document.getElementById(id);
 const toolbar=document.querySelector('.map-toolbar'),afr=$('at334workspace');
 const prefs={get(k,f){try{return JSON.parse(sessionStorage.getItem('tl-pb9-ui:'+k)??'null')??f}catch{return f}},set(k,v){try{sessionStorage.setItem('tl-pb9-ui:'+k,JSON.stringify(v))}catch{}}};
 const context=document.createElement('div');context.id='tlPB9Context';context.setAttribute('role','status');toolbar.after(context);
 const manualControls='#gridTools button,#revLimitRpm,#btnSaveCurrent,#btnWrite,#btnSelectMap,#btnImport,#compSwitchBar button,[data-model],[data-sensor-cal],#fanApplyBtn,#fanAutoBtn,#fanOnBtn,#crankIgnApply';
 // Capture only ordinary calibration actions; do not block STOP, disconnect,
 // Auto Tune pause/cancel/save or the recovery read.
 document.addEventListener('click',e=>{
   const blocked=window.tlAutoTune333EditLocked?.();
   const hit=e.target.closest?.(manualControls);
   const reading=e.target.closest?.('#btnRead,#btnReadCurrent');
   if((blocked&&hit)||(reading&&window.tlAutoTune333ActiveLock?.())){
     e.preventDefault();e.stopImmediatePropagation();pb9ManualEditBlocked();
   }
 },true);
 document.addEventListener('keydown',e=>{
   if(!window.tlAutoTune333EditLocked?.()||!e.target.closest?.('#gridWrap'))return;
   if(e.key==='Escape'||((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='c'))return;
   if(['Tab','ArrowLeft','ArrowRight'].includes(e.key))return;
   e.preventDefault();e.stopImmediatePropagation();
 },true);
 let lastConnected=benchUSB.connected, lost=false, lastCtx='';
 function contextSync(){
   const connected=benchUSB.connected;
   if(lastConnected&&!connected){lost=true;window.dispatchEvent(new Event('tl-close-map-keypad'));window.dispatchEvent(new Event('tl-close-form-keypad'));}
   if(connected)lost=false;
   lastConnected=connected;
   const locked=!!window.tlAutoTune333EditLocked?.(),active=!!window.tlAutoTune333ActiveLock?.();
   const stale=connected&&(!lastLiveReceivedAt||Date.now()-lastLiveReceivedAt>3000);
   doc.classList.toggle('tl-pb9-locked',locked);
   let scope=connected&&sharedMode()?(privateTabs.has(state.active)?'RIÊNG SỐ '+(state.profile+1):'DÙNG CHUNG 1–4'):'SỐ '+(state.profile+1);
   if(connected&&sharedMode()&&privateTabs.has(state.active))scope+=' · RPM riêng';
   let text=scope+' · '+(locked?(active?'AUTO TUNE / FRAM: KHÓA CHỈNH TAY':'CẦN ĐỌC 2 MAP ĐỂ XÁC MINH'):linkConnecting?'Đang kết nối':connected?(stale?(window.tlAutoTune333Priority?.()?'Ưu tiên AFR':'LIVE chưa mới'):'Đã kết nối'):lost?'MẤT KẾT NỐI · đọc lại ECU':'Chưa kết nối');
   if(text!==lastCtx){lastCtx=text;context.textContent=text;context.dataset.warning=String(locked||lost||stale);}
   const s=$('framLiveStatus');if(s&&s.parentElement.title!==s.textContent)s.parentElement.title=s.textContent;
 }
 const fram=$('framLiveStatus')?.parentElement;
 if(fram){const b=document.createElement('button');b.id='tlFramDetails';b.type='button';b.textContent='ⓘ';b.title='Xem đầy đủ trạng thái RAM / FRAM';b.setAttribute('aria-label',b.title);b.addEventListener('click',()=>showModal('RAM / FRAM', '<p>'+safeText($('framLiveStatus').textContent)+'</p>'));fram.append(b);}
 // Remember a page and scroll position only (not map contents, ECU identity or
 // active ECU bank). On reload never send SELECT or restore any map values.
 let currentWrap=null,currentScrollKey='',restoring=false;
 const scrollKey=()=>state.profile+':'+state.active;
 function saveScroll(){if(!currentWrap||restoring||!currentWrap.isConnected)return;prefs.set('scroll:'+currentScrollKey,[currentWrap.scrollLeft,currentWrap.scrollTop]);}
 function bindScroll(){
   const w=$('gridWrap'),key=scrollKey();if(!w||!w.getClientRects().length)return;
   if(w===currentWrap&&key===currentScrollKey)return;
   currentWrap=w;currentScrollKey=key;
   w.addEventListener('scroll',()=>{if(w===currentWrap)saveScroll()},{passive:true});
   const pos=prefs.get('scroll:'+key,null);
   if(Array.isArray(pos)&&pos.length===2&&pos.every(n=>Number.isFinite(n)&&n>=0)){
     restoring=true;requestAnimationFrame(()=>{if(w===currentWrap&&w.isConnected){w.scrollLeft=pos[0];w.scrollTop=pos[1];}restoring=false;});
   }
 }
 let priorPage=state.active;
 const refresh=()=>{contextSync();if(state.active!==priorPage){priorPage=state.active;prefs.set('page',state.active);}bindScroll();};
 const remembered=prefs.get('page',null);
 if(typeof remembered==='string'&&remembered!==state.active&&TABS.some(t=>t.id===remembered&&t.id!=='ignTime')){
   $('tabRail')?.querySelector('[data-id="'+remembered+'"]')?.click();
 }
 new MutationObserver(()=>requestAnimationFrame(refresh)).observe($('tabContent'),{childList:true});
 const m=$('at334workspace');if(m){for(const b of m.querySelectorAll('[data-atview]'))new MutationObserver(()=>requestAnimationFrame(refresh)).observe(b,{attributes:true,attributeFilter:['aria-pressed']});}
 window.addEventListener('pagehide',saveScroll);setInterval(refresh,500);refresh();
 // Verification throughput, not Bluetooth byte rate. No ETA for writes or
 // final checks. Reset when the reported stage/total or operation changes.
 const strip=$('mapTransferStrip'),status=$('mapTransferStatus');
 const estimate=document.createElement('div');estimate.id='tlTransferEstimate';estimate.hidden=true;
 $('mapTransferBar').parentElement.after(estimate);
 let stage=null;
 function updateEstimate(){
   if(strip.hidden||strip.dataset.status!=='progress'||lastMapTransfer.mode!=='ĐỌC'){stage=null;estimate.hidden=true;return;}
   const msg=status.textContent,match=msg.match(/(\d+)\/(\d+) ô/i);
   if(!match){estimate.hidden=true;stage=null;return;}
   const done=+match[1],total=+match[2];if(total<=0||done<0||done>total){estimate.hidden=true;stage=null;return;}
   const key=lastMapTransfer.startedAt+':'+total,now=performance.now();
   if(!stage||stage.key!==key||done<stage.last){stage={key,base:done,at:now,last:done};}
   stage.last=done;
   const dt=(now-stage.at)/1000,rate=dt>=1.2?(done-stage.base)/dt:0;
   let label=Math.floor(done/total*100)+'% · '+done.toLocaleString('vi-VN')+'/'+total.toLocaleString('vi-VN')+' ô';
   if(rate>0&&done<total)label+=' · ~'+Math.round(rate)+' ô xác minh/s · ~'+Math.ceil((total-done)/rate)+' giây cho bước đọc';
   else if(done===total)label+=' · chờ kiểm tra cuối';
   estimate.textContent=label;estimate.hidden=false;
 }
 new MutationObserver(updateEstimate).observe(status,{childList:true,characterData:true,subtree:true});
 new MutationObserver(updateEstimate).observe(strip,{attributes:true,attributeFilter:['hidden','data-status']});
 updateEstimate();
 // AFR follow: same verified visible cell, no write, off by default.
 if(afr){
   const btn=document.createElement('button');btn.id='tlAfrFollow';btn.type='button';btn.className='tl-afr-mobile-only';btn.textContent='◎ Theo ô';btn.title='Tự cuộn theo ô AFR LIVE';btn.setAttribute('aria-pressed','false');afr.querySelector('.at-display').append(btn);
   let on=false,pauseUntil=0;
   btn.addEventListener('click',()=>{on=!on;btn.setAttribute('aria-pressed',String(on));btn.textContent=on?'◎ Theo ô ON':'◎ Theo ô';pauseUntil=0;});
   const hold=()=>{pauseUntil=performance.now()+5000;};
   for(const id of ['at334measured','at334fuel']){const w=$(id);for(const type of ['pointerdown','touchstart','wheel'])w.addEventListener(type,hold,{passive:true});}
   setInterval(()=>{
     const view=afr.dataset.tlAfrView,visible=!afr.hidden&&(view==='measured'||view==='split');
     if(btn.hidden===visible)btn.hidden=!visible;
     if(!on||!visible||!benchUSB.connected||performance.now()<pauseUntil||document.hidden||doc.classList.contains('tl-map-kp-open')||doc.classList.contains('tl-form-kp-open'))return;
     const w=$('at334measured'),cell=w.querySelector('td[data-active="true"]');if(!cell||!w.clientHeight)return;
     const a=cell.getBoundingClientRect(),b=w.getBoundingClientRect(),axis=w.querySelector('thead th')?.offsetWidth||0,header=w.querySelector('thead')?.offsetHeight||0;
     if(a.left<b.left+axis||a.right>b.right-2)w.scrollLeft+=a.left+a.width/2-(b.left+axis+(w.clientWidth-axis)/2);
     if(a.top<b.top+header||a.bottom>b.bottom-2)w.scrollTop+=a.top+a.height/2-(b.top+header+(w.clientHeight-header)/2);
   },400);
 }
})();
