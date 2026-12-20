import { getLayerImageData, readPsd } from "ag-psd";

export const PSD_IMPORT_LIMITS = Object.freeze({
  maxDimension: 12000,
  maxPixels: 48_000_000,
  maxLayers: 500,
  maxMemory: 384 * 1024 * 1024,
});

export function normalizePsdLayers(psd) {
  const width = Number(psd?.width) || 0;
  const height = Number(psd?.height) || 0;
  if (width < 1 || height < 1 || width > PSD_IMPORT_LIMITS.maxDimension || height > PSD_IMPORT_LIMITS.maxDimension) {
    throw new Error(`PSD dimensions exceed ${PSD_IMPORT_LIMITS.maxDimension}px per side`);
  }
  if (width * height > PSD_IMPORT_LIMITS.maxPixels) {
    throw new Error("PSD pixel limit exceeded");
  }
  const layers = [];
  const usedPaths = new Map();
  const visit = (items, parentPath = "", parentVisible = true, parentOpacity = 1) => {
    for (const item of Array.isArray(items) ? items : []) {
      const name = String(item?.name || "Layer").trim() || "Layer";
      const basePath = parentPath ? `${parentPath}/${name}` : name;
      const count = (usedPaths.get(basePath) || 0) + 1;
      usedPaths.set(basePath, count);
      const path = count === 1 ? basePath : `${basePath} [${count}]`;
      const visible = parentVisible && item?.hidden !== true;
      const opacity = parentOpacity * (Number.isFinite(item?.opacity) ? Math.max(0, Math.min(1, item.opacity)) : 1);
      if (Array.isArray(item?.children)) {
        visit(item.children, path, visible, opacity);
        continue;
      }
      const hasPixels = Boolean(item?.canvas || item?.imageData || item?.rawData);
      layers.push({
        name,
        path,
        left: Number(item?.left) || 0,
        top: Number(item?.top) || 0,
        width: Math.max(0, (Number(item?.right) || 0) - (Number(item?.left) || 0)),
        height: Math.max(0, (Number(item?.bottom) || 0) - (Number(item?.top) || 0)),
        visible,
        opacity,
        supported: hasPixels && !item?.text && !item?.placedLayer && !item?.vectorMask && !item?.vectorFill,
        source: item,
      });
    }
  };
  visit(psd?.children);
  if (layers.length > PSD_IMPORT_LIMITS.maxLayers) {
    throw new Error(`PSD contains more than ${PSD_IMPORT_LIMITS.maxLayers} layers`);
  }
  return { width, height, layers };
}

// Measured from the default swordsman body sprites in their bind pose, excluding weapons and effects.
export const DEFAULT_CHARACTER_HEIGHT = 532.89;
const visibleLayerBoundsCache = new WeakMap();

export function getPsdVisibleBounds({ width, height, layers, selectedPaths }) {
  const selected = new Set(selectedPaths || []);
  let bounds = null;
  for (const layer of layers || []) {
    if (!selected.has(layer.path) || !layer.visible || !layer.supported || layer.opacity === 0) continue;
    let cached = visibleLayerBoundsCache.get(layer);
    if (!cached || cached.documentWidth !== width || cached.documentHeight !== height) {
      const source = layer.source || {};
      const image = source.imageData || (source.canvas && source.canvas.getContext('2d').getImageData(0, 0, source.canvas.width, source.canvas.height));
      let left = Infinity, top = Infinity, right = -Infinity, bottom = -Infinity;
      if (image?.data) {
        const x0 = Math.max(0, -layer.left), y0 = Math.max(0, -layer.top);
        const x1 = Math.min(image.width, width - layer.left), y1 = Math.min(image.height, height - layer.top);
        for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) {
          if (image.data[(y * image.width + x) * 4 + 3] === 0) continue;
          left = Math.min(left, x + layer.left); top = Math.min(top, y + layer.top);
          right = Math.max(right, x + layer.left + 1); bottom = Math.max(bottom, y + layer.top + 1);
        }
      }
      cached = { documentWidth: width, documentHeight: height, bounds: Number.isFinite(left) ? { left, top, right, bottom } : null };
      visibleLayerBoundsCache.set(layer, cached);
    }
    const b = cached.bounds;
    if (!b) continue;
    bounds = bounds ? {left:Math.min(bounds.left,b.left),top:Math.min(bounds.top,b.top),right:Math.max(bounds.right,b.right),bottom:Math.max(bounds.bottom,b.bottom)} : {...b};
  }
  return bounds;
}

