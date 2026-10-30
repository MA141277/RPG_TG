# Spine Motion Tracking Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 在 Spine 节点时间轴编辑器中实现参考图片组逐帧关节点跟踪、骨骼姿态反算、异常标记和用户确认写入。

**Architecture:** 将图像节点检测、帧间跟踪、父子骨骼反算和项目 timeline 写入拆成可独立测试的纯 JavaScript 模块；编辑器 HTML 只负责文件选择、Canvas 预览、状态展示和调用模块。所有结果先进入临时 tracking session，用户确认后才同步到顶层 `timelines` 和选中动作的 `actions[].timelines`。

**Tech Stack:** 原生 JavaScript、浏览器 Canvas、PNG/JPEG `ImageBitmap`、Node.js `node:test`、现有 Spine timeline JSON schema。

**Spec:** `docs/superpowers/specs/2026-10-30-spine-motion-tracking-design.md`

## Global Constraints

- 不使用云端视觉 API；跟踪在浏览器本地 Canvas 完成。
- 不修改原始项目文件；写入前只修改当前编辑器内存状态并通过现有导出流程保存副本。
- 结果必须同时写入顶层 `timelines` 和选中 `actions[].timelines`。
- 每根可识别骨骼都生成关键帧，不能只生成手臂轨道。
- 节点未识别、跟踪丢失、低置信度和几何异常必须有独立状态。
- 生产代码先有失败测试，再实现最小功能。

## 文件结构

- Create: `tools/spine-motion-tracker.js` — Canvas 无关的节点匹配、帧间跟踪、置信度和异常状态。
- Create: `tools/spine-motion-solver.js` — 父子骨骼世界/局部坐标转换、长度和缩放反算。
- Create: `tools/spine-motion-session.js` — 图片序列、帧映射、临时结果和写入 payload 组装。
- Modify: `tools/spine-node-timeline-editor.html` — 跟踪面板、Canvas 叠加预览、用户操作和 timeline 应用。
- Create: `tests/spine-motion-tracker.test.cjs` — 节点检测和跟踪状态测试。
- Create: `tests/spine-motion-solver.test.cjs` — 反算和层级姿态测试。
- Create: `tests/spine-motion-session.test.cjs` — 图片帧映射和 JSON 写入一致性测试。
- Modify: `tests/video-frame-extractor.test.cjs` only if shared image ordering helpers are reused; otherwise leave it unchanged.

### Task 1: Add failing tests for node tracking

**Files:**
- Create: `tests/spine-motion-tracker.test.cjs`
- Create: `tools/spine-motion-tracker.js` only as an empty export stub if the test runner requires module resolution.

**Interfaces:**
- Produces `detectGreenMarkers(rgba, width, height, options)` returning `{ candidates: [{x,y,radius,confidence}], diagnostics }`.
- Produces `matchMarkers(previous, candidates, options)` returning `{ points, unmatchedPrevious, unmatchedCandidates }`.
- Produces `trackFrame(previousState, candidates, options)` returning `{ points, statusByPoint, confidenceByPoint }`.

- [ ] **Step 1: Write the failing tests**

