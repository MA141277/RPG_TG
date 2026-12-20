import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import * as THREE from 'three';
import { PNG } from 'pngjs';
import { createRoom, createRoomLighting, getCameraFocusLightPosition, setPointLightParameters, createCamera, moveCamera, fitViewport, updateDisplayCamera, getCameraParameters, applyFloorTexture, applyWallTexture, updateBackWallAperture } from '../prototypes/open-cube/scene.mjs';
import { CHARACTER_FACING_PIVOT_X, CHARACTER_GROUND_Y, CHARACTER_MOVE_SPEED, CHARACTER_RENDER_ORDER, characterCanMove, characterPieceNodes, characterParentId, animationFrameAt, blendAnimationFrames, computeGroundLanding, computeGroundMovement, createCharacterGroundShadowMesh, createCharacterSpriteMaterial, drawCharacterFacing, drawCharacterGroundShadow, nextActionKeyframeDelay, resolveProjectPoses, resolveAttachmentWorldPose, deformByAttachmentSegments, imageMeshRowBounds, boneFollowsRigidParent, setCharacterFacing } from '../prototypes/open-cube/character.mjs';
import { FURNITURE_LAYOUT, WINDOW_GLASS_RECT, WINDOW_OPENING_RECT, getFurnitureSize, getFurniturePosition, getWallFurniturePosition, moveFurnitureOnPlane, scaleFurnitureProportionally, createFurnitureSpriteMaterial, createWallFurnitureMaterial, serializeFurnitureLayout, alphaBounds, getFurnitureAnchorOffset, createFurnitureCollisionGeometry, getWallFurnitureCollisionFrame, sortByCameraDistance, sortByCameraDepth, clampWallFurniture, wallFurnitureZ, getWindowAperture } from '../prototypes/open-cube/furniture.mjs';

test('wall-mounted assets and background use explicit room-layer metadata', () => {
  assert.ok(FURNITURE_LAYOUT.some((item) => item.id === 'curtains' && item.mount === 'back-wall'));
  assert.ok(FURNITURE_LAYOUT.some((item) => item.id === 'window' && item.mount === 'back-wall' && item.glassOpacity > 0));
  assert.ok(FURNITURE_LAYOUT.some((item) => item.id === 'outside-background' && item.mount === 'free'));
});

test('provided furniture layout values are loaded while wall z stays depth-relative', () => {
  const layout = Object.fromEntries(FURNITURE_LAYOUT.map((item) => [item.id, item]));
  assert.deepEqual([layout['outside-background'].x, layout['outside-background'].y, layout['outside-background'].z, layout['outside-background'].width, layout['outside-background'].height], [0.05045971030068036, -2, -11.204038669075643, 4.4029633075435655, 3.684288388850918]);
  assert.ok(Math.abs(layout.window.y - (-0.9805937118745964)) < 1e-12);
  assert.ok(Math.abs(layout.window.width - 2.2840198973563384) < 1e-12);
  assert.ok(Math.abs(layout.curtains.y - (-1.7270304220846668)) < 1e-12);
  assert.equal(layout.curtains.wallFloat, 0.12);
  assert.deepEqual([layout.bed.x, layout.bed.z, layout.bed.width, layout.bed.height], [0.032882734905630207, -4.586390598541893, 2.172965012359113, 1.880245045109163]);
});

test('wall-mounted furniture stays inside back-wall limits when moved', () => {
  assert.deepEqual(clampWallFurniture({ x: 9, y: 4, width: 2, height: 2 }, { width: 7.2, height: 4 }), { x: 2.6, y: 0, width: 2, height: 2 });
});

test('wall bounds clamp the visible alpha subject instead of transparent canvas margins', () => {
  const bounded = clampWallFurniture(
    { x: 9, y: 4, width: 2, height: 2 },
    { width: 7.2, height: 4 },
    { left: 20, top: 20, right: 79, bottom: 79, width: 60, height: 60, imageWidth: 100, imageHeight: 100 },
  );
  assert.equal(bounded.x, 3);
  assert.ok(Math.abs(bounded.y - 0.4) < 1e-10);
});

test('wall-mounted z follows wall depth plus its configurable float offset', () => {
  assert.equal(wallFurnitureZ(12, 0.04), -5.96);
});

test('wall furniture is a wall-plane object positioned from its bottom anchor', () => {
  assert.deepEqual(getWallFurniturePosition({ x: 1, y: -2, height: 4, wallFloat: 0.04 }, 12), { x: 1, y: 0, z: -5.96 });
});

test('wall furniture image-load placement uses its current depth-relative z without a click', () => {
  assert.deepEqual(getWallFurniturePosition({ x: 1, y: -2, z: -5.88, height: 4, wallFloat: 0.12 }), { x: 1, y: 0, z: -5.88 });
});

test('wall furniture uses a mesh-compatible transparent material', () => {
  const material = createWallFurnitureMaterial(new THREE.Texture());
  assert.equal(material.isMeshBasicMaterial, true);
  assert.equal(material.transparent, true);
  assert.equal(material.depthWrite, false);
  assert.equal(material.toneMapped, false);
});

test('wall collision frame encloses the alpha subject bounds and follows the anchor', () => {
  const frame = getWallFurnitureCollisionFrame({ left: 10, top: 10, width: 80, height: 60 }, 100, 100, 4, 6);
  assert.ok(Math.abs(frame.width - 3.2) < 1e-10);
  assert.ok(Math.abs(frame.height - 3.6) < 1e-10);
  assert.equal(frame.offsetX, 0);
  assert.ok(Math.abs(frame.offsetY - 0.6) < 1e-10);
});

