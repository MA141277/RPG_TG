# Open Cube Spine Runtime Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Replace the open-cube demo's simplified composite/translation animation with a complete runtime for the Spine editor JSON format, without changing the editor or battle prototype.

**Architecture:** Add a focused runtime module under `prototypes/open-cube/` that samples editor timelines, resolves node and rigid-parent poses, applies `skinBoneIds` mesh deformation using `meshCols`/`meshRows`, and renders each attachment into a canvas-backed Three.js sprite. Keep the editor UI and battle renderer untouched; the house demo consumes exported `project.json`, `project3.json`, and `rest.json`.

**Tech Stack:** Three.js, browser Canvas 2D, ES modules, Node test runner.

**Spec:** User-approved scope in chat: “先以小屋能播放spine为目标吧，先不改编辑器”.

## Global Constraints

- Do not modify `tools/spine-node-timeline-editor.html`.
- Do not modify `prototypes/troop-management-preview/index.html` or its battle Spine renderer.
- Preserve `leg:` asset references and load images from `/src/faxian/leg/`.
- Keep the existing room, lighting, camera, and controls behavior.
- Every runtime behavior change gets a failing test before implementation.
- Exact editor alignment is a release gate: no first-bone shortcut, no nearest-frame stepping, no approximate mesh weights, and no simplified rigid-parent transforms.
- Only the final rendering target may differ; equal project/action/frame inputs must yield equal 2D attachment poses and pixels.

### Task 1: Runtime pose and timeline core

**Files:**
- Modify: `prototypes/open-cube/character.mjs`
- Test: `tests/open-cube.test.mjs`

**Interfaces:**
- `sampleProjectFrame(project, elapsedSeconds)` returns frame-keyed node poses using project fps/duration.
- `resolveProjectPoses(project, sampledFrame)` returns world poses with parent and rigid-parent transforms.
- `characterPieceNodes(project)` remains the attachment ordering API.

- [ ] Add tests for frame looping, timeline interpolation/selection, parent world pose, and rigid-parent child placement.
- [ ] Run `node --test tests/open-cube.test.mjs` and verify the new tests fail for the current simplified implementation.
- [ ] Port `getLocalPose`, `interpolateLocalPose`, `effectiveParentIdForNode`, `worldPose`, `restWorldPose`, and `endPoint` semantics from the editor, including continuous frame values, loop seam, shortest-angle interpolation, and visibility defaults.
- [ ] Run the focused tests and verify they pass.

### Task 2: Complete canvas renderer for attachments

**Files:**
- Modify: `prototypes/open-cube/character.mjs`
- Test: `tests/open-cube.test.mjs`

**Interfaces:**
- `createCharacterRenderer(project, { imageBaseUrl })` loads all `leg:` attachments and exposes `render(elapsedSeconds)`.
- `render()` redraws attachment layers from sampled world poses and updates one CanvasTexture.
- Full-skin attachments use mesh deformation; rigid attachments use parent transforms.

- [ ] Add tests for layer order, missing-image failure reporting, alpha/rotation handling, and CanvasTexture refresh.
- [ ] Run the focused tests and verify failure before implementation.
- [ ] Implement per-frame canvas redraw using attachment dimensions, anchors, rotation offsets, and resolved poses.
- [ ] Port `rigidParentPose`, `resolveRestPartTransform`, `boneFollowsRigidParent`, and parent-delta transforms from the editor.
- [ ] Port `imageMeshBounds`, `imageMeshRowBounds`, `deformByAttachmentSegments`, `attachmentSegmentWeight`, and triangle drawing semantics from the editor.
- [ ] Compare editor and open-cube attachment transforms and rendered pixels for initial/walk/rest at frame 0, frame 1, fractional frames, and the loop seam.
- [ ] Preserve hair and other rigid children by applying their resolved parent transforms exactly once.
- [ ] Run focused tests and verify pass.

### Task 3: Integrate the complete renderer into open-cube

**Files:**
- Modify: `prototypes/open-cube/main.mjs`
- Modify: `prototypes/open-cube/index.html`
- Test: `tests/open-cube.test.mjs`

- [ ] Add an integration test that switches initial/walk/rest JSON and resets animation time to frame zero.
- [ ] Remove the current simplified `updateAnimation` first-bone translation path.
- [ ] Load the renderer asynchronously, attach its CanvasTexture sprite in front of the camera focus, and call `render(elapsedSeconds)` from the animation loop.
- [ ] Keep the action selector and existing room controls unchanged.
- [ ] Run all open-cube tests and module syntax checks.
- [ ] Open the preview and manually verify initial, walk, and rest actions, with hair visible and parented.

### Task 4: Verification and handoff

**Files:**
- No source changes unless verification finds a defect.

- [ ] Run `node --test tests/open-cube.test.mjs`.
- [ ] Run syntax checks for `character.mjs` and `main.mjs`.
- [ ] Confirm no battle/editor files changed with `git diff --name-only`.
- [ ] Refresh the open-cube preview and report the three action files used.
