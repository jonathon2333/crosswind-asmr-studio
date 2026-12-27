'use strict';
(() => {
 const {pads,render,presets,clamp}=window.ASMRSounds;
 const $=id=>document.getElementById(id), active=new Map(),fading=new Set(),controls=new Map(),buffers=new Map();
 let context,master,limiter,analyser,levels,muted=false,busy=0,masterValue=25;
 const hotkeys=['1','2','3','4','5','6','7','8','9','0','q','w','e','r','t','y'];
 const key='crosswind-asmr-prefs-v1';let preferences={master:25,pads:{}};
 try{const p=JSON.parse(localStorage.getItem(key));if(p&&Number.isFinite(p.master)&&p.pads&&typeof p.pads==='object')preferences=p}catch{}
 masterValue=clamp(preferences.master,0,100);$('master-volume').value=masterValue;$('master-number').value=masterValue+'%';
 function save(){try{localStorage.setItem(key,JSON.stringify({master:masterValue,pads:Object.fromEntries(pads.map(p=>[p.id,controls.get(p.id).level]))}))}catch{}}
 function status(text){$('state').textContent=text}
 function refresh(){status(muted?'Muted · '+active.size+' active':active.size?active.size+' sound'+(active.size===1?'':'s')+' playing':'Ready · silent');
 for(const p of pads){const c=controls.get(p.id),on=active.has(p.id);c.card.classList.toggle('active',on);c.trigger.textContent=p.loop?(on?'Stop loop':'Play loop'):(on?'Stop sound':'Play sound');c.trigger.setAttribute('aria-pressed',String(on))}
 $('mute').textContent=muted?'Unmute output':'Mute output';$('mute').setAttribute('aria-pressed',String(muted));}
 async function enable(){if(!context){
  const AC=window.AudioContext||window.webkitAudioContext;if(!AC)throw Error('Web Audio is unavailable');
  context=new AC();master=context.createGain();master.gain.value=muted?0:masterValue/100*.75;
  limiter=context.createDynamicsCompressor();limiter.threshold.value=-18;limiter.knee.value=12;limiter.ratio.value=8;limiter.attack.value=.004;limiter.release.value=.12;
  analyser=context.createAnalyser();analyser.fftSize=512;levels=new Float32Array(analyser.fftSize);
  master.connect(limiter).connect(analyser).connect(context.destination);
 }
 if(context.state!=='running')await context.resume();if(context.state!=='running')throw Error('Audio was blocked; click again.');
 }
 function adjusted(){if(master&&context)master.gain.setTargetAtTime(muted?0:masterValue/100*.75,context.currentTime,.02)}
 function stop(id,immediate=false){const track=active.get(id);if(!track)return;active.delete(id);fading.add(track);const now=context.currentTime;
  try{if(immediate){track.gain.gain.cancelScheduledValues(now);track.gain.gain.setValueAtTime(0,now);track.source.stop(now)}else{track.gain.gain.cancelScheduledValues(now);track.gain.gain.setTargetAtTime(0,now,.055);track.source.stop(now+.26)}}catch{}refresh();}
 function stopAll(immediate=true){busy++;for(const id of [...active.keys()])stop(id,immediate);if(immediate&&context){const now=context.currentTime;for(const track of fading){try{track.gain.gain.cancelScheduledValues(now);track.gain.gain.setValueAtTime(0,now);track.source.stop(now)}catch{}}fading.clear()}refresh();}
 async function start(p){const generation=busy;try{await enable();if(generation!==busy||active.has(p.id))return;
  if(!buffers.has(p.id)){const samples=render(p.id,context.sampleRate),buffer=context.createBuffer(1,samples.length,context.sampleRate);buffer.copyToChannel(samples,0);buffers.set(p.id,buffer)}
  const source=context.createBufferSource(),gain=context.createGain();source.buffer=buffers.get(p.id);source.loop=p.loop;gain.gain.value=0;
  source.connect(gain).connect(master);const track={source,gain};active.set(p.id,track);
  source.onended=()=>{fading.delete(track);if(active.get(p.id)===track){active.delete(p.id);refresh()}try{source.disconnect();gain.disconnect()}catch{}};
  const now=context.currentTime;source.start(now);gain.gain.setTargetAtTime(controls.get(p.id).level/100*.54,now,.035);refresh();
 }catch(e){status('Audio unavailable · click again');console.warn(e.message)}}
 function toggle(p){if(active.has(p.id))stop(p.id);else start(p)}
 function setLevel(p,v,persist=true){const c=controls.get(p.id);c.level=clamp(Number(v),0,100);c.range.value=c.level;c.out.value=c.level+'%';const a=active.get(p.id);if(a)a.gain.gain.setTargetAtTime(c.level/100*.54,context.currentTime,.025);if(persist)save()}
 for(const [i,p] of pads.entries()){
  const card=document.createElement('article');card.className='pad';card.dataset.pad=p.id;
  const name=document.createElement('div');name.className='name';name.textContent=p.name;
  const kbd=document.createElement('kbd');kbd.textContent=hotkeys[i].toUpperCase();name.append(kbd);
  const wave=document.createElement('div');wave.className='wave';wave.setAttribute('aria-hidden','true');for(let n=0;n<21;n++){const bar=document.createElement('i');bar.style.setProperty('--h',4+Math.round(22*Math.abs(Math.sin((n+1)*(i+2)*.45)))+'px');bar.style.setProperty('--delay',(n%7)*-.13+'s');wave.append(bar)}
  const desc=document.createElement('p');desc.className='description';desc.textContent=p.description;
  const trigger=document.createElement('button');trigger.className='trigger';trigger.type='button';trigger.setAttribute('aria-label',(p.loop?'Toggle ':'Play or stop ')+p.name);trigger.addEventListener('click',()=>toggle(p));
  const label=document.createElement('label');label.className='pad-level';label.htmlFor='level-'+p.id;label.textContent='Level';
  const out=document.createElement('output');out.htmlFor='level-'+p.id;label.append(out);
  const range=document.createElement('input');range.type='range';range.id='level-'+p.id;range.min='0';range.max='100';range.setAttribute('aria-label',p.name+' volume');
  const v=preferences.pads[p.id];const level=Number.isFinite(v)?clamp(v,0,100):p.volume;controls.set(p.id,{card,trigger,out,range,level});setLevel(p,level,false);range.addEventListener('input',()=>setLevel(p,range.value));
  card.append(name,wave,desc,trigger,label,range);$(p.loop?'loops':'shots').append(card);
 }
 $('master-volume').addEventListener('input',()=>{masterValue=Number($('master-volume').value);$('master-number').value=masterValue+'%';adjusted();save()});
 $('mute').addEventListener('click',()=>{muted=!muted;adjusted();refresh()});
 $('stop-all').addEventListener('click',()=>stopAll(true));
 document.querySelectorAll('[data-preset]').forEach(b=>b.addEventListener('click',async()=>{
  busy++;for(const p of pads.filter(p=>p.loop))stop(p.id,true);const chosen=presets[b.dataset.preset];for(const p of pads.filter(p=>p.loop&&Object.hasOwn(chosen,p.id))){setLevel(p,chosen[p.id],false);start(p)}save()
 }));
 window.addEventListener('keydown',e=>{if(e.key==='Escape'){stopAll(true);return}
  if(e.repeat||e.ctrlKey||e.altKey||e.metaKey||e.target.matches?.('input,textarea,select,[contenteditable]'))return;
  const i=hotkeys.indexOf(e.key.toLowerCase());if(i>=0&&pads[i]){e.preventDefault();toggle(pads[i])}
 });
 window.addEventListener('pagehide',()=>{stopAll(true);try{context?.close()}catch{}});
 // Pause all sounds if the page is unloaded; switching tabs for streaming intentionally does not stop sound.
 setInterval(()=>{let percent=0,db=-Infinity;if(analyser&&active.size&&!muted){analyser.getFloatTimeDomainData(levels);let peak=0;for(const s of levels)peak=Math.max(peak,Math.abs(s));if(peak>1e-7){db=20*Math.log10(peak);percent=clamp((db+65)/65*100,0,100)}}
 $('meter-fill').style.width=percent.toFixed(1)+'%';$('meter-label').textContent=Number.isFinite(db)?'Peak '+db.toFixed(1)+' dBFS':'Output meter · silent'
 },110);
 refresh();
})();
