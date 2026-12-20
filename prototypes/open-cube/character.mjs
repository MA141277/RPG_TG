import * as THREE from 'three';

const WORLD_SCALE = 0.0032;
const FLOOR_Y = -2;
const CONTACT_SHADOW_Y = 1024 * 0.585;
export const CHARACTER_FACING_PIVOT_X = 1024 * 0.4;
export const CHARACTER_MOVE_SPEED = 0.8;
export const CHARACTER_RENDER_ORDER = 100;
export const CHARACTER_GROUND_Y = FLOOR_Y;

export function setCharacterFacing(character, facing = 1) {
  if (character) character.userData.facing = Number(facing) < 0 ? -1 : 1;
}

export function drawCharacterFacing(context, facing, draw) {
  context.save();
  if (Number(facing) < 0) {
    context.translate(CHARACTER_FACING_PIVOT_X * 2, 0);
    context.scale(-1, 1);
  }
  draw();
  context.restore();
}

export function characterCanMove(characterMode, movementIntent, walkReady) {
  return Boolean(characterMode && movementIntent && walkReady);
}

export function createCharacterSpriteMaterial(texture) {
  texture.colorSpace = THREE.SRGBColorSpace;
  return new THREE.SpriteMaterial({ map: texture, transparent: true, depthWrite: false, depthTest: true, side: THREE.DoubleSide, toneMapped: false });
}

export function characterPieceNodes(project) {
  return (project?.nodes || [])
    .filter((node) => node.attachment?.image && node.visible !== false)
    .sort((a, b) => (a.attachment.layer || 0) - (b.attachment.layer || 0));
}

export function characterParentId(node, nodes) {
  const candidate = node?.parentId || node?.attachment?.restPart?.rigidParentId || null;
  return candidate && nodes.some((item) => item.id === candidate) ? candidate : null;
}

export function computeGroundMovement(position, keys, deltaSeconds, { width = 4, depth = 4 } = {}, speed = CHARACTER_MOVE_SPEED) {
  const dx = Number(keys.has('KeyD')) - Number(keys.has('KeyA'));
  const dz = Number(keys.has('KeyS')) - Number(keys.has('KeyW'));
  const magnitude = Math.hypot(dx, dz) || 1;
  const distance = Math.max(0, Number(deltaSeconds) || 0) * speed;
  const marginX = 0.6;
  const marginZ = 0.55;
  return {
    x: Math.max(-width / 2 + marginX, Math.min(width / 2 - marginX, position.x + dx / magnitude * distance)),
    z: Math.max(-depth / 2 + marginZ, Math.min(depth / 2 - marginZ, position.z + dz / magnitude * distance)),
    facing: dx ? -Math.sign(dx) : position.facing,
    moving: Boolean(dx || dz),
  };
}

export function computeGroundLanding(y, velocity, deltaSeconds, groundY = CHARACTER_GROUND_Y, gravity = 9.8) {
  if (y <= groundY) return { y: groundY, velocity: 0, landed: true };
  const nextVelocity = velocity - gravity * Math.max(0, Number(deltaSeconds) || 0);
  const nextY = y + nextVelocity * Math.max(0, Number(deltaSeconds) || 0);
  if (nextY <= groundY) return { y: groundY, velocity: 0, landed: true };
  return { y: nextY, velocity: nextVelocity, landed: false };
}

export function blendAnimationFrames(fromProject, fromFrame, toProject, toFrame, amount) {
  const t = Math.max(0, Math.min(1, amount));
  const result = {};
  const fromNodes = new Map((fromProject?.nodes || []).map((node) => [node.id, node]));
  for (const node of toProject?.nodes || []) {
    if (node.attachment) continue;
    const beforeNode = fromNodes.get(node.id);
    if (!beforeNode) continue;
    const before = { ...beforeNode, ...(fromFrame[node.id] || {}) };
    const after = { ...node, ...(toFrame[node.id] || {}) };
    const pose = {};
    for (const key of ['x', 'y', 'length', 'scaleX', 'scaleY']) {
      const a = Number(before[key]);
      const b = Number(after[key]);
      if (Number.isFinite(a) && Number.isFinite(b)) pose[key] = a + (b - a) * t;
    }
    const aRotation = Number(before.rotation);
    const bRotation = Number(after.rotation);
    if (Number.isFinite(aRotation) && Number.isFinite(bRotation)) {
      const difference = ((bRotation - aRotation + 540) % 360) - 180;
      pose.rotation = aRotation + difference * t;
    }
    pose.visible = t < 0.5 ? before.visible !== false : after.visible !== false;
    result[node.id] = pose;
  }
  return result;
}

