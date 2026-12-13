// Camera smoothing and frame pacing are independent of React rendering.
const M=require('./math3d');
const wrap=a=>((a%(2*Math.PI))+2*Math.PI)%(2*Math.PI);
function angleDelta(from,to){return Math.atan2(Math.sin(to-from),Math.cos(to-from));}
function easeCamera(previous,target,dt){const f=1-Math.exp(-Math.max(0,Math.min(.1,dt))*24);return {yaw:wrap(previous.yaw+angleDelta(previous.yaw,target.yaw)*f),pitch:previous.pitch+(target.pitch-previous.pitch)*f};}
function frameInterval(quality){return quality==='FAST'?1000/30:1000/60;}
function dueFrame(now,previous,quality){const step=frameInterval(quality),elapsed=now-previous;return elapsed>=step-1.2?{draw:true,next:now-Math.max(0,elapsed%step)}:{draw:false,next:previous};}
function inputDirection(raw,camera,autoRun){return raw?M.screenMove(raw[0],raw[1],camera.yaw,autoRun):null;}
function moveActor(old,target,dt,active=true){const facing=M.facingAngle[target.dir]||0;if(!old||old.z!==target.z)return {x:target.x,y:target.y,z:target.z,yaw:facing,phase:0,strike:target.strike||0,pulse:0,moving:false};const alpha=active?1-Math.exp(-Math.max(0,Math.min(.1,dt))*20):1;const dx=target.x-old.x,dy=target.y-old.y,moving=Math.hypot(dx,dy)>.018;const x=moving?old.x+dx*alpha:target.x,y=moving?old.y+dy*alpha:target.y;const yaw=wrap((old.yaw??facing)+angleDelta(old.yaw??facing,facing)*(active?1-Math.exp(-Math.max(0,Math.min(.1,dt))*26):1));return {x,y,z:target.z,yaw,phase:(old.phase+(moving?Math.min(.20,Math.hypot(x-old.x,y-old.y)*.65):0))%1,strike:target.strike||0,pulse:(target.strike||0)!==old.strike?1:Math.max(0,old.pulse-dt*4),moving};}
module.exports={wrap,angleDelta,easeCamera,frameInterval,dueFrame,inputDirection,moveActor};

// Hysteresis reduces costly actor meshes only after sustained missed frame budgets.
function actorBudget(previous,dt,quality,active=true){const max=quality==='ULTRA'?12:quality==='HD'?6:0,min=quality==='ULTRA'?3:1;if(!active||!max||!previous||previous.quality!==quality)return {quality,cap:max,slow:0,fast:0,mean:1/60};const mean=previous.mean*.9+Math.min(.1,Math.max(0,dt))*.1,slow=mean>.024?previous.slow+1:0,fast=mean<.018?previous.fast+1:0;let cap=previous.cap;if(slow>=10&&cap>min)return {quality,cap:cap-1,slow:0,fast:0,mean};if(fast>=90&&cap<max)return {quality,cap:cap+1,slow:0,fast:0,mean};return {quality,cap,slow,fast,mean};}
module.exports={...module.exports,actorBudget};
