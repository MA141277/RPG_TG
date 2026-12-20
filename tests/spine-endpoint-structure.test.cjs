const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync('tools/spine-node-timeline-editor.html', 'utf8');
function fn(name) {
  const i=source.indexOf('function '+name+'('); assert.notEqual(i,-1,`missing ${name}`); const start=source.indexOf('{',i); let depth=0;
  for(let j=start;j<source.length;j++){if(source[j]==='{')depth++;if(source[j]==='}'&&--depth===0)return source.slice(i,j+1)}
  throw Error('unclosed '+name);
}
test('start-anchored bones share the same joint, including ancestors; old data defaults to end', () => {
  const nodes=[{id:'a',parentId:null},{id:'b',parentId:'a'},{id:'c',parentId:'b',parentEndpoint:'start'}];
  const ctx={state:{nodes}, effectiveParentIdForNode:n=>n.parentId}; vm.createContext(ctx);
  vm.runInContext(fn('startJointId')+'\n'+fn('endJointId'),ctx);
  assert.equal(ctx.startJointId(nodes[2]),'end:a');
  assert.equal(ctx.startJointId(nodes[1]),'end:a');
  assert.equal(ctx.startJointId(nodes[0]),'base:a');
});
test('parent anchor selects the start or legacy end', () => {
  const ctx={endPoint:p=>({x:p.worldX+p.length,y:p.worldY})};vm.createContext(ctx);
  vm.runInContext(fn('boneParentAnchor'),ctx);
  const p={worldX:3,worldY:4,length:20};
  assert.deepEqual({...ctx.boneParentAnchor({parentEndpoint:'start'},p)},{x:3,y:4});
  assert.deepEqual({...ctx.boneParentAnchor({},p)},{x:23,y:4});
});
test('from-node tool requests an actual endpoint before accepting the new tip', () => {
  assert.match(fn('handleBindingBoneToolClick'), /findBoneEndpointAtPoint\(point\)/);
  assert.match(fn('handleBindingBoneToolClick'), /pendingBoneParent/);
  assert.match(source, /parentEndpoint: node\.parentEndpoint === "start"/);
});

test('rigid transforms round trip without inheriting parent scale', () => {
  const ctx={}; vm.createContext(ctx); vm.runInContext(fn('rigidPointToWorld')+'\n'+fn('rigidPointToLocal'),ctx);
  const parent={x:20,y:30,rotation:90,scale:5};
  const world=ctx.rigidPointToWorld(parent,{x:10,y:0});
  assert.ok(Math.abs(world.x-20)<1e-8 && Math.abs(world.y-40)<1e-8);
  const local=ctx.rigidPointToLocal(parent,world);
  assert.ok(Math.abs(local.x-10)<1e-8 && Math.abs(local.y)<1e-8);
});
test('changing parent rejects descendants and preserves position and orientation', () => {
  const root={id:'root',attachment:{fullSkin:true,restPart:{x:10,y:20,rotation:15,scale:2}}};
  const child={id:'child',attachment:{fullSkin:true,restPart:{x:20,y:35,rotation:35,scale:1}}};
  const ctx={state:{nodes:[root,child]}, worldPose:()=>null, restWorldPose:()=>null};vm.createContext(ctx);
  vm.runInContext(['rigidPointToWorld','rigidPointToLocal','rigidParentPose','resolveRestPartTransform','wouldCreatePieceParentCycle','setPieceRigidParent'].map(fn).join('\n'),ctx);
  const before=ctx.resolveRestPartTransform(child.attachment.restPart);
  assert.equal(ctx.setPieceRigidParent(child,'piece',root.id),true);
  const after=ctx.resolveRestPartTransform(child.attachment.restPart);
  assert.ok(Math.abs(before.x-after.x)<1e-8 && Math.abs(before.y-after.y)<1e-8);
  assert.equal(before.rotation,after.rotation); assert.equal(after.scale,1);
  assert.equal(ctx.setPieceRigidParent(root,'piece',child.id),false);
  root.attachment.restPart.rotation=105;
  const moved=ctx.resolveRestPartTransform(child.attachment.restPart);
  assert.ok(Math.abs(moved.x - -5)<1e-8 && Math.abs(moved.y-30)<1e-8);
  const preserved={...moved}; assert.equal(ctx.setPieceRigidParent(child,null,null),true);
  assert.deepEqual([child.attachment.restPart.x,child.attachment.restPart.y,child.attachment.restPart.rotation],[preserved.x,preserved.y,preserved.rotation]);
});