export function drawCharacterGroundShadow(context, { width = 256, height = width } = {}) {
  const radius = Math.min(width, height) * 0.34;
  const x = width / 2;
  const y = height / 2;
  const gradient = context.createRadialGradient(x, y, radius * 0.08, x, y, radius);
  gradient.addColorStop(0, 'rgba(35, 25, 18, 0.36)');
  gradient.addColorStop(0.64, 'rgba(35, 25, 18, 0.22)');
  gradient.addColorStop(1, 'rgba(35, 25, 18, 0)');
  context.save();
  context.fillStyle = gradient;
  context.beginPath();
  context.arc(x, y, radius, 0, Math.PI * 2);
  context.fill();
  context.restore();
}

export function createCharacterGroundShadowMesh(canvas = document.createElement('canvas'), { z = 0 } = {}) {
  canvas.width = 256;
  canvas.height = 256;
  drawCharacterGroundShadow(canvas.getContext('2d'), { width: canvas.width, height: canvas.height });
  const texture = new THREE.CanvasTexture(canvas);
  const material = new THREE.MeshBasicMaterial({ map: texture, transparent: true, depthWrite: false, side: THREE.DoubleSide, toneMapped: false });
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(0.72, 0.72), material);
  shadow.name = 'character-ground-shadow';
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.012;
  shadow.position.z = z;
  shadow.renderOrder = 1;
  return shadow;
}

function activeAction(project) {
  return project?.actions?.find((action) => action.id === project.selectedActionId) || project?.actions?.[0] || null;
}

export function nextActionKeyframeDelay(project, elapsedSeconds) {
  const action = activeAction(project);
  const timelines = action?.timelines || project?.timelines || {};
  const fps = Math.max(1, Number(project?.fps) || 1);
  const duration = Math.max(1, Number(action?.duration ?? project?.duration) || 1);
  const position = (Math.max(0, Number(elapsedSeconds) || 0) * fps) % (duration + 1);
  const keys = Object.values(timelines).flat().map((entry) => Number(entry.frame)).filter(Number.isFinite);
  if (!keys.length) return 0;
  const next = keys.filter((frame) => frame > position + 1e-7).sort((a, b) => a - b)[0];
  return ((next ?? duration + 1) - position) / fps;
}

export function animationFrameAt(project, elapsedSeconds) {
  const action = activeAction(project);
  const timelines = action?.timelines || project?.timelines || {};
  const fps = Math.max(1, Number(project?.fps) || 1);
  const duration = Math.max(1, Number(action?.duration ?? project?.duration) || 1);
  let frame = Math.max(0, Number(elapsedSeconds) || 0) * fps;
  frame %= duration + 1;
  frame = Math.round(frame * 100) / 100;
  const result = {};
  for (const [nodeId, timeline] of Object.entries(timelines)) {
    if (!timeline?.length) continue;
    const keys = [...timeline].sort((a, b) => Number(a.frame) - Number(b.frame));
    const before = [...keys].reverse().find((entry) => Number(entry.frame) <= frame);
    const after = keys.find((entry) => Number(entry.frame) > frame);
    if (!before) {
      result[nodeId] = { ...keys[0], visible: true };
    } else if (!after) {
      const start = keys.find((entry) => Number(entry.frame) === 0) || keys[0];
      const span = Math.max(1, duration + 1 - Number(before.frame));
      result[nodeId] = interpolateTimelinePose(before, start, Math.max(0, Math.min(1, (frame - Number(before.frame)) / span)), { loop: true });
    } else if (Number(before.frame) === frame) {
      result[nodeId] = { ...before, visible: typeof before.visible === 'boolean' ? before.visible : true };
    } else {
      result[nodeId] = interpolateTimelinePose(before, after, (frame - Number(before.frame)) / (Number(after.frame) - Number(before.frame)));
    }
  }
  return result;
}

