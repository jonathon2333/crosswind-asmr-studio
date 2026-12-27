'use strict';
const assert=require('node:assert/strict'), {test}=require('node:test'), fs=require('fs');
const {pads,render,presets}=require('../public/sounds.js');
test('sixteen named, unique sound pads; eight loops and eight textures',()=>{
 assert.equal(pads.length,16);assert.equal(new Set(pads.map(p=>p.id)).size,16);assert.equal(pads.filter(p=>p.loop).length,8);assert.equal(pads.filter(p=>!p.loop).length,8);
});
for(const p of pads)test(p.name+' synthesis bounded, audible, zero-ended and deterministic',()=>{
 const rate=16000,x=render(p.id,rate),y=render(p.id,rate);assert.equal(x.length,Math.ceil(p.seconds*rate));assert.deepEqual(x,y);assert.equal(Math.abs(x[0]),0);assert.ok(Math.abs(x[x.length-1])<.002);
 let peak=0,ss=0;for(const n of x){assert.ok(Number.isFinite(n));peak=Math.max(peak,Math.abs(n));ss+=n*n}
 assert.ok(peak>.01&&peak<=.7,peak);assert.ok(Math.sqrt(ss/x.length)>.002);console.log(p.id,{peak:peak.toFixed(4),rms:Math.sqrt(ss/x.length).toFixed(4)});
});
test('presets reference only existing loops with safe volumes',()=>{for(const p of Object.values(presets))for(const [id,v] of Object.entries(p)){assert.ok(pads.find(x=>x.id===id&&x.loop));assert.ok(v>0&&v<=40)}});
test('standalone HTML references all runtime assets and no private destinations',()=>{const html=fs.readFileSync('public/index.html','utf8');assert.match(html,/noindex,nofollow/);assert.match(html,/FREE SOUNDBOARD/);assert.doesNotMatch(html,/<audio|<video|chatgpt\.site|http-equiv="refresh"|PRIVATE STUDIO/);for(const f of ['base.css','asmr.css','panel.js','sounds.js']){assert.ok(html.includes(f));assert.ok(fs.existsSync('public/'+f))}});
test('invalid sound fails closed',()=>assert.throws(()=>render('unknown')));