test('curtain and window collision bounds exclude transparent canvas margins', () => {
  for (const id of ['curtains', 'window']) {
    const layout = FURNITURE_LAYOUT.find((item) => item.id === id);
    const image = PNG.sync.read(fs.readFileSync(path.join(process.cwd(), 'prototypes/open-cube/assets/furniture', layout.file)));
    const bounds = alphaBounds(image.data, image.width, image.height);
    assert.ok(bounds.width < image.width * 0.99, `${id} horizontal transparent margin is excluded`);
    assert.ok(bounds.height < image.height * 0.8, `${id} vertical transparent margin is excluded`);
  }
});

test('provided wall-mounted defaults preserve their saved vertical positions', () => {
  assert.equal(FURNITURE_LAYOUT.find((item) => item.id === 'curtains').y, -1.7270304220846668);
  assert.equal(FURNITURE_LAYOUT.find((item) => item.id === 'window').y, -0.9805937118745964);
  assert.equal(clampWallFurniture({ x: 0, y: -3, width: 2, height: 2 }, { width: 7.2, height: 4 }).y, -2);
});

test('window aperture follows window anchor and dimensions', () => {
  const aperture = getWindowAperture({ x: 1, y: -1, width: 2, height: 4 });
  assert.ok(Math.abs(aperture.y - 1.04) < 1e-10);
  assert.ok(Math.abs(aperture.width - 1.58) < 1e-10);
  assert.ok(Math.abs(aperture.height - 1.96) < 1e-10);
});

test('window opening is inside the wood frame and fully surrounds translucent glass', () => {
  assert.ok(WINDOW_OPENING_RECT.left > 0.04 && WINDOW_OPENING_RECT.right < 0.96);
  assert.ok(WINDOW_OPENING_RECT.top > 0.21 && WINDOW_OPENING_RECT.bottom < 0.78);
  assert.ok(WINDOW_OPENING_RECT.left < WINDOW_GLASS_RECT.left);
  assert.ok(WINDOW_OPENING_RECT.right > WINDOW_GLASS_RECT.right);
  assert.ok(WINDOW_OPENING_RECT.top < WINDOW_GLASS_RECT.top);
  assert.ok(WINDOW_OPENING_RECT.bottom > WINDOW_GLASS_RECT.bottom);
});

test('back wall aperture geometry updates from the bound window transform', () => {
  const room = createRoom();
  const wall = room.getObjectByName('back');
  const original = wall.geometry;
  updateBackWallAperture(room, getWindowAperture({ x: 0.6, y: -1, width: 2.6, height: 3 }));
  assert.notEqual(wall.geometry, original);
  assert.equal(wall.geometry.parameters.width, 4);
  assert.equal(wall.geometry.parameters.height, 4);
});

test('back-wall opening stays aligned with world-space window after wallpaper scaling', () => {
  const room = createRoom({ depth: 12 });
  const aperture = { x: 0, y: 0.8, width: 1.2, height: 1.2 };
  updateBackWallAperture(room, aperture);
  const texture = new THREE.Texture({ width: 1000, height: 1500 });
  applyWallTexture(room, texture, 4, 12);
  room.updateMatrixWorld(true);
  const throughGlass = new THREE.Raycaster(new THREE.Vector3(0, 0.8, 0), new THREE.Vector3(0, 0, -1));
  const throughWall = new THREE.Raycaster(new THREE.Vector3(0, 1.7, 0), new THREE.Vector3(0, 0, -1));
  const back = room.getObjectByName('back');
  assert.equal(throughGlass.intersectObject(back).length, 0);
  assert.equal(throughWall.intersectObject(back).length, 1);
});

test('furniture uses the full alpha bounding rectangle bottom edge midpoint', () => {
  const alpha = new Uint8ClampedArray(4 * 3 * 4);
  for (const [x, y] of [[1, 0], [0, 1], [1, 1], [2, 1], [0, 2], [1, 2]]) alpha[(y * 4 + x) * 4 + 3] = 255;
  const bounds = alphaBounds(alpha, 4, 3);
  assert.deepEqual(bounds, { left: 0, top: 0, right: 2, bottom: 2, width: 3, height: 3, bottomCenterX: 1.5, bottomCenterY: 3, bottomWidth: 3 });
  const offset = getFurnitureAnchorOffset(bounds, 4, 3);
  assert.ok(Math.abs(offset.x + 0.125) < 1e-10);
  assert.ok(Math.abs(offset.y + 0.5) < 1e-10);
});

test('furniture bounds ignore near-transparent fringe pixels', () => {
  const alpha = new Uint8ClampedArray(5 * 5 * 4);
  for (let y = 1; y <= 3; y += 1) for (let x = 1; x <= 3; x += 1) alpha[(y * 5 + x) * 4 + 3] = 255;
  alpha[3] = 1;
  alpha[(4 * 5 + 4) * 4 + 3] = 7;
  assert.deepEqual(alphaBounds(alpha, 5, 5), { left: 1, top: 1, right: 3, bottom: 3, width: 3, height: 3, bottomCenterX: 2.5, bottomCenterY: 4, bottomWidth: 3 });
});

test('furniture collision is a ground strip scaled to opaque bottom width', () => {
  assert.deepEqual(createFurnitureCollisionGeometry(2.4, 0.16), { width: 2.4, depth: 0.16 });
});

test('camera-distance sorting puts farther anchor points behind nearer ones', () => {
  const near = { position: new THREE.Vector3(0, 0, 2) };
  const far = { position: new THREE.Vector3(0, 0, -3) };
  const camera = new THREE.Vector3(0, 0, 5);
  assert.deepEqual(sortByCameraDistance([near, far], camera), [far, near]);
});

test('camera-depth sorting keeps a closer wall layer in front when camera tilts', () => {
  const camera = new THREE.PerspectiveCamera();
  camera.position.set(0, 2, 5);
  camera.lookAt(0, 0, 0);
  const window = { position: new THREE.Vector3(0, 0, -2), userData: { layout: { mount: 'back-wall', wallFloat: 0.025 } } };
  const curtains = { position: new THREE.Vector3(0, -1.7, -1.88), userData: { layout: { mount: 'back-wall', wallFloat: 0.12 } } };
  assert.deepEqual(sortByCameraDepth([window, curtains], camera), [window, curtains]);
});