function interpolateTimelinePose(before, after, t, { loop = false } = {}) {
  const result = { ...before };
  for (const key of ['x', 'y', 'length', 'scaleX', 'scaleY']) {
    if (Number.isFinite(Number(before[key])) && Number.isFinite(Number(after[key]))) result[key] = Number(before[key]) + (Number(after[key]) - Number(before[key])) * t;
  }
  if (Number.isFinite(Number(before.rotation)) && Number.isFinite(Number(after.rotation))) {
    const diff = ((Number(after.rotation) - Number(before.rotation) + 540) % 360) - 180;
    result.rotation = Number(before.rotation) + diff * t;
  }
  result.visible = loop ? true : (typeof before.visible === 'boolean' ? before.visible : (typeof after.visible === 'boolean' ? after.visible : true));
  return result;
}

export function resolveProjectPoses(project, sampledFrame = {}, { restPose = false } = {}) {
  const nodeById = new Map((project?.nodes || []).map((node) => [node.id, node]));
  const cache = new Map();
  const resolve = (node, seen = new Set()) => {
    if (!node) return null;
    if (cache.has(node.id)) return cache.get(node.id);
    const local = restPose ? { ...node, ...(node.bindPose || {}) } : { ...node, ...(sampledFrame[node.id] || {}) };
    const parent = node.parentId && !seen.has(node.parentId) ? resolve(nodeById.get(node.parentId), new Set([...seen, node.id])) : null;
    let pose = { ...local, worldX: Number(local.x) || 0, worldY: Number(local.y) || 0, worldRotation: Number(local.rotation) || 0, worldScaleX: Number(local.scaleX) || 1, worldScaleY: Number(local.scaleY) || 1 };
    if (parent) {
      const anchor = node.parentEndpoint === 'start' ? { x: parent.worldX, y: parent.worldY } : boneEnd(parent);
      const rad = parent.worldRotation * Math.PI / 180;
      const px = (Number(local.x) || 0) * parent.worldScaleX;
      const py = (Number(local.y) || 0) * parent.worldScaleY;
      pose.worldX = anchor.x + px * Math.cos(rad) - py * Math.sin(rad);
      pose.worldY = anchor.y + px * Math.sin(rad) + py * Math.cos(rad);
      pose.worldRotation = parent.worldRotation + (Number(local.rotation) || 0);
      pose.worldScaleX = parent.worldScaleX * (Number(local.scaleX) || 1);
      pose.worldScaleY = parent.worldScaleY * (Number(local.scaleY) || 1);
    }
    cache.set(node.id, pose);
    return pose;
  };
  for (const node of project?.nodes || []) resolve(node);
  return cache;
}

export function resolveAttachmentWorldPose(node, project, poses) {
  const rest = node?.attachment?.restPart || {};
  if (rest.parentBoneId) {
    const parent = poses.get(rest.parentBoneId);
    if (parent) {
      const point = rigidPointToWorld({ x: parent.worldX, y: parent.worldY, rotation: parent.worldRotation }, { x: Number(rest.x) || 0, y: Number(rest.y) || 0 });
      return { ...rest, ...point, rotation: (Number(rest.rotation) || 0) + parent.worldRotation, scaleX: Number(rest.scale) || 1, scaleY: Number(rest.scale) || 1 };
    }
  }
  const parentId = rest.rigidParentId;
  if (!parentId) return { ...rest, x: Number(rest.x) || 0, y: Number(rest.y) || 0, rotation: Number(rest.rotation) || 0, scaleX: Number(rest.scale) || 1, scaleY: Number(rest.scale) || 1 };
  return resolveRestPartTransform(node, project, poses);
}

function rigidPointToWorld(pose, point) {
  const rad = (Number(pose.rotation) || 0) * Math.PI / 180;
  return { x: pose.x + point.x * Math.cos(rad) - point.y * Math.sin(rad), y: pose.y + point.x * Math.sin(rad) + point.y * Math.cos(rad) };
}

function rigidPointToLocal(pose, point) {
  const rad = -(Number(pose.rotation) || 0) * Math.PI / 180;
  const dx = point.x - pose.x; const dy = point.y - pose.y;
  return { x: dx * Math.cos(rad) - dy * Math.sin(rad), y: dx * Math.sin(rad) + dy * Math.cos(rad) };
}

