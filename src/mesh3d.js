// Real triangle meshes with baked directional shading and depth-tested rendering.
// Coordinates are local to the streaming region to preserve precision.
const W=require('./county'),M=require('./math3d');
const rgb=h=>[parseInt(h.slice(1,3),16)/255,parseInt(h.slice(3,5),16)/255,parseInt(h.slice(5,7),16)/255];
const Art=require('./art3d'),colors=Art.palette;
function tri(out,a,b,c,color,shade=1){const tint=typeof color==='string'?rgb(color):color;const r=Math.max(0,Math.min(1,tint[0]*shade)),g=Math.max(0,Math.min(1,tint[1]*shade)),bl=Math.max(0,Math.min(1,tint[2]*shade));for(const p of [a,b,c])out.push(p[0],p[1],p[2],r,g,bl);}
function quad(out,a,b,c,d,color,shade){tri(out,a,b,c,color,shade);tri(out,a,c,d,color,shade);}
function box(out,x,y,z,w,h,d,color,angle=0){const c=Math.cos(angle),s=Math.sin(angle),p=(a,b,k)=>[x+a*c+k*s,y+b,z-a*s+k*c],a=p(-w/2,0,-d/2),b=p(w/2,0,-d/2),e=p(-w/2,0,d/2),f=p(w/2,0,d/2),A=p(-w/2,h,-d/2),B=p(w/2,h,-d/2),E=p(-w/2,h,d/2),F=p(w/2,h,d/2);quad(out,A,E,F,B,color,1.10);quad(out,a,b,B,A,color,.75);quad(out,b,f,F,B,color,.88);quad(out,f,e,E,F,color,.94);quad(out,e,a,A,E,color,.66);quad(out,a,e,f,b,color,.55);}
function ground(out,x,y,z,color,size=1){const h=size/2;quad(out,[x-h,y,z-h],[x-h,y,z+h],[x+h,y,z+h],[x+h,y,z-h],color,1);}
function cone(out,x,y,z,r,h,color,n=8,top=.08){for(let i=0;i<n;i++){const a=i*2*Math.PI/n,b=(i+1)*2*Math.PI/n;quad(out,[x+Math.cos(a)*r,y,z+Math.sin(a)*r],[x+Math.cos(b)*r,y,z+Math.sin(b)*r],[x+Math.cos(b)*r*top,y+h,z+Math.sin(b)*r*top],[x+Math.cos(a)*r*top,y+h,z+Math.sin(a)*r*top],color,.79+.2*Math.cos(a));}}
const Models=require('./models3d').create({tri,quad,box,cone,ground,rgb});
function buildingTile(out,t,x,y,z,state,cut,detail){const k=W.key(t.x,t.y,t.z),open=state.changes[k]==='open',f=t.furniture;let h=cut?.32:2.55;const wall=['warehouse','factory'].includes(t.type)?'#858b89':['clinic','hospital'].includes(t.type)?'#c2c6b8':'#aaa18f';
 if(t.kind==='wall'){box(out,x,y,z,.98,h,.98,wall);if(!cut&&detail){if(t.r%3===0){box(out,x+.24,y+.17,z+.493,.18,.38,.008,'#807765');box(out,x-.19,y+1.12,z-.493,.13,.24,.008,'#928473');}box(out,x,y+.04,z,1.01,.12,1.01,'#655f52');box(out,x,y+h-.09,z,1.01,.09,1.01,'#beb6a0');if(['warehouse','factory'].includes(t.type)){for(let i=1;i<4;i++)box(out,x,y+i*.58,z,1.008,.025,1.008,'#646c69');}else{for(let i=1;i<3;i++)box(out,x,y+i*.78,z,1.004,.018,1.004,'#8b8170');}}}
 if(t.kind==='window'){if(cut)box(out,x,y,z,.98,.30,.98,wall);else{box(out,x,y,z,.98,.78,.98,wall);box(out,x,y+1.93,z,.98,.62,.98,wall);for(const dx of [-.42,.42])box(out,x+dx,y+.78,z,.14,1.15,.98,wall);if(!open){box(out,x,y+.86,z,.65,1.02,.08,'#526e76');box(out,x,y+.86,z,.08,1.02,.65,'#526e76');}}}
 if(t.kind==='door'){if(!cut){box(out,x-.43,y,z,.12,2.4,.15,'#79634c');box(out,x+.43,y,z,.12,2.4,.15,'#79634c');box(out,x,y+2.35,z,.98,.12,.15,'#79634c');}if(!open&&!cut){box(out,x,y,z,.78,2.3,.12,'#76563c');if(detail){for(const yy of [.22,1.29])box(out,x,y+yy,z+.065,.58,.77,.024,'#937653');box(out,x+.27,y+1.05,z+.085,.09,.06,.07,'#b1a580');}}else if(open&&!cut)box(out,x-.39,y,z+.38,.12,2.3,.76,'#76563c');}
 if(t.kind==='stairs'){for(let i=0;i<5;i++)box(out,x,y,z-.4+i*.2,.75,.13+i*.11,.18,'#8e795d');}
 if(t.kind==='tree'&&detail){Models.tree(out,x,y,z,t.r,true);}
 else if(t.kind==='tree'){box(out,x,y,z,.20,1.9,.20,'#67533d');cone(out,x,y+.9,z,.72,1.55,'#304d32',detail?10:6,.22);cone(out,x,y+1.65,z,.59,1.30,'#47633b',detail?10:6,.04);}
 if(f&&detail){Models.furniture(out,t,x,y,z);}
 else if(f==='bed'){box(out,x,y,z,.85,.25,.96,'#75614b');box(out,x,y+.25,z,.79,.19,.91,'#87958b');box(out,x,y+.44,z-.30,.60,.09,.22,'#d7cdb5');}
 else if(f==='sofa'){box(out,x,y,z,.94,.46,.74,'#737954');box(out,x,y+.42,z-.29,.94,.47,.16,'#838763');}
 else if(['fridge','locker','wardrobe','medicine'].includes(f)){box(out,x,y,z,.70,1.73,.65,f==='fridge'?'#d1d1bc':'#8c9586');box(out,x+.20,y+.75,z+.34,.06,.24,.05,'#414943');}
 else if(['desk','counter'].includes(f)){box(out,x,y+.64,z,.90,.12,.73,'#ad8c68');for(const dx of [-.34,.34])for(const dz of [-.25,.25])box(out,x+dx,y,z+dz,.10,.64,.10,'#66513b');}
 else if(['shelf','bookshelf','cabinet'].includes(f)){for(let i=0;i<3;i++)box(out,x,y+.12+i*.48,z,.88,.12,.51,'#98734e');for(const dx of [-.40,.40])box(out,x+dx,y,z,.09,1.53,.54,'#755638');}
 else if(f)box(out,x,y,z,.70,.58,.65,'#aa8c59');
 if(t.container&&(!state.containers[t.container]||Object.keys(state.containers[t.container]).length))box(out,x,y+(f==='fridge'||f==='wardrobe'||f==='locker'?1.9:f==='shelf'||f==='bookshelf'?1.65:1.05),z,.09,.09,.09,'#f1cc7d');
}
const terrainCache=require('./tileCache').create();
function localTileMesh(t,state,cut,detail,localDetail){const out=[],a=0,b=0,base=t.z*3;
ground(out,a,base,b,(colors[t.kind]||colors.grass)[t.r%3]);
if(t.kind==='road'&&t.lane&&t.r%3!==0){if(t.laneAxis==='y')box(out,a,base+.008,b,.045,.009,.56,'#b7b28d');else box(out,a,base+.008,b,.56,.009,.045,'#b7b28d');}
if(t.kind==='field'&&detail)for(const d of [-.25,.25])box(out,a+d,base+.006,b,.045,.01,.82,'#554c36');
if(t.kind==='grass'&&detail&&t.r%5===0)cone(out,a+.2,base,b-.2,.09,.17,'#6d814d',4);
if(localDetail){Art.decorate(out,t,a,base,b,{tri,ground,box,cone});if(t.kind==='tree'||t.furniture)Art.shadow(out,tri,a+.09,base+.007,b+.08,t.kind==='tree'?.47:.43,t.kind==='tree'?.39:.35);}
buildingTile(out,t,a,base,b,state,cut,localDetail);return new Float32Array(out);}
function regionMesh(state,ox,oy,radius,detail=true){const out=[],p=state.player,level=p.z,base=level*3;const inside=W.tile(p.x,p.y,level).building;
for(let y=oy-radius;y<=oy+radius;y++)for(let x=ox-radius;x<=ox+radius;x++){const t=W.tile(x,y,level),a=x-ox,b=y-oy;if(t.kind==='void')continue;const localDetail=detail&&Math.max(Math.abs(a),Math.abs(b))<=12,cut=!!inside&&t.building===inside,k=W.key(t.x,t.y,t.z),stocked=!!t.container&&(!state.containers[t.container]||Object.keys(state.containers[t.container]).length>0),cacheKey=[k,cut,detail,localDetail,state.changes[k]==='open',stocked].join('|'),v=terrainCache.get(cacheKey,()=>localTileMesh(t,state,cut,detail,localDetail));for(let i=0;i<v.length;i+=6)out.push(v[i]+a,v[i+1],v[i+2]+b,v[i+3],v[i+4],v[i+5]);}
for(const [k,b] of Object.entries(state.life?.structures||{})){const [x,y,z]=k.split(',').map(Number);if(z!==level||Math.abs(x-ox)>radius||Math.abs(y-oy)>radius)continue;for(let i=0;i<4;i++)box(out,x-ox,base+.17+i*.27,y-oy,.93,.21,.19,'#9b7955');for(const dx of [-.38,.38])box(out,x-ox+dx,base,y-oy,.12,1.35,.20,'#67533d');}
for(const [k,f] of Object.entries(state.life?.farms||{})){const [x,y,z]=k.split(',').map(Number);if(z!==level||Math.abs(x-ox)>radius||Math.abs(y-oy)>radius)continue;ground(out,x-ox,base+.01,y-oy,'#654c35',.86);for(const dx of [-.22,.22])for(const dy of [-.22,.22])cone(out,x-ox+dx,base+.02,y-oy+dy,.11,.14+Math.min(.4,f.growth/250),'#648148',5,.1);}
return new Float32Array(out);}
function basicActor(out,a,x,y,z,phase=0,walking=false,strike=0,detail=true){const yaw=M.facingAngle[a.dir]||0,c=Math.cos(yaw),s=Math.sin(yaw),at=(dx,dz)=>[x+dx*c+dz*s,z-dx*s+dz*c],part=(dx,dy,dz,w,h,d,col)=>{const [px,pz]=at(dx,dz);box(out,px,y+dy,pz,w,h,d,col,yaw);};const zombie=!!a.zombie,skin=zombie?'#8f9b79':'#cfab89',shirt=zombie?['#796151','#696e60','#665653','#65707b'][a.variant||0]:'#516e7b',step=walking?Math.sin(phase*Math.PI*2)*.22:0,bob=walking?Math.abs(step)*.18:0;
for(const side of [-1,1]){part(side*.105,.05,step*side,.17,.52,.18,'#333b3d');part(side*.105,.02,step*side+.07,.18,.12,.27,'#222826');part(side*.24,.62+bob,side===1&&strike?strike*.35:zombie?.16:-step*side*.7,.13,.43,.15,shirt);part(side*.24,.54+bob,side===1&&strike?strike*.35:zombie?.16:-step*side*.7,.13,.13,.14,skin);}
part(0,.57+bob,0,.37,.53,.25,shirt);part(0,1.10+bob,0,.13,.11,.14,skin);part(0,1.20+bob,0,.25,.28,.24,skin);part(0,1.44+bob,-.015,.26,.08,.24,zombie?'#596153':'#3e322a');if(!zombie)part(0,.65+bob,-.19,.33,.41,.19,'#555942');if(detail){part(-.055,1.34+bob,.123,.035,.025,.02,'#252d29');part(.055,1.34+bob,.123,.035,.025,.02,'#252d29');}
}
function actor(out,a,x,y,z,phase=0,walking=false,strike=0,detail=true){if(!detail)return basicActor(out,a,x,y,z,phase,walking,strike,false);return Models.human(out,a,x,y,z,phase,walking,strike,M.facingAngle[a.dir]||0,true);}
function vehicle(out,car,x,y,z,detail=true){return Models.vehicle(out,car,x,y,z,M.facingAngle[car.dir]||0,detail);}
module.exports={rgb,tri,quad,box,cone,ground,regionMesh,actor,vehicle,Models};

