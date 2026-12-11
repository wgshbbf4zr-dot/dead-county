// Column-major WebGL camera matrices; game y maps to 3D z.
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const sub=(a,b)=>a.map((v,i)=>v-b[i]);
function norm(a){const n=Math.hypot(...a);if(n<1e-8)throw Error('Degenerate vector');return a.map(v=>v/n);}
function lookAt(eye,target,up=[0,1,0]){const z=norm(sub(eye,target)),x=norm(cross(up,z)),y=cross(z,x);return new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot(x,eye),-dot(y,eye),-dot(z,eye),1]);}
function perspective(fov,aspect,near=.1,far=100){if(!(aspect>0&&near>0&&far>near&&fov>0&&fov<Math.PI))throw Error('Invalid camera');const f=1/Math.tan(fov/2);return new Float32Array([f/aspect,0,0,0,0,f,0,0,0,0,(far+near)/(near-far),-1,0,0,2*far*near/(near-far),0]);}
function mul(a,b){const out=new Float32Array(16);for(let col=0;col<4;col++)for(let row=0;row<4;row++)for(let k=0;k<4;k++)out[col*4+row]+=a[k*4+row]*b[col*4+k];return out;}
function project(m,p){const v=[...p,1],q=[0,0,0,0];for(let i=0;i<4;i++)for(let j=0;j<4;j++)q[i]+=m[j*4+i]*v[j];return q.map((n,i)=>i===3?n:n/q[3]);}
function camera(center,yaw,pitch,zoom,aspect){const d=15/Math.max(.8,Math.min(1.8,zoom)),h=Math.sin(pitch)*d,r=Math.cos(pitch)*d;const target=[center[0],center[1]+.65,center[2]],eye=[target[0]+Math.sin(yaw)*r,target[1]+h,target[2]+Math.cos(yaw)*r];return {eye,target,matrix:mul(perspective(Math.PI/3,aspect,.1,95),lookAt(eye,target))};}
function screenMove(x,y,yaw,auto=true){const n=Math.hypot(x,y);if(!Number.isFinite(n)||n<7)return null;const a=x*Math.cos(yaw)+y*Math.sin(yaw),b=-x*Math.sin(yaw)+y*Math.cos(yaw),angle=Math.round(Math.atan2(b,a)/(Math.PI/4))*Math.PI/4;return {dx:Math.round(Math.cos(angle))||0,dy:Math.round(Math.sin(angle))||0,run:auto&&n>=42};}
const facingAngle={s:Math.PI/4,se:Math.PI/2,e:3*Math.PI/4,ne:Math.PI,n:-3*Math.PI/4,nw:-Math.PI/2,w:-Math.PI/4,sw:0};
module.exports={dot,cross,norm,lookAt,perspective,mul,project,camera,screenMove,facingAngle};

function orbit(yaw,pitch,dx,dy){return {yaw:((yaw-dx*.009)%(2*Math.PI)+2*Math.PI)%(2*Math.PI),pitch:Math.max(.42,Math.min(1.2,pitch+dy*.006))};}
module.exports={...module.exports,orbit};
