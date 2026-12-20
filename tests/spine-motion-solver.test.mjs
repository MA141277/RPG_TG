import { test } from 'node:test';
import assert from 'node:assert/strict';
const { solveSkeleton, solveSkeletonFromJoints, worldPose, endpoint } = await import('../tools/spine-motion-solver.js');
test('solves root translation rotation and stretch from two target joints',()=>{const nodes=[{id:'root',parentId:null,x:10,y:10,rotation:0,length:20,scaleX:1,scaleY:1},{id:'tip',parentId:'root',x:0,y:0,rotation:0,length:10,scaleX:1,scaleY:1}];const r=solveSkeleton(nodes,{root:{x:30,y:40},tip:{x:60,y:40}},{},{geometryTolerance:4});assert.ok(Math.abs(r.poses.root.x-30)<.01);assert.ok(Math.abs(r.poses.root.y-40)<.01);assert.ok(Math.abs(r.poses.root.rotation)<.01);assert.ok(Math.abs(r.poses.root.length-20)<.01);assert.ok(Math.abs(r.poses.root.scaleX-1.5)<.01);});
test('converts child world rotation under rotated parent',()=>{const nodes=[{id:'root',parentId:null,x:0,y:0,rotation:90,length:20,scaleX:1,scaleY:1},{id:'child',parentId:'root',x:0,y:0,rotation:20,length:10,scaleX:1,scaleY:1}];const pose=worldPose(nodes[1],{root:nodes[0],child:nodes[1]},new Map(nodes.map(n=>[n.id,n])));assert.ok(Math.abs(pose.worldRotation-110)<.01);});
test('preserves a child start offset when solving a start-attached joint',()=>{const nodes=[{id:'root',parentId:null,x:0,y:0,rotation:0,length:20,scaleX:1,scaleY:1},{id:'child',parentId:'root',parentEndpoint:'start',x:5,y:0,rotation:0,length:10,scaleX:1,scaleY:1}];const r=solveSkeleton(nodes,{root:{x:0,y:0},child:{x:5,y:0}},{root:nodes[0],child:nodes[1]});assert.ok(Math.abs(r.poses.child.x-5)<.01,JSON.stringify(r.poses.child));assert.ok(Math.abs(r.poses.child.y)<.01,JSON.stringify(r.poses.child));});
test('keeps an end-attached child on the parent endpoint while parent stretches',()=>{const nodes=[{id:'root',parentId:null,x:0,y:0,rotation:0,length:20,scaleX:1,scaleY:1},{id:'child',parentId:'root',parentEndpoint:'end',x:0,y:0,rotation:0,length:10,scaleX:1,scaleY:1}];const r=solveSkeleton(nodes,{root:{x:0,y:0},child:{x:30,y:0}},{root:nodes[0],child:nodes[1]});assert.ok(Math.abs(r.poses.root.length-20)<.01);assert.ok(Math.abs(r.poses.root.scaleX-1.5)<.01,JSON.stringify(r.poses));assert.ok(Math.abs(r.poses.child.x)<.01,JSON.stringify(r.poses));});
test('reports geometry error for impossible target jump',()=>{const nodes=[{id:'root',parentId:null,x:0,y:0,rotation:0,length:20,scaleX:1,scaleY:1}];const r=solveSkeleton(nodes,{root:{x:1000,y:1000}},{},{maxRootJump:100});assert.equal(r.diagnostics.root.status,'geometry-error');});
test('solves each bone directly from its tracked head and tail joints',()=>{
  const nodes=[
    {id:'upper',parentId:null,x:0,y:0,rotation:0,length:20,scaleX:1,scaleY:1},
    {id:'lower',parentId:'upper',parentEndpoint:'end',x:0,y:0,rotation:0,length:10,scaleX:1,scaleY:1},
  ];
  const targets={
    upper:{start:{x:10,y:10},end:{x:30,y:10}},
    lower:{start:{x:30,y:10},end:{x:30,y:20}},
  };
  const result=solveSkeletonFromJoints(nodes,targets,{});
  const poseMap=Object.fromEntries(nodes.map(node=>[node.id,result.poses[node.id]]));
  const byId=new Map(nodes.map(node=>[node.id,node]));
  const upper=worldPose(byId.get('upper'),poseMap,byId);
  const lower=worldPose(byId.get('lower'),poseMap,byId);
  assert.ok(Math.abs(upper.worldX-10)<.01&&Math.abs(upper.worldY-10)<.01,JSON.stringify(upper));
  assert.ok(Math.abs(endpoint(upper).x-30)<.01&&Math.abs(endpoint(upper).y-10)<.01,JSON.stringify(endpoint(upper)));
  assert.ok(Math.abs(lower.worldX-30)<.01&&Math.abs(lower.worldY-10)<.01,JSON.stringify(lower));
  assert.ok(Math.abs(endpoint(lower).x-30)<.01&&Math.abs(endpoint(lower).y-20)<.01,JSON.stringify(endpoint(lower)));
});