function rigidParentPose(type, id, project, poses, { restPose = false, seen = new Set() } = {}) {
  const parent = project.nodes.find((node) => node.id === id);
  if (!parent || seen.has(id)) return null;
  if (type === 'bone') {
    const pose = poses.get(id);
    return pose ? { x: pose.worldX, y: pose.worldY, rotation: pose.worldRotation } : null;
  }
  if (type !== 'piece' || !parent.attachment?.fullSkin || !parent.attachment.restPart) return null;
  const next = new Set(seen);
  next.add(id);
  const part = parent.attachment.restPart;
  const rest = resolveRestPartTransform(parent, project, resolveProjectPoses(project, {}, { restPose: true }), false, next);
  if (!rest || restPose) return rest;
  const ownerId = part.rigidParentId;
  const ownerType = part.rigidParentType;
  const base = ownerId ? rigidParentPose(ownerType, ownerId, project, resolveProjectPoses(project, {}, { restPose: true }), { restPose: true, seen: next }) : null;
  const currentBase = ownerId ? rigidParentPose(ownerType, ownerId, project, poses, { seen: next }) : null;
  const current = resolveRestPartTransform(parent, project, poses, true, next);
  const boneId = (parent.attachment.skinBoneIds || [])[0];
  const bone = project.nodes.find((node) => node.id === boneId);
  const from = bone && resolveProjectPoses(project, {}, { restPose: true }).get(boneId);
  const to = bone && poses.get(boneId);
  if (!from || !to) return current;
  const undoParent = Boolean(currentBase && base && boneFollowsRigidParent(bone, part, project));
  const localCurrent = undoParent
    ? rigidPointToWorld(base, rigidPointToLocal(currentBase, { x: to.worldX, y: to.worldY }))
    : { x: to.worldX, y: to.worldY };
  const relativeRotation = to.worldRotation - (undoParent ? currentBase.rotation - base.rotation : 0);
  const fromFrame = { x: from.worldX, y: from.worldY, rotation: from.worldRotation };
  const toFrame = { x: localCurrent.x, y: localCurrent.y, rotation: relativeRotation };
  let point = rigidPointToWorld(toFrame, rigidPointToLocal(fromFrame, rest));
  let rotation = rest.rotation + relativeRotation - from.worldRotation;
  if (currentBase && base) {
    point = rigidPointToWorld(currentBase, rigidPointToLocal(base, point));
    rotation += currentBase.rotation - base.rotation;
  }
  return { ...current, ...point, rotation };
}

function resolveRestPartTransform(node, project, poses, useCurrentPose = false, seen = new Set()) {
  const restPart = node?.attachment?.restPart;
  if (!restPart) return null;
  if (restPart.rigidParentId) {
    const parent = rigidParentPose(restPart.rigidParentType, restPart.rigidParentId, project, poses, { seen });
    if (!parent) return { ...restPart };
    const world = rigidPointToWorld(parent, { x: Number(restPart.x) || 0, y: Number(restPart.y) || 0 });
    return { ...restPart, ...world, rotation: (Number(restPart.rotation) || 0) + parent.rotation, scaleX: Number(restPart.scale) || 1, scaleY: Number(restPart.scale) || 1 };
  }
  const parentId = restPart.parentBoneId ? String(restPart.parentBoneId) : null;
  const parent = parentId && poses.get(parentId);
  if (parent) {
    const rad = (Number(parent.worldRotation) || 0) * Math.PI / 180;
    const localX = (Number(restPart.x) || 0) * (Number(parent.worldScaleX) || 1);
    const localY = (Number(restPart.y) || 0) * (Number(parent.worldScaleY) || 1);
    const world = { x: parent.worldX + localX * Math.cos(rad) - localY * Math.sin(rad), y: parent.worldY + localX * Math.sin(rad) + localY * Math.cos(rad) };
    return { ...restPart, ...world, rotation: (Number(restPart.rotation) || 0) + parent.worldRotation, scaleX: Number(restPart.scale) || 1, scaleY: Number(restPart.scale) || 1 };
  }
  return { ...restPart, x: Number(restPart.x) || 0, y: Number(restPart.y) || 0, rotation: Number(restPart.rotation) || 0, scaleX: Number(restPart.scale) || 1, scaleY: Number(restPart.scale) || 1 };
}

function boneEnd(pose) {
  const rad = (Number(pose.worldRotation) || 0) * Math.PI / 180;
  return { x: pose.worldX + Math.cos(rad) * (Number(pose.length) || 0) * pose.worldScaleX, y: pose.worldY + Math.sin(rad) * (Number(pose.length) || 0) * pose.worldScaleY };
}

