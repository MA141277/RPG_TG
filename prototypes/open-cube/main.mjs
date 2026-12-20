import * as THREE from 'three';
import { CHARACTER_GROUND_Y, characterCanMove, computeGroundLanding, computeGroundMovement, createCharacterGroup, setCharacterFacing } from './character.mjs';
import { FURNITURE_LAYOUT, createFurnitureGroup, moveFurnitureOnPlane, scaleFurnitureProportionally, serializeFurnitureLayout, sortByCameraDepth, clampWallFurniture, wallFurnitureZ, getWindowAperture, getWallFurniturePosition, getWallFurnitureCollisionFrame } from './furniture.mjs';
import { createRoom, createRoomLighting, setPointLightParameters, createCamera, moveCamera, fitViewport, updateDisplayCamera, projectRoomPoint, getCameraParameters, applyFloorTexture, applyWallTexture, updateBackWallAperture } from './scene.mjs';
import { setupRoomInteraction } from './room-interaction.mjs';

const stage = document.querySelector('.stage');
const frame = document.querySelector('.frame');
const ratioSelect = document.querySelector('#ratio');
const zoomInput = document.querySelector('#zoom');
const zoomValue = document.querySelector('#zoom-value');
const resetButton = document.querySelector('#reset');
const widthInput = document.querySelector('#width');
const widthValue = document.querySelector('#width-value');
const depthInput = document.querySelector('#depth');
const depthValue = document.querySelector('#depth-value');
const cameraParameters = document.querySelector('#camera-parameters');
const copyParametersButton = document.querySelector('#copy-parameters');
const characterAction = document.querySelector('#character-action');
const cameraModeButton = document.querySelector('#camera-mode');
const characterModeButton = document.querySelector('#character-mode');
const modeHint = document.querySelector('#mode-hint');
const ambientInput = document.querySelector('#ambient');
const ambientValue = document.querySelector('#ambient-value');
const lightXInput = document.querySelector('#light-x');
const lightXValue = document.querySelector('#light-x-value');
const lightYInput = document.querySelector('#light-y');
const lightYValue = document.querySelector('#light-y-value');
const lightZInput = document.querySelector('#light-z');
const lightZValue = document.querySelector('#light-z-value');
const lightIntensityInput = document.querySelector('#light-intensity');
const lightIntensityValue = document.querySelector('#light-intensity-value');
const furnitureModeButton = document.querySelector('#furniture-mode');
const furnitureEditor = document.querySelector('#furniture-editor');
const furnitureSelect = document.querySelector('#furniture-select');
const furnitureYInput = document.querySelector('#furniture-y');
const furnitureFloatInput = document.querySelector('#furniture-float');
const furnitureFloatValue = document.querySelector('#furniture-float-value');
const furnitureHeightInput = document.querySelector('#furniture-height');
const furnitureHeightValue = document.querySelector('#furniture-height-value');
const furnitureRotationInput = document.querySelector('#furniture-rotation');
const furnitureRotationValue = document.querySelector('#furniture-rotation-value');
const furnitureYValue = document.querySelector('#furniture-y-value');
const furnitureSizeValue = document.querySelector('#furniture-size-value');
const furniturePositionValue = document.querySelector('#furniture-position-value');
const copyFurnitureButton = document.querySelector('#copy-furniture');

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x202321);
let room = createRoom();
scene.add(room);
const furnitureGroup = createFurnitureGroup(new THREE.TextureLoader());
scene.add(furnitureGroup);
const furnitureCollision = new THREE.Mesh(new THREE.BoxGeometry(1, 0.012, 0.16), new THREE.MeshBasicMaterial({ color: 0x36d7cc, wireframe: true, depthTest: false }));
furnitureCollision.name = 'selected-furniture-collision';
furnitureCollision.visible = false;
furnitureCollision.renderOrder = 1000;
scene.add(furnitureCollision);
const wallFurnitureCollision = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 0.012), new THREE.MeshBasicMaterial({ color: 0x36d7cc, wireframe: true, depthTest: false }));
wallFurnitureCollision.name = 'selected-wall-furniture-collision';
wallFurnitureCollision.visible = false;
wallFurnitureCollision.renderOrder = 1001;
scene.add(wallFurnitureCollision);
const furnitureLayouts = FURNITURE_LAYOUT;
let furnitureEditMode = false;
let selectedFurniture = furnitureLayouts[0];
const floorTexture = new THREE.TextureLoader().load('./assets/floor-wood.png', (texture) => {
  applyFloorTexture(room, texture, getRoomWidth(), getRoomDepth());
});
const wallTexture = new THREE.TextureLoader().load('./assets/wallpaper-peach-clean.png', (texture) => {
  applyWallTexture(room, texture, getRoomWidth(), getRoomDepth());
});
const camera = createCamera();
const DEFAULT_CAMERA_POSITION = { x: 0.216, y: 1.75, z: 3.169 };
camera.position.set(DEFAULT_CAMERA_POSITION.x, DEFAULT_CAMERA_POSITION.y, DEFAULT_CAMERA_POSITION.z);
scene.add(createRoomLighting(new THREE.Vector3(0.4, 1.2, 0.8)));
let characterGroup = null;
let characterAnimationTime = 0;
let characterMode = false;
let facing = 1;
let fallVelocity = 0;
let selectedAction = 'rest';
characterAction.value = selectedAction;
let requestedAction = null;
let actionRequest = 0;
const characterProjects = new Map();
const characterTextureLoader = new THREE.TextureLoader();

