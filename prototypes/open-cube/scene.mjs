import * as THREE from 'three';

const SIZE = 4;
const HALF = SIZE / 2;
const CAMERA_SPEED = 2.5;

export function createRoom({ width = SIZE, depth = SIZE, windowAperture = null } = {}) {
  const room = new THREE.Group();
  room.userData.windowAperture = windowAperture;
  const wallGeometry = new THREE.PlaneGeometry(width, SIZE);
  const sideGeometry = new THREE.PlaneGeometry(depth, SIZE);
  const floorGeometry = new THREE.PlaneGeometry(width, depth);
  const walls = [
    { name: 'back', geometry: createBackWallGeometry(width, SIZE, windowAperture), color: 0xddd7c7, position: [0, 0, -depth / 2], rotation: [0, 0, 0] },
    { name: 'left', geometry: sideGeometry, color: 0xb8b7ac, position: [-width / 2, 0, 0], rotation: [0, Math.PI / 2, 0] },
    { name: 'right', geometry: sideGeometry, color: 0xc9c7b9, position: [width / 2, 0, 0], rotation: [0, -Math.PI / 2, 0] },
    { name: 'floor', geometry: floorGeometry, color: 0xaaa99c, position: [0, -HALF, 0], rotation: [-Math.PI / 2, 0, 0] },
    { name: 'ceiling', geometry: floorGeometry, color: 0xffffff, position: [0, HALF, 0], rotation: [Math.PI / 2, 0, 0] },
  ];
  for (const wall of walls) {
    const mesh = new THREE.Mesh(wall.geometry, new THREE.MeshStandardMaterial({ color: wall.color, roughness: 0.92, metalness: 0 }));
    mesh.name = wall.name;
    mesh.receiveShadow = true;
    mesh.castShadow = false;
    mesh.position.set(...wall.position);
    mesh.rotation.set(...wall.rotation);
    room.add(mesh);
  }
  return room;
}

export function updateBackWallAperture(room, aperture) {
  const back = room?.getObjectByName('back');
  if (!back) return;
  const width = back.geometry.parameters.width;
  const height = back.geometry.parameters.height;
  back.geometry.dispose();
  room.userData.windowAperture = aperture;
  back.geometry = createBackWallGeometry(width, height, {
    ...aperture,
    y: (aperture.y - back.position.y) / Math.max(back.scale.y, 1e-8),
    height: aperture.height / Math.max(back.scale.y, 1e-8),
  });
}

function createBackWallGeometry(width, height, aperture) {
  const shape = new THREE.Shape();
  shape.moveTo(-width / 2, -height / 2); shape.lineTo(width / 2, -height / 2); shape.lineTo(width / 2, height / 2); shape.lineTo(-width / 2, height / 2); shape.closePath();
  if (aperture?.width > 0 && aperture?.height > 0) {
    const hole = new THREE.Path();
    hole.moveTo(aperture.x - aperture.width / 2, aperture.y - aperture.height / 2);
    hole.lineTo(aperture.x - aperture.width / 2, aperture.y + aperture.height / 2);
    hole.lineTo(aperture.x + aperture.width / 2, aperture.y + aperture.height / 2);
    hole.lineTo(aperture.x + aperture.width / 2, aperture.y - aperture.height / 2);
    hole.closePath(); shape.holes.push(hole);
  }
  const geometry = new THREE.ShapeGeometry(shape);
  const positions = geometry.attributes.position;
  const uvs = geometry.attributes.uv;
  for (let i = 0; i < positions.count; i += 1) {
    uvs.setXY(i, positions.getX(i) / width + 0.5, positions.getY(i) / height + 0.5);
  }
  uvs.needsUpdate = true;
  geometry.parameters.width = width;
  geometry.parameters.height = height;
  return geometry;
}

export function getCameraFocusLightPosition(camera, forwardDistance = 4.5, verticalOffset = 1.2) {
  const forward = new THREE.Vector3();
  camera.getWorldDirection(forward);
  return camera.position.clone().addScaledVector(forward, forwardDistance).add(new THREE.Vector3(0, verticalOffset, 0));
}

export function createRoomLighting(keyPosition = new THREE.Vector3(0, 2.7, 0), options = {}) {
  const lighting = new THREE.Group();
  lighting.name = 'room-lighting';
  const ambient = new THREE.HemisphereLight(options.skyColor ?? 0xfff3e2, options.groundColor ?? 0xb8a99c, options.ambientIntensity ?? 1.6);
  ambient.name = 'soft-ambient-fill';
  lighting.add(ambient);
  const key = new THREE.PointLight(0xffe1bd, 38, 24, 2);
  key.name = 'warm-ceiling-key';
  key.position.copy(keyPosition);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.bias = -0.0005;
  lighting.add(key);
  const fill = new THREE.PointLight(0xf3f0ea, options.fillIntensity ?? 5, 18, 2);
  fill.name = 'soft-corner-fill';
  fill.position.set(2.5, 1.1, -1.5);
  fill.castShadow = false;
  lighting.add(fill);
  return lighting;
}

export function setPointLightParameters(light, { x, y, z, intensity } = {}) {
  if (x !== undefined) light.position.x = x;
  if (y !== undefined) light.position.y = y;
  if (z !== undefined) light.position.z = z;
  if (intensity !== undefined) light.intensity = intensity;
}