test('floor furniture always sorts below people and other furniture', () => {
  const camera = new THREE.PerspectiveCamera();
  camera.position.set(0, 2, 5);
  camera.lookAt(0, 0, 0);
  const rug = { position: new THREE.Vector3(0, -2, 4), userData: { layout: { mount: 'floor', layer: 5 } } };
  const chair = { position: new THREE.Vector3(0, -2, -4), userData: { layout: { mount: 'free', layer: 30 } } };
  const character = { position: new THREE.Vector3(0, -2, -3), userData: {} };
  assert.deepEqual(sortByCameraDepth([chair, character, rug], camera), [rug, chair, character]);
});

test('Spine project exports provide layered character piece nodes', () => {
  const project = { nodes: [
    { id: 'b', visible: true, attachment: { image: 'leg:b.png', layer: 3 } },
    { id: 'a', visible: true, attachment: { image: 'leg:a.png', layer: 1 } },
    { id: 'hidden', visible: false, attachment: { image: 'leg:hidden.png', layer: 0 } },
  ] };
  assert.deepEqual(characterPieceNodes(project).map((node) => node.id), ['a', 'b']);
});

test('character pieces expose rigid parent links for child objects such as hair', () => {
  const parent = { id: 'body', attachment: { image: 'leg:body.png', restPart: {} } };
  const child = { id: 'hair', attachment: { image: 'leg:hair.png', restPart: { rigidParentId: 'body' } } };
  assert.equal(characterParentId(child, [parent, child]), 'body');
});

test('Spine animation frame sampling loops by fps and duration', () => {
  const project = { fps: 10, duration: 3, timelines: {}, actions: [{ duration: 3, timelines: { bone: [
    { frame: 0, x: 10, y: 20, rotation: 0 },
    { frame: 1, x: 14, y: 24, rotation: 5 },
    { frame: 2, x: 18, y: 28, rotation: 10 },
  ] } }] };
  assert.deepEqual(animationFrameAt(project, 0.1).bone, { frame: 1, x: 14, y: 24, rotation: 5, visible: true });
  assert.equal(animationFrameAt(project, 0.4).bone.x, 10);
  assert.equal(animationFrameAt(project, 0.81).bone.x, 10.4);
});

test('character movement is normalized on the floor and A/D controls facing', () => {
  const start = { x: 0, z: 0, facing: 1 };
  const diagonal = computeGroundMovement(start, new Set(['KeyW', 'KeyD']), 1, { width: 8, depth: 8 }, 2);
  assert.ok(Math.abs(diagonal.x - Math.SQRT1_2 * 2) < 1e-10);
  assert.ok(Math.abs(diagonal.z + Math.SQRT1_2 * 2) < 1e-10);
  assert.equal(diagonal.facing, -1);
  const left = computeGroundMovement(start, new Set(['KeyA']), 0.5, { width: 4, depth: 4 }, 2);
  assert.equal(left.facing, 1);
  assert.equal(left.moving, true);
  const right = computeGroundMovement(start, new Set(['KeyD']), 0.5, { width: 4, depth: 4 }, 2);
  assert.equal(right.facing, -1);
  const bounded = computeGroundMovement({ x: 1.9, z: -1.9, facing: -1 }, new Set(['KeyD', 'KeyW']), 1, { width: 4, depth: 4 }, 10);
  assert.equal(bounded.x, 1.4);
  assert.equal(bounded.z, -1.45);
});

test('character uses a slower walk speed and waits for the walk transition before moving', () => {
  assert.ok(CHARACTER_MOVE_SPEED <= 0.9);
  const moved = computeGroundMovement({ x: 0, z: 0, facing: 1 }, new Set(['KeyW']), 0.5);
  assert.ok(Math.abs(moved.z + CHARACTER_MOVE_SPEED * 0.5) < 1e-10);
  assert.equal(characterCanMove(true, true, false), false);
  assert.equal(characterCanMove(true, true, true), true);
  assert.equal(characterCanMove(true, false, true), false);
});

test('character landing follows gravity and clamps feet to the floor', () => {
  assert.equal(CHARACTER_GROUND_Y, -2);
  const falling = computeGroundLanding(CHARACTER_GROUND_Y + 0.29, 0, 0.1);
  assert.ok(falling.y < -0.5);
  assert.ok(falling.velocity < 0);
  const landed = computeGroundLanding(CHARACTER_GROUND_Y + 0.01, -1, 0.1);
  assert.deepEqual(landed, { y: CHARACTER_GROUND_Y, velocity: 0, landed: true });
});

test('character turns around the visual center instead of the canvas center', () => {
  assert.equal(CHARACTER_FACING_PIVOT_X, 1024 * 0.4);
  const calls = [];
  const context = {
    save() { calls.push(['save']); },
    restore() { calls.push(['restore']); },
    translate(...args) { calls.push(['translate', ...args]); },
    scale(...args) { calls.push(['scale', ...args]); },
  };
  let drawn = false;
  drawCharacterFacing(context, -1, () => { drawn = true; });
  assert.deepEqual(calls, [['save'], ['translate', CHARACTER_FACING_PIVOT_X * 2, 0], ['scale', -1, 1], ['restore']]);
  assert.equal(drawn, true);
  const character = { userData: {} };
  setCharacterFacing(character, -1);
  assert.equal(character.userData.facing, -1);
  setCharacterFacing(character, 1);
  assert.equal(character.userData.facing, 1);
});

test('character sprite keeps source colors outside the room tone mapping', () => {
  const material = createCharacterSpriteMaterial(new THREE.Texture());
  assert.equal(CHARACTER_RENDER_ORDER, 100);
  assert.equal(material.toneMapped, false);
  assert.equal(material.depthTest, true);
  assert.equal(material.transparent, true);
  assert.equal(material.depthWrite, false);
  assert.equal(material.map.colorSpace, THREE.SRGBColorSpace);
});