function fetchCharacterProject(action) {
  if (!characterProjects.has(action)) {
    characterProjects.set(action, fetch(`./assets/characters/${action}.json`).then((response) => {
      if (!response.ok) throw new Error(`Failed to load character action: ${action}`);
      return response.json();
    }));
  }
  return characterProjects.get(action);
}

async function loadCharacter(action = 'initial') {
  if (action === requestedAction) return;
  requestedAction = action;
  const request = ++actionRequest;
  const project = await fetchCharacterProject(action);
  if (request !== actionRequest) return;
  if (characterGroup) {
    characterGroup.userData.setActionProject(project, characterAnimationTime, 0.28, action);
  } else {
    characterGroup = await createCharacterGroup(project, characterTextureLoader, { z: 0.8, action });
    if (request !== actionRequest) return;
    characterGroup.position.set(0, CHARACTER_GROUND_Y, -3.8);
    scene.add(characterGroup);
  }
}

const lighting = scene.getObjectByName('room-lighting');
const ambientLight = lighting.getObjectByName('soft-ambient-fill');
const keyLight = lighting.getObjectByName('warm-ceiling-key');
const viewCamera = camera.clone();
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
frame.appendChild(renderer.domElement);

const display = { x: 26.141, y: -156, scale: 1 };
const DEFAULT_DISPLAY_SCALE = 1.1;
const DEFAULT_WIDTH_PERCENT = 180;
const DEFAULT_DEPTH_PERCENT = 300;
const pressedKeys = new Set();
const movementKeys = new Set(['KeyW', 'KeyA', 'KeyS', 'KeyD', 'KeyQ', 'KeyE']);
const roomInteraction = setupRoomInteraction(
  frame, frame.querySelector('.room-interaction'), document.querySelector('#room-dialogue'),
  () => pressedKeys.clear(),
);
const chatAnchor = new THREE.Vector3();
const TAP_SLOP_PX = 7;
let drag = null;

function updateDisplay() {
  zoomValue.value = `${Math.round(display.scale * 100)}%`;
}

function updateAmbientLight() {
  ambientLight.intensity = Number(ambientInput.value);
  ambientValue.value = ambientLight.intensity.toFixed(2);
}

function updateKeyLight() {
  setPointLightParameters(keyLight, {
    x: Number(lightXInput.value), y: Number(lightYInput.value), z: Number(lightZInput.value), intensity: Number(lightIntensityInput.value),
  });
  lightXValue.value = keyLight.position.x.toFixed(2);
  lightYValue.value = keyLight.position.y.toFixed(2);
  lightZValue.value = keyLight.position.z.toFixed(2);
  lightIntensityValue.value = keyLight.intensity.toFixed(1);
}

function selectedFurnitureSprite() {
  return furnitureGroup.getObjectByName(`furniture-${selectedFurniture.id}`);
}