```js
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { detectGreenMarkers, matchMarkers, trackFrame } = require('../tools/spine-motion-tracker.js');

test('detects two separated green circular markers and ignores a thin connector', () => {
  const rgba = makeSyntheticMarkerImage([
    { x: 20, y: 20, radius: 5 },
    { x: 60, y: 40, radius: 6 },
  ], { connector: { x1: 25, y1: 20, x2: 55, y2: 40 } });
  const result = detectGreenMarkers(rgba, 90, 70);
  assert.equal(result.candidates.length, 2);
  assert.ok(Math.abs(result.candidates[0].x - 20) < 1);
  assert.ok(result.candidates.every((item) => item.confidence >= 0.7));
});

test('matches the nearest geometrically plausible candidate and reports a missing point', () => {
  const result = matchMarkers(
    [{ id: 'shoulder', x: 20, y: 20, radius: 5 }, { id: 'elbow', x: 60, y: 40, radius: 5 }],
    [{ x: 21, y: 20, radius: 5, confidence: 0.9 }],
    { maxDistance: 12 },
  );
  assert.equal(result.points.shoulder.x, 21);
  assert.equal(result.points.elbow, undefined);
  assert.deepEqual(result.unmatchedPrevious, ['elbow']);
});

test('marks a point lost instead of silently reusing a stale coordinate', () => {
  const result = trackFrame({ points: { elbow: { x: 60, y: 40 } }, missingCounts: { elbow: 1 } }, [], { maxMissingFrames: 2 });
  assert.equal(result.statusByPoint.elbow, 'lost');
  assert.equal(result.points.elbow, undefined);
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `node --test tests/spine-motion-tracker.test.cjs`
Expected: FAIL because `tools/spine-motion-tracker.js` does not provide the tracking functions.

- [ ] **Step 3: Implement the minimal tracker**

Use Uint8ClampedArray RGB/HSV thresholding, flood-fill connected regions, reject elongated components using circularity and area, and calculate confidence from circularity, green density and size. Use greedy nearest-neighbor matching constrained by `maxDistance`; increment missing counts and emit `lost` after the configured threshold without copying stale coordinates.

- [ ] **Step 4: Run the focused test**

Run: `node --test tests/spine-motion-tracker.test.cjs`
Expected: PASS with three tests and no unhandled warnings.

- [ ] **Step 5: Commit**

```powershell
git add tools/spine-motion-tracker.js tests/spine-motion-tracker.test.cjs
git commit -m "feat: add local reference marker tracking"
```

### Task 2: Add failing tests for bone pose solving

**Files:**
- Create: `tests/spine-motion-solver.test.cjs`
- Create: `tools/spine-motion-solver.js`

**Interfaces:**
- Produces `worldPose(node, poseMap, nodeById)` returning `{ worldX, worldY, worldRotation, length, worldScaleX, worldScaleY }`.
- Produces `solveSkeleton(nodes, targetPoints, referencePoseMap, options)` returning `{ poses, diagnostics }`.

- [ ] **Step 1: Write the failing tests**

```js
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { solveSkeleton, worldPose } = require('../tools/spine-motion-solver.js');

test('solves a root bone translation, rotation and length from two target joints', () => {
  const nodes = [
    { id: 'root', parentId: null, x: 10, y: 10, rotation: 0, length: 20, scaleX: 1, scaleY: 1 },
    { id: 'tip', parentId: 'root', x: 0, y: 0, rotation: 0, length: 10, scaleX: 1, scaleY: 1 },
  ];
  const result = solveSkeleton(nodes, {
    root: { x: 30, y: 40 },
    tip: { x: 60, y: 40 },
  }, {}, { geometryTolerance: 4 });
  assert.ok(Math.abs(result.poses.root.x - 30) < 0.01);
  assert.ok(Math.abs(result.poses.root.y - 40) < 0.01);
  assert.ok(Math.abs(result.poses.root.rotation) < 0.01);
  assert.ok(Math.abs(result.poses.root.length - 30) < 0.01);
});

test('converts child world rotation and length into local pose under a rotated parent', () => {
  const nodes = [
    { id: 'root', parentId: null, x: 0, y: 0, rotation: 90, length: 20, scaleX: 1, scaleY: 1 },
    { id: 'child', parentId: 'root', x: 0, y: 0, rotation: 20, length: 10, scaleX: 1, scaleY: 1 },
  ];
  const pose = worldPose(nodes[1], { root: nodes[0], child: nodes[1] }, new Map(nodes.map((n) => [n.id, n])));
  assert.ok(Math.abs(pose.worldRotation - 110) < 0.01);
});