test('reconstructs bone endpoints when local X and Y scales differ',()=>{
  const nodes=[{id:'leg',parentId:null,x:0,y:0,rotation:37,length:50,scaleX:2.5,scaleY:.6}];
  const target={start:{x:13,y:-7},end:{x:13+Math.cos(37*Math.PI/180)*50*2.5,y:-7+Math.sin(37*Math.PI/180)*50*.6}};
  const result=solveSkeletonFromJoints(nodes,{leg:target},{leg:nodes[0]});
  const pose=worldPose(nodes[0],result.poses,new Map([['leg',nodes[0]]]));
  const actual=endpoint(pose);
  assert.ok(Math.hypot(actual.x-target.end.x,actual.y-target.end.y)<1e-6,JSON.stringify({actual,target,pose}));
  assert.ok(Math.abs(result.poses.leg.scaleX-result.poses.leg.scaleY)<1e-6);
});

test('reconstructs child endpoints under rotated non-uniformly scaled parents',()=>{
  const nodes=[
    {id:'thigh',parentId:null,x:0,y:0,rotation:37,length:50,scaleX:2.5,scaleY:.6},
    {id:'shin',parentId:'thigh',parentEndpoint:'end',x:0,y:0,rotation:-18,length:25,scaleX:1.1,scaleY:1.4},
  ];
  const byId=new Map(nodes.map(node=>[node.id,node]));
  const original=Object.fromEntries(nodes.map(node=>[node.id,node]));
  const targets=Object.fromEntries(nodes.map(node=>{
    const pose=worldPose(node,original,byId),tip=endpoint(pose);
    return [node.id,{start:{x:pose.worldX+11,y:pose.worldY-8},end:{x:tip.x+11,y:tip.y-8}}];
  }));
  const result=solveSkeletonFromJoints(nodes,targets,original),poseMap={...original,...result.poses};
  for(const node of nodes){
    const pose=worldPose(node,poseMap,byId),tip=endpoint(pose),target=targets[node.id];
    assert.ok(Math.hypot(pose.worldX-target.start.x,pose.worldY-target.start.y)<1e-6,`${node.id} start: ${JSON.stringify(pose)}`);
    assert.ok(Math.hypot(tip.x-target.end.x,tip.y-target.end.y)<1e-6,`${node.id} end: ${JSON.stringify({tip,target:target.end,pose})}`);
  }
});

test('marks targets as geometry errors when parameter limits prevent exact reconstruction',()=>{
  const node={id:'bone',parentId:null,x:0,y:0,rotation:0,length:10,scaleX:1,scaleY:1};
  const result=solveSkeletonFromJoints([node],{bone:{start:{x:0,y:0},end:{x:3000,y:0}}},{bone:node});
  assert.equal(result.diagnostics.bone.status,'geometry-error');
  assert.ok(result.diagnostics.bone.residual>1000);
});


