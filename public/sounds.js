/* Original, browser-local synthetic sound effects. No audio samples or music. */
(function(root){
'use strict';
const pads=[
 {id:'rain',name:'Soft rain',description:'Fine drops on a rainy window',loop:true,volume:33,seconds:12},
 {id:'stream',name:'Quiet creek',description:'A gentle trickle of water',loop:true,volume:27,seconds:12},
 {id:'wind',name:'Night breeze',description:'Slow, airy movement',loop:true,volume:22,seconds:12},
 {id:'fan',name:'Warm room tone',description:'Soft, steady low noise',loop:true,volume:18,seconds:12},
 {id:'tap',name:'Wood taps',description:'Four gentle hollow taps',loop:false,volume:35,seconds:2.4},
 {id:'page',name:'Page turn',description:'Soft paper turning',loop:false,volume:30,seconds:1.7},
 {id:'brush',name:'Soft brush',description:'Two long, soft strokes',loop:false,volume:30,seconds:3.2},
 {id:'cloth',name:'Fabric rustle',description:'A gentle cloth texture',loop:false,volume:30,seconds:2.4},
 {id:'ocean',name:'Ocean waves',description:'Gentle swells rolling onto shore',loop:true,volume:28,seconds:16},
 {id:'fire',name:'Fireplace',description:'Soft crackle with a warm background',loop:true,volume:23,seconds:15},
 {id:'waterfall',name:'Waterfall',description:'A continuous soft water cascade',loop:true,volume:22,seconds:12},
 {id:'brown',name:'Brown noise',description:'A deep, smooth low-frequency bed',loop:true,volume:18,seconds:12},
 {id:'keys',name:'Keyboard taps',description:'A small run of gentle key presses',loop:false,volume:30,seconds:3.1},
 {id:'glass',name:'Glass taps',description:'Three delicate glass taps',loop:false,volume:24,seconds:2.5},
 {id:'pencil',name:'Pencil scratch',description:'Slow writing on textured paper',loop:false,volume:26,seconds:3.1},
 {id:'crinkle',name:'Paper crinkle',description:'A handful of soft paper crackles',loop:false,volume:26,seconds:2.8}
];
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
function random(seed){let x=seed|0;return ()=>{x^=x<<13;x^=x>>>17;x^=x<<5;return (x>>>0)/4294967296};}
function render(id,rate=44100){
 const def=pads.find(x=>x.id===id);if(!def)throw Error('Unknown sound');
 const len=Math.ceil(rate*def.seconds),data=new Float32Array(len);
 const rnd=random(9143+pads.indexOf(def)*429), phase=rnd()*6.283;
 let low=0,fast=0,slow=0,drop=0,drop2=0,dp=0,brown=0,fire=0;
 const taps=[.18,.62,1.23,1.92], strokes=[.18,1.72], keyTimes=[.12,.27,.39,.62,.76,1.18,1.33,1.49,1.78,2.19,2.35,2.62], glassTimes=[.15,.81,1.65];
 for(let i=0;i<len;i++){
  const t=i/rate, w=rnd()*2-1;
  low+=.026*(w-low);fast+=.31*(w-fast);slow+=.003*(w-slow);
  const band=fast-low,soft=low-slow;
  const sw=(a,b)=>t>=a&&t<b?Math.sin(Math.PI*(t-a)/(b-a))**1.6:0;
  let s=0;
  switch(id){
   case 'rain':
     if(rnd()<.0018){drop=.14*rnd();dp=0} drop*=.977;dp++;
     s=.38*band+.28*soft+drop*Math.sin(dp*.43);break;
   case 'stream':
     if(rnd()<.0011){drop2=.22*rnd();dp=0} drop2*=.992;dp++;
     s=(.22*band+.38*soft)*(1+.20*Math.sin(2*Math.PI*.43*t+phase))+
       drop2*Math.sin(dp*(.16+.018*Math.sin(t*4)));break;
   case 'wind':s=(soft*.64+slow*.33)*(.60+.37*Math.sin(2*Math.PI*t/6+phase));break;
   case 'fan':s=slow*1.03+soft*.26+band*.028;break;
   case 'tap':
     for(const a of taps){const d=t-a;if(d>=0&&d<.29)s+=(.17*Math.sin(2*Math.PI*270*d)*Math.exp(-d*35)+.08*Math.sin(2*Math.PI*530*d)*Math.exp(-d*52)+.12*band*Math.exp(-d*120))*(1-Math.exp(-d*420));}
     break;
   case 'page':s=(.27*band+.15*soft)*(sw(.11,1.36)*(.65+.35*Math.sin(t*36)**2)+.33*sw(.66,.87));break;
   case 'brush':s=(.21*band+.43*soft)*(sw(strokes[0],1.30)+sw(strokes[1],3.02));break;
   case 'cloth':s=(.21*band+.48*soft)*(sw(.12,.83)+.62*sw(.96,1.49)+.73*sw(1.58,2.29))*(.8+.2*Math.sin(t*51)**2);break;
   case 'ocean':{
    const swell=(.38+.55*((1+Math.sin(2*Math.PI*t/8-1.2))/2)**2);
    const foam=.78+.22*Math.sin(2*Math.PI*t/4+.3);
    s=swell*(.52*soft+.30*band*foam+.48*slow);break;
   }
   case 'fire':
    if(rnd()<.0016)fire=.19*rnd();fire*=.961;
    s=.16*soft+.34*slow+fire*(w*.42+band*.55);break;
   case 'waterfall':
    s=(.39*band+.58*soft+.26*slow)*(.91+.09*Math.sin(2*Math.PI*.67*t));break;
   case 'brown':
    brown=clamp((brown+.022*w)*.9992,-1,1);s=.31*brown+.16*slow;break;
   case 'keys':
    for(const a of keyTimes){const d=t-a;if(d>=0&&d<.12)s+=(.15*band*Math.exp(-d*90)+.13*Math.sin(2*Math.PI*(175+Math.round(a*11)*3)*d)*Math.exp(-d*67))*(1-Math.exp(-d*400));}break;
   case 'glass':
    for(const a of glassTimes){const d=t-a;if(d>=0&&d<.70)s+=(.10*Math.sin(2*Math.PI*690*d)*Math.exp(-d*13)+.047*Math.sin(2*Math.PI*1024*d)*Math.exp(-d*20)+.028*band*Math.exp(-d*75))*(1-Math.exp(-d*350));}break;
   case 'pencil':
    s=(.25*band+.30*soft)*(sw(.09,.83)+.75*sw(.99,1.79)+sw(1.95,2.94))*(.55+.45*Math.sin(t*47+.6*Math.sin(t*12))**2);break;
   case 'crinkle':
    if(rnd()<.009)fire=.12*rnd();fire*=.91;
    s=(.24*band+.17*soft+fire*w)*(sw(.1,.87)+.65*sw(.93,1.49)+sw(1.65,2.65));break;

  }
  // Tiny taper gives exactly zero endpoints and guards against hard onsets.
  const fade=Math.min(1,t/.055,(def.seconds-t)/.055);data[i]=clamp(s*fade,-.7,.7);
 }
 return data;
}
const presets={rain:{rain:32,fan:12},stream:{stream:28,wind:12},wind:{wind:28,fan:8},ocean:{ocean:30,wind:10},fire:{fire:28,brown:12},clear:{}};
const api={pads,render,presets,clamp};if(typeof module!=='undefined')module.exports=api;else root.ASMRSounds=api;
})(typeof globalThis!=='undefined'?globalThis:this);
