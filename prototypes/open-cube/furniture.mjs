import * as THREE from 'three';

export const FURNITURE_LAYOUT = [
  { id: 'outside-background', file: 'outside-background.png', x: 0.05045971030068036, y: -2, z: -11.204038669075643, width: 4.4029633075435655, height: 3.684288388850918, layer: 1, mount: 'free' },
  { id: 'window', file: 'window.png', x: -1.5543122344752192e-15, y: -0.9805937118745964, z: -5.975, width: 2.2840198973563384, height: 3.426029846034508, layer: 2, mount: 'back-wall', wallFloat: 0.025, glassOpacity: 0.3, hasOpening: true },
  { id: 'curtains', file: 'curtains.png', x: -0.00012575907067657877, y: -1.7270304220846668, z: -5.88, width: 2.6666666666666665, height: 4, layer: 3, mount: 'back-wall', wallFloat: 0.12 },
  { id: 'photo-wall', file: 'photo-wall.png', x: -2.3790796976157287, y: -1.2770605194487494, z: -5.92, width: 1.878790560728601, height: 2.8181858410929013, layer: 4, mount: 'back-wall', wallFloat: 0.08 },
  { id: 'bed', file: 'bed.png', x: 0.032882734905630207, y: -2, z: -4.586390598541893, width: 2.172965012359113, height: 1.880245045109163, layer: 10 },
  { id: 'bedside-table', file: 'bedside-table.png', x: 1.4265612093179707, y: -2, z: -5.230963113079201, width: 0.9532920769552263, height: 1.713014923017254, layer: 20 },
  { id: 'desk-chair', file: 'desk-chair.png', x: -1.6681943777375672, y: -2, z: -4.86598902321737, width: 1.6532368403475308, height: 1.1524082534540032, layer: 30 },
  { id: 'wardrobe', file: 'wardrobe.png', x: 2.6628028733942006, y: -2, z: -5.540630411443882, width: 1.3944585251202242, height: 2.660874947503441, layer: 15 },
  { id: 'potted-plant', file: 'potted-plant.png', x: -3.1223444823258424, y: -2, z: -5.795181445076447, width: 0.9719640667516768, height: 1.4612977003576935, layer: 25, mount: 'free' },
  { id: 'rug', file: 'rug.png', x: 0, y: -1.985, z: -3.8, width: 3.4199277228484757, height: 2.198524964688306, layer: 5, mount: 'floor', rotation: 0 },
];

export const WINDOW_GLASS_RECT = { left: 0.115, right: 0.885, top: 0.255, bottom: 0.72 };
export const WINDOW_OPENING_RECT = { left: 0.105, right: 0.895, top: 0.245, bottom: 0.735 };
export const WINDOW_PANE_RECTS = [
  { left: 0.115, right: 0.482, top: 0.255, bottom: 0.72 },
  { left: 0.518, right: 0.885, top: 0.255, bottom: 0.72 },
];

export function getFurnitureSize(image, layout) {
  const height = Number(layout?.height) || 1;
  const width = Number(layout?.width) || (Number(image.width) || 1) / Math.max(1, Number(image.height) || 1) * height;
  return { width, height };
}

export function alphaBounds(rgba, width, height, threshold = 8) {
  let left = width; let top = height; let right = -1; let bottom = -1;
  for (let y = 0; y < height; y += 1) for (let x = 0; x < width; x += 1) {
    if (rgba[(y * width + x) * 4 + 3] < threshold) continue;
    left = Math.min(left, x); top = Math.min(top, y); right = Math.max(right, x); bottom = Math.max(bottom, y);
  }
  if (right < left) return { left: width / 2, top: 0, right: width / 2, bottom: height - 1, width: 0, height: 0, bottomCenterX: width / 2, bottomCenterY: height, bottomWidth: 0 };
  const boundsWidth = right - left + 1;
  return { left, top, right, bottom, width: boundsWidth, height: bottom - top + 1, bottomCenterX: left + boundsWidth / 2, bottomCenterY: bottom + 1, bottomWidth: boundsWidth };
}

export function getFurnitureAnchorOffset(bounds, width, height) {
  return { x: ((bounds.bottomCenterX / width) - 0.5), y: (0.5 - bounds.bottomCenterY / height) };
}

export function createFurnitureCollisionGeometry(width, depth = 0.16) { return { width: Math.max(0, width), depth }; }

export function getWallFurnitureCollisionFrame(bounds, imageWidth, imageHeight, width, height) {
  const centerX = (bounds.left + bounds.width / 2) / imageWidth;
  const centerY = (bounds.top + bounds.height / 2) / imageHeight;
  return {
    width: bounds.width / imageWidth * width,
    height: bounds.height / imageHeight * height,
    offsetX: (centerX - 0.5) * width,
    offsetY: (0.5 - centerY) * height,
  };
}