export function safeSegment(value, fallback = "layer") {
  const cleaned = String(value || "")
    .normalize("NFKC")
    .replace(/[^\p{L}\p{N}_-]+/gu, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
  return cleaned || fallback;
}

export function createSpineProjectFromPsdLayers({ name, width, height, layers, selectedPaths, outputPrefix, sizePercent }) {
  const selected = new Set(selectedPaths || []);
  const projectName = safeSegment(String(name || "project").replace(/\.[^.]+$/, ""), "project");
  const prefix = String(outputPrefix || `psd-imports/${projectName}`)
    .split("/")
    .map((part) => safeSegment(part))
    .join("/");
  const usedNames = new Set();
  const imported = (layers || []).filter((layer) => layer.visible && layer.supported && selected.has(layer.path));
  let scale = Math.min(640 / Math.max(1, height), 480 / Math.max(1, width));
  let originX = 420 - (width * scale) / 2;
  let originY = 330 - (height * scale) / 2;
  if (sizePercent !== undefined) {
    const percent = Number(sizePercent);
    if (!Number.isFinite(percent) || percent < 1 || percent > 500) throw new Error("大小比例须在 1% 到 500% 之间");
    const bounds = getPsdVisibleBounds({width, height, layers: imported, selectedPaths});
    if (!bounds) throw new Error("选中图层没有可见像素");
    scale = DEFAULT_CHARACTER_HEIGHT * percent / 100 / (bounds.bottom - bounds.top);
    originX = 420 - (bounds.left + bounds.right) * scale / 2;
    originY = 330 - (bounds.top + bounds.bottom) * scale / 2;
  }
  const nodes = [];
  const timelines = {};

  imported.forEach((layer, index) => {
    const base = safeSegment(layer.name, `layer-${index + 1}`);
    let filename = `${base}.png`;
    let count = 1;
    while (usedNames.has(filename.toLowerCase())) filename = `${base}-${++count}.png`;
    usedNames.add(filename.toLowerCase());
    const image = `leg:${prefix}/${filename}`;
    const id = `piece-psd-${index + 1}`;
    const x = originX;
    const y = originY + height * scale;
    const node = {
      id,
      name: layer.name,
      parentId: null,
      x,
      y,
      rotation: 0,
      length: 4,
      scaleX: 1,
      scaleY: 1,
      color: "#8bd17c",
      role: "piece",
      bindPose: { x, y, rotation: 0, length: 4, scaleX: 1, scaleY: 1 },
      attachment: {
        image,
        width: Math.max(1, width),
        alpha: Number.isFinite(layer.opacity) ? layer.opacity : 1,
        layer: 10 + index,
        anchorX: 0,
        lengthScale: 1,
        reverse: false,
        segments: false,
        rotationOffset: 0,
        offsetX: 0,
        offsetY: 0,
        lineColor: null,
        lower: null,
        fullSkin: true,
        skinBoneIds: [],
        restPart: { partId: id, x, y, scale, rotation: 0, anchorX: 0, anchorY: 1 },
      },
    };
    nodes.push(node);
    timelines[id] = [];
  });

  const action = { id: "action-psd-idle", name: "idle", duration: 0, timelines: {} };
  return {
    format: "spine-node-timeline-editor",
    version: 1,
    name: projectName,
    fps: 24,
    duration: 0,
    nodes,
    timelines,
    actions: [action],
    selectedActionId: action.id,
  };
}

export function flattenCanvasToPng(canvas) {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("Cannot encode PSD layer as PNG"))), "image/png");
  });
}

export function createFullCanvasLayerCanvas(layer, documentWidth, documentHeight) {
  const canvas = document.createElement("canvas");
  canvas.width = documentWidth;
  canvas.height = documentHeight;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Canvas is unavailable");
  if (layer.source.canvas) { context.drawImage(layer.source.canvas, layer.left, layer.top); return canvas; }
  const imageData = layer.source.imageData || getLayerImageData(layer.source);
  if (!imageData) throw new Error(`Layer has no raster pixels: ${layer.path}`);
  context.putImageData(new ImageData(new Uint8ClampedArray(imageData.data), imageData.width, imageData.height), layer.left, layer.top);
  return canvas;
}

export async function readPsdFile(file) {
  if (file.size > PSD_IMPORT_LIMITS.maxMemory) throw new Error("PSD 文件过大");
  const buffer = await file.arrayBuffer();
  if (buffer.byteLength < 26) throw new Error("PSD 文件不完整");
  if (new DataView(buffer).getUint16(22) !== 8) throw new Error("暂只支持 8 位通道 PSD");
  const psd = readPsd(buffer, {
    skipCompositeImageData: true,
    useImageData: true,
    totalMemoryLimit: PSD_IMPORT_LIMITS.maxMemory,
    logMissingFeatures: true,
  });
  const normalized = normalizePsdLayers(psd);
  for (const layer of normalized.layers) {
    if (layer.supported && !layer.source.imageData && layer.source.rawData) layer.source.imageData = getLayerImageData(layer.source);
  }
  return { ...normalized, name: file.name, psd };
}

// Fit the whole imported canvas into the part of the stage visible on screen.
export function fitPsdImportView({ width, height, restPart, stageRect, viewportWidth, viewportHeight, visibleBounds }) {
  let left = Math.max(0, -stageRect.left);
  let top = Math.max(0, -stageRect.top);
  let right = Math.min(stageRect.width, viewportWidth - stageRect.left);
  let bottom = Math.min(stageRect.height, viewportHeight - stageRect.top);
  if (right <= left || bottom <= top) { left = top = 0; right = stageRect.width; bottom = stageRect.height; }
  const margin = 12;
  const bounds = visibleBounds || {left:0, top:0, right:width, bottom:height};
  const artworkWidth = (bounds.right - bounds.left) * restPart.scale;
  const artworkHeight = (bounds.bottom - bounds.top) * restPart.scale;
  const zoom = Math.max(0.2, Math.min(8, Math.max(1, right - left - margin * 2) / artworkWidth, Math.max(1, bottom - top - margin * 2) / artworkHeight));
  const centerX = restPart.x + ((bounds.left + bounds.right) / 2 - width * restPart.anchorX) * restPart.scale;
  const centerY = restPart.y + ((bounds.top + bounds.bottom) / 2 - height * restPart.anchorY) * restPart.scale;
  return { zoom, x: (left + right) / 2 - centerX * zoom, y: (top + bottom) / 2 - centerY * zoom };
}