test('reports a geometry error for an impossible target jump', () => {
  const nodes = [{ id: 'root', parentId: null, x: 0, y: 0, rotation: 0, length: 20, scaleX: 1, scaleY: 1 }];
  const result = solveSkeleton(nodes, { root: { x: 1000, y: 1000 } }, {}, { maxRootJump: 100 });
  assert.equal(result.diagnostics.root.status, 'geometry-error');
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `node --test tests/spine-motion-solver.test.cjs`
Expected: FAIL because the solver module does not exist.

- [ ] **Step 3: Implement the minimal solver**

Reuse the editor's parent-end anchor convention: a child starts at the parent's end point, local child `x/y` are evaluated relative to that anchor, and local rotation is parent-relative. Solve roots first, then children in parent-before-child order. Compute `length` from the distance to the next mapped joint; compute `scaleX` from solved length divided by bind length and keep `scaleY` from the bind pose unless width evidence is available. Emit per-node diagnostics with `tracked`, `low-confidence`, `lost` or `geometry-error`.

- [ ] **Step 4: Run the focused test**

Run: `node --test tests/spine-motion-solver.test.cjs`
Expected: PASS with all three tests.

- [ ] **Step 5: Commit**

```powershell
git add tools/spine-motion-solver.js tests/spine-motion-solver.test.cjs
git commit -m "feat: solve tracked points into local bone poses"
```

### Task 3: Add failing tests for tracking sessions and timeline payloads

**Files:**
- Create: `tests/spine-motion-session.test.cjs`
- Create: `tools/spine-motion-session.js`

**Interfaces:**
- `createTrackingSession({ startFrame, fps, images, duration, nodeMappings })` returns a session with ordered images and frame mapping.
- `addFrameResult(session, result)` returns the updated session without mutating source project data.
- `buildTimelinePatch(session, project, actionId, options)` returns `{ topLevelTimelines, actionTimelines, diagnostics }`.

- [ ] **Step 1: Write the failing tests**

```js
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { createTrackingSession, addFrameResult, buildTimelinePatch } = require('../tools/spine-motion-session.js');

test('maps ordered reference images to consecutive frames at project fps', () => {
  const session = createTrackingSession({ startFrame: 12, fps: 24, images: [{ name: 'a' }, { name: 'b' }, { name: 'c' }] });
  assert.deepEqual(session.frames.map((item) => item.frame), [12, 13, 14]);
});

test('builds matching top-level and action timeline patches without changing the source project', () => {
  const project = { duration: 40, timelines: { bone: [] }, actions: [{ id: 'idle', duration: 40, timelines: { bone: [] } }] };
  const session = createTrackingSession({ startFrame: 3, fps: 24, images: [{ name: 'a' }] });
  const withResult = addFrameResult(session, { imageIndex: 0, nodePoses: { bone: { frame: 3, x: 1, y: 2, rotation: 4, length: 5, scaleX: 1.2, scaleY: 0.9, visible: true } }, errors: [], status: 'ready' });
  const patch = buildTimelinePatch(withResult, project, 'idle');
  assert.equal(patch.topLevelTimelines.bone.length, 1);
  assert.deepEqual(patch.actionTimelines.bone, patch.topLevelTimelines.bone);
  assert.deepEqual(project.timelines.bone, []);
});

test('rejects writing a frame with unresolved mapping unless explicitly allowed', () => {
  const project = { duration: 10, timelines: {}, actions: [{ id: 'idle', duration: 10, timelines: {} }] };
  const session = createTrackingSession({ startFrame: 0, fps: 24, images: [{ name: 'a' }] });
  const withResult = addFrameResult(session, { imageIndex: 0, nodePoses: {}, errors: [{ status: 'lost', nodeId: 'bone' }], status: 'partial' });
  assert.throws(() => buildTimelinePatch(withResult, project, 'idle'), /异常/);
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `node --test tests/spine-motion-session.test.cjs`
Expected: FAIL because the session module does not exist.

- [ ] **Step 3: Implement the session module**

Sort image descriptors by supplied order or natural filename order, map each image to one consecutive frame, preserve immutable session state, collect per-frame diagnostics, clone existing timelines when building a patch, replace only tracked node keys at matching frames, and reject unresolved mappings by default.

- [ ] **Step 4: Run the focused test**

Run: `node --test tests/spine-motion-session.test.cjs`
Expected: PASS with all three tests.

- [ ] **Step 5: Commit**

```powershell
git add tools/spine-motion-session.js tests/spine-motion-session.test.cjs
git commit -m "feat: build tracked motion timeline sessions"
```

### Task 4: Integrate the tracking panel into the editor

**Files:**
- Modify: `tools/spine-node-timeline-editor.html` near the existing timeline controls and state initialization.

**Interfaces:**
- UI imports the three modules through browser-compatible script tags.
- UI state owns `motionTrackingSession`, `motionTrackingPreview`, `motionTrackingMappings`, and `motionTrackingFrameIndex`.
- UI calls `buildTimelinePatch` only from the explicit confirm action.

- [ ] **Step 1: Add an integration test fixture and failing DOM contract assertions**

Add a small static contract test to `tests/spine-motion-session.test.cjs` that reads the editor file and asserts the IDs `motionTrackingPanel`, `motionTrackingInput`, `motionTrackingStart`, `motionTrackingConfirm`, `motionTrackingCancel`, and `motionTrackingStatus` exist. Run the test and verify it fails before adding the markup.

- [ ] **Step 2: Add the minimal panel markup and state**

Add the panel with a multi-file image input, start-frame input defaulting to `state.currentFrame`, opacity/scale controls, mapping list, preview status, frame navigation, generate and confirm buttons. Keep the panel hidden until opened. Add temporary state only; do not modify project timelines on file selection.

- [ ] **Step 3: Add browser adapters**

Implement Canvas-to-RGBA conversion, image loading with `createImageBitmap`, natural filename sorting, marker overlay drawing, and click-to-map behavior. Use the shared session/tracker/solver modules rather than duplicate algorithm code in the HTML.

- [ ] **Step 4: Add the tracking flow**

On generate: validate action and mappings, detect first image markers, run the mapping, process each image sequentially, solve all available node poses, store partial/error results, update progress and paint the current frame. On frame change: show the relevant image and overlay status colors. On re-detect: rerun only the current image from the previous valid frame state.

- [ ] **Step 5: Add confirm/cancel behavior**

Confirm must reject unresolved frames unless the user checks the explicit allow-errors option. On success, merge the patch into `state.timelines` and the selected action timeline, hydrate bow-rig data, refresh timeline and JSON preview, and keep the original project in the editor undo/export path. Cancel clears only the temporary session.

- [ ] **Step 6: Run the DOM contract and existing tests**

Run: `node --test tests/spine-motion-session.test.cjs tests/spine-motion-tracker.test.cjs tests/spine-motion-solver.test.cjs tests/video-frame-extractor.test.cjs`
Expected: PASS with no existing test regressions.

- [ ] **Step 7: Commit**

```powershell
git add tools/spine-node-timeline-editor.html tests/spine-motion-session.test.cjs
git commit -m "feat: add reference sequence tracking panel"
```

### Task 5: Add end-to-end validation and visual QA

**Files:**
- Modify: `tests/spine-motion-session.test.cjs`
- Modify: `docs/spine-plugin.md`
- Create: `tools/verify-spine-motion-tracking.mjs` only if a repeatable fixture runner is needed.

- [ ] **Step 1: Add failing regression assertions**

Add a fixture test with 10 synthetic frames where root, torso, both arms and both legs change position, length or scale. Assert every mapped bone receives 10 ordered keys and at least one non-arm bone has a nonzero change in position, rotation or scale. Add a lost-marker frame and assert it is red-state data rather than stale coordinates.

- [ ] **Step 2: Run the regression test and verify it fails**

Run: `node --test tests/spine-motion-session.test.cjs`
Expected: FAIL before the complete integration is present.

- [ ] **Step 3: Implement the minimum regression support**

Expose deterministic session processing for synthetic frames and ensure diagnostics survive into the preview and timeline patch without converting errors into valid-looking keys.

- [ ] **Step 4: Run all targeted tests**

Run: `node --test tests/spine-motion-tracker.test.cjs tests/spine-motion-solver.test.cjs tests/spine-motion-session.test.cjs tests/video-frame-extractor.test.cjs`
Expected: PASS.

- [ ] **Step 5: Run the project test suite**

Run: `npm test`
Expected: PASS with no failures attributable to the feature.

- [ ] **Step 6: Open the editor and manually verify the supplied 10-frame sequence**

Use the local Spine editor with the current project, choose a start frame, import the 10 reference images, confirm mappings, generate the preview, inspect every frame, and verify that torso, head, arms, both legs and scale changes are visible. Verify red markers and red timeline keys on a deliberately hidden or invalid node.

- [ ] **Step 7: Update plugin documentation and commit**

Document the workflow, error colors, confirmation behavior and save rules in `docs/spine-plugin.md`, then commit:

```powershell
git add docs/spine-plugin.md tests/spine-motion-session.test.cjs tools/verify-spine-motion-tracking.mjs
git commit -m "test: validate tracked motion and document workflow"
```

## Verification Checklist

- [ ] All focused tests pass.
- [ ] Existing project tests pass.
- [ ] The original `project.json` is unchanged.
- [ ] Top-level and selected-action timelines contain the same generated keys.
- [ ] Every mapped bone gets ordered keys for every successfully processed image.
- [ ] Position, rotation, length and scale changes are represented.
- [ ] Lost and unrecognized nodes are red in the preview and represented in frame diagnostics.
- [ ] No completion claim is made until the editor preview is manually checked.
