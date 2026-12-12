// The on-screen highlight and the actual action share the exact same target.
const E=require('./survival'),W=require('./county');
const directions={se:[1,0],nw:[-1,0],sw:[0,1],ne:[0,-1],s:[1,1],n:[-1,-1],e:[1,-1],w:[-1,1]};
const names={crate:'Supply crate',dresser:'Dresser',counter:'Counter',bookshelf:'Bookshelf',wardrobe:'Wardrobe',fridge:'Fridge',shelf:'Shelf',medicine:'Medicine cabinet',cabinet:'Cabinet',locker:'Locker',desk:'Desk',toolbox:'Toolbox',ground:'Dropped items',door:'Door',window:'Window'};
function choose(list,p){const [dx,dy]=directions[p.dir]||[0,0];return list.slice().sort((a,b)=>{const score=t=>{const x=t.x-p.x,y=t.y-p.y;return (x*dx+y*dy)*3-(Math.abs(x)+Math.abs(y));};return Number(!!b.hasItems)-Number(!!a.hasItems)||score(b)-score(a)||a.id.localeCompare(b.id);})[0]||null;}
function candidates(s){if(!s||s.dead||s.world?.riding)return {search:[],open:[]};const tiles=E.interactions(s),containers=new Map(E.listContainers(s).map(c=>[c.id,c])),search=[],open=[];
for(const t of tiles){const k=W.key(t.x,t.y,t.z),coords={x:t.x,y:t.y,z:t.z,key:k};for(const id of [t.container,'ground:'+k]){const c=containers.get(id);if(c)search.push({...coords,id,kind:'search',furniture:c.label,label:names[c.label]||c.label,hasItems:Object.values(c.items).some(n=>n>0)});}
if(t.kind==='door'||t.kind==='window'){const isOpen=s.changes[k]==='open',occupied=isOpen&&(W.key(s.player.x,s.player.y,s.player.z)===k||s.zombies.some(z=>W.key(z.x,z.y,z.z)===k));if(!occupied)open.push({...coords,id:k,kind:'open',furniture:t.kind,label:names[t.kind],isOpen});}}
return {search,open};}
function targets(s,preferred=null){const c=candidates(s);return {search:c.search.find(t=>t.id===preferred)||choose(c.search,s.player),open:c.open.find(t=>t.id===preferred)||choose(c.open,s.player)};}
function matches(s,t){if(!t)return false;return candidates(s)[t.kind]?.some(v=>v.id===t.id&&v.isOpen===t.isOpen)||false;}
function bounds(t){if(t.kind==='open')return {width:.98,depth:.98,height:2.55};if(t.furniture==='ground')return {width:.43,depth:.43,height:.16};const h={fridge:1.75,locker:1.75,wardrobe:1.75,medicine:1.75,bookshelf:1.55,shelf:1.55,cabinet:1.55,desk:.8,counter:.8}[t.furniture]||.65;return {width:1,depth:1,height:h};}
module.exports={targets,candidates,choose,matches,bounds};
