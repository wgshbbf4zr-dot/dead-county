import React,{memo,useEffect,useRef,useState,useMemo} from 'react';
import Svg,{G,Polygon,Rect,Circle,Ellipse,Line,Path} from 'react-native-svg';
const E=require('./engine'),V=require('./visual');
const pos=V.pos, pts=(...p)=>p.map(a=>a.join(',')).join(' ');
const diamond=(a,b)=>pts([a,b-11.5],[a+23,b],[a,b+11.5],[a-23,b]);
const tiles=Array.from({length:E.SIZE**2},(_,i)=>({x:i%E.SIZE,y:Math.floor(i/E.SIZE)})).sort((a,b)=>a.x+a.y-b.x-b.y);
const furniture=new Map([['3,3','bed'],['5,4','table'],['13,3','bed'],['16,4','sofa'],['4,13','sofa'],['7,14','table'],['14,13','bed'],['16,15','table']]);
const crates=new Map(E.supplies.map((q,i)=>[E.key(q.x,q.y),i]));
const block=(a,b,w,h,z,t,l,r)=><G><Polygon points={pts([a-w,b],[a,b+h],[a,b+h-z],[a-w,b-z])} fill={l}/><Polygon points={pts([a,b+h],[a+w,b],[a+w,b-z],[a,b+h-z])} fill={r}/><Polygon points={pts([a,b-z-h],[a+w,b-z],[a,b-z+h],[a-w,b-z])} fill={t}/></G>;
// Static ground is packed into colored SVG paths per 5x5 chunk, not one component per tile.
const groups=new Map();
for(const {x,y} of tiles){const k=E.key(x,y),[a,b]=pos(x,y),r=V.hash(x,y),inside=E.floors.has(k),road=(x>=9&&x<=11)||(y>=8&&y<=10),exit=E.exits.has(k),door=E.doors.has(k);const id=Math.floor(x/5)+','+Math.floor(y/5);
 if(!groups.has(id))groups.set(id,{id,minX:a,maxX:a,minY:b,maxY:b,base:{},details:{},fine:{}});const chunk=groups.get(id);chunk.minX=Math.min(chunk.minX,a);chunk.maxX=Math.max(chunk.maxX,a);chunk.minY=Math.min(chunk.minY,b);chunk.maxY=Math.max(chunk.maxY,b);
 const fill=door?'#a89775':exit?'#85816a':inside?['#8d7863','#937e68','#88745f'][r%3]:road?['#494e4e','#505554','#474d4d'][r%3]:['#46543a','#4e5b3e','#435037','#526045'][r%4];
 const add=(target,color,d)=>target[color]=(target[color]||'')+d+' ';
 add(chunk.base,fill,'M'+a+' '+(b-11.5)+'l23 11.5 -23 11.5 -23 -11.5Z');
 if(inside){for(let n=-1;n<=1;n++)add(chunk.details,'#66543e','M'+(a-15+n*5)+' '+(b-3+n*2.5)+'l21 10');if(!door&&r%3===0)add(chunk.fine,'#c0a485','M'+(a-8)+' '+(b-6)+'l8 4');}
 else if(exit){add(chunk.details,'#666650','M'+(a-15)+' '+b+'l15 7.5 15 -7.5');}
 else if(road){if((x===10||y===9)&&r%3!==0)add(chunk.details,'#b5ac89','M'+(a-7)+' '+(b-3.5)+'l14 7');if(r%4===0)add(chunk.fine,'#303a39','M'+(a-9)+' '+(b-2)+'l5 1 4 -2 5 2');}
 else{for(let n=0;n<3;n++){const gx=a+(r*(n+3)%23)-11,gy=b+(r*(n+5)%9)-4;add(chunk.fine,n===1?'#758459':'#35462f','M'+gx+' '+gy+'l-2 -3m2 3l1 -4');}if(r%8===0)add(chunk.details,'#99956d','M'+(a-4)+' '+b+'l2 -1 2 1 -2 1Z');}
}
const chunks=[...groups.values()];
const GroundChunk=memo(function GroundChunk({chunk,detail}){return <G>{Object.entries(chunk.base).map(([fill,d])=><Path key={fill} d={d} fill={fill} stroke={fill} strokeWidth={.35}/>)}{Object.entries(chunk.details).map(([stroke,d])=><Path key={stroke} d={d} stroke={stroke} fill="none" strokeWidth={.75} opacity={.65}/>)}{detail&&Object.entries(chunk.fine).map(([stroke,d])=><Path key={stroke} d={d} stroke={stroke} fill="none" strokeWidth={.65} opacity={.85}/>)}</G>});
const props=tiles.filter(({x,y})=>{const k=E.key(x,y);return E.walls.has(k)||E.trees.has(k)||E.doors.has(k)||furniture.has(k)||crates.has(k);});
const Scenery=memo(function Scenery({x,y,looted,fade,detail}){const [a,b]=pos(x,y),k=E.key(x,y),r=V.hash(x,y),i=crates.get(k),f=furniture.get(k);
if(E.doors.has(k))return <G><Path d={'M '+(a-20)+' '+(b-1)+' l 20 10 20 -10'} fill='none' stroke='#c7b38a' strokeWidth={2}/><Line x1={a-19} y1={b-1} x2={a-19} y2={b-20} stroke='#65503a' strokeWidth={2}/><Line x1={a+19} y1={b-1} x2={a+19} y2={b-20} stroke='#65503a' strokeWidth={2}/></G>;
if(E.walls.has(k)){const z=fade?7:29;return <G opacity={fade?.55:1}><Ellipse cx={a+5} cy={b+6} rx={22} ry={9} fill='#101810' opacity={.2}/>{block(a,b,23,11.5,z,'#b9b09e','#706f63','#979181')}{!fade&&<G>{(detail?[7,14,21]:[14]).map(n=><G key={n}><Line x1={a-23} y1={b-n} x2={a} y2={b+11.5-n} stroke="#65675e" opacity={.6} strokeWidth={.7}/><Line x1={a} y1={b+11.5-n} x2={a+23} y2={b-n} stroke="#6e7065" opacity={.5} strokeWidth={.7}/></G>)}{r%4===0&&<G><Polygon points={pts([a+4,b-4],[a+18,b-11],[a+18,b-23],[a+4,b-16])} fill='#35484e' stroke='#d4c8ae' strokeWidth={1.5}/><Line x1={a+11} y1={b-7.5} x2={a+11} y2={b-19.5} stroke='#c1baa7' strokeWidth={.9}/><Line x1={a+4} y1={b-10} x2={a+18} y2={b-17} stroke='#8da3a0' strokeWidth={.8}/></G>}</G>}</G>}
if(E.trees.has(k))return <G><Ellipse cx={a+7} cy={b+4} rx={18} ry={8} fill="#101d15" opacity={.35}/><Rect x={a-3} y={b-27} width={6} height={27} fill="#5b4835"/>{(detail?[[-8,-24,12,16],[7,-28,13,16],[0,-39,13,16],[-6,-35,9,13],[7,-39,9,11],[-8,-43,6,7],[8,-35,5,7]]:[[-8,-24,12,16],[7,-28,13,16],[0,-39,13,16]]).map(([dx,dy,rx,ry],j)=><Ellipse key={j} cx={a+dx} cy={b+dy} rx={rx} ry={ry} fill={['#263d2a','#304a31','#3c5736','#4a663d','#587246','#66804e','#506c3e'][j]}/>)}</G>;
if(i!==undefined)return <G opacity={looted?.4:1}>{block(a,b,11,5.5,10,looted?'#716c5b':'#b89a5c','#68543b','#947748')}<Line x1={a-9} y1={b-5} x2={a+1} y2={b} stroke="#493d2b" strokeWidth={1.5}/>{!looted&&<Circle cx={a} cy={b-16} r={2.2} fill="#e0c47e"/>}</G>;
if(f==='bed')return <G>{block(a,b,16,8,4,'#a3987d','#574a3b','#71604a')}{block(a,b-2,14,7,5,'#87928c','#5a6b63','#687b70')}<Polygon points={pts([a-13,b-9],[a-5,b-13],[a+1,b-10],[a-7,b-6])} fill="#d3cfbd"/></G>;
if(f==='sofa')return <G>{block(a,b,16,8,8,'#777b59','#464936','#5c6046')}{block(a-5,b-5,13,5,13,'#8a8c68','#52563d','#666a4a')}</G>;
if(f==='table')return <G>{[-8,8].map(dx=><Line key={dx} x1={a+dx} y1={b-8} x2={a+dx} y2={b+3} stroke="#4b392c" strokeWidth={2}/>)}{block(a,b-5,13,6.5,3,'#9b7955','#624a34','#73563d')}</G>;return null});
function Person({x,y,zombie=false,phase=0,dir='se',moving=false,striking=false,variant=0}){const swing=moving?Math.sin(phase*Math.PI*2)*4:0,back=dir==='nw'||dir==='ne',skin=zombie?'#8a9479':'#c4a07d',shirt=zombie?['#796151','#696e60','#665653','#65707b'][variant%4]:'#516e7b';return <G><Ellipse cx={x+3} cy={y+2} rx={10} ry={4} fill="#101510" opacity={.45}/>{[-1,1].map(side=><G key={side}><Line x1={x+side*2.7} y1={y-10} x2={x+side*3.4+swing*side} y2={y-2} stroke="#343c3d" strokeWidth={4} strokeLinecap="round"/><Line x1={x+side*3.4+swing*side} y1={y-2} x2={x+side*3.4+swing*side+2} y2={y-1} stroke="#222725" strokeWidth={3} strokeLinecap="round"/></G>)}<Rect x={x-5.3} y={y-23} width={10.6} height={14} rx={2} fill={shirt}/>{!zombie&&<Rect x={x+(back?-5:1)} y={y-22} width={5} height={10} rx={1.5} fill="#4a4937" stroke="#262b24" strokeWidth={.6}/>} {[-1,1].map(side=><G key={side}><Line x1={x+side*5} y1={y-21} x2={x+side*(zombie?9:6)+swing*side*.4} y2={y-(striking?21:zombie?15:12)} stroke={shirt} strokeWidth={3.2} strokeLinecap="round"/><Circle cx={x+side*(zombie?9:6)+swing*side*.4} cy={y-(striking?21:zombie?15:12)} r={1.8} fill={skin}/></G>)}<Line x1={x-3.5} y1={y-12} x2={x+3.5} y2={y-12} stroke='#293431' strokeWidth={1.2}/><Path d={'M '+(x-4)+' '+(y-22)+' l1 8 4 2'} stroke='#243330' strokeWidth={.8} fill='none' opacity={.6}/><Circle cx={x} cy={y-28} r={5} fill={skin}/><Path d={'M '+(x-5)+' '+(y-28)+' q 0 -7 8 -4 l 2 4 -3 -1 -5 -1z'} fill={zombie?'#596153':'#3e322a'}/>{!back&&<G><Circle cx={x-1.6} cy={y-27} r={.55} fill="#28312d"/><Circle cx={x+1.6} cy={y-27} r={.55} fill="#28312d"/></G>}</G>}
// Interpolate every moving actor, using one 30Hz animation scheduler. Stop when settled.
const coords=a=>V.pos(a.x,a.y);
function snapshot(s){return [{...s.player,id:'player',strike:s.strike||0,zombie:false},...s.zombies.map(z=>({...z,strike:z.strike||0,zombie:true}))];}
function initial(s){return snapshot(s).map(a=>({...a,point:coords(a),phase:0,moving:false,striking:false}));}
export default function World({s,zoom=1,detail=true,active=true}){
 const [frame,setFrame]=useState(()=>initial(s));const last=useRef(frame);
 const signature=snapshot(s).map(a=>[a.id,a.x,a.y,a.dir,a.strike].join(':')).join('|');
 useEffect(()=>{const target=snapshot(s),previous=new Map(last.current.map(a=>[a.id,a]));if(!active){const settled=initial(s);last.current=settled;setFrame(settled);return;}const motions=target.map(a=>{const p=previous.get(a.id),to=coords(a),from=p?.point||to;return {...a,from,to,phase0:p?.phase||0,walk:from[0]!==to[0]||from[1]!==to[1],hit:!!p&&a.strike!==p.strike};});
 const duration=motions.some(a=>a.hit)?230:190;let start=null,id,lastTime=-Infinity;const step=now=>{if(start===null)start=now;const t=Math.min(1,(now-start)/duration);if(now-lastTime>=30||t===1){const next=motions.map(a=>({...a,point:V.actorPoint(a.from,a.to,V.smooth(t)),phase:(a.phase0+t*.8)%1,moving:a.walk&&t<1,striking:a.hit&&t<.8}));last.current=next;setFrame(next);lastTime=now;}if(t<1)id=requestAnimationFrame(step);};id=requestAnimationFrame(step);return()=>cancelAnimationFrame(id);
 },[signature,active]);
 const player=frame.find(a=>a.id==='player'),[cx,cy]=player?.point||coords(s.player),width=450/zoom,height=290/zoom;
 const light=V.daylight(s.tick),inside=E.floors.has(E.key(s.player.x,s.player.y)),looted=new Set(s.looted);
 // Culling only uses the static scene and camera; depth sorting only includes actual scenery and actors.
 const viewChunks=chunks.filter(c=>c.maxX>=cx-width/2-24&&c.minX<=cx+width/2+24&&c.maxY>=cy-height/2-12&&c.minY<=cy+height/2+12);
 const near=(a,b)=>Math.abs(a-cx)<width/2+45&&Math.abs(b-cy)<height/2+60;
 const scene=props.filter(q=>near(...pos(q.x,q.y))).map(q=>({q,depth:q.x+q.y,key:E.key(q.x,q.y)}));
 for(const a of frame)if(near(...a.point))scene.push({a,depth:a.point[1]/11.5,key:'actor-'+a.id});
 scene.sort((a,b)=>a.depth-b.depth||Number(!!a.a)-Number(!!b.a));
 return <Svg width="100%" height="100%" viewBox={`${cx-width/2} ${cy-height/2} ${width} ${height}`} preserveAspectRatio="xMidYMid slice"><Rect x={cx-width/2} y={cy-height/2} width={width} height={height} fill="#1d291e"/>{viewChunks.map(c=><GroundChunk key={c.id} chunk={c} detail={detail}/>)}{scene.map(o=>o.a?<Person key={o.key} x={o.a.point[0]} y={o.a.point[1]} zombie={o.a.zombie} variant={Number(o.a.id)||0} dir={o.a.dir} moving={o.a.moving} phase={o.a.phase} striking={o.a.striking}/>:<Scenery key={o.key} x={o.q.x} y={o.q.y} detail={detail} looted={looted.has(crates.get(o.key))} fade={inside&&E.dist(o.q,s.player)<=3&&o.depth>=s.player.x+s.player.y}/>)}{light.warmth>0&&<Rect x={cx-width/2} y={cy-height/2} width={width} height={height} fill="#bc7848" opacity={light.warmth}/>} {light.darkness>0&&<Rect x={cx-width/2} y={cy-height/2} width={width} height={height} fill="#101c48" opacity={light.darkness}/>}</Svg>;
}