function updateFurnitureEditor() {
  if (!selectedFurniture) return;
  furnitureYInput.value = selectedFurniture.y;
  furnitureFloatInput.disabled = selectedFurniture.mount !== 'back-wall';
  furnitureFloatInput.value = selectedFurniture.wallFloat || 0;
  furnitureFloatValue.value = Number(selectedFurniture.wallFloat || 0).toFixed(2);
  furnitureHeightInput.value = selectedFurniture.height;
  furnitureRotationInput.value = selectedFurniture.rotation || 0;
  furnitureRotationInput.disabled = selectedFurniture.mount !== 'floor';
  furnitureRotationValue.value = `${Math.round(Number(selectedFurniture.rotation) || 0)}°`;
  furnitureYInput.disabled = selectedFurniture.mount === 'back-wall';
  furnitureYValue.value = Number(selectedFurniture.y).toFixed(2);
  furnitureHeightValue.value = Number(selectedFurniture.height).toFixed(2);
  furnitureSizeValue.value = `${Number(selectedFurniture.width).toFixed(2)} × ${Number(selectedFurniture.height).toFixed(2)}`;
  furniturePositionValue.value = selectedFurniture.mount === 'back-wall'
    ? `X ${Number(selectedFurniture.x).toFixed(2)} · 后墙浮起 ${Number(selectedFurniture.wallFloat || 0).toFixed(2)}`
    : `X ${Number(selectedFurniture.x).toFixed(2)} · Z ${Number(selectedFurniture.z).toFixed(2)}`;
}

function applyFurnitureEditor() {
  if (!selectedFurniture) return;
  selectedFurniture.y = Number(furnitureYInput.value);
  selectedFurniture.height = Number(furnitureHeightInput.value);
  if (selectedFurniture.mount === 'floor') selectedFurniture.rotation = Number(furnitureRotationInput.value);
  if (selectedFurniture.mount === 'back-wall') selectedFurniture.wallFloat = Number(furnitureFloatInput.value);
  constrainSelectedFurniture();
  syncSelectedFurnitureSprite();
  updateFurnitureEditor();
}

function syncSelectedFurnitureSprite() {
  const sprite = selectedFurnitureSprite();
  if (!sprite) return;
  sprite.scale.set(selectedFurniture.width, selectedFurniture.height, 1);
  if (selectedFurniture.mount === 'floor') sprite.rotation.z = (Number(selectedFurniture.rotation) || 0) * Math.PI / 180;
  const bounds = sprite.userData.anchorBounds;
  if (selectedFurniture.mount === 'back-wall') constrainSelectedFurniture();
  const wallPosition = selectedFurniture.mount === 'back-wall' ? getWallFurniturePosition(selectedFurniture, getRoomDepth()) : null;
  sprite.position.set(selectedFurniture.x, wallPosition ? wallPosition.y : selectedFurniture.y, wallPosition ? wallPosition.z : selectedFurniture.z);
  sprite.userData.anchorPoint?.set(selectedFurniture.x, selectedFurniture.y, sprite.position.z);
  const bottomWidth = sprite.userData.anchorBounds && sprite.material.map.image
    ? sprite.userData.anchorBounds.width / sprite.material.map.image.width * selectedFurniture.width
    : selectedFurniture.width;
  furnitureCollision.scale.set(bottomWidth, 1, 1);
  furnitureCollision.position.set(selectedFurniture.x, selectedFurniture.y + 0.015, sprite.position.z);
  furnitureCollision.visible = furnitureEditMode && selectedFurniture.mount !== 'back-wall' && selectedFurniture.mount !== 'floor';
  wallFurnitureCollision.visible = false;
  if (selectedFurniture.mount === 'back-wall' && sprite.userData.anchorBounds && sprite.material.map.image) {
    const image = sprite.material.map.image;
    const collision = getWallFurnitureCollisionFrame(sprite.userData.anchorBounds, image.width, image.height, selectedFurniture.width, selectedFurniture.height);
    wallFurnitureCollision.scale.set(collision.width, collision.height, 1);
    wallFurnitureCollision.position.set(sprite.position.x + collision.offsetX, sprite.position.y + collision.offsetY, sprite.position.z + 0.01);
    wallFurnitureCollision.visible = furnitureEditMode;
  }
  if (sprite.userData.openingMask) sprite.userData.openingMask.position.set(0, 0.52, 0.002);
}

