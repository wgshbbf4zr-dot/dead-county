const {test}=require('node:test');const a=require('node:assert/strict');const e=require('../src/engine');
test('spawn is passable and all zombies start on valid tiles',()=>{let s=e.fresh();a.ok(e.passable(s.player.x,s.player.y));for(const z of s.zombies)a.ok(e.passable(z.x,z.y));});
test('movement and wall collision',()=>{let s=e.fresh();s=e.act(s,{type:'move',dx:1,dy:0});a.equal(s.player.x,5);s=e.act(s,{type:'move',dx:1,dy:0});a.equal(s.player.x,5)});
test('loot only once',()=>{let s=e.fresh();s.player.x=4;s.player.y=4;s=e.act(s,{type:'loot'});a.equal(s.bag.food,4);s=e.act(s,{type:'loot'});a.equal(s.bag.food,4)});
test('consumption clamps and decrements',()=>{let s=e.act(e.fresh(),{type:'use',item:'food'});a.equal(s.player.food,100);a.equal(s.bag.food,0)});
test('zombie attack, damage and kill cooldown',()=>{let s=e.fresh();s.zombies=[{id:1,x:4,y:4,hp:2}];s=e.act(s,{type:'attack'});a.equal(s.zombies[0].hp,1);s=e.act(s,{type:'attack'});a.equal(s.zombies[0].hp,1);s=e.act(e.act(s,{type:'tick'}),{type:'tick'});s=e.act(s,{type:'attack'});a.equal(s.kills,1);a.equal(s.zombies.length,0)});
test('zombie follows around walls',()=>{let s=e.fresh();s.zombies=[{id:1,x:4,y:7,hp:2}];for(let i=0;i<8;i++)s=e.act(s,{type:'tick'});a.equal(e.dist(s.zombies[0],s.player),1)});
test('death and restart',()=>{let s=e.fresh();s.player.hp=5;s.zombies=[{id:1,x:4,y:4,hp:2}];for(let i=0;i<4;i++)s=e.act(s,{type:'tick'});a.ok(s.dead);a.equal(e.act(s,{type:'move',dx:1,dy:0}),s);a.equal(e.act(s,{type:'restart'}).player.hp,100)});
test('time and survival needs progress',()=>{let s=e.fresh();s.zombies=[];for(let i=0;i<1440;i++)s=e.act(s,{type:'tick'});a.ok(e.clock(s).night);a.ok(s.player.water<90)});

const v=require('../src/visual');
test('joystick maps four directions and dead zone',()=>{a.equal(v.joystick(2,2),null);a.deepEqual(v.joystick(-22,-11),[-1,0]);a.deepEqual(v.joystick(22,-11),[0,-1]);a.deepEqual(v.joystick(-22,11),[0,1]);a.deepEqual(v.joystick(22,11),[1,0])});
test('movement sets facing and retains save version',()=>{let s=e.act(e.fresh(),{type:'move',dx:1,dy:0});a.equal(s.player.dir,'se');a.equal(s.version,1);delete s.player.dir;s=e.act(s,{type:'move',dx:-1,dy:0});a.equal(s.player.dir,'nw')});
test('interpolation and projection',()=>{a.equal(v.lerp(0,10,.5),5);a.equal(v.lerp(0,10,2),10);a.deepEqual(v.pos(1,0),[23,11.5])});
test('simulation keeps positions valid',()=>{let s=e.fresh();for(let i=0;i<2400&&!s.dead;i++){const [dx,dy]=[[1,0],[0,1],[-1,0],[0,-1]][Math.floor(i/9)%4];s=e.act(s,{type:'move',dx,dy});s=e.act(s,{type:'tick'});a.ok(e.passable(s.player.x,s.player.y));for(const z of s.zombies)a.ok(e.passable(z.x,z.y));a.ok(s.player.hp>=0&&s.player.hp<=100)}});

test('all houses have clear exit corridors and reachable exterior',()=>{for(const h of e.houses){const y=h.y+h.h;for(const [x,yy] of [[h.door,y-1],[h.door,y],[h.door,y+1],[h.door-1,y],[h.door+1,y]]){a.ok(e.passable(x,yy));a.ok(!e.trees.has(e.key(x,yy)));}let s=e.fresh();s.zombies=[];s.player.x=h.door;s.player.y=y-2;for(let i=0;i<3;i++)s=e.act(s,{type:'move',dx:0,dy:1});a.equal(s.player.y,y+1);}});
test('spawn can reach exterior and every supply',()=>{const p=e.fresh().player,d=e.distanceField(p);a.ok(d[7*e.SIZE+4]>=0);for(const q of e.supplies)a.ok(d[q.y*e.SIZE+q.x]>=0)});
test('shared reverse path field is cached and shortest steps decrease distance',()=>{const p=e.fresh().player,d=e.distanceField(p);a.equal(d,e.distanceField(p));for(let y=0;y<e.SIZE;y++)for(let x=0;x<e.SIZE;x++){const i=y*e.SIZE+x;if(e.passable(x,y)&&d[i]>0){const n=e.pathStep({x,y},p);a.ok(n);a.equal(d[n[1]*e.SIZE+n[0]],d[i]-1);}}a.notEqual(d,e.distanceField({x:4,y:4}))});
test('daylight fades and animation interpolation stays bounded',()=>{a.equal(v.daylight(0).darkness,0);a.equal(v.daylight(1680).darkness,.48);a.equal(v.smooth(-1),0);a.equal(v.smooth(2),1);a.deepEqual(v.actorPoint([0,5],[10,15],.5),[5,10])});
test('attack animation increments only for successful attacks',()=>{let s=e.fresh();s.zombies=[{id:1,x:4,y:4,hp:2}];s=e.act(s,{type:'attack'});a.equal(s.strike,1);s=e.act(s,{type:'attack'});a.equal(s.strike,1)});
