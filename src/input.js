const WALK_MS=140,RUN_MS=90,TURN_MS=65;
function direction(x,y,auto=true){if(!Number.isFinite(x)||!Number.isFinite(y)||Math.hypot(x,y)<7)return null;const a=x/23+y/11.5,b=-x/23+y/11.5;const [dx,dy]=Math.abs(a)>=Math.abs(b)?[Math.sign(a),0]:[0,Math.sign(b)];return {dx,dy,run:auto&&Math.hypot(x,y)>=42};}
function create(){return {dir:null,lastMove:-Infinity,lastDir:null,attackHeld:false,attackUntil:-Infinity,lastAttack:-Infinity};}
function due(c,now,energy){if(!c.dir)return null;const d=c.dir,run=d.run&&energy>=5,change=!c.lastDir||c.lastDir.dx!==d.dx||c.lastDir.dy!==d.dy;if(now-c.lastMove<(change?TURN_MS:run?RUN_MS:WALK_MS))return null;c.lastMove=now;c.lastDir=d;return {type:'move',dx:d.dx,dy:d.dy,run};}
function set(c,d,now,energy){c.dir=d;if(!d){c.lastDir=null;return null;}return due(c,now,energy);}
function attackStart(c,now){c.attackHeld=true;c.attackUntil=now+350;c.lastAttack=now;return {type:'attack'};}
function attackEnd(c){c.attackHeld=false;}
function attackDue(c,now){if((!c.attackHeld&&now>c.attackUntil)||now-c.lastAttack<85)return null;c.lastAttack=now;return {type:'attack',quiet:true};}
function reset(c){Object.assign(c,create());}
module.exports={WALK_MS,RUN_MS,TURN_MS,direction,create,due,set,attackStart,attackEnd,attackDue,reset};
