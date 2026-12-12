// The 3D viewport stays edge-to-edge; only interactive overlays respect safe areas.
const finite=v=>Number.isFinite(v)?Math.max(0,v):0;
function layout(width,height,insets={}){
 const w=finite(width),h=finite(height),left=finite(insets.left)+6,right=finite(insets.right)+6,top=finite(insets.top)+4,bottom=finite(insets.bottom)+6;
 const safeWidth=Math.max(0,w-left-right),compact=safeWidth<650,mapSize=compact?94:110;
 return {viewport:{width:w,height:h},left,right,top,bottom,compact,mapSize,header:{top,left,right},hud:{top:top+18,left,width:Math.max(0,Math.min(245,safeWidth*.44))},zoom:{top:top+48,right},map:{top:top+48,left},message:{top:top+48,left:left+mapSize+8,right:right+180},controls:{bottom,left,right},panel:{paddingTop:top+4,paddingBottom:bottom+4,paddingLeft:left+4,paddingRight:right+4}};
}
function lookPoint(x,y,width){return {x:x+finite(width)/2,y};}
module.exports={layout,lookPoint};
