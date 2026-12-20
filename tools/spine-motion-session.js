
  const clone=v=>JSON.parse(JSON.stringify(v));
  function createTrackingSession({startFrame=0,fps=24,images=[],duration=Infinity,nodeMappings=[]}={}){const ordered=images.map((x,i)=>({...x,_order:i})).sort((a,b)=>String(a.name||'').localeCompare(String(b.name||''),undefined,{numeric:true}));return{startFrame:Number(startFrame)||0,fps:Number(fps)||24,duration,nodeMappings:clone(nodeMappings),images:ordered,frames:ordered.map((image,i)=>({imageIndex:i,frame:(Number(startFrame)||0)+i,image})),results:[]};}
  function addFrameResult(session,result){const copy=clone(result);const next={...session,images:session.images,frames:session.frames,nodeMappings:clone(session.nodeMappings||[]),results:clone(session.results||[])};next.results=next.results.filter(x=>x.imageIndex!==copy.imageIndex);next.results.push(copy);next.results.sort((a,b)=>a.imageIndex-b.imageIndex);return next;}
  function buildTimelinePatch(session,project,actionId,options={}){const action=(project.actions||[]).find(a=>a.id===actionId);if(!action)throw new Error('找不到目标动作');const errors=(session.results||[]).flatMap(r=>r.errors||[]);if(errors.length&&!options.allowErrors)throw new Error('存在未解决的跟踪异常');const top=clone(project.timelines||{}),act=clone(action.timelines||{});for(const result of session.results||[]){for(const [id,pose] of Object.entries(result.nodePoses||{})){const key={...pose,frame:Number(pose.frame)};top[id]=[...(top[id]||[]).filter(k=>k.frame!==key.frame),key].sort((a,b)=>a.frame-b.frame);act[id]=[...(act[id]||[]).filter(k=>k.frame!==key.frame),key].sort((a,b)=>a.frame-b.frame);}}return{topLevelTimelines:top,actionTimelines:act,diagnostics:errors};}


export { createTrackingSession, addFrameResult, buildTimelinePatch };


