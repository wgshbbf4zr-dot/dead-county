const W=require('./county');
const ZOOMS=[9,15,23],DEFAULTS={range:15,orientation:'north'};
const palette={grass:'#34483b',tree:'#23392e',field:'#887448',road:'#8f9798',path:'#9a8b71',floor:'#bcae91',wall:'#555951',window:'#75a8b2',door:'#a27b4f',stairs:'#d7c58c',roof:'#858b88',void:'#17201d'};
const heading={ne:0,e:45,se:90,s:135,sw:180,w:225,nw:270,n:315};
function settings(v={}){return {range:ZOOMS.includes(v.range)?v.range:DEFAULTS.range,orientation:v.orientation==='camera'?'camera':'north'};}
function anchor(p){return {x:Math.floor(p.x/4)*4,y:Math.floor(p.y/4)*4,z:p.z};}
function rotation(orientation,yaw){return orientation==='camera'&&Number.isFinite(yaw)?yaw*180/Math.PI:0;}
function rotate(x,y,degrees){const a=degrees*Math.PI/180;return {x:x*Math.cos(a)-y*Math.sin(a),y:x*Math.sin(a)+y*Math.cos(a)};}
function point(p,t,range,degrees=0,limit=43){if(!t||!Number.isFinite(t.x)||!Number.isFinite(t.y))return null;const v=rotate((t.x-p.x)*44/range,(t.y-p.y)*44/range,degrees),d=Math.hypot(v.x,v.y),k=d>limit?limit/d:1;return {x:50+v.x*k,y:50+v.y*k,edge:d>limit,angle:Math.atan2(v.x,-v.y)*180/Math.PI,distance:Math.hypot(t.x-p.x,t.y-p.y)};}
function terrain(p,range){const a=anchor(p),r=Math.ceil(range*1.14)+6,paths={},details={};const add=(m,c,d)=>m[c]=(m[c]||'')+d+' ';
for(let y=a.y-r;y<=a.y+r;y++)for(let x=a.x-r;x<=a.x+r;x++){const t=W.tile(x,y,p.z),color=palette[t.kind]||palette.void;add(paths,color,'M'+(x-a.x-.5)+' '+(y-a.y-.5)+'h1v1h-1Z');if(t.kind==='road'&&t.lane&&t.r%3!==0)add(details,'#c7c3a5',t.laneAxis==='y'?'M'+(x-a.x)+' '+(y-a.y-.28)+'v.56':'M'+(x-a.x-.28)+' '+(y-a.y)+'h.56');if(t.kind==='tree')add(details,'#597050','M'+(x-a.x-.17)+' '+(y-a.y)+'h.34');}
return {anchor:a,paths,details,r};}
function localMarkers(s,range){const p=s.player,near=t=>t.z===p.z&&Math.hypot(t.x-p.x,t.y-p.y)<=range;return [...Object.values(s.world?.vehicles||{}).filter(near).map(t=>({...t,kind:'car'})),...Object.values(s.world?.people||{}).filter(near).map(t=>({...t,kind:'person'}))].slice(0,30);}
module.exports={ZOOMS,DEFAULTS,palette,heading,settings,anchor,rotation,rotate,point,terrain,localMarkers};
