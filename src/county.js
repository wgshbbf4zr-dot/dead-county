// Deterministic, signed-coordinate county. Only requested chunks are generated.
const legacy=require('./engine');
const MIN=-4096,MAX=4095,CHUNK=32,LOT=48,CACHE_LIMIT=40;
const key=(x,y,z=0)=>x+','+y+','+z, ck=(x,y)=>Math.floor(x/CHUNK)+','+Math.floor(y/CHUNK);
const mod=(a,b)=>((a%b)+b)%b;
function hash(x,y,n=0){let a=Math.imul(x^0x9e3779b9,73856093)^Math.imul(y,19349663)^Math.imul(n+1,83492791);a=Math.imul(a^(a>>>16),0x45d9f3b);return (a^(a>>>16))>>>0;}
const inBounds=(x,y)=>Number.isInteger(x)&&Number.isInteger(y)&&x>=MIN&&x<=MAX&&y>=MIN&&y<=MAX;
const types=['house','shop','clinic','police','warehouse','office','farm','garage','school','apartment','hospital','supermarket','restaurant','library','firestation','factory','motel','barn','gasstation','church'];
const names={house:'Residence',shop:'General store',clinic:'Medical clinic',police:'Police station',warehouse:'Warehouse',office:'Office',farm:'Farmhouse',garage:'Workshop',school:'School',apartment:'Apartments',hospital:'Hospital',supermarket:'Supermarket',restaurant:'Restaurant',library:'Library',firestation:'Fire station',factory:'Factory',motel:'Motel',barn:'Barn',gasstation:'Gas station',church:'Church'};
const settlements=[{name:'Cedar Crossing',bx:0,by:0,r:2,type:'town'},{name:'Ashford',bx:17,by:-20,r:4,type:'city'},{name:'Briar Glen',bx:-28,by:14,r:3,type:'town'},{name:'Ironwood',bx:31,by:28,r:4,type:'industrial'},{name:'Northhaven',bx:-35,by:-38,r:4,type:'city'},{name:'Mill Creek',bx:38,by:-45,r:3,type:'town'},{name:'Redfield',bx:-46,by:45,r:3,type:'farmland'},{name:'Oakridge',bx:52,by:42,r:3,type:'town'}];
function settlementAt(bx,by){return settlements.find(s=>Math.max(Math.abs(s.bx-bx),Math.abs(s.by-by))<=s.r)||null;}
function district(bx,by){if(bx===0&&by===0)return 'suburb';const town=settlementAt(bx,by);if(town)return town.type;const r=hash(Math.floor(bx/4),Math.floor(by/4),3)%100;return r<22?'forest':r<40?'farmland':r<59?'suburb':r<77?'town':r<91?'industrial':'city';}
const choices={forest:['house','farm'],farmland:['farm','barn','garage','house'],suburb:['house','house','shop','school','church','gasstation'],town:['house','shop','clinic','police','school','garage','restaurant','library','motel','firestation'],industrial:['warehouse','garage','office','factory','gasstation'],city:['apartment','supermarket','hospital','police','office','school','restaurant','library','firestation','motel']};
const lotCache=new Map();
function buildings(bx,by){const k=bx+','+by;if(lotCache.has(k)){const v=lotCache.get(k);lotCache.delete(k);lotCache.set(k,v);return v;}const d=district(bx,by),out=[];for(let i=0;i<4;i++){const r=hash(bx,by,i+10);if((d==='forest'&&r%5!==0)||(d==='farmland'&&r%3===0))continue;const type=choices[d][r%choices[d].length],x=bx*LOT+(i%2?27:4),y=by*LOT+(i>=2?28:4),w=['warehouse','school','hospital','supermarket','factory'].includes(type)?15:8+r%7,h=['warehouse','hospital','factory','supermarket'].includes(type)?14:8+(r>>>4)%7;const levels=['apartment','hospital'].includes(type)?3:['office','school','library','motel','firestation'].includes(type)?2:['house','clinic'].includes(type)?1+r%2:1;if(!inBounds(x,y)||!inBounds(x+w-1,y+h+2))continue;out.push({id:bx+','+by+':'+i,type,x,y,w,h,door:x+Math.floor(w/2),levels,basement:['house','clinic','police','hospital','church'].includes(type)?r%3===0:false});}lotCache.set(k,out);if(lotCache.size>128)lotCache.delete(lotCache.keys().next().value);return out;}
const original=legacy.houses.map((h,i)=>({...h,id:'starter:'+i,type:'house',levels:2,basement:i===0}));
const furnitureTypes={house:['dresser','bed','counter','bookshelf','wardrobe','fridge','sofa'],shop:['shelf','shelf','counter','fridge'],clinic:['medicine','cabinet','bed','counter'],police:['locker','desk','cabinet','shelf'],warehouse:['crate','shelf','crate','locker'],office:['desk','bookshelf','cabinet'],farm:['crate','counter','fridge','dresser'],garage:['toolbox','crate','locker'],school:['desk','bookshelf','locker'],apartment:['dresser','bed','counter','wardrobe','fridge','sofa'],hospital:['medicine','cabinet','bed','counter','locker'],supermarket:['shelf','fridge','counter','crate'],restaurant:['counter','fridge','cabinet','shelf'],library:['bookshelf','desk','cabinet'],firestation:['locker','toolbox','crate','desk'],factory:['crate','toolbox','shelf','locker'],motel:['bed','dresser','wardrobe','fridge'],barn:['crate','toolbox','shelf'],gasstation:['shelf','counter','fridge','toolbox'],church:['desk','bookshelf','cabinet']};
const cache=new Map();
function starter(x,y){return x>=0&&y>=0&&x<20&&y<20;}
function buildingAt(x,y){if(starter(x,y))return original.find(b=>x>=b.x&&x<b.x+b.w&&y>=b.y&&y<b.y+b.h)||null;const bx=Math.floor(x/LOT),by=Math.floor(y/LOT);return buildings(bx,by).find(b=>x>=b.x&&x<b.x+b.w&&y>=b.y&&y<b.y+b.h&&!((bx===0&&by===0)&&b.x<20&&b.y<20))||null;}
function baseTile(x,y,z){if(!inBounds(x,y))return {kind:'void',x,y,z};const b=buildingAt(x,y),r=hash(x,y,z+22),t={x,y,z,kind:'grass',r};
 if(b){const dx=x-b.x,dy=y-b.y,edge=dx===0||dy===0||dx===b.w-1||dy===b.h-1,roof=z===b.levels;
 if(z<0&&(!b.basement||z!==-1)||z>b.levels)return {...t,kind:'void'};
 const stair=dx===1&&dy===1;
 if(roof)return {...t,kind:stair?'stairs':'roof',building:b.id,type:b.type,up:false,down:stair};
 if(stair&&!edge)return {...t,kind:'stairs',building:b.id,type:b.type,up:z<b.levels,down:z>0||b.basement&&z===0};
 if(edge){if(z===0&&y===b.y+b.h-1&&x===b.door)return {...t,kind:'door',building:b.id,type:b.type};if(z>=0&&(dx===0||dx===b.w-1||dy===0)&&((dx+dy)%3===1))return {...t,kind:'window',building:b.id,type:b.type};return {...t,kind:'wall',building:b.id,type:b.type};}
 const roomSplit=!b.id.startsWith('starter:')&&b.w>=10&&b.h>=10&&!['warehouse','factory','barn','supermarket'].includes(b.type);const partitionY=Math.floor(b.h/2);if(roomSplit&&dy===partitionY){if(dx===b.door-b.x||dx===2)return {...t,kind:'door',building:b.id,type:b.type,room:'hall'};return {...t,kind:'wall',building:b.id,type:b.type,interior:true};}
 const old=z===0&&legacy.supplies.findIndex(a=>a.x===x&&a.y===y);
 if(Number.isInteger(old)&&old>=0&&b.id.startsWith('starter:'))return {...t,kind:'floor',furniture:'crate',container:'starter-crate:'+old,building:b.id,type:b.type};
 // Keep routes through entrances and stairs clear. Furniture is searchable but not solid in this release.
 const f=(dx===1||dx===b.w-2||dy===1||dy===b.h-2||(roomSplit&&dy===partitionY+1))&&r%3===0?furnitureTypes[b.type][r%furnitureTypes[b.type].length]:null;
 return {...t,kind:'floor',building:b.id,type:b.type,furniture:f,room:roomSplit?(dy<partitionY?'rear':'front'):'main',container:f&&f!=='bed'&&f!=='sofa'?'c:'+key(x,y,z):null};
 }
 if(z!==0)return {...t,kind:'void'};
 if(starter(x,y)){const k=legacy.key(x,y);if(legacy.exits.has(k))return {...t,kind:'path'};if(legacy.trees.has(k))return {...t,kind:'tree'};return {...t,kind:(x>=9&&x<=11||y>=8&&y<=10)?'road':'grass'};}
 const lx=mod(x,LOT),ly=mod(y,LOT);if(lx>=20&&lx<=23||ly>=20&&ly<=23)return {...t,kind:'road',lane:lx===21&&!(ly>=20&&ly<=23)||ly===21&&!(lx>=20&&lx<=23),laneAxis:lx===21?'y':'x'};
 const bs=buildings(Math.floor(x/LOT),Math.floor(y/LOT));if(bs.some(b=>!(b.x<20&&b.y<20&&b.x>=0&&b.y>=0)&&Math.abs(x-b.door)<=1&&y>=b.y+b.h&&y<=Math.max(b.y+b.h+2,Math.floor(y/LOT)*LOT+23)))return {...t,kind:'path'};
 // Protect a two-tile exit from every generated building even across chunk boundaries.
 if(bs.some(b=>Math.abs(x-b.door)<=1&&y>=b.y+b.h&&y<=b.y+b.h+2))return {...t,kind:'path'};
 const d=district(Math.floor(x/LOT),Math.floor(y/LOT));if(d==='farmland'&&lx<19&&ly<19)return {...t,kind:'field'};if(r%(d==='forest'?4:25)===0)return {...t,kind:'tree'};return t;
}
function chunk(cx,cy,z=0){const id=key(cx,cy,z);if(cache.has(id)){const a=cache.get(id);cache.delete(id);cache.set(id,a);return a;}const a=[];for(let y=cy*CHUNK;y<(cy+1)*CHUNK;y++)for(let x=cx*CHUNK;x<(cx+1)*CHUNK;x++)a.push(baseTile(x,y,z));cache.set(id,a);if(cache.size>CACHE_LIMIT)cache.delete(cache.keys().next().value);return a;}
function tile(x,y,z=0){if(!inBounds(x,y))return {x,y,z,kind:'void'};return chunk(Math.floor(x/CHUNK),Math.floor(y/CHUNK),z)[mod(y,CHUNK)*CHUNK+mod(x,CHUNK)];}
function walkable(t,changes={}){if(['void','wall','tree'].includes(t.kind))return false;if(t.kind==='door'||t.kind==='window')return changes[key(t.x,t.y,t.z)]==='open';return true;}
function nearbyChunks(p,r=1){const cx=Math.floor(p.x/CHUNK),cy=Math.floor(p.y/CHUNK),out=[];for(let y=cy-r;y<=cy+r;y++)for(let x=cx-r;x<=cx+r;x++)if(x*CHUNK>=MIN&&x*CHUNK<=MAX&&y*CHUNK>=MIN&&y*CHUNK<=MAX)out.push(x+','+y);return out;}
function region(p){return district(Math.floor(p.x/LOT),Math.floor(p.y/LOT));}
function areaName(p){const b=buildingAt(p.x,p.y),town=settlementAt(Math.floor(p.x/LOT),Math.floor(p.y/LOT));return b?names[b.type]:(town?town.name:region(p));}
module.exports={MIN,MAX,CHUNK,LOT,CACHE_LIMIT,key,ck,hash,mod,inBounds,types,names,district,settlements,settlementAt,buildings,buildingAt,baseTile,chunk,tile,walkable,nearbyChunks,region,areaName,cacheSize:()=>cache.size};
