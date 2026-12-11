// Pure rendering helpers shared by the world and regression suite.
function viewport(aspect,zoom){const a=Number.isFinite(aspect)&&aspect>0?aspect:450/290;const z=Math.max(.6,Math.min(2,Number.isFinite(zoom)?zoom:1));return {width:290*a/z,height:290/z};}
function cameraRegion(x,y,width,height,cell=48){const cx=Math.floor(x/cell)*cell,cy=Math.floor(y/cell)*cell;return {cx,cy,minX:cx-width/2-64,maxX:cx+cell+width/2+64,minY:cy-height/2-80,maxY:cy+cell+height/2+80};}
function inRegion(x,y,r){return x>=r.minX&&x<=r.maxX&&y>=r.minY&&y<=r.maxY;}
function quality(name){return name==='FAST'?{fine:false,frameMs:50}:name==='ULTRA'?{fine:true,frameMs:16}:{fine:true,frameMs:30};}
function samePosition(a,b){return !!a&&!!b&&a.x===b.x&&a.y===b.y;}
function screenPose(dir){return {side:dir==='nw'||dir==='sw'?-1:1,back:dir==='nw'||dir==='ne'};}
function walkPose(phase,moving,strike=0){return {swing:moving?Math.sin(phase*Math.PI*2)*4:0,bob:moving?Math.abs(Math.sin(phase*Math.PI*2))*1.6:0,punch:Math.sin(Math.PI*Math.max(0,Math.min(1,strike)))*9};}
module.exports={viewport,cameraRegion,inRegion,quality,samePosition,screenPose,walkPose};