export async function createCharacterGroup(project, textureLoader, { z = 0.8, scale = WORLD_SCALE, action = 'initial' } = {}) {
  const group = new THREE.Group();
  group.name = `spine-character-${project?.name || 'character'}`;
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  const context = canvas.getContext('2d');
  const texture = new THREE.CanvasTexture(canvas);
  const sprite = new THREE.Sprite(createCharacterSpriteMaterial(texture));
  sprite.name = 'spine-character-runtime';
  sprite.renderOrder = CHARACTER_RENDER_ORDER;
  sprite.center.set(0.4, 1 - CONTACT_SHADOW_Y / 1024);
  sprite.frustumCulled = false;
  sprite.scale.set(1024 * scale, 1024 * scale, 1);
  sprite.position.z = z;
  group.add(createCharacterGroundShadowMesh(undefined, { z }));
  group.add(sprite);
  const images = new Map();
  for (const node of characterPieceNodes(project)) {
    images.set(node.id, await loadImage(node.attachment.image.replace(/^leg:/, '/src/faxian/leg/')));
  }
  let activeProject = project;
  let activeAction = action;
  let animationOrigin = 0;
  let transition = null;
  let lastTime = -1;
  let renderedFrame = {};
  group.userData.setActionProject = (nextProject, elapsedSeconds, duration = 0.28, nextAction = 'initial') => {
    if (!nextProject) return;
    if (transition?.toProject === nextProject) return;
    if (nextProject === activeProject) {
      if (transition && !transition.active) {
        transition = null;
        lastTime = -1;
      }
      return;
    }
    const alreadyBlending = Boolean(transition?.active);
    const start = (Number(elapsedSeconds) || 0) + (alreadyBlending ? 0 : nextActionKeyframeDelay(activeProject, Math.max(0, (Number(elapsedSeconds) || 0) - animationOrigin)));
    transition = {
      fromProject: activeProject,
      fromFrame: alreadyBlending ? renderedFrame : null,
      toProject: nextProject,
      toAction: nextAction,
      toFrame: animationFrameAt(nextProject, 0),
      start,
      duration: Math.max(0, Number(duration) || 0),
      active: alreadyBlending,
    };
    lastTime = -1;
  };
  group.userData.isActionReady = (name) => activeAction === name && !transition;
  group.userData.updateAnimation = (elapsedSeconds) => {
    if (elapsedSeconds === lastTime) return;
    lastTime = elapsedSeconds;
    let frame;
    if (transition) {
      if (elapsedSeconds < transition.start) {
        frame = animationFrameAt(transition.fromProject, Math.max(0, elapsedSeconds - animationOrigin));
      } else {
        if (!transition.active) {
          transition.fromFrame = animationFrameAt(transition.fromProject, Math.max(0, transition.start - animationOrigin));
          activeProject = transition.toProject;
          activeAction = transition.toAction;
          animationOrigin = transition.start + transition.duration;
          group.name = `spine-character-${activeProject.name || 'character'}`;
          transition.active = true;
        }
        const amount = transition.duration === 0 ? 1 : (elapsedSeconds - transition.start) / transition.duration;
        if (amount < 1) {
          const eased = Math.max(0, Math.min(1, amount));
          frame = blendAnimationFrames(transition.fromProject, transition.fromFrame, activeProject, transition.toFrame, eased * eased * (3 - 2 * eased));
        } else {
          transition = null;
          frame = animationFrameAt(activeProject, Math.max(0, elapsedSeconds - animationOrigin));
        }
      }
    } else {
      frame = animationFrameAt(activeProject, Math.max(0, elapsedSeconds - animationOrigin));
    }
    renderedFrame = frame;
    const current = resolveProjectPoses(activeProject, frame);
    const rest = resolveProjectPoses(activeProject, {}, { restPose: true });
    context.clearRect(0, 0, canvas.width, canvas.height);
    drawCharacterFacing(context, group.userData.facing, () => {
      for (const node of characterPieceNodes(activeProject)) {
        const image = images.get(node.id);
        if (!image) continue;
        const attachment = node.attachment;
        const alpha = Number(attachment.alpha ?? 1);
        const restPart = attachment.restPart || { x: node.x, y: node.y, scale: 1, anchorX: 0.5, anchorY: 0.5 };
        const restPose = resolveAttachmentPose(node, project, rest, false);
        const currentPose = resolveAttachmentPose(node, project, current, true);
        if ((attachment.skinBoneIds || []).length) {
          drawSkinnedAttachment(context, image, attachment, restPose, rest, current, alpha, scale, activeProject, attachment.restPart);
        } else {
          drawRigidAttachment(context, image, restPart, restPose, currentPose, alpha, scale);
        }
      }
    });
    texture.needsUpdate = true;
  };
  group.userData.updateAnimation(0);
  return group;
}