function constrainSelectedFurniture() {
  if (selectedFurniture.mount !== 'back-wall') return;
  const sprite = selectedFurnitureSprite(); const bounds = sprite?.userData.anchorBounds; const image = sprite?.material.map.image;
  if (!bounds || !image) return;
  Object.assign(selectedFurniture, clampWallFurniture(selectedFurniture, { width: getRoomWidth(), height: 4 }, { ...bounds, imageWidth: image.width, imageHeight: image.height }));
  if (sprite.userData.openingMask) sprite.userData.openingMask.position.set(0, 0.52, 0.002);
  if (selectedFurniture.id === 'window') updateBackWallAperture(room, getWindowAperture(selectedFurniture));
}

function furniturePlanePoint(event) {
  const rect = frame.getBoundingClientRect();
  const ndc = new THREE.Vector2(((event.clientX - rect.left) / rect.width) * 2 - 1, -((event.clientY - rect.top) / rect.height) * 2 + 1);
  const raycaster = new THREE.Raycaster();
  raycaster.setFromCamera(ndc, viewCamera);
  const direction = raycaster.ray.direction;
  if (Math.abs(direction.y) < 1e-6) return null;
  const planeZ = selectedFurniture.mount === 'back-wall' ? wallFurnitureZ(getRoomDepth(), selectedFurniture.wallFloat) : selectedFurniture.z;
  if (selectedFurniture.mount === 'back-wall') {
    const distance = (planeZ - raycaster.ray.origin.z) / direction.z;
    if (distance < 0) return null;
    const point = raycaster.ray.at(distance, new THREE.Vector3());
    return { x: point.x, y: point.y };
  }
  const distance = (selectedFurniture.y - raycaster.ray.origin.y) / direction.y;
  if (distance < 0) return null;
  const point = raycaster.ray.at(distance, new THREE.Vector3());
  return { x: point.x, z: point.z };
}

function handleFurniturePointerDown(event) {
  if (!furnitureEditMode || event.button !== 0 || drag) return false;
  if (!selectedFurnitureSprite()) return false;
  const point = furniturePlanePoint(event);
  if (!point) return false;
  drag = { id: event.pointerId, type: 'furniture', start: point, origin: { x: selectedFurniture.x, y: selectedFurniture.y, z: selectedFurniture.z } };
  frame.setPointerCapture(event.pointerId);
  event.preventDefault();
  return true;
}

function handleFurniturePointerMove(event) {
  if (drag?.id !== event.pointerId || drag.type !== 'furniture') return false;
  const point = furniturePlanePoint(event);
  if (!point) return true;
  if (selectedFurniture.mount === 'back-wall') {
    selectedFurniture.x = drag.origin.x + point.x - drag.start.x;
    selectedFurniture.y = drag.origin.y + point.y - drag.start.y;
  } else {
    const origin = { ...selectedFurniture, x: drag.origin.x, z: drag.origin.z };
    Object.assign(selectedFurniture, moveFurnitureOnPlane(origin, drag.start, point));
  }
  constrainSelectedFurniture();
  syncSelectedFurnitureSprite();
  updateFurnitureEditor();
  event.preventDefault();
  return true;
}

function handleFurnitureWheel(event) {
  if (!furnitureEditMode || !frame.matches(':hover')) return;
  event.preventDefault();
  Object.assign(selectedFurniture, scaleFurnitureProportionally(selectedFurniture, Math.exp(-event.deltaY * 0.001)));
  constrainSelectedFurniture();
  syncSelectedFurnitureSprite();
  updateFurnitureEditor();
}

function setFurnitureMode(enabled) {
  furnitureEditMode = enabled;
  if (enabled) roomInteraction.dismissChat();
  furnitureEditor.hidden = !enabled;
  frame.dataset.furnitureEdit = String(enabled);
  furnitureModeButton.setAttribute('aria-pressed', String(enabled));
  furnitureCollision.visible = enabled;
  furnitureCollision.visible = enabled && selectedFurniture.mount !== 'back-wall';
  if (enabled) { syncSelectedFurnitureSprite(); updateFurnitureEditor(); }
}