test('idle rest animation has looping keyframes', () => {
  const rest = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'prototypes/open-cube/assets/characters/rest.json'), 'utf8'));
  const html = fs.readFileSync(path.join(process.cwd(), 'prototypes/open-cube/index.html'), 'utf8');
  assert.match(html, /<option value="rest" selected>/);
  const first = animationFrameAt(rest, 0.2);
  const later = animationFrameAt(rest, 0.8);
  assert.ok(Object.keys(first).length > 0);
  assert.notDeepEqual(first, later);
  assert.deepEqual(animationFrameAt(rest, 0.2), animationFrameAt(rest, 2.3));
});

test('action transition blends from the current pose to the destination first keyframe', () => {
  const project = { nodes: [{ id: 'root', x: 0, y: 0, rotation: 0, length: 10, scaleX: 1, scaleY: 1 }] };
  const from = { root: { x: 10, y: 20, rotation: 350, length: 20, scaleX: 1, scaleY: 1 } };
  const to = { root: { x: 30, y: 40, rotation: 10, length: 30, scaleX: 2, scaleY: 2 } };
  assert.deepEqual(blendAnimationFrames(project, from, project, to, 0.5).root, {
    x: 20, y: 30, rotation: 360, length: 25, scaleX: 1.5, scaleY: 1.5, visible: true,
  });
});

test('action changes wait for the next outgoing timeline keyframe before blending', () => {
  const project = { fps: 10, duration: 4, timelines: { root: [
    { frame: 0, x: 0 }, { frame: 2, x: 2 }, { frame: 4, x: 4 },
  ] } };
  assert.ok(Math.abs(nextActionKeyframeDelay(project, 0.1) - 0.1) < 1e-10);
  assert.ok(Math.abs(nextActionKeyframeDelay(project, 0.2) - 0.2) < 1e-10);
  assert.ok(Math.abs(nextActionKeyframeDelay(project, 0.45) - 0.05) < 1e-10);
});

test('character contact shadow is a soft-edged circle on a floor-aligned plane', () => {
  const calls = [];
  const stops = [];
  const context = {
    createRadialGradient(...args) { calls.push(['gradient', ...args]); return { addColorStop: (...stop) => stops.push(stop) }; },
    save() {},
    restore() {},
    set fillStyle(value) { calls.push(['fillStyle', value]); },
    beginPath() { calls.push(['beginPath']); },
    arc(...args) { calls.push(['arc', ...args]); },
    fill() { calls.push(['fill']); },
  };
  drawCharacterGroundShadow(context, { width: 256, height: 256 });
  const gradientCall = calls.find(([name]) => name === 'gradient');
  assert.deepEqual(gradientCall.slice(0, 3), ['gradient', 128, 128]);
  assert.ok(Math.abs(gradientCall[3] - 6.9632) < 1e-10);
  assert.deepEqual(gradientCall.slice(4), [128, 128, 87.04]);
  assert.ok(calls.some(([name]) => name === 'arc'));
  assert.equal(stops.at(-1)[1], 'rgba(35, 25, 18, 0)');
  const canvas = { width: 256, height: 160, getContext: () => context };
  const shadow = createCharacterGroundShadowMesh(canvas, { z: 0.8 });
  assert.equal(shadow.name, 'character-ground-shadow');
  assert.ok(Math.abs(shadow.rotation.x + Math.PI / 2) < 1e-10);
  assert.ok(shadow.position.y > 0);
  assert.equal(shadow.position.z, 0.8);
  assert.equal(shadow.geometry.parameters.width, shadow.geometry.parameters.height);
  assert.equal(shadow.material.transparent, true);
});

test('Spine runtime interpolates between adjacent timeline keys instead of stepping', () => {
  const project = { fps: 10, duration: 3, actions: [{ duration: 3, timelines: { bone: [
    { frame: 0, x: 0, y: 0, rotation: 350, length: 10, scaleX: 1, scaleY: 1 },
    { frame: 1, x: 10, y: 4, rotation: 10, length: 20, scaleX: 1, scaleY: 1 },
    { frame: 2, x: 20, y: 8, rotation: 30, length: 30, scaleX: 1, scaleY: 1 },
  ] } }] };
  const pose = animationFrameAt(project, 0.05).bone;
  assert.equal(pose.x, 5);
  assert.equal(pose.y, 2);
  assert.equal(pose.rotation, 360);
  assert.equal(pose.length, 15);
});

test('project poses resolve bone parent endpoint and animated local pose', () => {
  const project = { nodes: [
    { id: 'root', x: 10, y: 20, rotation: 0, length: 10, scaleX: 1, scaleY: 1, bindPose: { x: 10, y: 20, rotation: 0, length: 10, scaleX: 1, scaleY: 1 } },
    { id: 'child', parentId: 'root', parentEndpoint: 'end', x: 2, y: 0, rotation: 10, length: 5, scaleX: 1, scaleY: 1, bindPose: { x: 2, y: 0, rotation: 10, length: 5, scaleX: 1, scaleY: 1 } },
  ] };
  const poses = resolveProjectPoses(project, { root: { x: 10, y: 20, rotation: 20, length: 10, scaleX: 1, scaleY: 1 } });
  assert.ok(Math.abs(poses.get('child').worldX - 21.276) < 0.01);
  assert.ok(Math.abs(poses.get('child').worldRotation - 30) < 0.01);
});

test('animated pose uses node defaults while rest pose uses bind pose', () => {
  const project = { nodes: [{ id: 'bone', x: 10, y: 20, rotation: 0, length: 4, scaleX: 1, scaleY: 1, bindPose: { x: 30, y: 40, rotation: 0, length: 4, scaleX: 1, scaleY: 1 } }] };
  assert.equal(resolveProjectPoses(project).get('bone').worldX, 10);
  assert.equal(resolveProjectPoses(project, {}, { restPose: true }).get('bone').worldX, 30);
});

