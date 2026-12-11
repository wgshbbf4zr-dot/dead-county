const V=require('./visual');
const SIZE=20;
const clamp=(v)=>Math.max(0,Math.min(100,v));
const dist=(a,b)=>Math.abs(a.x-b.x)+Math.abs(a.y-b.y);
const key=(x,y)=>`${x},${y}`;
const walls=new Set(), floors=new Set(), trees=new Set();
const houses=[{x:2,y:2,w:5,h:5,door:4},{x:12,y:2,w:6,h:5,door:14},{x:3,y:12,w:6,h:5,door:6},{x:13,y:12,w:5,h:5,door:15}];
for(const h of houses)for(let y=h.y;y<h.y+h.h;y++)for(let x=h.x;x<h.x+h.w;x++){
 floors.add(key(x,y));if((x===h.x||x===h.x+h.w-1||y===h.y||y===h.y+h.h-1)&&!(y===h.y+h.h-1&&x===h.door))walls.add(key(x,y));
}
for(let y=0;y<SIZE;y++)for(let x=0;x<SIZE;x++)if(!floors.has(key(x,y))&&!(x>=9&&x<=11)&&!(y>=8&&y<=10)&&((x*13+y*17)%19===0))trees.add(key(x,y));
const passable=(x,y)=>x>=0&&y>=0&&x<SIZE&&y<SIZE&&!walls.has(key(x,y))&&!trees.has(key(x,y));
const supplies=[{x:4,y:3,items:{food:3,water:2}},{x:14,y:4,items:{bandage:2,water:2}},{x:6,y:13,items:{food:3,bandage:1}},{x:15,y:14,items:{food:2,water:3,bandage:2}}];
const dirs=[[1,0],[-1,0],[0,1],[0,-1]];
function fresh(){return {version:1,player:{x:4,y:5,hp:100,food:90,water:90,energy:100,dir:'se'},bag:{food:1,water:1,bandage:1},zombies:[[10,3],[8,8],[14,9],[10,15],[17,10],[2,9],[18,18]].map(([x,y],id)=>({id,x,y,hp:2})),looted:[],tick:0,kills:0,log:'Find supplies. Keep moving.',cooldown:0,dead:false};}
function pathStep(z,p){const queue=[[z.x,z.y,null]],seen=new Set([key(z.x,z.y)]);for(let i=0;i<queue.length;i++){const [x,y,first]=queue[i];if(x===p.x&&y===p.y)return first;for(const [dx,dy] of dirs){const nx=x+dx,ny=y+dy,k=key(nx,ny);if(passable(nx,ny)&&!seen.has(k)){seen.add(k);queue.push([nx,ny,first||[nx,ny]]);}}}return null;}
function act(old,action){if(action.type==='restart')return fresh();if(old.dead)return old;let s={...old,player:{...old.player},bag:{...old.bag},zombies:old.zombies.map(z=>({...z})),looted:[...old.looted]};let p=s.player;
 switch(action.type){
 case 'move':{const {dx,dy}=action;if(Math.abs(dx)+Math.abs(dy)!==1||!Number.isInteger(dx)||!Number.isInteger(dy))return old;const x=p.x+dx,y=p.y+dy;if(passable(x,y)&&!s.zombies.some(z=>z.x===x&&z.y===y)){p.x=x;p.y=y;p.dir=V.facing(dx,dy);p.energy=clamp(p.energy-0.7);}break;}
 case 'loot':{const i=supplies.findIndex((a,i)=>!s.looted.includes(i)&&dist(a,p)<=1);if(i<0){s.log='No supplies within reach.';break;}for(const [k,v] of Object.entries(supplies[i].items))s.bag[k]+=v;s.looted.push(i);s.log='Supplies collected.';break;}
 case 'use':{const map={food:'food',water:'water',bandage:'hp'};const item=action.item;if(!map[item]||!s.bag[item]){s.log='Nothing left.';break;}if(p[map[item]]>=100){s.log='Already full.';break;}s.bag[item]--;p[map[item]]=clamp(p[map[item]]+(item==='bandage'?30:40));s.log=`Used ${item}.`;break;}
 case 'attack':{if(s.cooldown>0||p.energy<5){s.log='Recovering...';break;}const z=s.zombies.filter(z=>dist(z,p)<=1).sort((a,b)=>dist(a,p)-dist(b,p))[0];if(!z){s.log='No zombie in reach.';break;}z.hp--;p.energy=clamp(p.energy-5);s.cooldown=2;if(z.hp<=0){s.zombies=s.zombies.filter(a=>a.id!==z.id);s.kills++;s.log='Zombie down.';}else s.log='Hit.';break;}
 case 'tick':{s.tick++;s.cooldown=Math.max(0,s.cooldown-1);p.energy=clamp(p.energy+0.35);if(s.tick%8===0){p.food=clamp(p.food-0.18);p.water=clamp(p.water-0.3);if(p.food===0||p.water===0)p.hp=clamp(p.hp-2);}
 if(s.tick%4===0){for(const z of s.zombies){if(dist(z,p)<=1){p.hp=clamp(p.hp-5);s.log='You were attacked!';continue;}if(dist(z,p)<=8){const next=pathStep(z,p);if(next&&!s.zombies.some(a=>a.id!==z.id&&a.x===next[0]&&a.y===next[1])){z.dir=V.facing(next[0]-z.x,next[1]-z.y);z.x=next[0];z.y=next[1];}}}}break;}
 default:return old;}
 if(p.hp<=0){s.dead=true;s.log='You survived until the end.';}return s;}
function clock(s){const m=480+Math.floor(s.tick/2);return {day:Math.floor(m/1440)+1,time:`${String(Math.floor(m%1440/60)).padStart(2,'0')}:${String(m%60).padStart(2,'0')}`,night:m%1440>=1200||m%1440<360};}
module.exports={SIZE,walls,floors,trees,supplies,passable,key,dist,fresh,act,clock};