function updateSceneSorting(characterSprite) {
  const sortable = furnitureGroup.children.filter((object) => object.visible && !object.userData.isSortingMask)
    .map((object) => ({ position: object.userData.anchorPoint || object.position, sprite: object }));
  if (characterSprite) sortable.push({ position: characterSprite.getWorldPosition(new THREE.Vector3()), sprite: characterSprite });
  sortByCameraDepth(sortable, camera).forEach((item, index) => {
    const sprite = item.sprite || item;
    sprite.renderOrder = index + 1;
  });
  const window = furnitureGroup.getObjectByName('furniture-window');
  if (window?.userData.openingMask) window.userData.openingMask.renderOrder = window.renderOrder - 0.5;
}

function getCurrentParameters() {
  return getCameraParameters(camera, display, {
    width: getRoomWidth(),
    depth: getRoomDepth(),
  }, frame.clientWidth / Math.max(frame.clientHeight, 1));
}

function updateCameraParameters() {
  cameraParameters.value = JSON.stringify(getCurrentParameters(), null, 2);
}

function updateRoomSize() {
  const width = getRoomWidth();
  const depth = getRoomDepth();
  scene.remove(room);
  room.traverse((node) => {
    node.geometry?.dispose();
    if (Array.isArray(node.material)) node.material.forEach((material) => material.dispose());
    else node.material?.dispose();
  });
  room = createRoom({ width, depth, windowAperture: getWindowAperture(furnitureLayouts.find((item) => item.id === 'window')) });
  if (floorTexture.image) applyFloorTexture(room, floorTexture, width, depth);
  if (wallTexture.image) applyWallTexture(room, wallTexture, width, depth);
  scene.add(room);
  for (const layout of furnitureLayouts.filter((item) => item.mount === 'back-wall')) {
    layout.z = wallFurnitureZ(depth, layout.wallFloat);
    const sprite = furnitureGroup.getObjectByName(`furniture-${layout.id}`);
    if (sprite) sprite.position.set(layout.x, layout.y + layout.height / 2, layout.z);
    if (sprite?.userData.anchorPoint) sprite.userData.anchorPoint.set(layout.x, layout.y, layout.z);
    if (sprite?.userData.openingMask) sprite.userData.openingMask.position.set(0, 0.52, 0.002);
  }
  widthValue.value = `${Math.round(widthInput.value)}%`;
  depthValue.value = `${Math.round(depthInput.value)}%`;
  updateCameraParameters();
}

function getRoomWidth() { return Number(widthInput.value) / 100 * 4; }
function getRoomDepth() { return Number(depthInput.value) / 100 * 4; }

function resize() {
  const style = getComputedStyle(stage);
  const width = Math.max(1, stage.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight));
  const height = Math.max(1, stage.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom));
  const [ratioWidth, ratioHeight] = ratioSelect.value.split(':').map(Number);
  const fitted = fitViewport(width, height, ratioWidth / ratioHeight);
  frame.style.width = `${fitted.width}px`;
  frame.style.height = `${fitted.height}px`;
  renderer.setSize(fitted.width, fitted.height, false);
}