export function clampWallFurniture(layout, wall = { width: 4, height: 4 }, bounds = null) {
  const hasImageBounds = bounds?.imageWidth > 0 && bounds?.imageHeight > 0;
  const left = hasImageBounds ? (bounds.left / bounds.imageWidth - 0.5) * layout.width : -layout.width / 2;
  const right = hasImageBounds ? ((bounds.right + 1) / bounds.imageWidth - 0.5) * layout.width : layout.width / 2;
  const top = hasImageBounds ? (0.5 - bounds.top / bounds.imageHeight) * layout.height : layout.height / 2;
  const bottom = hasImageBounds ? (0.5 - (bounds.bottom + 1) / bounds.imageHeight) * layout.height : -layout.height / 2;
  return {
    ...layout,
    x: Math.max(-wall.width / 2 - left, Math.min(wall.width / 2 - right, layout.x)),
    y: Math.max(-wall.height / 2 - bottom - layout.height / 2, Math.min(wall.height / 2 - top - layout.height / 2, layout.y)),
  };
}

export function getWindowAperture(layout, opening = WINDOW_OPENING_RECT) {
  return {
    x: layout.x + (0.5 - (opening.left + opening.right) / 2) * layout.width,
    y: layout.y + (1 - (opening.top + opening.bottom) / 2) * layout.height,
    width: (opening.right - opening.left) * layout.width,
    height: (opening.bottom - opening.top) * layout.height,
  };
}

export function wallFurnitureZ(roomDepth, wallFloat = 0) {
  return -Math.max(0, Number(roomDepth) || 4) / 2 + (Number(wallFloat) || 0);
}

export function getWallFurniturePosition(layout, roomDepth = null) {
  const z = roomDepth !== null && roomDepth !== undefined && Number.isFinite(Number(roomDepth))
    ? wallFurnitureZ(roomDepth, layout.wallFloat || 0)
    : Number(layout.z) || 0;
  return { x: Number(layout.x) || 0, y: (Number(layout.y) || 0) + (Number(layout.height) || 0) / 2, z };
}

export function sortByCameraDistance(objects, cameraPosition) {
  return [...objects].sort((a, b) => b.position.distanceToSquared(cameraPosition) - a.position.distanceToSquared(cameraPosition));
}

export function sortByCameraDepth(objects, camera) {
  const forward = new THREE.Vector3(); camera.getWorldDirection(forward);
  return [...objects].sort((a, b) => {
    const layoutA = a.userData?.layout || a.sprite?.userData?.layout; const layoutB = b.userData?.layout || b.sprite?.userData?.layout;
    const floorA = layoutA?.mount === 'floor';
    const floorB = layoutB?.mount === 'floor';
    if (floorA !== floorB) return floorA ? -1 : 1;
    if (floorA && floorB) return (Number(layoutA.layer) || 0) - (Number(layoutB.layer) || 0);
    if (layoutA?.mount === 'back-wall' && layoutB?.mount === 'back-wall') {
      return (Number(layoutA.wallFloat) || 0) - (Number(layoutB.wallFloat) || 0);
    }
    const depthA = a.position.clone().sub(camera.position).dot(forward);
    const depthB = b.position.clone().sub(camera.position).dot(forward);
    return depthB - depthA;
  });
}

function readAlphaBounds(image) {
  const canvas = document.createElement('canvas'); canvas.width = image.width; canvas.height = image.height;
  const context = canvas.getContext('2d', { willReadFrequently: true }); context.drawImage(image, 0, 0);
  return alphaBounds(context.getImageData(0, 0, canvas.width, canvas.height).data, canvas.width, canvas.height);
}

function createGlassTexture(image) {
  const canvas = document.createElement('canvas'); canvas.width = image.width; canvas.height = image.height;
  const context = canvas.getContext('2d'); context.drawImage(image, 0, 0);
  const pixels = context.getImageData(0, 0, canvas.width, canvas.height);
  for (const pane of WINDOW_PANE_RECTS) {
    const left = Math.round(canvas.width * pane.left); const right = Math.round(canvas.width * pane.right);
    const top = Math.round(canvas.height * pane.top); const bottom = Math.round(canvas.height * pane.bottom);
    for (let y = top; y < bottom; y += 1) for (let x = left; x < right; x += 1) {
      const index = (y * canvas.width + x) * 4;
      pixels.data[index + 3] = Math.round(pixels.data[index + 3] * 0.18);
    }
  }
  context.putImageData(pixels, 0, 0);
  const texture = new THREE.CanvasTexture(canvas); texture.colorSpace = THREE.SRGBColorSpace; texture.needsUpdate = true;
  return texture;
}

export function getFurniturePosition(layout, height) {
  return { x: Number(layout?.x) || 0, y: Number.isFinite(Number(layout?.y)) ? Number(layout.y) : -2, z: Number(layout?.z) || 0 };
}

