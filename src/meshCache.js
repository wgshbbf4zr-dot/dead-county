const M=require('./math3d');
// Bounded pose mesh cache: reusable local geometry; no gameplay coordinates cached.
function create(build,maxFloats=1500000){const entries=new Map();let total=0,hits=0,misses=0;
function get(key,make){if(entries.has(key)){const v=entries.get(key);entries.delete(key);entries.set(key,v);hits++;return v;}misses++;const v=make();if(v.length<=maxFloats){while(total+v.length>maxFloats&&entries.size){const k=entries.keys().next().value;total-=entries.get(k).length;entries.delete(k);}entries.set(key,v);total+=v.length;}return v;}
function append(out,a,x,y,z,phase,moving,strike,detail,renderYaw){const f=moving?Math.round(phase*24)%24:0,k=Math.round(strike*12),e=a.equipped||{},gear=['outer','body','legs','feet','head','weapon'].map(s=>e[s]||'').join('/'),key=[a.dir,a.variant||0,!!a.zombie,a.variantType||'walker',!!a.windupUntil,!!a.hasBag,gear,detail,moving,f,k].join('|');const data=get(key,()=>{const v=[];build(v,a,0,0,0,f/24,moving,k/12,detail);return new Float32Array(v);});const angle=Number.isFinite(renderYaw)?renderYaw-(M.facingAngle[a.dir]||0):0,c=Math.cos(angle),s=Math.sin(angle);for(let i=0;i<data.length;i+=6)out.push(data[i]*c+data[i+2]*s+x,data[i+1]+y,-data[i]*s+data[i+2]*c+z,data[i+3],data[i+4],data[i+5]);}
return {append,stats:()=>({entries:entries.size,total,hits,misses})};}
module.exports={create};