function resolveAttachmentPose(node, project, poses, current) {
  return resolveAttachmentWorldPose(node, project, poses);
}

function drawRigidAttachment(context, image, restPart, restPose, currentPose, alpha, scale) {
  const width = image.width * (Number(restPart.scale) || 1);
  const height = image.height * (Number(restPart.scale) || 1);
  context.save();
  context.globalAlpha = alpha;
  context.translate(currentPose.x, currentPose.y);
  // The editor draws attachment-space coordinates in the same y-down Canvas
  // coordinate system, so its positive rotation is also positive here.
  context.rotate((currentPose.rotation * Math.PI) / 180);
  context.drawImage(image, -width * (Number(restPart.anchorX ?? 0.5)), -height * (Number(restPart.anchorY ?? 0.5)), width, height);
  context.restore();
}

function drawSkinnedAttachment(context, image, attachment, restPart, restPoses, currentPoses, alpha, scale, project, localRestPart = attachment.restPart || restPart) {
  const cols = Math.max(3, Math.round(Number(attachment.meshCols) || 4));
  const rows = Math.max(6, Math.round(Number(attachment.meshRows) || 12));
  const source = [];
  const dest = [];
  // Keep the attachment's local parent reference for the delta frame. `restPart`
  // itself is already resolved into world space for image-to-rest mapping.
  const parentRest = localRestPart.rigidParentId ? rigidParentPose(localRestPart.rigidParentType, localRestPart.rigidParentId, project, restPoses, { restPose: true }) : null;
  const parentCurrent = localRestPart.rigidParentId ? rigidParentPose(localRestPart.rigidParentType, localRestPart.rigidParentId, project, currentPoses) : null;
  const segments = (attachment.skinBoneIds || []).map((id) => ({ node: project.nodes.find((item) => item.id === id), rest: restPoses.get(id), current: currentPoses.get(id) })).filter(({ rest, current }) => rest && current).map(({ node, rest, current }) => {
    const undoParent = Boolean(parentRest && parentCurrent && boneFollowsRigidParent(node, localRestPart, project));
    const unparent = (point) => undoParent ? rigidPointToWorld(parentRest, rigidPointToLocal(parentCurrent, point)) : point;
    return {
      restStart: { x: rest.worldX, y: rest.worldY }, restEnd: boneEnd(rest),
      start: unparent({ x: current.worldX, y: current.worldY }), end: unparent(boneEnd(current)),
      length: Number(rest.length) || 1,
    };
  });
  const bounds = imageMeshBounds(image);
  const silhouetteRows = imageMeshRowBounds(bounds, visibleRowSpans(image), rows, image.width, image.height);
  for (let row = 0; row <= rows; row += 1) {
    const sourceRow = [];
    const destRow = [];
    const silhouette = silhouetteRows[row] || { y: bounds.top + ((bounds.bottom - bounds.top) * row) / rows, left: bounds.left, right: bounds.right };
    for (let col = 0; col <= cols; col += 1) {
      const u = col / cols;
      const sourcePoint = { x: silhouette.left + (silhouette.right - silhouette.left) * u, y: silhouette.y };
      const restPoint = imagePointToRest(sourcePoint, image, restPart);
      let mapped = deformByAttachmentSegments(restPoint, segments);
      if (parentRest && parentCurrent) mapped = rigidPointToWorld(parentCurrent, rigidPointToLocal(parentRest, mapped));
      sourceRow.push(sourcePoint);
      destRow.push(mapped);
    }
    source.push(sourceRow); dest.push(destRow);
  }
  context.save(); context.globalAlpha = alpha;
  for (let row = 0; row < rows; row += 1) for (let col = 0; col < cols; col += 1) {
    drawTriangle(context, image, source[row][col], source[row + 1][col], source[row][col + 1], dest[row][col], dest[row + 1][col], dest[row][col + 1]);
    drawTriangle(context, image, source[row + 1][col], source[row + 1][col + 1], source[row][col + 1], dest[row + 1][col], dest[row + 1][col + 1], dest[row][col + 1]);
  }
  context.restore();
}

