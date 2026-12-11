const pos=(x,y)=>[(x-y)*23,(x+y)*11.5];
function joystick(x,y){if(!Number.isFinite(x)||!Number.isFinite(y)||Math.hypot(x,y)<9)return null;const a=x/23+y/11.5,b=-x/23+y/11.5;return Math.abs(a)>=Math.abs(b)?[Math.sign(a),0]:[0,Math.sign(b)];}
const facing=(dx,dy)=>dx===1?'se':dx===-1?'nw':dy===1?'sw':'ne';
const lerp=(a,b,t)=>a+(b-a)*Math.max(0,Math.min(1,t));
const hash=(x,y)=>((x*73856093^y*19349663)>>>0)%997;
module.exports={pos,joystick,facing,lerp,hash};
