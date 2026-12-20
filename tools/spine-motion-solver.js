
  const rad=d=>d*Math.PI/180,deg=r=>r*180/Math.PI, clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  function worldPose(node,poseMap,nodeById,seen=new Set()){const local=poseMap[node.id]||node;if(seen.has(node.id)||!node.parentId||!nodeById.has(node.parentId))return {...local,worldX:Number(local.x)||0,worldY:Number(local.y)||0,worldRotation:Number(local.rotation)||0,worldScaleX:Number(local.scaleX)||1,worldScaleY:Number(local.scaleY)||1};seen.add(node.id);const p=worldPose(nodeById.get(node.parentId),poseMap,nodeById,seen);const a=node.parentEndpoint==='start'?{x:p.worldX,y:p.worldY}:endpoint(p);const r=rad(p.worldRotation),x=(Number(local.x)||0)*p.worldScaleX,y=(Number(local.y)||0)*p.worldScaleY;return {...local,worldX:a.x+x*Math.cos(r)-y*Math.sin(r),worldY:a.y+x*Math.sin(r)+y*Math.cos(r),worldRotation:p.worldRotation+(Number(local.rotation)||0),worldScaleX:p.worldScaleX*(Number(local.scaleX)||1),worldScaleY:p.worldScaleY*(Number(local.scaleY)||1)};}
  function endpoint(p){const r=rad(p.worldRotation);return{x:p.worldX+Math.cos(r)*(Number(p.length)||0)*p.worldScaleX,y:p.worldY+Math.sin(r)*(Number(p.length)||0)*p.worldScaleY};}
  function solveSkeleton(nodes,targetPoints,referencePoseMap={},options={}){const byId=new Map(nodes.map(n=>[n.id,n])),poses={},diagnostics={},targetWorld={};const children=new Map(nodes.map(n=>[n.id,[]]));nodes.forEach(n=>{if(n.parentId&&children.has(n.parentId))children.get(n.parentId).push(n.id);});const ordered=[...nodes].sort((a,b)=>{const depth=n=>{let d=0,c=n;while(c?.parentId&&byId.has(c.parentId)){d++;c=byId.get(c.parentId);}return d};return depth(a)-depth(b)});for(const n of ordered){const ref=referencePoseMap[n.id]||n,target=targetPoints[n.id];if(target){let worldRotation=Number(ref.rotation)||0,worldLength=Number(ref.length)||4,worldScaleX=Number(ref.scaleX)||1;const childId=children.get(n.id)?.find(id=>targetPoints[id]&&byId.get(id)?.parentEndpoint!=='start');if(childId){const child=targetPoints[childId],actualLength=Math.hypot(child.x-target.x,child.y-target.y);worldRotation=deg(Math.atan2(child.y-target.y,child.x-target.x));worldScaleX=actualLength/Math.max(.0001,worldLength);}else if(n.parentId&&targetWorld[n.parentId])worldRotation=targetWorld[n.parentId].worldRotation+(Number(ref.rotation)||0);targetWorld[n.id]={x:target.x,y:target.y,worldRotation,worldLength,worldScaleX,worldScaleY:Number(ref.scaleY)||1};}}
    for(const n of ordered){const ref=referencePoseMap[n.id]||n,target=targetPoints[n.id];if(!target){poses[n.id]={x:Number(ref.x)||0,y:Number(ref.y)||0,rotation:Number(ref.rotation)||0,length:Number(ref.length)||4,scaleX:Number(ref.scaleX)||1,scaleY:Number(ref.scaleY)||1,visible:true};diagnostics[n.id]={status:'unrecognized'};continue;}const current=targetWorld[n.id],parent=n.parentId?targetWorld[n.parentId]:null;let localX=current.x,localY=current.y,localRotation=current.worldRotation,scaleX=current.worldScaleX;if(parent){const anchor=n.parentEndpoint==='start'?{x:parent.x,y:parent.y}:{x:parent.x+Math.cos(rad(parent.worldRotation))*parent.worldLength*parent.worldScaleX,y:parent.y+Math.sin(rad(parent.worldRotation))*parent.worldLength*parent.worldScaleX};const dx=current.x-anchor.x,dy=current.y-anchor.y,pr=rad(parent.worldRotation);localX=(dx*Math.cos(pr)+dy*Math.sin(pr))/Math.max(.0001,parent.worldScaleX);localY=(-dx*Math.sin(pr)+dy*Math.cos(pr))/Math.max(.0001,parent.worldScaleY);localRotation=current.worldRotation-parent.worldRotation;scaleX=current.worldScaleX/Math.max(.0001,parent.worldScaleX);}poses[n.id]={x:localX,y:localY,rotation:localRotation,length:Number(ref.length)||4,scaleX:clamp(scaleX,.05,20),scaleY:Number(ref.scaleY)||1,visible:true};const jump=Math.hypot(target.x-(Number(ref.x)||0),target.y-(Number(ref.y)||0));diagnostics[n.id]={status:options.maxRootJump&&(!n.parentId)&&jump>options.maxRootJump?'geometry-error':'tracked',jump};}return{poses,diagnostics};}