export function moveFurnitureOnPlane(layout, start, current) {
  return {
    ...layout,
    x: (Number(layout?.x) || 0) + (Number(current?.x) || 0) - (Number(start?.x) || 0),
    z: (Number(layout?.z) || 0) + (Number(current?.z) || 0) - (Number(start?.z) || 0),
  };
}

export function scaleFurnitureProportionally(layout, factor, limits = { min: 0.2, max: 7 }) {
  const ratio = Math.max(0.01, Number(factor) || 1);
  const currentHeight = Number(layout?.height) || 1;
  const nextHeight = Math.max(limits.min, Math.min(limits.max, currentHeight * ratio));
  const appliedFactor = nextHeight / currentHeight;
  return { ...layout, height: nextHeight, width: (Number(layout?.width) || currentHeight) * appliedFactor };
}

export function createFurnitureSpriteMaterial(texture) {
  texture.colorSpace = THREE.SRGBColorSpace;
  return new THREE.SpriteMaterial({ map: texture, transparent: true, depthWrite: false, toneMapped: false, side: THREE.DoubleSide });
}

export function createWallFurnitureMaterial(texture) {
  texture.colorSpace = THREE.SRGBColorSpace;
  return new THREE.MeshBasicMaterial({ map: texture, transparent: true, depthWrite: false, toneMapped: false, side: THREE.DoubleSide });
}

export function createFurnitureGroup(textureLoader, layouts = FURNITURE_LAYOUT) {
  const group = new THREE.Group();
  group.name = 'room-furniture';
  for (const layout of layouts) {
    let sprite;
    const texture = textureLoader.load(`./assets/furniture/${layout.file}`, () => {
      if (sprite) applySize();
    });
    const material = layout.mount === 'back-wall' ? createWallFurnitureMaterial(texture) : layout.mount === 'floor' ? createWallFurnitureMaterial(texture) : createFurnitureSpriteMaterial(texture);
    sprite = layout.mount === 'back-wall' || layout.mount === 'floor'
      ? new THREE.Mesh(new THREE.PlaneGeometry(1, 1), material)
      : new THREE.Sprite(material);
    sprite.name = `furniture-${layout.id}`;
    sprite.userData.furnitureId = layout.id;
    sprite.userData.frontFacing = true;
    sprite.userData.layout = layout;
    sprite.renderOrder = layout.layer || 0;
    const applySize = () => {
      if (!texture.image) return;
      const size = getFurnitureSize(texture.image, layout);
      const bounds = readAlphaBounds(texture.image);
      if (layout.hasOpening && !sprite.userData.glassTexture) {
        sprite.userData.glassTexture = createGlassTexture(texture.image);
        sprite.material.map = sprite.userData.glassTexture;
        sprite.material.needsUpdate = true;
      }
      layout.width = size.width;
      sprite.scale.set(size.width, size.height, 1);
      if (sprite.isSprite) sprite.center.set(bounds.bottomCenterX / texture.image.width, 1 - bounds.bottomCenterY / texture.image.height);
      if (layout.mount === 'floor') {
        sprite.rotation.set(-Math.PI / 2, 0, (Number(layout.rotation) || 0) * Math.PI / 180);
      }
      if (layout.mount === 'back-wall') {
        sprite.userData.anchorBounds = bounds;
      }
      const position = layout.mount === 'back-wall' ? getWallFurniturePosition(layout) : { x: layout.x || 0, y: layout.y || 0, z: layout.z || 0 };
      sprite.position.set(position.x, position.y, position.z);
      sprite.material.depthTest = true;
      sprite.userData.bottomWidth = bounds.bottomWidth / texture.image.width * size.width;
      sprite.userData.anchorBounds = bounds;
      sprite.userData.layout = layout;
      sprite.userData.anchorPoint = new THREE.Vector3(layout.x || 0, layout.y || 0, layout.mount === 'back-wall' ? position.z : layout.z || 0);
      if (layout.hasOpening) {
        const opening = new THREE.Object3D();
        opening.name = 'window-wall-opening-mask'; opening.userData.isSortingMask = true;
        opening.position.set(0, 0.52, 0.002);
        opening.scale.set(0.77, 0.45, 1);
        sprite.add(opening);
        sprite.userData.openingMask = opening;
      }
    };
    sprite.userData.updateFurniture = applySize;
    applySize();
    group.add(sprite);
  }
  return group;
}

export function serializeFurnitureLayout(layouts = FURNITURE_LAYOUT) {
  return layouts.map(({ id, file, x, y, z, width, height, layer, mount, rotation, wallFloat, glassOpacity, hasOpening }) => ({ id, file, x, y, z, width, height, layer, ...(mount ? { mount } : {}), ...(mount === 'floor' ? { rotation: rotation || 0 } : {}), ...(mount === 'back-wall' ? { wallFloat: wallFloat || 0 } : {}), ...(glassOpacity ? { glassOpacity } : {}), ...(hasOpening ? { hasOpening } : {}) }));
}
