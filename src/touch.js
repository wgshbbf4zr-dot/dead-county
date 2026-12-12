// Touch settings and tap-vs-drag recognition, independent of React Native.
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const defaults={sensitivity:1,invertY:false,showHints:true,floating:true};
function settings(v={}){return {sensitivity:Number.isFinite(v.sensitivity)?clamp(v.sensitivity,.5,2):1,invertY:v.invertY===true,showHints:v.showHints!==false,floating:v.floating!==false};}
function gesture(x,y,now){return {x,y,startX:x,startY:y,started:now,travel:0};}
function advance(g,x,y){const dx=x-g.x,dy=y-g.y;return {...g,x,y,dx,dy,travel:Math.max(g.travel,Math.hypot(x-g.startX,y-g.startY))};}
function tap(g,now){return g.travel<9&&now-g.started<350;}
function stick(x,y,r=43){const n=Math.hypot(x,y),k=n>r?r/n:1;return [x*k,y*k];}
function pick(points,x,y){return points.filter(p=>p.visible&&Math.hypot(p.x-x,p.y-y)<=Math.max(24,p.radius||0)).sort((a,b)=>Math.hypot(a.x-x,a.y-y)-Math.hypot(b.x-x,b.y-y)||a.depth-b.depth)[0]||null;}
module.exports={defaults,settings,gesture,advance,tap,stick,pick};
