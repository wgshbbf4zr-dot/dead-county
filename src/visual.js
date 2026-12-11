const pos=(x,y)=>[(x-y)*23,(x+y)*11.5];
function joystick(x,y){if(!Number.isFinite(x)||!Number.isFinite(y)||Math.hypot(x,y)<9)return null;const a=x/23+y/11.5,b=-x/23+y/11.5;return Math.abs(a)>=Math.abs(b)?[Math.sign(a),0]:[0,Math.sign(b)];}
const facing=(dx,dy)=>dx&&dy?(dx===dy?(dx>0?'s':'n'):(dx>0?'e':'w')):dx===1?'se':dx===-1?'nw':dy===1?'sw':'ne';
const lerp=(a,b,t)=>a+(b-a)*Math.max(0,Math.min(1,t));
const hash=(x,y)=>((x*73856093^y*19349663)>>>0)%997;
module.exports={pos,joystick,facing,lerp,hash};

function daylight(tick){const m=(480+Math.floor(tick/2))%1440;const darkness=m<300||m>=1260?.48:m<420?.48*(420-m)/120:m>=1080?.48*(m-1080)/180:0;const warmth=Math.max(0,1-Math.min(Math.abs(m-390),Math.abs(m-1140))/90)*.14;return {darkness,warmth};}
function smooth(t){t=Math.max(0,Math.min(1,t));return t*t*(3-2*t);}
function actorPoint(a,b,t){return [lerp(a[0],b[0],t),lerp(a[1],b[1],t)];}
module.exports={...module.exports,daylight,smooth,actorPoint};
