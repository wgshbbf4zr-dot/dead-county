// The 3D viewport stays edge-to-edge; only interactive overlays respect safe areas.
const finite=v=>Number.isFinite(v)?Math.max(0,v):0;
function layout(width,height,insets={}){
 const w=finite(width),h=finite(height),left=finite(insets.left)+6,right=finite(insets.right)+6,top=finite(insets.top)+4,bottom=finite(insets.bottom)+6;
 const safeWidth=Math.max(0,w-left-right),compact=safeWidth<650;
 return {viewport:{width:w,height:h},left,right,top,bottom,compact,header:{top,left,right},hud:{top:top+48,left,width:Math.max(0,Math.min(390,safeWidth*.48))},zoom:{top:top+48,right},map:{top:top+83,left},message:{top:top+84,left:left+110,right:right+12},controls:{bottom,left,right},panel:{paddingTop:top+4,paddingBottom:bottom+4,paddingLeft:left+4,paddingRight:right+4}};
}
function lookPoint(x,y,width){return {x:x+finite(width)/2,y};}
module.exports={layout,lookPoint};