test('bone used as both parent and skin applies translation once', () => {
  const attachment={fullSkin:true,skinBoneIds:['b'],restPart:{x:10,y:0,rotation:0,scale:1,anchorX:0,anchorY:0,rigidParentType:'bone',rigidParentId:'b'}};
  const bone={id:'b'}, state={nodes:[bone]}; let result;
  const bounds={left:0,top:0,right:10,bottom:10};
  const ctx={state, imageMeshBounds:()=>bounds, imageMeshRowBounds:(_,b,rows)=>Array.from({length:rows+1},(_,row)=>({y:b.top+(b.bottom-b.top)*row/rows,left:b.left,right:b.right})), worldPose:()=>({worldX:100,worldY:0,worldRotation:0,worldScaleX:1,length:10}),restWorldPose:()=>({worldX:0,worldY:0,worldRotation:0,worldScaleX:1,length:10}),endPoint:p=>({x:p.worldX+p.length,y:p.worldY}), imagePointToFullSkinRest:(_,im,p)=>({x:p.x,y:p.y}),deformByAttachmentSegments:(point,segments)=>({x:point.x+segments[0].start.x-segments[0].restStart.x,y:point.y}),drawTexturedMesh:(_,src,dest)=>{result=dest[0][0]},drawRestPartImage() {}};
  vm.createContext(ctx);vm.runInContext(['rigidPointToWorld','rigidPointToLocal','rigidParentPose','resolveRestPartTransform','boneFollowsRigidParent','drawFullSkinAttachment'].map(fn).join('\n'),ctx);
  ctx.drawFullSkinAttachment(attachment,{width:10,height:10},1,true);
  assert.ok(Math.abs(result.x-110)<1e-8,`got ${result.x}`);
});
test('rigid parent selection exposes pieces and bones and detaches children when deleted', () => {
  assert.match(source,/id="pieceParentSelect"/);
  assert.match(fn('deleteSelectedPiece'),/detachRigidChildren/);
  assert.match(source,/detachRigidChildren\(node\.id/);
});

test('unbound children follow an animated bone parent rigidly', () => {
  let drawn;
  const bone={id:'b'}, state={nodes:[bone]};
  const attachment={fullSkin:true,skinBoneIds:[],restPart:{x:10,y:0,rotation:0,scale:1,rigidParentType:'bone',rigidParentId:'b'}};
  const ctx={state, worldPose:()=>({worldX:100,worldY:0,worldRotation:90}),restWorldPose:()=>({worldX:0,worldY:0,worldRotation:0}), drawRestPartImage:(_,part)=>drawn=part};
  vm.createContext(ctx);vm.runInContext(['rigidPointToWorld','rigidPointToLocal','rigidParentPose','resolveRestPartTransform','boneFollowsRigidParent','drawFullSkinAttachment'].map(fn).join('\n'),ctx);
  ctx.drawFullSkinAttachment(attachment,{width:10,height:10},1,true);
  assert.ok(Math.abs(drawn.x-100)<1e-8 && Math.abs(drawn.y-10)<1e-8); assert.equal(drawn.rotation,90);
});


test('parent picker renders safely before a piece is selected', () => {
  const ctx={state:{nodes:[]}};vm.createContext(ctx);vm.runInContext(fn('wouldCreatePieceParentCycle'),ctx);
  assert.equal(ctx.wouldCreatePieceParentCycle(null,'piece','a'),false);
});

test('endpoint hit testing uses current frame and ignores image-only layers', () => {
  const calls=[];const bone={id:'b'}, piece={id:'p',role:'piece'};
  const ctx={sortedNodes:()=>[piece,bone], isCanvasVisibleNode:(node, frame)=>{calls.push([node.id,frame]);return node===bone}, screenLengthToWorld:n=>n,worldPose:()=>({worldX:0,worldY:0,length:20}),endPoint:()=>({x:20,y:0}),distance:(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)};vm.createContext(ctx);vm.runInContext(fn('findBoneEndpointAtPoint'),ctx);
  assert.equal(ctx.findBoneEndpointAtPoint({x:0,y:0}).endpoint,'start');
  assert.ok(calls.every(c=>c[1]===undefined));
});
test('pure image layers cannot participate in bone joint solving', () => {
  const ctx={isBowRigNode:()=>false,isTempParentBoundArrowCarrier:()=>false,isTempParentBoundSlashFxCarrier:()=>false,state:{currentFrame:0}};
  vm.createContext(ctx);vm.runInContext(fn('participatesInGenericJointSolver'),ctx);
  assert.equal(ctx.participatesInGenericJointSolver({id:'p',role:'piece'}),false);
  assert.equal(ctx.participatesInGenericJointSolver({id:'b'}),true);
});

test('from-node tool draws all bones even when the usual overlay is hidden', () => {
  assert.match(fn('drawStage'), /state\.bindingBoneTool === "from-node"/);
});
test('deleting a bound pure piece keeps the bones, not a ghost image node', () => {
  assert.match(fn('deleteSelectedPiece'),/piece\.role === "piece"\)/);
  assert.doesNotMatch(fn('deleteSelectedPiece'),/piece\.role === "piece" && !boundBoneIdsForPiece/);
});

