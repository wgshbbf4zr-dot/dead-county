const {test}=require('node:test');const a=require('node:assert/strict');const e=require('../src/engine');
test('spawn is passable and all zombies start on valid tiles',()=>{let s=e.fresh();a.ok(e.passable(s.player.x,s.player.y));for(const z of s.zombies)a.ok(e.passable(z.x,z.y));});
test('movement and wall collision',()=>{let s=e.fresh();s=e.act(s,{type:'move',dx:1,dy:0});a.equal(s.player.x,5);s=e.act(s,{type:'move',dx:1,dy:0});a.equal(s.player.x,5)});
test('loot only once',()=>{let s=e.fresh();s.player.x=4;s.player.y=4;s=e.act(s,{type:'loot'});a.equal(s.bag.food,4);s=e.act(s,{type:'loot'});a.equal(s.bag.food,4)});
test('consumption clamps and decrements',()=>{let s=e.act(e.fresh(),{type:'use',item:'food'});a.equal(s.player.food,100);a.equal(s.bag.food,0)});
test('zombie attack, damage and kill cooldown',()=>{let s=e.fresh();s.zombies=[{id:1,x:4,y:4,hp:2}];s=e.act(s,{type:'attack'});a.equal(s.zombies[0].hp,1);s=e.act(s,{type:'attack'});a.equal(s.zombies[0].hp,1);s=e.act(e.act(s,{type:'tick'}),{type:'tick'});s=e.act(s,{type:'attack'});a.equal(s.kills,1);a.equal(s.zombies.length,0)});
test('zombie follows around walls',()=>{let s=e.fresh();s.zombies=[{id:1,x:4,y:7,hp:2}];for(let i=0;i<8;i++)s=e.act(s,{type:'tick'});a.equal(e.dist(s.zombies[0],s.player),1)});
test('death and restart',()=>{let s=e.fresh();s.player.hp=5;s.zombies=[{id:1,x:4,y:4,hp:2}];for(let i=0;i<4;i++)s=e.act(s,{type:'tick'});a.ok(s.dead);a.equal(e.act(s,{type:'move',dx:1,dy:0}),s);a.equal(e.act(s,{type:'restart'}).player.hp,100)});
test('time and survival needs progress',()=>{let s=e.fresh();s.zombies=[];for(let i=0;i<1440;i++)s=e.act(s,{type:'tick'});a.ok(e.clock(s).night);a.ok(s.player.water<90)});
