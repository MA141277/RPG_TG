import { test } from 'node:test'; import assert from 'node:assert/strict'; const {createTrackingSession,addFrameResult,buildTimelinePatch}=await import('../tools/spine-motion-session.js');
test('maps ordered reference images to consecutive frames',()=>{const s=createTrackingSession({startFrame:12,fps:24,images:[{name:'a'},{name:'b'},{name:'c'}]});assert.deepEqual(s.frames.map(x=>x.frame),[12,13,14]);});
test('builds matching patches without mutating source',()=>{const p={duration:40,timelines:{bone:[]},actions:[{id:'idle',duration:40,timelines:{bone:[]}}]};const s=createTrackingSession({startFrame:3,fps:24,images:[{name:'a'}]});const w=addFrameResult(s,{imageIndex:0,nodePoses:{bone:{frame:3,x:1,y:2,rotation:4,length:5,scaleX:1.2,scaleY:.9,visible:true}},errors:[],status:'ready'});const patch=buildTimelinePatch(w,p,'idle');assert.equal(patch.topLevelTimelines.bone.length,1);assert.deepEqual(patch.actionTimelines.bone,patch.topLevelTimelines.bone);assert.deepEqual(p.timelines.bone,[]);});
test('keeps every processed image result when frames are appended sequentially', () => {
  const images = [{name:'f1',bitmap:{width:10,height:10}}, {name:'f2',bitmap:{width:10,height:10}}, {name:'f3',bitmap:{width:10,height:10}}];
  const session = createTrackingSession({startFrame:4,fps:24,images});
  let updated = session;
  for (let imageIndex=0; imageIndex<session.frames.length; imageIndex++) {
    updated = addFrameResult(updated,{imageIndex,nodePoses:{bone:{frame:4+imageIndex,x:imageIndex,y:0,rotation:0,length:10,scaleX:1,scaleY:1,visible:true}},errors:[],status:'ready'});
  }
  assert.deepEqual(updated.results.map(result=>result.imageIndex),[0,1,2]);
  assert.deepEqual(updated.frames.map(frame=>frame.frame),[4,5,6]);
  assert.equal(updated.images[0].bitmap, images[0].bitmap);
});

test('writes one ordered key per processed image into both timeline maps', () => {
  const project = { duration: 20, timelines: { bone: [] }, actions: [{ id: 'idle', duration: 20, timelines: { bone: [] } }] };
  let session = createTrackingSession({ startFrame: 4, fps: 24, images: [{name:'f1'}, {name:'f2'}, {name:'f3'}] });
  for (let imageIndex=0; imageIndex<3; imageIndex++) session = addFrameResult(session, {
    imageIndex,
    nodePoses: { bone: { frame: 4 + imageIndex, x: imageIndex, y: imageIndex * 2, rotation: imageIndex * 3, length: 10 + imageIndex, scaleX: 1 + imageIndex * 0.1, scaleY: 1, visible: true } },
    errors: [], status: 'ready',
  });
  const patch = buildTimelinePatch(session, project, 'idle');
  assert.deepEqual(patch.topLevelTimelines.bone.map(key => key.frame), [4, 5, 6]);
  assert.deepEqual(patch.actionTimelines.bone, patch.topLevelTimelines.bone);
  assert.equal(patch.topLevelTimelines.bone[2].scaleX, 1.2);
});
test('rejects unresolved mapping by default',()=>{const p={duration:10,timelines:{},actions:[{id:'idle',duration:10,timelines:{}}]};const s=createTrackingSession({startFrame:0,fps:24,images:[{name:'a'}]});const w=addFrameResult(s,{imageIndex:0,nodePoses:{},errors:[{status:'lost',nodeId:'bone'}],status:'partial'});assert.throws(()=>buildTimelinePatch(w,p,'idle'),/异常/);});

test('editor exposes separate reference-image and Spine adjustment modes',()=>{
  const html = fs.readFileSync(new URL('../tools/spine-node-timeline-editor.html', import.meta.url), 'utf8');
  assert.match(html, /id="motionInteractionModeBtn"/);
  assert.match(html, /motionInteractionMode:\s*"image"/);
  assert.match(html, /state\.motionInteractionMode\s*===\s*"spine"/);
});

