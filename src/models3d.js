// Original procedural low-poly assets. Geometry is real 3D, not billboards.
// The shared vertex format is XYZ + baked RGB. No external assets or dependencies.
function create({tri,quad,box,cone,ground,rgb}){
 const TAU=Math.PI*2,cache=new Map();
 function circle(n){if(!cache.has(n))cache.set(n,Array.from({length:n},(_,i)=>[Math.cos(i*TAU/n),Math.sin(i*TAU/n)]));return cache.get(n);}
 const transform=(x,y,z,a)=>(u,v,w)=>[x+u*Math.cos(a)+w*Math.sin(a),y+v,z-u*Math.sin(a)+w*Math.cos(a)];
 const tint=(c,k)=>rgb(c).map(v=>Math.max(0,Math.min(1,v*k)));
 function rings(out,p,rings,color,n=8){
 const cs=circle(n),rows=rings.map(([y,rx,rz,dx=0,dz=0])=>cs.map(([c,s])=>p(dx+rx*c,y,dz+rz*s)));
 for(let j=0;j<rows.length-1;j++)for(let i=0;i<n;i++){const k=(i+1)%n,shade=.86+.13*cs[i][0]+.09*cs[i][1];quad(out,rows[j][i],rows[j][k],rows[j+1][k],rows[j+1][i],color,shade);}
 const first=rings[0],last=rings[rings.length-1],a=p(first[3]||0,first[0],first[4]||0),b=p(last[3]||0,last[0],last[4]||0);
 for(let i=0;i<n;i++){tri(out,a,rows[0][(i+1)%n],rows[0][i],color,.65);tri(out,b,rows.at(-1)[i],rows.at(-1)[(i+1)%n],color,1.08);}
 }
 function ellipsoid(out,x,y,z,rx,ry,rz,color,n=8,angle=0){rings(out,transform(x,y,z,angle),[[-ry,.01,.01],[-ry*.64,rx*.74,rz*.74],[0,rx,rz],[ry*.64,rx*.74,rz*.74],[ry,.01,.01]],color,n);}
 function bevel(out,x,y,z,w,h,d,color,angle=0,b=.07){
 const p=transform(x,y,z,angle),hw=w/2,hd=d/2,bx=Math.min(b,hw*.35,hd*.35),by=Math.min(b,h*.3);
 const outline=(a,c,k)=>[[-a+k,-c],[a-k,-c],[a,-c+k],[a,c-k],[a-k,c],[-a+k,c],[-a,c-k],[-a,-c+k]];
 const rows=[[0,hw-bx,hd-bx],[by,hw,hd],[h-by,hw,hd],[h,hw-bx,hd-bx]].map(([v,a,c])=>outline(a,c,Math.min(bx,a*.35,c*.35)).map(([u,w])=>p(u,v,w)));
 for(let j=0;j<3;j++)for(let i=0;i<8;i++){const k=(i+1)%8;quad(out,rows[j][i],rows[j][k],rows[j+1][k],rows[j+1][i],color,j===2?1.08:j===0?.73:.82+.15*Math.sin(i*Math.PI/4));}
 for(let i=1;i<7;i++){tri(out,rows[3][0],rows[3][i],rows[3][i+1],color,1.10);tri(out,rows[0][0],rows[0][i+1],rows[0][i],color,.6);}
 }
 // A tapered tube with independent joint positions. Side normals are baked into colors.
 function limb(out,a,b,r1,r2,color,n=6){const v=b.map((x,i)=>x-a[i]),len=Math.hypot(...v)||1e-8,d=v.map(x=>x/len),ref=Math.abs(d[1])>.9?[1,0,0]:[0,1,0],cross=(u,w)=>[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]],raw=cross(d,ref),l=Math.hypot(...raw)||1,u=raw.map(x=>x/l),w=cross(d,u),cs=circle(n),point=(p,r,i)=>p.map((x,k)=>x+r*(u[k]*cs[i][0]+w[k]*cs[i][1]));
 for(let i=0;i<n;i++){const j=(i+1)%n;quad(out,point(a,r1,i),point(a,r1,j),point(b,r2,j),point(b,r2,i),color,.84+.15*cs[i][0]);tri(out,a,point(a,r1,j),point(a,r1,i),color,.8);tri(out,b,point(b,r2,i),point(b,r2,j),color,1);}
 }
 const shirts=['#756a59','#636956','#695d58','#65717a'],trousers=['#41464a','#57584c','#3e4c49','#51483e'],skins=['#bca28b','#a78e75','#cfad8c','#9c7961'];
 function human(out,a,x,y,z,phase,walking,strike,angle,detail=true){const v=(a.variant||0)%4,zombie=!!a.zombie,p=transform(x,y,z,angle),n=detail?8:6,step=walking?Math.sin(phase*TAU):0,bob=walking?Math.abs(step)*.033:.006*Math.sin(phase*TAU),lean=zombie?(a.variantType==='runner'?.21:a.variantType==='brute'?.09:.135+v*.013):0,e=a.equipped||{},skin=zombie?['#92947e','#a19e89','#89927d','#979784'][v]:skins[v],shirt=e.outer==='coat'?'#6a5747':e.outer==='raincoat'?'#8a8353':e.outer?'#485a50':zombie?shirts[v]:'#596d74',pants=zombie?trousers[v]:e.legs?'#6b6654':'#38474d',shoe=e.feet==='boots'?'#44392e':'#252d2a';
 const part=(u,h,w,wi,he,de,c)=>box(out,...p(u,h,w),wi,he,de,c,angle);
 rings(out,p,[[.68+bob,.16,.115,0,lean*.25],[.82+bob,.18,.13,0,lean*.4],[1.04+bob,.205,.135,0,lean],[1.15+bob,.13,.09,0,lean]],shirt,n);
 rings(out,p,[[.59+bob,.15,.11],[.73+bob,.172,.12]],pants,n);
 for(const side of [-1,1]){
 const stride=step*side*(zombie?(a.variantType==='runner'?.28:side===1?.13:.19):.24),hip=p(side*.105,.70+bob,0),knee=p(side*.115,.39+bob,stride*.55+.035),ankle=p(side*.115,.12+Math.max(0,-stride)*.23,stride);
 limb(out,hip,knee,.092,.073,pants,n);limb(out,knee,ankle,.073,.052,pants,n);part(side*.115,Math.max(0,-stride)*.23,stride+.045,.14,.12,.245,shoe);
 const reach=zombie?(side===1?.27:.16)+(a.windupUntil?.12:0):side===1?strike*.48:0,arm=-stride*.55+reach,shoulder=p(side*.213,1.075+bob,lean),elbow=p(side*.26,.83+bob+reach*.34,lean+arm*.55),hand=p(side*.255,.64+bob+reach*.9,lean+arm);
 limb(out,shoulder,elbow,.072,.054,shirt,n);limb(out,elbow,hand,.055,.038,zombie?skin:shirt,n);
 const [hx,hy,hz]=hand;ellipsoid(out,hx,hy,hz,.045,.065,.044,skin,6,angle);
 if(!zombie&&side===1&&['pistol','carbine','scattergun'].includes(e.weapon)){const [wx,wy,wz]=hand;box(out,wx,wy,wz,.085,.075,e.weapon==='pistol'?.20:.50,'#505856',angle);}else if(!zombie&&side===1&&e.weapon){const tip=p(side*.255,.64+bob+reach*.9,lean+arm+.36);limb(out,hand,tip,.021,.022,'#695443',6);const [tx,ty,tz]=tip;box(out,tx,ty-.04,tz,.14,.09,.09,'#878e88',angle);}
 }
 part(0,1.13+bob,lean,.115,.10,.12,skin);
 const head=p(0,1.36+bob,lean+.018);ellipsoid(out,...head,.133,.177,.125,skin,n,angle);
 rings(out,p,[[1.42+bob,.133,.123,0,lean+.01],[1.50+bob,.11,.105,0,lean],[1.53+bob,.035,.035,0,lean]],e.head==='helmet'?'#777e72':zombie?'#64665b':['#40362e','#6b513d','#342d28','#55453b'][v],n);
 if(detail){for(const side of [-1,1]){part(side*.056,1.365+bob,lean+.137,.029,.018,.012,zombie?'#d1d1b3':'#2e3632');part(side*.131,1.31+bob,lean+.007,.026,.065,.045,skin);}part(0,1.31+bob,lean+.142,.035,.04,.027,tint(skin,.93));part(0,1.263+bob,lean+.114,.067,.012,.014,'#785d52');part(0,.724+bob,.115,.28,.044,.026,'#53463a');part(0,.724+bob,.134,.05,.043,.018,'#a8a391');if(zombie){part(.105,.88+bob,.137+lean*.6,.08,.14,.009,'#615348');part(-.11,.96+bob,.135+lean*.7,.05,.07,.009,'#887361');}else{part(-.09,.92+bob,.13,.085,.10,.02,'#405864');for(const side of [-1,1])part(side*.12,.82+bob,.142,.036,.30,.021,'#6b6b50');}}
 if(!zombie&&a.hasBag){const q=p(0,.76+bob,-.20);bevel(out,...q,.31,.39,.20,'#61664d',angle,.025);part(0,.80+bob,-.31,.23,.16,.055,'#73785c');}
 }
 function wheel(out,p,x,z,r,n){const a=p(x-.09,.25,z),b=p(x+.09,.25,z);limb(out,a,b,r,r,'#222826',n);const c=p(x-.096,.25,z),d=p(x+.096,.25,z);limb(out,c,d,r*.53,r*.53,'#959e9b',n);const e=p(x-.10,.25,z),f=p(x+.10,.25,z);limb(out,e,f,r*.22,r*.22,'#4e5858',n);}
 function vehicle(out,car,x,y,z,angle,detail=true){const van=car.type==='van',estate=car.type==='wagon',len=van?1.92:estate?1.85:1.65,w=van?.99:.91,body=van?'#9c9b8a':estate?'#57777d':'#88665a',p=transform(x,y,z,angle),part=(u,v,w,wi,h,d,c)=>box(out,...p(u,v,w),wi,h,d,c,angle),b=(u,v,w,wi,h,d,c)=>bevel(out,...p(u,v,w),wi,h,d,c,angle,.055);
 b(0,.23,0,w,.39,len,body);b(0,.15,0,w*.96,.12,len+.035,'#41494a');
 const cabin=van?1.25:estate?1.04:.75,roof=van?1.21:1.02,base=.61,half=cabin/2,off=-.12;
 const low=[[-w*.44,base,off-half],[w*.44,base,off-half],[w*.44,base,off+half],[-w*.44,base,off+half]],high=[[-w*.37,roof,off-half+.10],[w*.37,roof,off-half+.10],[w*.37,roof,off+half-.18],[-w*.37,roof,off+half-.18]];
 for(let i=0;i<4;i++){const j=(i+1)%4;quad(out,p(...low[i]),p(...low[j]),p(...high[j]),p(...high[i]),van&&i!==2?body:'#51686e',.86+i*.05);}quad(out,...high.map(v=>p(...v)),body,1.05);
 for(const side of [-1,1]){wheel(out,p,side*w*.49,len*.31,.22,detail?12:8);wheel(out,p,side*w*.49,-len*.31,.22,detail?12:8);part(side*w*.35,.43,len/2+.006,.16,.10,.025,'#e5dfb8');part(side*w*.36,.40,-len/2-.006,.13,.10,.025,'#ae4e40');if(detail){part(side*w*.51,.75,.19,.12,.09,.13,'#505956');part(side*w*.506,.57,-.04,.018,.04,.13,'#bac0b5');part(side*w*.505,.37,0,.012,.025,len*.64,'#3f4a49');part(side*w*.405,.68,off,.035,.30,.04,body);}}
 part(0,.42,len/2+.017,.39,.09,.03,'#3c4544');part(0,.31,-len/2-.018,.24,.08,.03,'#c7c5a6');if(detail){for(const side of [-1,1]){part(side*w*.505,.27,-len*.18,.014,.075,.29,'#776b59');part(side*w*.505,.39,len*.20,.015,.025,.17,'#89877a');}for(let i=0;i<3;i++)part(0,.39+i*.026,len/2+.035,.31,.011,.012,'#8e9995');part(0,.625,len*.32,.54,.015,.25,tint(body,1.07));}
 }
 function tree(out,x,y,z,seed,detail){const r=seed%3,ht=1.65+(seed%5)*.11;limb(out,[x,y,z],[x+.07,y+ht,z-.045],.14,.075,'#68533d',7);
 if(detail)for(const [dx,dz] of [[-.31,.14],[.28,.19],[.03,-.31]])limb(out,[x,y+ht*.7,z],[x+dx,y+ht+.22,z+dz],.07,.035,'#725b41',5);
 const col=['#36553c','#405d3e','#496542'][r];ellipsoid(out,x,y+ht+.36,z,.62,.65,.58,col,8);
 if(detail){for(const [dx,dy,dz] of [[-.39,.12,.13],[.37,.17,.10],[.02,.52,-.30],[.05,-.10,.35]])ellipsoid(out,x+dx,y+ht+.35+dy,z+dz,.36,.38,.35,col,6);}
 }
 function furniture(out,t,x,y,z){const f=t.furniture,a=(t.r%2)*Math.PI/2,p=transform(x,y,z,a),part=(u,v,w,wi,h,d,c)=>box(out,...p(u,v,w),wi,h,d,c,a),b=(u,v,w,wi,h,d,c)=>bevel(out,...p(u,v,w),wi,h,d,c,a,.025);
 if(f==='bed'){for(const dx of [-.32,.32])for(const dz of [-.38,.38])part(dx,0,dz,.085,.18,.085,'#695441');b(0,.17,0,.85,.16,.96,'#80674d');b(0,.33,0,.80,.14,.9,'#b4b1a0');b(0,.47,.11,.78,.045,.64,'#738b82');b(0,.47,-.31,.55,.09,.22,'#e2ddc7');part(0,.17,-.46,.86,.54,.07,'#896e52');}
 else if(f==='sofa'){b(0,.06,0,.94,.33,.79,'#697454');b(0,.35,-.32,.94,.40,.19,'#778365');for(const dx of [-.22,.22])b(dx,.39,.07,.40,.12,.53,'#899476');for(const dx of [-.41,.41])b(dx,.30,.035,.13,.30,.75,'#667257');}
 else if(['fridge','locker','wardrobe','medicine','dresser'].includes(f)){const tall=f!=='dresser',h=tall?1.68:.78,c=f==='fridge'?'#d1d1c1':f==='locker'?'#87918d':f==='medicine'?'#b4c3b4':'#8c7358';b(0,0,0,.76,h,.67,c);
 if(f==='dresser'){for(let i=0;i<3;i++){part(0,.11+i*.22,.343,.68,.18,.035,'#a38867');part(0,.18+i*.22,.37,.15,.025,.025,'#c1b59d');}}
 else if(f==='fridge'){part(0,1.18,.343,.67,.018,.025,'#6a7975');part(.24,.79,.37,.035,.25,.04,'#5b6462');part(.24,1.31,.37,.035,.19,.04,'#5b6462');}
 else{for(const dx of [-.177,.177]){part(dx,.09,.344,.32,h-.17,.04,c);part(dx*.20,.78,.381,.035,.13,.026,'#4a554e');}if(f==='locker')for(let i=0;i<4;i++)part(0,1.35+i*.048,.372,.38,.018,.016,'#56635e');}}
 else if(['desk','counter'].includes(f)){b(0,.65,0,.93,.10,.73,'#ad8d68');for(const dx of [-.35,.35])for(const dz of [-.26,.26])part(dx,0,dz,.075,.65,.075,'#67543f');part(.26,.26,-.04,.28,.38,.58,'#876a4d');part(.26,.48,.28,.12,.025,.035,'#b9b19b');part(-.19,.755,.07,.20,.012,.25,'#d7cdb5');}
 else if(['shelf','bookshelf','cabinet'].includes(f)){part(0,.04,-.24,.88,1.50,.075,'#73573d');for(let i=0;i<4;i++)part(0,.10+i*.44,0,.88,.08,.54,'#98734e');for(const dx of [-.40,.40])part(dx,0,0,.08,1.53,.56,'#806047');if(f==='bookshelf')for(let j=0;j<2;j++)for(let i=0;i<4;i++)part(-.30+i*.16,.18+j*.44,-.04,.105,.23+(i%2)*.07,.25,['#63766b','#8b6656','#a18e66','#646a80'][i]);else if(f==='cabinet'){part(0,.11,.27,.76,.83,.06,'#937557');part(0,.54,.31,.16,.027,.035,'#c2af8d');}else for(let i=0;i<3;i++)b(-.25+i*.24,.18,0,.17,.17,.25,'#a39776');}
 else{b(0,.03,0,.72,.54,.68,f==='toolbox'?'#7e5142':'#aa8c59');part(0,.57,0,.72,.045,.68,'#b9a17a');for(const dx of [-.25,.25])part(dx,.04,.348,.07,.52,.025,'#80663e');if(f==='toolbox')part(0,.62,0,.20,.045,.065,'#424d48');}
 }
 return {rings,ellipsoid,bevel,limb,human,vehicle,tree,furniture};
}
module.exports={create};
