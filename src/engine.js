const V=require('./visual');
const SIZE=20;
const clamp=(v)=>Math.max(0,Math.min(100,v));
const dist=(a,b)=>Math.abs(a.x-b.x)+Math.abs(a.y-b.y);
const key=(x,y)=>`${x},${y}`;
const walls=new Set(), floors=new Set(), trees=new Set(), exits=new Set(), doors=new Set();
const houses=[{x:2,y:2,w:5,h:5,door:4},{x:12,y:2,w:6,h:5,door:14},{x:3,y:12,w:6,h:5,door:6},{x:13,y:12,w:5,h:5,door:15}];
for(const h of houses)for(let y=h.y;y<h.y+h.h;y++)for(let x=h.x;x<h.x+h.w;x++){
 floors.add(key(x,y));if((x===h.x||x===h.x+h.w-1||y===h.y||y===h.y+h.h-1)&&!(y===h.y+h.h-1&&x===h.door))walls.add(key(x,y));
}
for(const h of houses){const y=h.y+h.h;doors.add(key(h.door,y-1));for(const [x,yy] of [[h.door,y],[h.door,y+1],[h.door-1,y],[h.door+1,y]])if(x>=0&&yy>=0&&x<SIZE&&yy<SIZE)exits.add(key(x,yy));}
for(let y=0;y<SIZE;y++)for(let x=0;x<SIZE;x++)if(!exits.has(key(x,y))&&!floors.has(key(x,y))&&!(x>=9&&x<=11)&&!(y>=8&&y<=10)&&((x*13+y*17)%19===0))trees.add(key(x,y));
const passable=(x,y)=>x>=0&&y>=0&&x<SIZE&&y<SIZE&&!walls.has(key(x,y))&&!trees.has(key(x,y));
const supplies=[{x:4,y:3,items:{food:3,water:2}},{x:14,y:4,items:{bandage:2,water:2}},{x:6,y:13,items:{food:3,bandage:1}},{x:15,y:14,items:{food:2,water:3,bandage:2}}];
const dirs=[[1,0],[-1,0],[0,1],[0,-1]];
function fresh(){return {version:1,player:{x:4,y:5,hp:100,food:90,water:90,energy:100,dir:'se'},bag:{food:1,water:1,bandage:1},zombies:[[10,3],[8,8],[14,9],[10,15],[17,10],[2,9],[18,18]].map(([x,y],id)=>({id,x,y,hp:2})),looted:[],tick:0,kills:0,log:'Find supplies. Keep moving.',cooldown:0,dead:false};}
// A single reverse BFS serves every pursuing zombie. Static terrain is immutable.
const neighbors=Array.from({length:SIZE*SIZE},(_,i)=>{const x=i%SIZE,y=Math.floor(i/SIZE);return dirs.map(([dx,dy])=>[x+dx,y+dy]).filter(([a,b])=>passable(a,b)).map(([a,b])=>b*SIZE+a);});
const fieldCache=new Map(),FIELD_LIMIT=16;
function distanceField(p){const target=p.y*SIZE+p.x;if(fieldCache.has(target)){const cached=fieldCache.get(target);fieldCache.delete(target);fieldCache.set(target,cached);return cached;}const d=new Int16Array(SIZE*SIZE);d.fill(-1);const q=new Int16Array(SIZE*SIZE);let start=0,end=0;d[target]=0;q[end++]=target;while(start<end){const i=q[start++];for(const n of neighbors[i])if(d[n]<0){d[n]=d[i]+1;q[end++]=n;}}fieldCache.set(target,d);if(fieldCache.size>FIELD_LIMIT)fieldCache.delete(fieldCache.keys().next().value);return d;}
function pathStep(z,p,occupied=null){const d=distanceField(p),i=z.y*SIZE+z.x;if(d[i]<=0)return null;const n=neighbors[i].find(n=>d[n]===d[i]-1&&(!occupied||!occupied.has(n)));return n===undefined?null:[n%SIZE,Math.floor(n/SIZE)];}
function act(old,action){if(action.type==='restart')return fresh();if(old.dead)return old;let s={...old,player:{...old.player},bag:{...old.bag},zombies:old.zombies,looted:old.looted};let p=s.player;
 switch(action.type){
 case 'move':{const {dx,dy}=action;if(Math.abs(dx)+Math.abs(dy)!==1||!Number.isInteger(dx)||!Number.isInteger(dy))return old;const x=p.x+dx,y=p.y+dy;if(passable(x,y)&&!s.zombies.some(z=>z.x===x&&z.y===y)){p.x=x;p.y=y;p.dir=V.facing(dx,dy);p.energy=clamp(p.energy-0.7);}break;}
 case 'loot':{const i=supplies.findIndex((a,i)=>!s.looted.includes(i)&&dist(a,p)<=1);if(i<0){s.log='No supplies within reach.';break;}for(const [k,v] of Object.entries(supplies[i].items))s.bag[k]+=v;s.looted=[...s.looted,i];s.log='Supplies collected.';break;}
 case 'use':{const map={food:'food',water:'water',bandage:'hp'};const item=action.item;if(!map[item]||!s.bag[item]){s.log='Nothing left.';break;}if(p[map[item]]>=100){s.log='Already full.';break;}s.bag[item]--;p[map[item]]=clamp(p[map[item]]+(item==='bandage'?30:40));s.log=`Used ${item}.`;break;}
 case 'attack':{if(s.cooldown>0||p.energy<5){s.log='Recovering...';break;}const target=s.zombies.filter(z=>dist(z,p)<=1).sort((a,b)=>dist(a,p)-dist(b,p))[0];if(!target){s.log='No zombie in reach.';break;}const z={...target,hp:target.hp-1};s.zombies=s.zombies.map(a=>a.id===z.id?z:a);p.energy=clamp(p.energy-5);s.cooldown=2;s.strike=(s.strike||0)+1;if(z.hp<=0){s.zombies=s.zombies.filter(a=>a.id!==z.id);s.kills++;s.log='Zombie down.';}else s.log='Hit.';break;}
 case 'tick':{s.tick++;s.cooldown=Math.max(0,s.cooldown-1);p.energy=clamp(p.energy+0.35);if(s.tick%8===0){p.food=clamp(p.food-0.18);p.water=clamp(p.water-0.3);if(p.food===0||p.water===0)p.hp=clamp(p.hp-2);}
 if(s.tick%4===0){s.zombies=s.zombies.map(z=>({...z}));const occupied=new Set(s.zombies.map(z=>z.y*SIZE+z.x));for(const z of s.zombies){if(dist(z,p)<=1){p.hp=clamp(p.hp-5);z.strike=(z.strike||0)+1;s.log='You were attacked!';continue;}if(dist(z,p)<=8){const prev=z.y*SIZE+z.x;occupied.delete(prev);const next=pathStep(z,p,occupied);if(next){z.dir=V.facing(next[0]-z.x,next[1]-z.y);z.x=next[0];z.y=next[1];}occupied.add(z.y*SIZE+z.x);}}}break;}
 default:return old;}
 if(p.hp<=0){s.dead=true;s.log='You survived until the end.';}return s;}
function clock(s){const m=480+Math.floor(s.tick/2);return {day:Math.floor(m/1440)+1,time:`${String(Math.floor(m%1440/60)).padStart(2,'0')}:${String(m%60).padStart(2,'0')}`,night:m%1440>=1200||m%1440<360};}
module.exports={SIZE,walls,floors,trees,exits,doors,houses,supplies,passable,key,dist,fresh,act,clock,distanceField,pathStep};