// Thin 3D bounding edges, with an elevated marker; no full-screen overlay or baked highlight.
function highlight(out,t,ox,oy,time=0){const F=require('./focus'),b=F.bounds(t),x=t.x-ox,y=t.z*3+.025,z=t.y-oy,w=b.width/2+.035,d=b.depth/2+.035,h=b.height+.06,c=t.kind==='search'?(t.hasItems===false?'#aaa9a1':'#ffda67'):'#75e4ef',th=.035;
for(const dx of [-w,w])for(const dz of [-d,d])box(out,x+dx,y,z+dz,th,h,th,c);
for(const yy of [y,y+h]){for(const dz of [-d,d])box(out,x,yy,z+dz,w*2+th,th,th,c);for(const dx of [-w,w])box(out,x+dx,yy,z,th,th,d*2+th,c);}
const bob=.05*Math.sin(time/180);cone(out,x,y+h+.13+bob,z,.12,.17,c,4,0);}
module.exports={...module.exports,highlight,contactShadow:(out,x,y,z,rx=.22,rz=.14)=>Art.shadow(out,tri,x,y+.018,z,rx,rz)};

function targetRing(out,x,y,z){for(let i=0;i<16;i++){const a=i*Math.PI/8,b=(i+1)*Math.PI/8;const p=(r,t)=>[x+Math.cos(t)*r,y+.026,z+Math.sin(t)*r];quad(out,p(.34,a),p(.40,a),p(.40,b),p(.34,b),'#d9b174',1);}}module.exports={...module.exports,targetRing};

module.exports={...module.exports,terrainCacheStats:terrainCache.stats};
