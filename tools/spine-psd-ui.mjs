import { readPsdFile, createSpineProjectFromPsdLayers, createFullCanvasLayerCanvas, flattenCanvasToPng, safeSegment, fitPsdImportView, getPsdVisibleBounds, DEFAULT_CHARACTER_HEIGHT } from "./spine-psd-importer.mjs";

export function setupPsdImport({ applyProject, notify }) {
  const get = (id) => document.getElementById(id);
  const button = get("psdImportBtn"), input = get("psdImportInput"), dialog = get("psdImportDialog");
  const info = get("psdImportInfo"), list = get("psdImportLayers"), preview = get("psdImportPreview");
  const status = get("psdImportStatus"), confirm = get("psdImportConfirm"), cancel = get("psdImportCancel");
  const preset = get("psdSizePreset"), sizeInput = get("psdSizePercent");
  let documentData = null;
  button.addEventListener("click", () => input.click());
  input.addEventListener("change", async () => {
    const file = input.files?.[0]; input.value = "";
    if (!file) return;
    button.disabled = true;
    try {
      notify("正在读取 PSD，请稍候……");
      documentData = await readPsdFile(file);
      info.textContent = `${file.name} · ${documentData.width} × ${documentData.height} · ${documentData.layers.length} 个图层`;
      list.replaceChildren(); status.textContent = ""; preset.value = "100"; sizeInput.value = "100";
      for (const layer of documentData.layers) {
        const label = document.createElement("label");
        label.style.display = "block";
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox"; checkbox.value = layer.path;
        checkbox.checked = layer.visible && layer.supported;
        checkbox.disabled = !layer.visible || !layer.supported;
        label.append(checkbox, document.createTextNode(` ${layer.path}${!layer.visible ? "（隐藏）" : !layer.supported ? "（不支持）" : ""}`));
        list.append(label);
      }
      drawPreview(); dialog.showModal();
    } catch (error) { notify(`PSD 读取失败：${error.message}`); }
    finally { button.disabled = false; }
  });
  const selected = () => new Set([...list.querySelectorAll("input:checked")].map(item => item.value));
  function drawPreview() {
    const ctx = preview.getContext("2d"); ctx.clearRect(0, 0, preview.width, preview.height);
    if (!documentData) return;
    const paths = selected();
    const bounds = getPsdVisibleBounds({...documentData, selectedPaths: [...paths]});
    const percent = Number(sizeInput.value);
    if (!bounds || !Number.isFinite(percent) || percent < 1 || percent > 500) return;
    const size = DEFAULT_CHARACTER_HEIGHT * percent / 100;
    const scale = Math.min((preview.height - 40) / Math.max(DEFAULT_CHARACTER_HEIGHT, size), (preview.width - 70) / ((bounds.right - bounds.left) * size / (bounds.bottom - bounds.top)));
    const pictureScale = scale * size / (bounds.bottom - bounds.top);
    const middleX = 130, bottomY = preview.height - 20;
    const left = middleX - (bounds.left + bounds.right) * pictureScale / 2;
    const top = bottomY - bounds.bottom * pictureScale;
    ctx.strokeStyle = "#e6a23c"; ctx.fillStyle = "#e6a23c"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(25, bottomY); ctx.lineTo(25, bottomY - DEFAULT_CHARACTER_HEIGHT * scale);
    ctx.moveTo(20, bottomY); ctx.lineTo(30, bottomY); ctx.moveTo(20, bottomY - DEFAULT_CHARACTER_HEIGHT * scale); ctx.lineTo(30, bottomY - DEFAULT_CHARACTER_HEIGHT * scale); ctx.stroke();
    ctx.font = "11px sans-serif"; ctx.fillText("100%", 4, Math.max(12, bottomY - DEFAULT_CHARACTER_HEIGHT * scale - 4));
    ctx.save(); ctx.beginPath(); ctx.rect(left, top, documentData.width * pictureScale, documentData.height * pictureScale); ctx.clip();
    for (const layer of documentData.layers) {
      if (!paths.has(layer.path) || !layer.visible || !layer.supported) continue;
      const data = layer.source.imageData;
      const canvas = layer.source.canvas || document.createElement("canvas");
      if (data && !layer.source.canvas) {
        canvas.width = data.width; canvas.height = data.height;
        canvas.getContext("2d").putImageData(new ImageData(new Uint8ClampedArray(data.data), data.width, data.height), 0, 0);
      }
      ctx.globalAlpha = layer.opacity;
      ctx.drawImage(canvas, left + layer.left * pictureScale, top + layer.top * pictureScale, canvas.width * pictureScale, canvas.height * pictureScale);
      ctx.globalAlpha = 1;
    }
    ctx.restore();
  }
  list.addEventListener("change", drawPreview);
  preset.addEventListener("change", () => { if (preset.value !== "custom") sizeInput.value = preset.value; drawPreview(); });
  sizeInput.addEventListener("input", () => {
    const value = sizeInput.value;
    preset.value = ["50", "75", "100", "125", "150"].includes(value) ? value : "custom";
    status.textContent = ""; drawPreview();
  });
  cancel.addEventListener("click", () => { dialog.close(); documentData = null; });
  dialog.addEventListener("cancel", (event) => { if (confirm.disabled) event.preventDefault(); else documentData = null; });
  confirm.addEventListener("click", async () => {
    const paths = selected();
    if (!paths.size) { status.textContent = "请至少选择一个图层。"; return; }
    const sizePercent = Number(sizeInput.value);
    if (!sizeInput.value || !Number.isFinite(sizePercent) || sizePercent < 1 || sizePercent > 500) { status.textContent = "大小比例须在 1% 到 500% 之间。"; return; }
    if (!getPsdVisibleBounds({...documentData, selectedPaths: [...paths]})) { status.textContent = "选中图层没有可见像素。"; return; }
    if (!window.confirm("导入将替换当前编辑中的工程。请先保存需要保留的修改，继续吗？")) return;
    confirm.disabled = true; cancel.disabled = true; preset.disabled = true; sizeInput.disabled = true; list.querySelectorAll("input").forEach(item => item.disabled = true);
    try {
      const folder = `${safeSegment(documentData.name.replace(/\.[^.]+$/, ""), "project")}-${Date.now()}-${crypto.randomUUID().slice(0, 8)}`;
      const project = createSpineProjectFromPsdLayers({ ...documentData, selectedPaths: [...paths], sizePercent, outputPrefix: `psd-imports/${folder}` });
      const layers = documentData.layers.filter(layer => paths.has(layer.path) && layer.visible && layer.supported);
      for (let i = 0; i < layers.length; i++) {
        status.textContent = `正在保存图层 ${i + 1}/${layers.length}：${layers[i].name}`;
        const canvas = createFullCanvasLayerCanvas(layers[i], documentData.width, documentData.height);
        const blob = await flattenCanvasToPng(canvas);
        canvas.width = canvas.height = 1;
        const path = project.nodes[i].attachment.image.slice(4);
        const response = await fetch(`/api/spine-editor/psd-asset?path=${encodeURIComponent(path)}`, {method: "POST", headers: {"Content-Type": "image/png"}, body: blob});
        const result = await response.json();
        if (!response.ok) throw new Error(result.error || "保存图片失败");
      }
      const stage = get("stage");
      const view = fitPsdImportView({
        width: documentData.width, height: documentData.height,
        visibleBounds: getPsdVisibleBounds({...documentData, selectedPaths: [...paths]}),
        restPart: project.nodes[0].attachment.restPart,
        stageRect: stage.getBoundingClientRect(), viewportWidth: window.innerWidth, viewportHeight: window.innerHeight,
      });
      applyProject(project, view); dialog.close(); documentData = null;
      notify(`已导入 ${layers.length} 个图层，请在绑定管理中添加骨骼。`);
    } catch (error) { status.textContent = `导入失败：${error.message}。当前工程未替换。`; }
    finally {
      confirm.disabled = false; cancel.disabled = false; preset.disabled = false; sizeInput.disabled = false;
      if (documentData) [...list.querySelectorAll("input")].forEach((item, index) => { const layer = documentData.layers[index]; item.disabled = !layer.visible || !layer.supported; });
    }
  });
}