test('rigid child attachment follows its parent piece skin bone pose', () => {
  const headBone = { id: 'head', x: 10, y: 20, rotation: 0, length: 10, scaleX: 1, scaleY: 1, bindPose: { x: 10, y: 20, rotation: 0, length: 10, scaleX: 1, scaleY: 1 } };
  const face = { id: 'face', attachment: { fullSkin: true, skinBoneIds: ['head'], restPart: { x: 5, y: 20, scale: 1, rotation: 0 } } };
  const hair = { id: 'hair', attachment: { restPart: { rigidParentType: 'piece', rigidParentId: 'face', x: 0, y: 0, scale: 1, rotation: 0 } } };
  const project = { nodes: [headBone, face, hair] };
  const poses = new Map([['head', { worldX: 30, worldY: 40, worldRotation: 15, worldScaleX: 1, worldScaleY: 1 }]]);
  const pose = resolveAttachmentWorldPose(hair, project, poses);
  // Match the editor rigid-parent transform: preserve the rest-space offset
  // around the bound bone, then rotate that offset with the current bone.
  assert.ok(Math.abs(pose.x - (30 - 5 * Math.cos(Math.PI / 12))) < 1e-10);
  assert.ok(Math.abs(pose.y - (40 - 5 * Math.sin(Math.PI / 12))) < 1e-10);
  assert.equal(pose.rotation, 15);
});

test('bone follows a rigid-parent piece when it is directly bound to that piece', () => {
  const bone = { id: 'head-bone', parentId: null };
  const piece = { id: 'face', attachment: { skinBoneIds: ['head-bone'], restPart: { rigidParentType: 'piece', rigidParentId: 'torso' } } };
  const torso = { id: 'torso', attachment: { skinBoneIds: ['head-bone', 'torso-bone'], restPart: {} } };
  const project = { nodes: [bone, piece, torso] };
  assert.equal(boneFollowsRigidParent(bone, piece.attachment.restPart, project), true);
});

test('mesh vertices deform from rest and current segment endpoints using the editor rule', () => {
  const restStart = { x: 0, y: 0 };
  const restEnd = { x: 10, y: 0 };
  const segment = { restStart, restEnd, start: { x: 0, y: 0 }, end: { x: 0, y: 20 } };
  const result = deformByAttachmentSegments({ x: 5, y: 2 }, [segment]);
  assert.ok(Math.abs(result.x + 2) < 1e-10);
  assert.ok(Math.abs(result.y - 8.6) < 1e-10);
});

test('mesh row bounds use nearest visible source rows and preserve top/bottom bounds', () => {
  const bounds = { left: 2, top: 1, right: 9, bottom: 9 };
  const spans = [
    { left: 1, right: 7 },
    { left: 0, right: 0 },
    { left: 3, right: 8 },
    { left: 0, right: 0 },
    { left: 4, right: 9 },
    { left: 0, right: 0 },
    { left: 2, right: 6 },
    { left: 0, right: 0 },
    { left: 1, right: 5 },
  ];
  assert.deepEqual(imageMeshRowBounds(bounds, spans, 4, 9, 9), [
    { y: 1, left: 1, right: 7 },
    { y: 3, left: 3, right: 8 },
    { y: 5, left: 4, right: 9 },
    { y: 7, left: 2, right: 6 },
    { y: 9, left: 1, right: 5 },
  ]);
});

test('open-cube copies consume the editor action timelines and skin metadata', () => {
  const project = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'prototypes/open-cube/assets/characters/walk.json'), 'utf8'));
  assert.equal(project.format, 'spine-node-timeline-editor');
  assert.ok(project.actions[0].timelines['bone-ucgvdo'].length > 1);
  assert.ok(project.nodes.some((node) => (node.attachment?.skinBoneIds || []).length > 0));
});

test('hair rigid parent pose resolves to finite face coordinates', () => {
  const project = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'prototypes/open-cube/assets/characters/initial.json'), 'utf8'));
  const hair = project.nodes.find((node) => node.name === 'Front Hair');
  const pose = resolveAttachmentWorldPose(hair, project, resolveProjectPoses(project, {}));
  assert.ok(Number.isFinite(pose.x));
  assert.ok(Number.isFinite(pose.y));
});

test('unparented skin attachments preserve scale and image anchors from restPart', () => {
  const project = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'prototypes/open-cube/assets/characters/initial.json'), 'utf8'));
  const face = project.nodes.find((node) => node.name === 'Face');
  const pose = resolveAttachmentWorldPose(face, project, resolveProjectPoses(project, {}, { restPose: true }));
  assert.equal(pose.scale, face.attachment.restPart.scale);
  assert.equal(pose.anchorX, face.attachment.restPart.anchorX);
  assert.equal(pose.anchorY, face.attachment.restPart.anchorY);
});

test('room surfaces respond to fixed world-space ambient and warm key lights', () => {
  const room = createRoom();
  const camera = createCamera();
  camera.position.set(0.383, 0, 5.293);
  const keyPosition = getCameraFocusLightPosition(camera, 4.5, 1.2);
  const lighting = createRoomLighting(keyPosition, { ambientIntensity: 1.7, skyColor: 0xff0000, groundColor: 0x0000ff });
  assert.ok(room.children.every((surface) => surface.material instanceof THREE.MeshStandardMaterial));
  const ceiling = room.getObjectByName('ceiling');
  assert.equal(ceiling.material.color.getHex(), 0xffffff);
  assert.equal(ceiling.receiveShadow, true);
  assert.ok(lighting.children.some((light) => light instanceof THREE.HemisphereLight));
  const key = lighting.children.find((light) => light instanceof THREE.PointLight);
  const fill = lighting.getObjectByName('soft-corner-fill');
  const ambient = lighting.children.find((light) => light instanceof THREE.HemisphereLight);
  assert.ok(key);
  assert.equal(ambient.intensity, 1.7);
  assert.equal(ambient.color.getHex(), 0xff0000);
  assert.equal(ambient.groundColor.getHex(), 0x0000ff);
  assert.ok(key.position.y > 0);
  assert.ok(key.position.y < 2, 'key light stays below the ceiling');
  assert.ok(key.position.distanceTo(keyPosition) < 1e-10);
  assert.equal(key.castShadow, true);
  assert.ok(room.children.every((surface) => surface.receiveShadow));
  assert.equal(key.parent, lighting);
  assert.ok(fill instanceof THREE.PointLight);
  assert.equal(fill.castShadow, false);
  setPointLightParameters(key, { x: 2, y: 1.5, z: -3, intensity: 22 });
  assert.deepEqual(key.position.toArray(), [2, 1.5, -3]);
  assert.equal(key.intensity, 22);
});