export function applyFloorTexture(room, texture, width, depth) {
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  // Keep each wood tile square in world space; changing room dimensions only changes repetition.
  texture.repeat.set(Math.max(width / 2, 1), Math.max(depth / 2, 1));
  texture.needsUpdate = true;
  const floor = room.getObjectByName('floor');
  if (!floor) return;
  floor.material.map = texture;
  floor.material.color.set(0xffffff);
  floor.material.needsUpdate = true;
}

export function applyWallTexture(room, texture, width, depth) {
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  // The supplied image contains wallpaper, skirting, and a floor strip at the bottom.
  const wallpaperTop = 0;
  const trimTop = 1410 / 1468;
  const floorTop = 1;
  texture.repeat.set(1, trimTop - wallpaperTop);
  texture.offset.set(0, 1 - trimTop);
  const wallWidth = texture.image?.width ?? 998;
  const sourceHeight = texture.image?.height ?? 1440;
  const wallpaperHeight = sourceHeight * trimTop;
  const wallpaperWorldHeight = 4;
  const wallpaperWorldWidth = wallpaperWorldHeight * wallWidth / wallpaperHeight;
  for (const oldTrim of room.children.filter((child) => child.userData.isWallSkirting)) {
    room.remove(oldTrim); oldTrim.geometry.dispose(); oldTrim.material.dispose();
  }
  for (const wall of room.children) {
    if (wall.name !== 'back' && wall.name !== 'left' && wall.name !== 'right') continue;
    const wallTexture = texture.clone();
    const physicalWidth = wall.name === 'back' ? width : depth;
    wallTexture.repeat.set(physicalWidth / wallpaperWorldWidth, trimTop - wallpaperTop);
    wallTexture.offset.y = 1 - trimTop;
    wallTexture.needsUpdate = true;
    wall.scale.y = trimTop / floorTop;
    wall.position.y = 2 - wall.scale.y * 2;
    wall.material.map = wallTexture;
    wall.material.color.set(0xffffff);
    wall.material.needsUpdate = true;

    const trimTexture = texture.clone();
    trimTexture.repeat.set(physicalWidth / wallpaperWorldWidth, floorTop - trimTop);
    trimTexture.offset.set(0, 1 - floorTop);
    trimTexture.needsUpdate = true;
    const trim = new THREE.Mesh(
      new THREE.PlaneGeometry(physicalWidth, ((floorTop - trimTop) / floorTop) * 4),
      new THREE.MeshStandardMaterial({ map: trimTexture, color: 0xffffff, roughness: 0.88, metalness: 0 }),
    );
    trim.name = `${wall.name}-skirting`;
    trim.userData.isWallSkirting = true;
    trim.receiveShadow = true;
    trim.castShadow = false;
    trim.position.set(wall.position.x, -2 + trim.geometry.parameters.height / 2, wall.position.z);
    trim.rotation.copy(wall.rotation);
    room.add(trim);
  }
  if (room.userData.windowAperture) updateBackWallAperture(room, room.userData.windowAperture);
}

export function createCamera() {
  const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
  camera.position.set(0, 0, 10);
  camera.lookAt(0, 0, 0);
  return camera;
}

export function moveCamera(camera, keys, deltaSeconds) {
  const direction = new THREE.Vector3(
    Number(keys.has('KeyD')) - Number(keys.has('KeyA')),
    Number(keys.has('KeyE')) - Number(keys.has('KeyQ')),
    Number(keys.has('KeyS')) - Number(keys.has('KeyW')),
  );
  if (direction.lengthSq() > 0) {
    direction.normalize().multiplyScalar(CAMERA_SPEED * deltaSeconds);
    camera.position.add(direction);
  }
}

export function fitViewport(width, height, aspect) {
  if (width / height > aspect) return { width: height * aspect, height };
  return { width, height: width / aspect };
}

export function updateDisplayCamera(view, camera, width, height, display) {
  const viewportWidth = Math.max(width, 1);
  const viewportHeight = Math.max(height, 1);
  const fullWidth = viewportWidth * display.scale;
  const fullHeight = viewportHeight * display.scale;
  view.copy(camera);
  view.setViewOffset(
    fullWidth,
    fullHeight,
    (fullWidth - viewportWidth) / 2 - display.x,
    (fullHeight - viewportHeight) / 2 - display.y,
    viewportWidth,
    viewportHeight,
  );
}

// Mutate the caller's scratch vector to avoid allocating an anchor every frame.
export function projectRoomPoint(point, camera, width, height) {
  point.project(camera);
  if (point.z < -1 || point.z > 1 || Math.abs(point.x) > 1 || Math.abs(point.y) > 1 ||
      !Number.isFinite(point.x + point.y + point.z)) return null;
  point.x = (point.x + 1) * width / 2;
  point.y = (1 - point.y) * height / 2;
  return point;
}

function round(value) {
  return Number(value.toFixed(3));
}

export function getCameraParameters(camera, display, room, aspect) {
  return {
    position: {
      x: round(camera.position.x),
      y: round(camera.position.y),
      z: round(camera.position.z),
    },
    rotation: {
      x: round(camera.rotation.x),
      y: round(camera.rotation.y),
      z: round(camera.rotation.z),
    },
    fov: round(camera.fov),
    aspect: round(aspect),
    display: {
      x: round(display.x),
      y: round(display.y),
      scale: round(display.scale),
    },
    room: {
      width: round(room.width),
      depth: round(room.depth),
    },
  };
}

