const test=require('node:test'); const assert=require('node:assert/strict');const fs=require('node:fs');const vm=require('node:vm');
const html=fs.readFileSync('tools/spine-node-timeline-editor.html','utf8');
function fn(name){const i=html.indexOf('function '+name+'(');assert.notEqual(i,-1);const start=html.indexOf('{',i);let d=0;for(let j=start;j<html.length;j++){if(html[j]==='{')d++;if(html[j]==='}'&&--d===0)return html.slice(i,j+1)}throw Error('unclosed')}

test('mesh bounds follow actual nontransparent pixels, cached until image source changes',()=>{
  let calls=0;const image={width:100,height:80,src:'a',complete:true};
  const pixels=new Uint8ClampedArray(100*80*4);pixels[(30*100+40)*4+3]=1;pixels[(40*100+59)*4+3]=255;
  const c={imageVisibleBoundsCache:new WeakMap(),imageToImageData:()=>{calls++;return {width:100,height:80,data:pixels}}};vm.createContext(c);vm.runInContext(fn('imageMeshBounds'),c);
  assert.deepEqual({...c.imageMeshBounds(image)},{left:40,top:30,right:60,bottom:41});c.imageMeshBounds(image);assert.equal(calls,1);
  image.src='b';c.imageMeshBounds(image);assert.equal(calls,2);
});

test('mesh bounds gracefully fall back for unreadable or empty images and do not cache unloaded images',()=>{
 const c={imageVisibleBoundsCache:new WeakMap(),imageToImageData:()=>{throw Error('tainted')}};vm.createContext(c);vm.runInContext(fn('imageMeshBounds'),c);
 const image={width:10,height:20,complete:false,src:'a'};assert.deepEqual({...c.imageMeshBounds(image)},{left:0,top:0,right:10,bottom:20});assert.equal(c.imageVisibleBoundsCache.has(image),false);
 image.complete=true;assert.deepEqual({...c.imageMeshBounds(image)},{left:0,top:0,right:10,bottom:20});
});

test('full skin mesh subdivides only visible pixels without shifting image coordinates',()=>{
 let src,dst;const bone={id:'b'},attachment={fullSkin:true,skinBoneIds:['b'],meshCols:4,meshRows:6,restPart:{x:5,y:8,rotation:0,scale:1,anchorX:0,anchorY:0}};
 const bounds={left:40,top:30,right:60,bottom:50};
 const ctx={state:{nodes:[bone]},resolveRestPartTransform:x=>x,worldPose:()=>({worldX:0,worldY:0,length:10,worldRotation:0,worldScaleX:1,worldScaleY:1}),restWorldPose:()=>({worldX:0,worldY:0,length:10,worldRotation:0,worldScaleX:1,worldScaleY:1}),endPoint:()=>({x:10,y:0}),imageMeshBounds:()=>bounds,imageMeshRowBounds:(_,b,rows)=>Array.from({length:rows+1},(_,row)=>({y:b.top+(b.bottom-b.top)*row/rows,left:b.left,right:b.right})),imagePointToFullSkinRest:(p,img,r)=>({x:p.x+r.x,y:p.y+r.y}),deformByAttachmentSegments:p=>p,drawTexturedMesh:(_,s,d)=>{src=s;dst=d},drawRestPartImage(){}};
 vm.createContext(ctx);vm.runInContext(fn('drawFullSkinAttachment'),ctx);ctx.drawFullSkinAttachment(attachment,{width:100,height:80},1,true);
 assert.equal(src.length,7);assert.equal(src[0].length,5);assert.deepEqual({...src[0][0]},{x:40,y:30});assert.deepEqual({...src[6][4]},{x:60,y:50});assert.deepEqual({...dst[0][0]},{x:45,y:38});
});
test('mesh rows follow the visible silhouette while keeping regular interior divisions',()=>{
  const width=12,height=12,pixels=new Uint8ClampedArray(width*height*4);
  for(let y=2;y<10;y++){const halfWidth=y<6?y-1:10-y;for(let x=6-halfWidth;x<6+halfWidth;x++)pixels[(y*width+x)*4+3]=255;}
  const image={width,height,src:'silhouette',complete:true};const c={imageVisibleBoundsCache:new WeakMap(),imageToImageData:()=>({width,height,data:pixels})};vm.createContext(c);
  vm.runInContext(fn('imageMeshBounds')+'\n'+fn('imageMeshRowBounds'),c);
  const bounds=c.imageMeshBounds(image);const rows=c.imageMeshRowBounds(image,bounds,4);
  assert.equal(rows.length,5);assert.equal(rows[0].y,2);assert.equal(rows[4].y,10);
  assert.ok(rows[1].right-rows[1].left < rows[2].right-rows[2].left);
  assert.ok(rows[3].right-rows[3].left > rows[4].right-rows[4].left);
  assert.equal(rows[2].left,2);assert.equal(rows[2].right,10);
});

test('full skin mesh maps each regular interior row to its silhouette span',()=>{
 let src;const bone={id:'b'},attachment={fullSkin:true,skinBoneIds:['b'],meshCols:4,meshRows:6,restPart:{x:0,y:0,rotation:0,scale:1,anchorX:0,anchorY:0}};
 const rowBounds=Array.from({length:7},(_,row)=>({y:row*4/6,left:row===0||row===6?4:row===3?1:2,right:row===0||row===6?8:row===3?11:10}));
 const ctx={state:{nodes:[bone]},resolveRestPartTransform:x=>x,worldPose:()=>({worldX:0,worldY:0,length:10,worldRotation:0,worldScaleX:1,worldScaleY:1}),restWorldPose:()=>({worldX:0,worldY:0,length:10,worldRotation:0,worldScaleX:1,worldScaleY:1}),endPoint:()=>({x:10,y:0}),imageMeshBounds:()=>({left:1,top:0,right:11,bottom:4}),imageMeshRowBounds:()=>rowBounds,imagePointToFullSkinRest:p=>p,deformByAttachmentSegments:p=>p,drawTexturedMesh:(_,s)=>src=s,drawRestPartImage(){}};
 vm.createContext(ctx);vm.runInContext(fn('drawFullSkinAttachment'),ctx);ctx.drawFullSkinAttachment(attachment,{width:12,height:5},1,true);
 assert.equal(src.length,7);assert.equal(src[0].length,5);
 assert.deepEqual({...src[0][0]},{x:4,y:0});assert.deepEqual({...src[0][4]},{x:8,y:0});
 assert.deepEqual({...src[3][0]},{x:1,y:2});assert.deepEqual({...src[3][4]},{x:11,y:2});
 assert.deepEqual({...src[6][0]},{x:4,y:4});assert.deepEqual({...src[6][4]},{x:8,y:4});
});