test('floor texture repeats by room dimensions instead of stretching', () => {
  const room = createRoom({ width: 7.2, depth: 12 });
  const texture = new THREE.Texture();
  applyFloorTexture(room, texture, 7.2, 12);
  assert.equal(texture.colorSpace, THREE.SRGBColorSpace);
  assert.equal(texture.wrapS, THREE.RepeatWrapping);
  assert.equal(texture.wrapT, THREE.RepeatWrapping);
  assert.deepEqual(texture.repeat.toArray(), [3.6, 6]);
  assert.equal(room.getObjectByName('floor').material.map, texture);
});

test('wallpaper, skirting, and source floor strip are split into correctly proportioned wall layers', () => {
  const room = createRoom({ width: 7.2, depth: 12 });
  const texture = new THREE.Texture({ width: 1000, height: 1500 });
  applyWallTexture(room, texture, 7.2, 12);
  applyWallTexture(room, texture, 7.2, 12);
  assert.equal(room.children.filter((child) => child.userData.isWallSkirting).length, 3, 'reapplying wallpaper must not duplicate skirting');
  for (const wall of room.children.filter((child) => ['back', 'left', 'right'].includes(child.name))) {
    assert.equal(wall.material.map.colorSpace, THREE.SRGBColorSpace);
    const trimTop = 1410 / 1468;
    assert.equal(wall.material.map.offset.y, 1 - trimTop);
    assert.equal(wall.material.map.repeat.y, trimTop);
    assert.ok(Math.abs(wall.scale.y - trimTop) < 1e-10);
    assert.equal(wall.material.map.repeat.x, wall.geometry.parameters.width / (4 * 1000 / (1500 * trimTop)));
    const trim = room.getObjectByName(`${wall.name}-skirting`);
    assert.ok(trim);
    assert.ok(Math.abs(trim.geometry.parameters.height - (1 - trimTop) * 4) < 1e-10);
    assert.ok(Math.abs(trim.position.y - (-2 + trim.geometry.parameters.height / 2)) < 1e-10);
    const wallBottom = wall.position.y - wall.scale.y * 2;
    const trimWorldTop = trim.position.y + trim.geometry.parameters.height / 2;
    assert.ok(Math.abs(wallBottom - trimWorldTop) < 1e-10, 'wallpaper edge meets the skirting edge');
    assert.equal(trim.material.map.offset.y, 0);
  }
});

test('camera parameters are serializable for sharing', () => {
  const camera = createCamera();
  camera.position.set(1.23456, -2, 9);
  const parameters = getCameraParameters(camera, { x: 12, y: -8, scale: 1.5 }, { width: 6, depth: 8 }, 16 / 9);
  assert.deepEqual(parameters, {
    position: { x: 1.235, y: -2, z: 9 },
    rotation: { x: 0, y: 0, z: 0 },
    fov: 50,
    aspect: 1.778,
    display: { x: 12, y: -8, scale: 1.5 },
    room: { width: 6, depth: 8 },
  });
});

test('room has five inward-facing walls and an unobstructed front', () => {
  const room = createRoom();
  assert.equal(room.children.length, 5);
  assert.deepEqual(room.children.map((wall) => wall.name).sort(), ['back', 'ceiling', 'floor', 'left', 'right']);
  for (const wall of room.children) {
    assert.equal(wall.geometry.parameters.width, 4);
    assert.equal(wall.geometry.parameters.height, 4);
    assert.ok(new THREE.Vector3(0, 0, 1).applyEuler(wall.rotation).dot(wall.position.clone().negate()) > 0);
  }
  room.updateMatrixWorld(true);
  const ray = new THREE.Raycaster(new THREE.Vector3(0, 0, 10), new THREE.Vector3(0, 0, -1));
  assert.equal(ray.intersectObjects(room.children)[0].object.name, 'back');
  const windowRoom = createRoom({ windowAperture: { x: 0, y: 0, width: 2, height: 2 } });
  windowRoom.updateMatrixWorld(true);
  assert.equal(ray.intersectObjects(windowRoom.children).some((hit) => hit.object.name === 'back'), false, 'the back-wall opening leaves a clear sightline');
});

test('room depth and symmetric width can be changed without shifting its centerline', () => {
  const room = createRoom({ width: 6, depth: 8 });
  const walls = Object.fromEntries(room.children.map((wall) => [wall.name, wall]));
  assert.equal(walls.back.geometry.parameters.width, 6);
  assert.equal(walls.back.geometry.parameters.height, 4);
  assert.equal(walls.left.geometry.parameters.width, 8);
  assert.equal(walls.left.geometry.parameters.height, 4);
  assert.equal(walls.left.position.x, -3);
  assert.equal(walls.right.position.x, 3);
  assert.equal(walls.back.position.z, -4);
  assert.equal(walls.floor.geometry.parameters.width, 6);
  assert.equal(walls.floor.geometry.parameters.height, 8);
});

