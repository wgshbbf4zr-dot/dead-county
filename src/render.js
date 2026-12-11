// Pure rendering helpers shared by the world and regression suite.
function viewport(aspect,zoom){const a=Number.isFinite(aspect)&&aspect>0?aspect:450/290;const z=Math.max(.6,Math.min(2,Number.isFinite(zoom)?zoom:1));return {width:290*a/z,height:290/z};}
function cameraRegion(x,y,width,height,cell=48){const cx=Math.floor(x/cell)*cell,cy=Math.floor(y/cell)*cell;return {cx,cy,minX:cx-width/2-64,maxX:cx+cell+width/2+64,minY:cy-height/2-80,maxY:cy+cell+height/2+80};}
function inRegion(x,y,r){return x>=r.minX&&x<=r.maxX&&y>=r.minY&&y<=r.maxY;}
function quality(name){return name==='FAST'?{fine:false,frameMs:50}:name==='ULTRA'?{fine:true,frameMs:16}:{fine:true,frameMs:30};}
function samePosition(a,b){return !!a&&!!b&&a.x===b.x&&a.y===b.y;}
function screenPose(dir){return {side:dir==='nw'||dir==='sw'||dir==='w'?-1:1,back:dir==='nw'||dir==='ne'||dir==='n'};}
function walkPose(phase,moving,strike=0){return {swing:moving?Math.sin(phase*Math.PI*2)*4:0,bob:moving?Math.abs(Math.sin(phase*Math.PI*2))*1.6:0,punch:Math.sin(Math.PI*Math.max(0,Math.min(1,strike)))*9};}
module.exports={viewport,cameraRegion,inRegion,quality,samePosition,screenPose,walkPose};

/** Both inputs sorted by depth; scenery draws first on ties. */
function mergeScene(scenery,actors){let i=0,j=0;const out=[];while(i<scenery.length&&j<actors.length){if(scenery[i].depth<=actors[j].depth)out.push(scenery[i++]);else out.push(actors[j++]);}while(i<scenery.length)out.push(scenery[i++]);while(j<actors.length)out.push(actors[j++]);return out;}
function roadMark(x,y){const vertical=x>=9&&x<=11,horizontal=y>=8&&y<=10;if(vertical&&horizontal)return null;if(x===10)return [-9,4.5,9,-4.5];if(y===9)return [-9,-4.5,9,4.5];return null;}
function roadEdge(x,y){if(y<8||y>10){if(x===9)return [-23,0,0,11.5];if(x===11)return [0,-11.5,23,0];}if(x<9||x>11){if(y===8)return [0,-11.5,-23,0];if(y===10)return [23,0,0,11.5];}return null;}
function poseAt(m,t){const moving=!!m.walk&&t<1,striking=!!m.hit&&t<1;return {...m,point:[m.from[0]+(m.to[0]-m.from[0])*t,m.from[1]+(m.to[1]-m.from[1])*t],phase:m.walk?(m.phase0+t*.8)%1:m.phase0,moving,striking,strikePhase:striking?t:0};}
module.exports={...module.exports,mergeScene,roadMark,roadEdge,poseAt};