test('editor exposes ragdoll and grid node adjustment modes', () => {
  const html = fs.readFileSync(new URL('../tools/spine-node-timeline-editor.html', import.meta.url), 'utf8');
  assert.match(html, /id="ragdollModeBtn"[^>]*>布娃娃模式</);
  assert.match(html, /id="gridModeBtn"[^>]*>网格模式</);
  assert.match(html, /editMode:\s*"ragdoll"/);
  assert.match(html, /function solveSelectedNodeDrag\(/);
  assert.match(html, /state\.editMode\s*===\s*"grid"/);
  assert.match(html, /moveGridJoint\(drag\.jointId, point\)/);
});

test('grid mode moves a shared joint through the parent endpoint and preserves child local rotation', () => {
  const html = fs.readFileSync(new URL('../tools/spine-node-timeline-editor.html', import.meta.url), 'utf8');
  assert.match(html, /if \(childAtJoint && state\.editMode === "grid"\)\s*\{\s*return \{ type: "end", node, jointId: endJointId\(node\) \};/s);
  assert.match(html, /if \(dragType === "end"\) \{\s*applyBoneBetweenWorldPoints\(node, drag\.startWorldOrigin, targetWorld\)/s);
  assert.doesNotMatch(html, /if \(state\.editMode === "grid"\)\s*solveGenericJointDrag/);
  assert.match(html, /function moveGridJoint\(jointId, targetWorld\)/);
  assert.match(html, /moveGridJoint\(drag\.jointId, point\)/);
});

test('Spine adjustment keeps the reference image visible but makes it non-interactive', () => {
  const html = fs.readFileSync(new URL('../tools/spine-node-timeline-editor.html', import.meta.url), 'utf8');
  assert.doesNotMatch(html, /!session\?\.frames\?\.length\s*\|\|\s*state\.motionInteractionMode\s*!==\s*"image"/);
  assert.match(html, /overlay\.style\.pointerEvents\s*=\s*state\.motionInteractionMode\s*===\s*"image"\s*\?\s*"auto"\s*:\s*"none"/);
});

test('Spine adjustment keeps reference image and Spine transforms synchronized', () => {
  const html = fs.readFileSync(new URL('../tools/spine-node-timeline-editor.html', import.meta.url), 'utf8');
  assert.match(html, /motionReferenceSpineTransform/);
  assert.match(html, /syncMotionReferenceInteractionMode\(/);
  assert.match(html, /drawMotionReferenceImage\(\);\s*\n\s*\}/);
  assert.match(html, /renderDragFrame\(\)[\s\S]*drawMotionReferenceImage\(\)/);
  assert.match(html, /state\.motionInteractionMode\s*===\s*"spine"[\s\S]*stageView\.zoom/);
});

test('editor exposes a node segmentation view without vertex labels',()=>{
  const html = fs.readFileSync(new URL('../tools/spine-node-timeline-editor.html', import.meta.url), 'utf8');
  assert.match(html, /id="nodeSegmentationViewBtn"/);
  assert.match(html, /showNodeSegmentationView/);
  assert.match(html, /drawNodeSegmentationView/);
  assert.match(html, /showNodeLabels/);
  assert.match(html, /#motionReferenceOverlay\[hidden\]\s*\{\s*display:\s*none/);
  assert.match(html, /ctx\.strokeStyle = node\.color/);
  assert.match(html, /ctx\.fillStyle = active \? varColor\("--accent-2"\) : \(state\.showNodeSegmentationView \? nodeSegmentationColor\(node\) : "#ffffff"\)/);
  assert.match(html, /drawWarriorTextures\(\);\s*drawNodeSegmentationView\(nodes\);/);
  assert.match(html, /buildNodeSegmentationColors\(nodes\)/);
  assert.match(html, /usedColors\.has\(candidate\)/);
});


import fs from 'node:fs';
test('editor exposes the reference sequence tracking controls', () => {
  const html = fs.readFileSync(new URL('../tools/spine-node-timeline-editor.html', import.meta.url), 'utf8');
  for (const id of ['motionTrackingPanel', 'motionTrackingInput', 'motionTrackingStart', 'motionTrackingConfirm', 'motionTrackingCancel', 'motionTrackingStatus', 'motionTrackingOpacity', 'stage', 'motionReferenceOverlay']) {
    assert.match(html, new RegExp(`id="${id}"`));
  }
  assert.match(html, /id="motionTrackingInput"[^>]*multiple/);
  assert.doesNotMatch(html, /motionTrackingTargetNode|motionTrackingAlignmentCanvas/);
});

test('editor accumulates results for all images and exposes their frame list', () => {
  const html = fs.readFileSync(new URL('../tools/spine-node-timeline-editor.html', import.meta.url), 'utf8');
  assert.match(html, /session\s*=\s*motionSessionApi\.addFrameResult\(session,\s*result\)/);
  assert.match(html, /id="motionTrackingFrameList"/);
  assert.match(html, /await\s+new Promise\(resolve\s*=>\s*requestAnimationFrame\(resolve\)\)/);
  assert.match(html, /motionTrackingStartBtn\.disabled\s*=\s*true/);
  assert.match(html, /results\.length\s*!==\s*session\.frames\.length/);
});

test('uses an independently transformed image overlay and aligns by image features', () => {
  const html = fs.readFileSync(new URL('../tools/spine-node-timeline-editor.html', import.meta.url), 'utf8');
  assert.match(html, /function drawMotionReferenceOverlay\(/);
  assert.match(html, /drawMotionReferenceOverlay\(\);/);
  assert.match(html, /function drawMotionReferenceImage\(/);
  assert.match(html, /motionTrackerApi\.fitImageFeatureTransform\(/);
  assert.doesNotMatch(html, /motionTrackerApi\.fitImageStructureTransform\(/);
  assert.match(html, /canvas id="motionReferenceOverlay"/);
  assert.match(html, /纹理与边缘特征自动匹配缩放和平移/);
  assert.doesNotMatch(html, /registration\.overlap/);
  assert.match(html, /updateMotionTrackingAssignments\(\);/);
  assert.match(html, /整图自动对齐失败：\$\{alignmentError\?\.message/);
  assert.doesNotMatch(html, /fitPointCloudTransform/);
  assert.doesNotMatch(html, /整张角色(?:轮廓|结构)/);
  assert.doesNotMatch(html, /按全部关节点自动估算/);
});

test('tracks later images from first-frame pixel patches instead of re-detecting skeleton points', () => {
  const html = fs.readFileSync(new URL('../tools/spine-node-timeline-editor.html', import.meta.url), 'utf8');
  assert.match(html, /motionTrackerApi\.trackImageFeaturePatches\(/);
  assert.match(html, /const detected = index === 0/);
  assert.match(html, /referenceX: imagePoint\.x/);
});

test('starts tracking after whole-image alignment without requiring green-point registration', () => {
  const html = fs.readFileSync(new URL('../tools/spine-node-timeline-editor.html', import.meta.url), 'utf8');
  assert.doesNotMatch(html, /if \(!registration \|\| registration\.assignments\.length < 2\)/);
  assert.doesNotMatch(html, /整图对齐后可映射的关节点不足，无法开始跟踪/);
});

test('tracks later images with local features before pixel fallback', () => {
  const html = fs.readFileSync(new URL('../tools/spine-node-timeline-editor.html', import.meta.url), 'utf8');
  assert.match(html, /motionTrackerApi\.trackImageFeaturePatches\(/);
  assert.match(html, /referenceRadius: Math\.max\(36, Math\.round\(Math\.min\(imageData\.width, imageData\.height\) \* 0\.05\)\)/);
  assert.match(html, /trackImageFeaturePatches\(\s*referenceImageData\.data/);
  assert.match(html, /templateFromCurrent:\s*false/);
});

test('explains tracking error reasons', () => {
  const html = fs.readFileSync(new URL('../tools/spine-node-timeline-editor.html', import.meta.url), 'utf8');
  for (const status of ['unrecognized', 'low-confidence', 'lost', 'geometry-error']) assert.match(html, new RegExp(status));
  assert.match(html, /function motionErrorLabel\(/);
});

test('keeps the first generated frame at the existing Spine pose', () => {
  const html = fs.readFileSync(new URL('../tools/spine-node-timeline-editor.html', import.meta.url), 'utf8');
  assert.match(html, /const solved = index === 0/);
  assert.match(html, /poses: Object\.fromEntries\(bones\.map\(\(bone\) => \[bone\.id, \{ \.\.\.referencePoseMap\[bone\.id\] \}\]\)\)/);
  assert.match(html, /const nodePoses = Object\.fromEntries\(Object\.entries\(solved\.poses\)/);
});

test('moves coincident bone nodes together without drawing extra tracking dots', () => {
  const html = fs.readFileSync(new URL('../tools/spine-node-timeline-editor.html', import.meta.url), 'utf8');
  assert.match(html, /function motionJointGroups\(/);
  assert.match(html, /function motionJointTargets\(/);
  assert.match(html, /endpoint: "start"/);
  assert.match(html, /endpoint: "end"/);
  assert.match(html, /join\(endpointIndex\.get\(/);
  assert.match(html, /solveSkeletonFromJoints\(/);
  assert.doesNotMatch(html, /fillStyle = "rgba\(126, 231, 135, 0\.9\)"/);
});