test('resizing the viewport changes aspect only, never camera position or orientation', () => {
  const camera = createCamera();
  camera.position.set(1, 2, 9);
  const position = camera.position.clone();
  const quaternion = camera.quaternion.clone();
  const fov = camera.fov;
  const projection = camera.projectionMatrix.clone();
  const view = camera.clone();
  for (const [width, height] of [[390, 844], [844, 390], [400, 400]]) {
    updateDisplayCamera(view, camera, width, height, { x: 0, y: 0, scale: 1 });
    assert.equal(view.aspect, width / height);
    assert.ok(camera.projectionMatrix.equals(projection));
    assert.ok(camera.position.equals(position));
    assert.ok(camera.quaternion.equals(quaternion));
    assert.equal(camera.fov, fov);
  }
});

test('WASD moves camera on the horizontal plane and Q/E change elevation', () => {
  const camera = createCamera();
  camera.position.set(0, 0, 10);
  moveCamera(camera, new Set(['KeyW', 'KeyD']), 1);
  assert.ok(camera.position.x > 0);
  assert.ok(camera.position.z < 10);
  assert.equal(camera.position.y, 0);
  const previous = camera.position.clone();
  moveCamera(camera, new Set(['KeyQ']), 1);
  assert.ok(camera.position.y < previous.y);
  moveCamera(camera, new Set(['KeyE']), 1);
  assert.ok(Math.abs(camera.position.y) < 1e-10);
  moveCamera(camera, new Set(['KeyS', 'KeyA']), 1);
  assert.ok(Math.abs(camera.position.x) < 1e-10);
  assert.ok(Math.abs(camera.position.z - 10) < 1e-10);
});

test('open-cube startup and reset use the supplied camera parameters', () => {
  const main = fs.readFileSync(path.join(process.cwd(), 'prototypes/open-cube/main.mjs'), 'utf8');
  assert.match(main, /const DEFAULT_CAMERA_POSITION = \{ x: 0\.216, y: 1\.75, z: 3\.169 \}/);
  assert.match(main, /const display = \{ x: 26\.141, y: -156, scale: 1 \}/);
  assert.match(main, /const DEFAULT_DISPLAY_SCALE = 1\.1/);
  assert.match(main, /const DEFAULT_WIDTH_PERCENT = 180/);
  assert.match(main, /const DEFAULT_DEPTH_PERCENT = 300/);
});

test('character starts on the rug center and remains floor-grounded', () => {
  const main = fs.readFileSync(path.join(process.cwd(), 'prototypes/open-cube/main.mjs'), 'utf8');
  assert.match(main, /characterGroup\.position\.set\(0, CHARACTER_GROUND_Y, -3\.8\)/);
});

test('open-cube key light startup position is independent from camera position', () => {
  const main = fs.readFileSync(path.join(process.cwd(), 'prototypes/open-cube/main.mjs'), 'utf8');
  assert.match(main, /createRoomLighting\(new THREE\.Vector3\(0\.4, 1\.2, 0\.8\)\)/);
});

test('viewport fits the chosen ratio', () => {
  assert.deepEqual(fitViewport(400, 800, 9 / 16), { width: 400, height: 400 * 16 / 9 });
  assert.deepEqual(fitViewport(400, 800, 16 / 9), { width: 400, height: 225 });
});

test('room UI anchors project to preview pixels without a world-space scale', async () => {
  const { projectRoomPoint } = await import('../prototypes/open-cube/scene.mjs');
  const camera = createCamera();
  updateDisplayCamera(camera, camera.clone(), 240, 400, { x: 24, y: -35, scale: 1.1 });
  camera.updateMatrixWorld();
  const anchor = projectRoomPoint(new THREE.Vector3(), camera, 240, 400);
  assert.ok(Math.abs(anchor.x - 144) < 1e-9);
  assert.ok(Math.abs(anchor.y - 165) < 1e-9);
  assert.equal(projectRoomPoint(new THREE.Vector3(0, 0, 12), camera, 240, 400), null);
  assert.equal(projectRoomPoint(new THREE.Vector3(100, 0, 0), camera, 240, 400), null);
});

test('open-cube range controls use explicit responsive rows with a value column', () => {
  const html = fs.readFileSync(path.join(process.cwd(), 'prototypes/open-cube/index.html'), 'utf8');
  const rangeRows = [...html.matchAll(/<div class="row range-row">[\s\S]*?<\/div>/g)].map(([row]) => row);
  assert.equal(rangeRows.length, 12);
  assert.ok(rangeRows.every((row) => /<input id="[^"]+" type="range"/.test(row) && /<output\b/.test(row)));
  assert.match(html, /\.range-row\s*\{[^}]*grid-template-columns:\s*max-content minmax\(0, 1fr\) 36px/s);
  assert.doesNotMatch(html, /\.row:has\(input\[type="range"\]\)/);
});

test('open-cube preview keeps a usable height when controls exceed the viewport', () => {
  const html = fs.readFileSync(path.join(process.cwd(), 'prototypes/open-cube/index.html'), 'utf8');
  assert.match(html, /\.app\s*\{[^}]*height:\s*auto;[^}]*overflow:\s*visible;/s);
  assert.match(html, /\.stage\s*\{[^}]*flex:\s*none;[^}]*min-height:\s*280px;/s);
});

test('open-cube furniture includes supplied and wall-mounted PNG assets', () => {
  assert.deepEqual(FURNITURE_LAYOUT.map((item) => item.id).sort(), ['bed', 'bedside-table', 'curtains', 'desk-chair', 'outside-background', 'photo-wall', 'potted-plant', 'rug', 'wardrobe', 'window']);
  for (const item of FURNITURE_LAYOUT) {
    const imagePath = path.join(process.cwd(), 'prototypes/open-cube/assets/furniture', item.file);
    const signature = fs.readFileSync(imagePath).subarray(0, 8);
    assert.deepEqual([...signature], [137, 80, 78, 71, 13, 10, 26, 10]);
    if (item.mount !== 'floor') assert.equal(item.rotation, undefined, `${item.id} must remain billboard-facing`);
  }
  const size = getFurnitureSize({ width: 1017, height: 880 }, FURNITURE_LAYOUT.find((item) => item.id === 'bed'));
  assert.equal(size.height, FURNITURE_LAYOUT.find((item) => item.id === 'bed').height);
  assert.ok(Math.abs(size.width - (1017 / 880) * size.height) < 1e-10);
});

