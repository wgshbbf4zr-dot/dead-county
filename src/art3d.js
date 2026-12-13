// Original worn, muted survival art. Stable world-space detail; no external textures.
const V=require('./visual');
const palette={grass:['#45513b','#4a553f','#515941'],field:['#796e50','#6e6347','#84765a'],road:['#555654','#4f514f','#595a56'],path:['#94866e','#82765f','#8a806b'],floor:['#9b8b73','#8e7d65','#a0927d'],wall:['#8e8272','#887d6e','#958777'],door:['#9b896d','#8f7c60','#a09378'],window:['#8e8272','#887d6e','#958777'],stairs:['#89775e','#95846e','#7c6d57'],tree:['#3f5038','#46543e','#4c5840'],roof:['#676763','#74736b','#696c67']};
function hash(x,y,n=0){let a=Math.imul(x,73856093)^Math.imul(y,19349663)^Math.imul(n+1,83492791);a=Math.imul(a^(a>>>16),0x45d9f3b);return (a^(a>>>16))>>>0;}
function unit(x,y,n){return hash(x,y,n)/4294967295;}
function details(t){const u=unit(t.x,t.y,11),v=unit(t.x,t.y,12),r=hash(t.x,t.y,13);return {u,v,r,wear:r%4===0,clutter:r%23===0};}
const clamp=v=>Math.max(0,Math.min(1,v));
const BRIGHTNESS=[0.85,1,1.25,1.5];
function brightness(v){return BRIGHTNESS.includes(v)?v:1;}
function atmosphere(tick,kind='Clear',inside=false,setting=1){const d=V.daylight(tick),cloud=({Cloudy:.94,Rain:.87,Storm:.80,Fog:.90,Snow:.94}[kind]||1),b=Math.max(.56,1-d.darkness*.78)*cloud,heat=inside?.045:d.warmth,gain=brightness(setting);const light=[b+heat,b+(inside?.025:0),b+(inside?-.015:.025)].map(v=>clamp(Math.max(.50,v)*gain));return {light,fog:[.25,.28,.26].map(v=>Math.max(.15,v*b*gain)),fogNear:kind==='Fog'?10:kind==='Storm'?14:kind==='Rain'?18:26,fogFar:kind==='Fog'?29:kind==='Storm'?38:kind==='Rain'?44:58,wet:['Rain','Storm'].includes(kind)?1:0,ambient:.14,gain};}
function shadow(out,tri,x,y,z,rx,rz){const n=12,col='#323831';for(let i=0;i<n;i++){const a=i*2*Math.PI/n,b=(i+1)*2*Math.PI/n;tri(out,[x,y,z],[x+Math.cos(a)*rx,y,z+Math.sin(a)*rz],[x+Math.cos(b)*rx,y,z+Math.sin(b)*rz],col);}}
function decorate(out,t,x,y,z,{tri,ground,box,cone}){const d=details(t),a=x+(d.u-.5)*.64,b=z+(d.v-.5)*.64;
if(t.kind==='road'||t.kind==='path'){if(d.wear){const c=t.kind==='road'?'#3e413f':'#736b58';tri(out,[a-.18,y+.012,b-.13],[a+.16,y+.012,b+.08],[a+.11,y+.012,b+.13],c);if(d.r%3===0)tri(out,[a+.09,y+.012,b+.08],[a+.25,y+.012,b-.17],[a+.14,y+.012,b+.12],c);}if(d.clutter)ground(out,a,y+.014,b,'#9b917b',.075);}
else if(t.kind==='floor'){const c=t.type==='hospital'||t.type==='clinic'?'#777c72':'#71624f';for(let i=-1;i<=1;i++)groundLine(out,tri,x+i*.24,y+.012,z,c,.008,.94);if(d.wear)ground(out,a,y+.014,b,'#83725f',.16);if(!t.furniture&&d.clutter)ground(out,a,y+.016,b,'#b3a68e',.085);}
else if(t.kind==='grass'||t.kind==='field'){if(d.r%3===0){for(let i=0;i<3;i++){const xx=a+i*.06;tri(out,[xx-.028,y+.009,b],[xx+.04,y+.009,b],[xx+.03,y+.12+(i%2)*.05,b+.035],i%2?'#697353':'#59674a');}}if(d.clutter)ground(out,a,y+.01,b,'#797563',.12);}
}
function groundLine(out,tri,x,y,z,c,w,d){const a=[x-w/2,y,z-d/2],b=[x+w/2,y,z-d/2],e=[x+w/2,y,z+d/2],f=[x-w/2,y,z+d/2];tri(out,a,b,e,c);tri(out,a,e,f,c);}
module.exports={palette,hash,unit,details,atmosphere,shadow,decorate,BRIGHTNESS,brightness};

// Nearest active campfire contributes localized warm fill; no shadow-map cost.
function fireLight(s,ox,oy){const p=s.player;let best=null,distance=9;for(const [k,f] of Object.entries(s.life?.fires||{})){if(f.until<=s.tick)continue;const [x,y,z]=k.split(',').map(Number),d=Math.hypot(x-p.x,y-p.y);if(z===p.z&&d<distance){distance=d;best=[x-ox,y-oy,.30];}}return best||[0,0,0];}
module.exports={...module.exports,fireLight};