test('nested piece follows its parent even when its own skin bone is unrelated', () => {
  const driver={id:'driver'}, unrelated={id:'unrelated'};
  const parent={id:'parent',attachment:{fullSkin:true,skinBoneIds:['unrelated'],restPart:{x:10,y:0,rotation:0,scale:1,rigidParentType:'bone',rigidParentId:'driver'}}};
  const state={nodes:[driver,unrelated,parent]};
  const pose=(node,current)=>({worldX:node.id==='driver' && current ? 100 : 0,worldY:0,worldRotation:0});
  const ctx={state,worldPose:n=>pose(n,true),restWorldPose:n=>pose(n,false)};
  vm.createContext(ctx);vm.runInContext(['rigidPointToWorld','rigidPointToLocal','rigidParentPose','resolveRestPartTransform','boneFollowsRigidParent'].map(fn).join('\n'),ctx);
  const result=ctx.rigidParentPose('piece','parent',true);
  assert.equal(result.x,110);
});

test('skinned child follows an animated skinned piece parent', () => {
  let drawn;
  const parentBone={id:'parent-bone'}, childBone={id:'child-bone'};
  const parent={id:'parent',attachment:{fullSkin:true,skinBoneIds:['parent-bone'],restPart:{x:10,y:0,rotation:0,scale:1,anchorX:0,anchorY:0}}};
  const child={id:'child',attachment:{fullSkin:true,skinBoneIds:['child-bone'],restPart:{x:20,y:0,rotation:0,scale:1,anchorX:0,anchorY:0,rigidParentType:'piece',rigidParentId:'parent'}}};
  const state={nodes:[parentBone,childBone,parent,child]};
  const pose=(node,current)=>({worldX:node.id==='parent-bone'&&current?100:0,worldY:0,worldRotation:0,worldScaleX:1,length:10});
  const bounds={left:0,top:0,right:10,bottom:10};
  const ctx={state,worldPose:node=>pose(node,true),restWorldPose:node=>pose(node,false),endPoint:p=>({x:p.worldX+p.length,y:p.worldY}),imageMeshBounds:()=>bounds,imageMeshRowBounds:(_,b,rows)=>Array.from({length:rows+1},(_,row)=>({y:b.top+(b.bottom-b.top)*row/rows,left:b.left,right:b.right})),imagePointToFullSkinRest:(_,__,point)=>point,deformByAttachmentSegments:point=>point,drawTexturedMesh:(_,__,dest)=>drawn=dest[0][0],drawRestPartImage:(_,part)=>drawn=part};
  vm.createContext(ctx);vm.runInContext(['rigidPointToWorld','rigidPointToLocal','rigidParentPose','resolveRestPartTransform','boneFollowsRigidParent','drawFullSkinAttachment'].map(fn).join('\n'),ctx);
  ctx.drawFullSkinAttachment(child.attachment,{width:10,height:10},1,true);
  assert.equal(drawn.x,130);
});