test('photo wall is wall-mounted and potted plant is floor furniture', () => {
  const photoWall = FURNITURE_LAYOUT.find((item) => item.id === 'photo-wall');
  const plant = FURNITURE_LAYOUT.find((item) => item.id === 'potted-plant');
  assert.equal(photoWall.file, 'photo-wall.png');
  assert.equal(photoWall.mount, 'back-wall');
  assert.equal(photoWall.wallFloat, 0.08);
  assert.equal(plant.file, 'potted-plant.png');
  assert.equal(plant.mount, 'free');
  assert.equal(plant.y, -2);
  assert.equal(plant.z, -5.795181445076447);
});

test('rug is a floor plane with a geometric-center rotation anchor', () => {
  const rug = FURNITURE_LAYOUT.find((item) => item.id === 'rug');
  assert.equal(rug.file, 'rug.png');
  assert.equal(rug.mount, 'floor');
  assert.equal(rug.rotation, 0);
  assert.deepEqual([rug.width, rug.height], [3.4199277228484757, 2.198524964688306]);
  const serialized = serializeFurnitureLayout([rug])[0];
  assert.equal(serialized.rotation, 0);
});

test('open-cube furniture stays front-facing, floor-anchored, and color faithful', () => {
  const bed = FURNITURE_LAYOUT.find((item) => item.id === 'bed');
  assert.deepEqual(getFurniturePosition(bed, 3), { x: bed.x, y: bed.y, z: bed.z });
  const material = createFurnitureSpriteMaterial(new THREE.Texture());
  assert.equal(material.transparent, true);
  assert.equal(material.toneMapped, false);
  assert.equal(material.depthWrite, false);
  assert.equal(material.map.colorSpace, THREE.SRGBColorSpace);
  const json = serializeFurnitureLayout([bed]);
  assert.deepEqual(json[0], { id: bed.id, file: bed.file, x: bed.x, y: bed.y, z: bed.z, width: bed.width, height: bed.height, layer: bed.layer });
});

test('default furniture y coordinates are bottom-anchor positions on the floor', () => {
  assert.ok(FURNITURE_LAYOUT.filter((item) => !item.mount).every((item) => item.y === -2), 'all floor furniture bottom anchors sit at the floor');
  assert.equal(getFurniturePosition({ x: 1, z: 2 }, 3).y, -2);
});

test('furniture drag moves on the floor plane and wheel scales proportionally', () => {
  const bed = { ...FURNITURE_LAYOUT.find((item) => item.id === 'bed') };
  const moved = moveFurnitureOnPlane(bed, { x: -1, z: 0.5 }, { x: 0.25, z: -1 });
  assert.equal(moved.x, bed.x + 1.25);
  assert.equal(moved.y, bed.y);
  assert.ok(Math.abs(moved.z - (bed.z - 1.5)) < 1e-10);
  assert.equal(moved.width, bed.width);
  assert.equal(moved.height, bed.height);
  const scaled = scaleFurnitureProportionally(bed, 1.5);
  assert.ok(Math.abs(scaled.width / scaled.height - bed.width / bed.height) < 1e-12);
  assert.ok(Math.abs(scaled.width - bed.width * 1.5) < 1e-12);
  assert.ok(Math.abs(scaled.height - bed.height * 1.5) < 1e-12);
});

test('furniture editor uses canvas drag and wheel with only a vertical position slider', () => {
  const html = fs.readFileSync(path.join(process.cwd(), 'prototypes/open-cube/index.html'), 'utf8');
  const editor = html.match(/<section id="furniture-editor"[\s\S]*?<\/section>/)?.[0] || '';
  assert.match(editor, /预览画面任意位置拖动当前家具移动/);
  assert.match(editor, /滚轮等比例放大或缩小/);
  assert.match(editor, /id="furniture-y"/);
  assert.doesNotMatch(editor, /id="furniture-(x|z|width)"/);
});


test('panning and zooming renders beyond the original image without changing the actual camera', () => {
  const camera = createCamera();
  camera.position.set(0, 0, 10);
  const originalPosition = camera.position.clone();
  const originalRotation = camera.quaternion.clone();
  const originalProjection = camera.projectionMatrix.clone();
  const view = camera.clone();
  const width = 400;
  const height = 400;
  const edgePoint = new THREE.Vector3(-5, 0, 0);
  updateDisplayCamera(view, camera, width, height, { x: 0, y: 0, scale: 1 });
  view.updateMatrixWorld(true);
  const before = edgePoint.clone().project(view);
  assert.ok(before.x < -1, 'point starts beyond the original rendered image');
  updateDisplayCamera(view, camera, width, height, { x: 80, y: 0, scale: 1 });
  view.updateMatrixWorld(true);
  const after = edgePoint.clone().project(view);
  assert.ok(after.x > -1 && after.x < 1, 'panning reveals previously off-screen scene');
  assert.ok(Math.abs(after.x - before.x - 0.4) < 1e-10);
  const point = new THREE.Vector3(1, 1, 0);
  updateDisplayCamera(view, camera, width, height, { x: 0, y: 0, scale: 1 });
  const normal = point.clone().project(view);
  updateDisplayCamera(view, camera, width, height, { x: 35, y: -20, scale: 1.5 });
  const changed = point.clone().project(view);
  assert.ok(Math.abs(changed.x - (normal.x * 1.5 + 70 / width)) < 1e-10);
  assert.ok(Math.abs(changed.y - (normal.y * 1.5 + 40 / height)) < 1e-10);
  assert.ok(camera.position.equals(originalPosition));
  assert.ok(camera.quaternion.equals(originalRotation));
  assert.ok(camera.projectionMatrix.equals(originalProjection));
});