function solveSkeletonFromJoints(nodes,jointTargets,referencePoseMap={}) {
  const byId=new Map(nodes.map(node=>[node.id,node])),poses={},diagnostics={},worldById=new Map();
  const ordered=[...nodes].sort((a,b)=>{
    const depth=node=>{let value=0,current=node,seen=new Set();while(current?.parentId&&byId.has(current.parentId)&&!seen.has(current.id)){seen.add(current.id);value++;current=byId.get(current.parentId);}return value;};
    return depth(a)-depth(b);
  });
  for(const node of ordered){
    const ref=referencePoseMap[node.id]||node,target=jointTargets[node.id];
    const valid=target?.start&&target?.end&&[target.start.x,target.start.y,target.end.x,target.end.y].every(Number.isFinite);
    let pose;
    if(!valid){
      pose={x:Number(ref.x)||0,y:Number(ref.y)||0,rotation:Number(ref.rotation)||0,length:Number(ref.length)||4,scaleX:Number(ref.scaleX)||1,scaleY:Number(ref.scaleY)||1,visible:true};
      diagnostics[node.id]={status:'unrecognized'};
    }else{
      const dx=target.end.x-target.start.x,dy=target.end.y-target.start.y;
      const worldLength=Math.hypot(dx,dy),baseLength=Math.max(.0001,Number(ref.length)||4);
      const worldRotation=worldLength>.0001?deg(Math.atan2(dy,dx)):(Number(ref.rotation)||0);
      // The editor's endpoint formula scales the rotated X and Y components
      // independently. Match the target vector's direction and magnitude in
      // that same world-space convention, then convert both scales locally.
      const worldScaleX=worldLength/baseLength,worldScaleY=worldScaleX,parent=node.parentId?worldById.get(node.parentId):null;
      let x=target.start.x,y=target.start.y,rotation=worldRotation,scaleX=worldScaleX,scaleY=worldScaleY;
      if(parent){
        const anchor=node.parentEndpoint==='start'?{x:parent.worldX,y:parent.worldY}:endpoint(parent);
        const ox=target.start.x-anchor.x,oy=target.start.y-anchor.y,pr=rad(parent.worldRotation);
        x=(ox*Math.cos(pr)+oy*Math.sin(pr))/Math.max(.0001,parent.worldScaleX);
        y=(-ox*Math.sin(pr)+oy*Math.cos(pr))/Math.max(.0001,parent.worldScaleY);
        rotation=worldRotation-parent.worldRotation;
        scaleX=worldScaleX/Math.max(.0001,parent.worldScaleX);
        scaleY=worldScaleY/Math.max(.0001,parent.worldScaleY);
      }
      pose={x,y,rotation,length:baseLength,scaleX:clamp(scaleX,.05,20),scaleY:clamp(scaleY,.05,20),visible:true};
      diagnostics[node.id]={status:'tracked',jump:Math.hypot(target.start.x-(Number(ref.x)||0),target.start.y-(Number(ref.y)||0))};
    }
    poses[node.id]=pose;
    worldById.set(node.id,worldPose(node,poses,byId));
    if(diagnostics[node.id].status==='tracked'){
      const solved=worldById.get(node.id),solvedEnd=endpoint(solved),target=jointTargets[node.id];
      const residual=Math.max(Math.hypot(solved.worldX-target.start.x,solved.worldY-target.start.y),Math.hypot(solvedEnd.x-target.end.x,solvedEnd.y-target.end.y));
      diagnostics[node.id].residual=residual;
      if(residual>.5)diagnostics[node.id].status='geometry-error';
    }
  }
  return{poses,diagnostics};
}

export { worldPose, solveSkeleton, solveSkeletonFromJoints, endpoint };