export function boneFollowsRigidParent(bone, part, project, seen = new Set()) {
  if (!part?.rigidParentId || seen.has(part.rigidParentId)) return false;
  seen.add(part.rigidParentId);
  const parent = project.nodes.find((node) => node.id === part.rigidParentId);
  if (!parent) return false;
  let current = bone;
  const ancestors = new Set();
  while (current && !ancestors.has(current.id)) {
    ancestors.add(current.id);
    if (part.rigidParentType === 'bone' && current.id === parent.id) return true;
    if (part.rigidParentType === 'piece' && (parent.attachment?.skinBoneIds || []).includes(current.id)) return true;
    current = project.nodes.find((node) => node.id === current.parentId);
  }
  return part.rigidParentType === 'piece' && boneFollowsRigidParent(bone, parent.attachment?.restPart, project, seen);
}

function imagePointToRest(point, image, restPart) {
  const scale = Number(restPart.scale) || 1;
  const localX = point.x * scale - image.width * scale * (Number(restPart.anchorX) || 0);
  const localY = point.y * scale - image.height * scale * (Number(restPart.anchorY) || 0);
  const angle = (Number(restPart.rotation) || 0) * Math.PI / 180;
  return { x: (Number(restPart.x) || 0) + localX * Math.cos(angle) - localY * Math.sin(angle), y: (Number(restPart.y) || 0) + localX * Math.sin(angle) + localY * Math.cos(angle) };
}

export function deformByAttachmentSegments(point, segments) {
  let x = 0; let y = 0; let total = 0;
  for (const segment of segments) {
    const projection = projectPointOnSegment(point, segment.restStart, segment.restEnd);
    const distanceToSegment = Math.hypot(point.x - projection.point.x, point.y - projection.point.y);
    const reach = Math.max(16, Math.hypot(segment.restEnd.x - segment.restStart.x, segment.restEnd.y - segment.restStart.y) * 0.34);
    const normalized = distanceToSegment / reach;
    const base = 1 / ((normalized + 0.18) * (normalized + 0.18));
    const weight = base * Math.sqrt(base);
    const mapped = mapPointByAttachmentSegment(point, segment);
    x += mapped.x * weight;
    y += mapped.y * weight;
    total += weight;
  }
  return total ? { x: x / total, y: y / total } : point;
}

function mapPointByAttachmentSegment(point, segment) {
  const restLength = Math.max(1, Math.hypot(segment.restEnd.x - segment.restStart.x, segment.restEnd.y - segment.restStart.y));
  const currentLength = Math.max(1, Math.hypot(segment.end.x - segment.start.x, segment.end.y - segment.start.y));
  const restDir = normalizeVector({ x: segment.restEnd.x - segment.restStart.x, y: segment.restEnd.y - segment.restStart.y });
  const currentDir = normalizeVector({ x: segment.end.x - segment.start.x, y: segment.end.y - segment.start.y });
  const restNormal = { x: -restDir.y, y: restDir.x };
  const currentNormal = { x: -currentDir.y, y: currentDir.x };
  const local = { x: point.x - segment.restStart.x, y: point.y - segment.restStart.y };
  const softenedScale = 1 + (currentLength / restLength - 1) * 0.72;
  const axial = local.x * restDir.x * softenedScale + local.y * restDir.y * softenedScale;
  const lateral = local.x * restNormal.x + local.y * restNormal.y;
  return { x: segment.start.x + currentDir.x * axial + currentNormal.x * lateral, y: segment.start.y + currentDir.y * axial + currentNormal.y * lateral };
}

function normalizeVector(vector) { const length = Math.hypot(vector.x, vector.y) || 1; return { x: vector.x / length, y: vector.y / length }; }

function projectPointOnSegment(point, a, b) {
  const dx = b.x - a.x; const dy = b.y - a.y; const lengthSquared = dx * dx + dy * dy;
  if (!lengthSquared) return { point: { ...a }, t: 0 };
  const t = Math.max(0, Math.min(1, ((point.x - a.x) * dx + (point.y - a.y) * dy) / lengthSquared));
  return { point: { x: a.x + dx * t, y: a.y + dy * t }, t };
}