test('legacy piece node parents migrate to rigid piece parents without shifting the child', () => {
  const parent={id:'face',role:'piece',attachment:{fullSkin:true,skinBoneIds:[],restPart:{x:100,y:50,rotation:20,scale:1}}};
  const child={id:'hair',role:'piece',parentId:'face',attachment:{fullSkin:true,skinBoneIds:[],restPart:{x:130,y:70,rotation:35,scale:1}}};
  const state={nodes:[parent,child]};const ctx={state};vm.createContext(ctx);
  vm.runInContext(['rigidPointToWorld','rigidPointToLocal','rigidParentPose','resolveRestPartTransform','wouldCreatePieceParentCycle','setPieceRigidParent','migrateLegacyPieceParents'].map(fn).join('\n'),ctx);
  ctx.migrateLegacyPieceParents();
  assert.equal(child.parentId,null);
  assert.equal(child.attachment.restPart.rigidParentType,'piece');
  assert.equal(child.attachment.restPart.rigidParentId,'face');
  const resolved=ctx.resolveRestPartTransform(child.attachment.restPart,false);
  assert.ok(Math.abs(resolved.x-130)<1e-8&&Math.abs(resolved.y-70)<1e-8);
  assert.equal(resolved.rotation,35);
});

test('loading a project clears any partially chosen endpoint', () => {
  const start=source.indexOf('function applyProjectData');
  const end=source.indexOf('function migrateLegacySwordAttachments',start);
  const body=source.slice(start,end);
  assert.match(body,/state\.pendingBoneParent\s*=\s*null/);
  assert.match(body,/migrateLegacyPieceParents\(\)/);
});
test('start and end anchored bones follow actual animated world poses', () => {
  const parent={id:'p',x:10,y:20,rotation:0,length:10,scaleX:1,scaleY:1};
  const start={id:'s',parentId:'p',parentEndpoint:'start',x:0,y:0,rotation:0,length:5,scaleX:1,scaleY:1};
  const end={...start,id:'e',parentEndpoint:'end'}; const nodes=[parent,start,end];
  const state={nodes,currentFrame:1};
  const ctx={state,cachedNodeById:id=>nodes.find(n=>n.id===id),getLocalPose:(n,frame)=> n===parent && frame===1?{...n,x:30,y:40,rotation:90}:n,effectiveParentIdForNode:n=>n.parentId,isTempParentBoundArrowCarrier:()=>false,isTempParentBoundSlashFxCarrier:()=>false};
  vm.createContext(ctx);vm.runInContext(['endPoint','boneParentAnchor','worldPose'].map(fn).join('\n'),ctx);
  const a=ctx.worldPose(start),b=ctx.worldPose(end); assert.ok(Math.abs(a.worldX-30)<1e-8&&Math.abs(a.worldY-40)<1e-8); assert.ok(Math.abs(b.worldX-30)<1e-8&&Math.abs(b.worldY-50)<1e-8);
});