ratioSelect.addEventListener('change', () => { resize(); ratioSelect.blur(); });
zoomInput.addEventListener('input', () => {
  display.scale = Number(zoomInput.value) / 100;
  updateDisplay();
  updateCameraParameters();
});
resetButton.addEventListener('click', () => {
  display.x = 26.141;
  display.y = -156;
  display.scale = DEFAULT_DISPLAY_SCALE;
  camera.position.set(DEFAULT_CAMERA_POSITION.x, DEFAULT_CAMERA_POSITION.y, DEFAULT_CAMERA_POSITION.z);
  camera.rotation.set(0, 0, 0);
  zoomInput.value = String(DEFAULT_DISPLAY_SCALE * 100);
  widthInput.value = String(DEFAULT_WIDTH_PERCENT);
  depthInput.value = String(DEFAULT_DEPTH_PERCENT);
  updateRoomSize();
  updateDisplay();
  updateCameraParameters();
  resetButton.blur();
});
widthInput.addEventListener('input', updateRoomSize);
depthInput.addEventListener('input', updateRoomSize);
characterAction.addEventListener('change', () => {
  selectedAction = characterAction.value;
  if (!characterMode) loadCharacter(selectedAction).catch(console.error);
});
function setCharacterMode(enabled) {
  characterMode = enabled;
  if (enabled) fallVelocity = 0;
  cameraModeButton.setAttribute('aria-pressed', String(!enabled));
  characterModeButton.setAttribute('aria-pressed', String(enabled));
  modeHint.textContent = enabled ? 'WASD 移动人物 · A/D 转向' : 'WASD 移动相机';
  if (!enabled) loadCharacter(selectedAction).catch(console.error);
}
cameraModeButton.addEventListener('click', () => setCharacterMode(false));
characterModeButton.addEventListener('click', () => setCharacterMode(true));
ambientInput.addEventListener('input', updateAmbientLight);
[lightXInput, lightYInput, lightZInput, lightIntensityInput].forEach((input) => input.addEventListener('input', updateKeyLight));
frame.addEventListener('pointerdown', (event) => {
  if (!event.isPrimary || event.target !== frame) return;
  if (handleFurniturePointerDown(event)) return;
  if (event.button !== 0 || drag) return;
  drag = { id: event.pointerId, x: event.clientX, y: event.clientY, panning: false };
  frame.setPointerCapture(event.pointerId);
});
frame.addEventListener('pointermove', (event) => {
  if (handleFurniturePointerMove(event)) return;
  if (!drag || drag.id !== event.pointerId) return;
  if (!drag.panning && Math.hypot(event.clientX - drag.x, event.clientY - drag.y) <= TAP_SLOP_PX) return;
  drag.panning = true;
  display.x += event.clientX - drag.x;
  display.y += event.clientY - drag.y;
  drag.x = event.clientX;
  drag.y = event.clientY;
  updateDisplay();
  updateCameraParameters();
});
copyParametersButton.addEventListener('click', async () => {
  const text = JSON.stringify(getCurrentParameters(), null, 2);
  await navigator.clipboard.writeText(text);
  copyParametersButton.textContent = '已复制';
  setTimeout(() => { copyParametersButton.textContent = '复制参数'; }, 1200);
});
furnitureModeButton.addEventListener('click', () => setFurnitureMode(!furnitureEditMode));
furnitureSelect.addEventListener('change', () => {
  selectedFurniture = furnitureLayouts.find((item) => item.id === furnitureSelect.value) || furnitureLayouts[0];
  updateFurnitureEditor();
});
frame.addEventListener('wheel', handleFurnitureWheel, { passive: false });
[furnitureYInput, furnitureHeightInput, furnitureFloatInput, furnitureRotationInput].forEach((input) => input.addEventListener('input', applyFurnitureEditor));
copyFurnitureButton.addEventListener('click', async () => {
  await navigator.clipboard.writeText(JSON.stringify(serializeFurnitureLayout(furnitureLayouts), null, 2));
  copyFurnitureButton.textContent = '已复制';
  setTimeout(() => { copyFurnitureButton.textContent = '复制家具 JSON'; }, 1200);
});
function endDrag(event) { if (drag?.id === event.pointerId) drag = null; }
frame.addEventListener('pointerup', (event) => {
  if (drag?.id !== event.pointerId) return;
  const isTap = !drag.type && !drag.panning &&
    Math.hypot(event.clientX - drag.x, event.clientY - drag.y) <= TAP_SLOP_PX;
  endDrag(event);
  if (isTap && !furnitureEditMode) {
    const rect = frame.getBoundingClientRect();
    if (event.clientX >= rect.left && event.clientX <= rect.right &&
        event.clientY >= rect.top && event.clientY <= rect.bottom) {
      roomInteraction.tap(event.clientX, event.clientY);
    }
  }
});
frame.addEventListener('pointercancel', endDrag);
frame.addEventListener('lostpointercapture', endDrag);
window.addEventListener('keydown', (event) => {
  if (roomInteraction.isDialogueOpen() || !movementKeys.has(event.code) || /^(INPUT|SELECT|TEXTAREA)$/.test(event.target.tagName)) return;
  event.preventDefault();
  pressedKeys.add(event.code);
});
window.addEventListener('keyup', (event) => pressedKeys.delete(event.code));
window.addEventListener('blur', () => pressedKeys.clear());
document.addEventListener('visibilitychange', () => { if (document.hidden) pressedKeys.clear(); });
new ResizeObserver(resize).observe(stage);
zoomInput.value = String(DEFAULT_DISPLAY_SCALE * 100);
widthInput.value = String(DEFAULT_WIDTH_PERCENT);
depthInput.value = String(DEFAULT_DEPTH_PERCENT);
display.scale = DEFAULT_DISPLAY_SCALE;
updateRoomSize();
resize();
updateDisplay();
updateCameraParameters();
updateAmbientLight();
lightXInput.value = keyLight.position.x;
lightYInput.value = keyLight.position.y;
lightZInput.value = keyLight.position.z;
lightIntensityInput.value = keyLight.intensity;
updateKeyLight();
furnitureSelect.innerHTML = furnitureLayouts.map((item) => `<option value="${item.id}">${({ 'outside-background': '窗外背景', window: '窗户', curtains: '窗帘', 'photo-wall': '照片墙', 'potted-plant': '盆栽', rug: '地毯' }[item.id] || item.id)}</option>`).join('');
furnitureSelect.value = selectedFurniture.id;
updateFurnitureEditor();
const previewParams = new URLSearchParams(location.search);
const previewAction = previewParams.get('character');
if (['initial', 'walk', 'rest'].includes(previewAction)) {
  selectedAction = previewAction;
  characterAction.value = previewAction;
}
loadCharacter(selectedAction);
for (const action of ['walk', 'rest']) fetchCharacterProject(action).catch(console.error);
if (previewParams.get('control') === 'character') setCharacterMode(true);
let previousTime = null;
renderer.setAnimationLoop((time) => {
  const delta = previousTime === null ? 0 : Math.min((time - previousTime) / 1000, 0.05);
  previousTime = time;
  const cameraKeys = characterMode
    ? new Set([...pressedKeys].filter((key) => key === 'KeyQ' || key === 'KeyE'))
    : pressedKeys;
  moveCamera(camera, cameraKeys, delta);
  characterAnimationTime += delta;
  if (characterGroup) {
    if (characterMode) {
      const landing = computeGroundLanding(characterGroup.position.y, fallVelocity, delta);
      characterGroup.position.y = landing.y;
      fallVelocity = landing.velocity;
    }
    const movement = computeGroundMovement(
      { x: characterGroup.position.x, z: characterGroup.position.z, facing },
      characterMode ? pressedKeys : new Set(),
      delta,
      { width: getRoomWidth(), depth: getRoomDepth() },
    );
    if (characterMode) {
      const movementReady = characterCanMove(characterMode, movement.moving, characterGroup.userData.isActionReady?.('walk'));
      if (movementReady) {
        characterGroup.position.x = movement.x;
        characterGroup.position.z = movement.z;
        facing = movement.facing;
        setCharacterFacing(characterGroup, facing);
      }
      const nextAction = movement.moving ? 'walk' : selectedAction;
      if (nextAction !== requestedAction) loadCharacter(nextAction).catch(console.error);
    }
    characterGroup.userData.isMoving = characterMode && movement.moving && characterCanMove(characterMode, movement.moving, characterGroup.userData.isActionReady?.('walk'));
  }
  characterGroup?.userData.updateAnimation?.(characterAnimationTime);
  const characterSprite = characterGroup?.getObjectByName('spine-character-runtime');
  updateSceneSorting(characterSprite);
  updateCameraParameters();
  updateDisplayCamera(viewCamera, camera, frame.clientWidth, frame.clientHeight, display);
  renderer.render(scene, viewCamera);
  if (characterSprite) {
    characterSprite.getWorldPosition(chatAnchor);
    chatAnchor.y += characterSprite.scale.y * 0.285;
    roomInteraction.setAnchor(projectRoomPoint(chatAnchor, viewCamera, frame.clientWidth, frame.clientHeight));
  } else {
    roomInteraction.setAnchor(null);
  }
});