function visibleRowSpan(image, ratio) {
  const spans = visibleRowSpans(image).filter((span) => span.right > span.left);
  return spans[Math.min(spans.length - 1, Math.round(ratio * (spans.length - 1)))];
}

export function imageMeshRowBounds(bounds, spans, rows, width, height) {
  if (!bounds || rows < 1) return [];
  const visibleRows = [];
  for (let y = 0; y < spans.length; y += 1) if (spans[y].right > spans[y].left) visibleRows.push(y);
  if (!visibleRows.length) return [];
  return Array.from({ length: rows + 1 }, (_, row) => {
    const targetY = bounds.top + ((bounds.bottom - bounds.top) * row) / rows;
    let nearest = visibleRows[0];
    for (const y of visibleRows) if (Math.abs(y - targetY) < Math.abs(nearest - targetY)) nearest = y;
    return {
      y: row === rows ? bounds.bottom : row === 0 ? bounds.top : targetY,
      left: spans[nearest].left * width / spans.length,
      right: spans[nearest].right * width / spans.length,
    };
  });
}

function visibleRowSpans(image) {
  if (!image.__spineBounds) {
    const scratch = document.createElement('canvas'); scratch.width = image.width; scratch.height = image.height;
    const ctx = scratch.getContext('2d'); ctx.drawImage(image, 0, 0);
    const data = ctx.getImageData(0, 0, scratch.width, scratch.height).data;
    const spans = [];
    for (let y = 0; y < image.height; y += 1) {
      let left = image.width; let right = -1;
      for (let x = 0; x < image.width; x += 1) if (data[(y * image.width + x) * 4 + 3] !== 0) { left = Math.min(left, x); right = Math.max(right, x + 1); }
      spans.push({ left, right });
    }
    image.__spineBounds = spans;
  }
  return image.__spineBounds;
}

function imageMeshBounds(image) {
  const spans = visibleRowSpans(image);
  let left = image.width; let right = -1; let top = spans.length; let bottom = -1;
  for (let y = 0; y < spans.length; y += 1) {
    if (spans[y].right <= spans[y].left) continue;
    left = Math.min(left, spans[y].left); right = Math.max(right, spans[y].right); top = Math.min(top, y); bottom = Math.max(bottom, y + 1);
  }
  if (right <= left || bottom <= top) return { left: 0, top: 0, right: image.width, bottom: image.height };
  return { left, top, right, bottom };
}

function drawTriangle(context, image, s0, s1, s2, d0, d1, d2) {
  const den = s0.x * (s1.y - s2.y) + s1.x * (s2.y - s0.y) + s2.x * (s0.y - s1.y);
  if (Math.abs(den) < 0.001) return;
  const a = (d0.x * (s1.y - s2.y) + d1.x * (s2.y - s0.y) + d2.x * (s0.y - s1.y)) / den;
  const b = (d0.y * (s1.y - s2.y) + d1.y * (s2.y - s0.y) + d2.y * (s0.y - s1.y)) / den;
  const c = (d0.x * (s2.x - s1.x) + d1.x * (s0.x - s2.x) + d2.x * (s1.x - s0.x)) / den;
  const d = (d0.y * (s2.x - s1.x) + d1.y * (s0.x - s2.x) + d2.y * (s1.x - s0.x)) / den;
  const e = (d0.x * (s1.x * s2.y - s2.x * s1.y) + d1.x * (s2.x * s0.y - s0.x * s2.y) + d2.x * (s0.x * s1.y - s1.x * s0.y)) / den;
  const f = (d0.y * (s1.x * s2.y - s2.x * s1.y) + d1.y * (s2.x * s0.y - s0.x * s2.y) + d2.y * (s0.x * s1.y - s1.x * s0.y)) / den;
  context.save(); context.beginPath(); context.moveTo(d0.x, d0.y); context.lineTo(d1.x, d1.y); context.lineTo(d2.x, d2.y); context.closePath(); context.clip(); context.transform(a, b, c, d, e, f); context.drawImage(image, 0, 0); context.restore();
}

function loadImage(path) { return new Promise((resolve, reject) => { const image = new Image(); image.onload = () => resolve(image); image.onerror = () => reject(new Error(`Failed to load Spine piece: ${path}`)); image.src = path; }); }
