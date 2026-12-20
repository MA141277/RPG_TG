const test = require("node:test");
const assert = require("node:assert/strict");

let importer;
let saveHelpers;
test.before(async () => {
  importer = await import("../tools/spine-psd-importer.mjs");
  saveHelpers = await import("../tools/spine-psd-save.mjs");
});

function layer(name, overrides = {}) {
  return { name, top: 0, left: 0, bottom: 20, right: 30, imageData: { width: 30, height: 20 }, ...overrides };
}

test("normalizes visible raster layers and excludes layers hidden by a parent group", () => {
  const result = importer.normalizePsdLayers({
    width: 100,
    height: 80,
    children: [
      layer("visible", { top: 5, left: 7 }),
      layer("hidden", { hidden: true }),
      { name: "hidden group", hidden: true, children: [layer("inside hidden group")] },
      { name: "text", text: { text: "not rasterized" }, top: 0, left: 0, bottom: 1, right: 1 },
    ],
  });
  assert.deepEqual(result.layers.map(({ name, visible, supported }) => ({ name, visible, supported })), [
    { name: "visible", visible: true, supported: true },
    { name: "hidden", visible: false, supported: true },
    { name: "inside hidden group", visible: false, supported: true },
    { name: "text", visible: true, supported: false },
  ]);
  assert.equal(result.layers[0].left, 7);
});

test("rejects oversized PSD canvases and excessive layer counts", () => {
  assert.throws(() => importer.normalizePsdLayers({ width: 12001, height: 1, children: [] }), /dimensions/i);
  assert.throws(() => importer.normalizePsdLayers({ width: 7000, height: 7000, children: [] }), /pixel limit/i);
  assert.throws(() => importer.normalizePsdLayers({ width: 1, height: 1, children: Array.from({ length: 501 }, (_, i) => layer(`layer ${i}`)) }), /500 layers/i);
});

test("maps selected PSD layers to full-canvas leg-backed Spine pieces", () => {
  const project = importer.createSpineProjectFromPsdLayers({
    name: "hero.psd", width: 200, height: 100,
    layers: [
      { name: "back arm", path: "Folder/back-arm", left: 20, top: 30, visible: true, supported: true },
      { name: "front arm", path: "Folder/front-arm", left: 40, top: 10, visible: true, supported: true },
    ],
    selectedPaths: ["Folder/front-arm", "Folder/back-arm"], outputPrefix: "psd-imports/hero",
  });
  assert.equal(project.nodes.length, 2);
  assert.deepEqual(project.nodes.map((node) => node.name), ["back arm", "front arm"]);
  assert.equal(project.nodes[0].attachment.image, "leg:psd-imports/hero/back-arm.png");
  assert.equal(project.nodes[0].attachment.restPart.anchorX, 0);
  assert.ok(project.actions.length > 0);
});

test("sanitizes layer filenames and prevents collisions", () => {
  const project = importer.createSpineProjectFromPsdLayers({
    name: "../hero.psd", width: 1, height: 1,
    layers: [
      { name: "arm / left", path: "group/arm-left", left: 0, top: 0, visible: true, supported: true },
      { name: "arm \\ left", path: "group/arm-back", left: 0, top: 0, visible: true, supported: true },
    ],
    selectedPaths: ["group/arm-left", "group/arm-back"],
  });
  const imagePaths = project.nodes.map(node => node.attachment.image);
  assert.equal(project.name, "hero");
  assert.equal(new Set(imagePaths).size, 2);
  assert.ok(imagePaths.every((imagePath) => imagePath.startsWith("leg:psd-imports/hero/")));
});

test("accepts only safe PSD PNG output paths and valid bounded PNG payloads", () => {
  const path = require("node:path");
  const root = path.resolve("fixture");
  assert.equal(saveHelpers.resolvePsdAssetPath(root, "psd-imports/hero/arm.png"), path.join(root, "src/faxian/leg/psd-imports/hero/arm.png"));
  assert.throws(() => saveHelpers.resolvePsdAssetPath(root, "../project.json"), /invalid/i);
  assert.throws(() => saveHelpers.resolvePsdAssetPath(root, "psd-imports/hero/arm.jpg"), /png/i);
  const valid = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  assert.deepEqual(saveHelpers.validatePngBuffer(valid), valid);
  assert.throws(() => saveHelpers.validatePngBuffer(Buffer.from("not png")), /PNG/i);
});

test("full-canvas pieces share the same placement regardless of layer offset", () => {
  const project = importer.createSpineProjectFromPsdLayers({
    name: "hero.psd", width: 200, height: 100,
    layers: [layer("one", {path: "one", left: 10, visible: true, supported: true}), layer("two", {path: "two", top: 50, visible: true, supported: true})],
    selectedPaths: ["one", "two"]
  });
  assert.equal(project.nodes[0].attachment.restPart.x, project.nodes[1].attachment.restPart.x);
  assert.equal(project.nodes[0].attachment.restPart.y, project.nodes[1].attachment.restPart.y);
});

test("duplicate layer names can be selected independently and special layers are excluded", () => {
  const result = importer.normalizePsdLayers({width: 100, height: 100, children: [layer("same"), layer("same"), layer("text", {text: {text: "hi"}})]});
  assert.notEqual(result.layers[0].path, result.layers[1].path);
  assert.equal(result.layers[2].supported, false);
});


test("PSD save writes beneath the import folder without overwriting or following symlinks", async () => {
  const fs = require("node:fs"), os = require("node:os"), path = require("node:path");
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "spine-psd-"));
  const outside = fs.mkdtempSync(path.join(os.tmpdir(), "spine-outside-"));
  try {
    fs.mkdirSync(path.join(root, "src/faxian/leg"), {recursive: true});
    const png = Buffer.from([137,80,78,71,13,10,26,10]);
    await saveHelpers.savePsdAsset(root, "psd-imports/hero/arm.png", png);
    await assert.rejects(saveHelpers.savePsdAsset(root, "psd-imports/hero/arm.png", png), /exist/i);
    fs.symlinkSync(outside, path.join(root, "src/faxian/leg/psd-imports/escape"), "junction");
    await assert.rejects(saveHelpers.savePsdAsset(root, "psd-imports/escape/arm.png", png), /symbolic|symlink/i);
    assert.equal(fs.existsSync(path.join(outside, "arm.png")), false);
  } finally { fs.rmSync(root, {recursive: true, force: true}); fs.rmSync(outside, {recursive: true, force: true}); }
});


test("PSD stacking and group opacity are preserved in project pieces", () => {
 const doc = importer.normalizePsdLayers({width: 100, height: 100, children: [layer("background"), {name: "group", opacity: 0.5, children: [layer("foreground", {opacity: 0.5})]}]});
 const project = importer.createSpineProjectFromPsdLayers({...doc, name:"art.psd", selectedPaths: doc.layers.map(x=>x.path)});
 assert.ok(project.nodes[0].attachment.layer < project.nodes[1].attachment.layer);
 assert.equal(project.nodes[1].attachment.alpha, 0.25);
});

test("PSD PNG endpoint accepts uploads and rejects invalid requests", async () => {
  const http = require("node:http"), fs = require("node:fs"), os = require("node:os"), path = require("node:path");
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "spine-http-"));
  fs.mkdirSync(path.join(root, "src/faxian/leg"), {recursive:true});
  const middleware = saveHelpers.createPsdAssetMiddleware(root);
  const server = http.createServer((req, res) => middleware(req, res, () => { res.statusCode = 404; res.end(); }));
  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  try {
    const url = `http://127.0.0.1:${server.address().port}/api/spine-editor/psd-asset?path=psd-imports%2Ftest%2Farm.png`;
    const png = Buffer.from([137,80,78,71,13,10,26,10]);
    assert.equal((await fetch(url, {method:"POST", headers:{"content-type":"image/png"}, body:png})).status, 200);
    assert.equal((await fetch(url, {method:"POST", headers:{"content-type":"text/plain"}, body:png})).status, 415);
    assert.equal((await fetch(url)).status, 405);
    assert.deepEqual(fs.readFileSync(path.join(root,"src/faxian/leg/psd-imports/test/arm.png")), png);
  } finally { await new Promise(resolve => server.close(resolve)); fs.rmSync(root,{recursive:true,force:true}); }
});

test("project PSD fixture decodes raster layers and generates leg references", async () => {
  const fs = require("node:fs"), path = require("node:path");
  const ag = await import("ag-psd");
  ag.initializeCanvas(() => { throw new Error("unexpected canvas request"); }, (width, height) => ({width, height, data: new Uint8ClampedArray(width * height * 4)}));
  const bytes = fs.readFileSync(path.join(process.cwd(), "src/faxian/leg/将领.psd"));
  const doc = await importer.readPsdFile({name:"将领.psd", size:bytes.length, arrayBuffer: async () => bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength)});
  const chosen = doc.layers.filter(item => item.visible && item.supported);
  const project = importer.createSpineProjectFromPsdLayers({...doc, selectedPaths:chosen.map(item => item.path)});
  assert.ok(chosen.length > 0);
  assert.equal(project.nodes.length, chosen.length);
  assert.ok(project.nodes.every(node => node.attachment.image.startsWith("leg:psd-imports/")));
});

test("filenames do not collide with pre-existing suffixes", () => {
  const layers = ["arm", "arm-2", "arm"].map((name, i) => ({name, path:String(i), visible:true, supported:true}));
  const project = importer.createSpineProjectFromPsdLayers({name:"test", width:1, height:1, layers, selectedPaths:layers.map(x=>x.path)});
  assert.equal(new Set(project.nodes.map(node=>node.attachment.image)).size, 3);
});

test("PSD asset URLs resolve from shared leg root, while unit assets keep their base", () => {
  const fs = require("node:fs"), vm = require("node:vm");
  const html = fs.readFileSync("tools/spine-node-timeline-editor.html", "utf8");
  const source = html.match(/function legAssetUrl\(filename, unitType = state\.currentUnitType\) \{[\s\S]*?\n      \}/)?.[0];
  assert.ok(source, "legAssetUrl must exist");
  const scope = {state:{currentUnitType:"swordsman"}, rootLegAssetBasePath:"/src/faxian/leg/", spineUnitImageBasePath:() => "/src/faxian/leg/swordsman/"};
  const resolve = vm.runInNewContext(`(${source})`, scope);
  assert.equal(resolve("psd-imports/hero/Face.png"), "/src/faxian/leg/psd-imports/hero/Face.png");
  assert.equal(resolve("head.png"), "/src/faxian/leg/swordsman/head.png");
});

test("PSD import view fits artwork into the visible portion of a clipped stage", () => {
  const view = importer.fitPsdImportView({
    width: 200, height: 100, restPart: {x:180, y:450, scale:2.4, anchorX:0, anchorY:1},
    stageRect:{left:230,top:226,width:411,height:434}, viewportWidth:463,viewportHeight:884,
  });
  const left = view.x + 180 * view.zoom;
  const right = view.x + (180 + 200 * 2.4) * view.zoom;
  const top = view.y + (450 - 100 * 2.4) * view.zoom;
  const bottom = view.y + 450 * view.zoom;
  assert.ok(left >= 0 && right <= 233, `${left}..${right}`);
  assert.ok(top >= 0 && bottom <= 434, `${top}..${bottom}`);
});

test('visible PSD bounds use selected opaque pixels and clip to document', () => {
  const pixels = new Uint8ClampedArray(4 * 4 * 4);
  for (const [x,y] of [[1,1],[2,2]]) pixels[(y*4+x)*4+3] = 255;
  const layers = [{path:'a',visible:true,supported:true,opacity:1,left:10,top:20,source:{imageData:{width:4,height:4,data:pixels}}}, {path:'hidden',visible:true,supported:true,opacity:1,left:0,top:0,source:{imageData:{width:4,height:4,data:pixels}}}];
  assert.deepEqual(importer.getPsdVisibleBounds({width:20,height:22,layers,selectedPaths:['a']}), {left:11,top:21,right:12,bottom:22});
  assert.equal(importer.getPsdVisibleBounds({width:20,height:22,layers,selectedPaths:[]}), null);
});

test('relative size targets default character visible height and keeps layers aligned', () => {
  const pixels = new Uint8ClampedArray(10*10*4); for(let y=2;y<8;y++) for(let x=3;x<7;x++) pixels[(y*10+x)*4+3]=255;
  const layers=['a','b'].map(path=>({name:path,path,visible:true,supported:true,opacity:1,left:0,top:0,source:{imageData:{width:10,height:10,data:pixels}}}));
  const options={name:'hero.psd',width:10,height:10,layers,selectedPaths:['a','b'],sizePercent:150};
  const project=importer.createSpineProjectFromPsdLayers(options); const part=project.nodes[0].attachment.restPart;
  assert.ok(Math.abs(part.scale * 6 - importer.DEFAULT_CHARACTER_HEIGHT * 1.5)<1e-8);
  assert.deepEqual(project.nodes[1].attachment.restPart, {...part,partId:'piece-psd-2'});
  assert.ok(Math.abs(part.x + 5 * part.scale - 420)<1e-8);
  assert.ok(Math.abs(part.y - 2 * part.scale - 330 - importer.DEFAULT_CHARACTER_HEIGHT * 0.75)<1e-8);
  assert.throws(()=>importer.createSpineProjectFromPsdLayers({...options,sizePercent:0}),/比例/);
});

test('relative sizing rejects transparent selections', () => {
  const layers=[{name:'empty',path:'empty',visible:true,supported:true,opacity:1,left:0,top:0,source:{imageData:{width:2,height:2,data:new Uint8ClampedArray(16)}}}];
  assert.throws(()=>importer.createSpineProjectFromPsdLayers({width:2,height:2,layers,selectedPaths:['empty'],sizePercent:100}),/可见像素/);
});

test('PSD import exposes size presets and validates custom relative size before saving', () => {
 const fs=require('node:fs');const html=fs.readFileSync('tools/spine-node-timeline-editor.html','utf8');const ui=fs.readFileSync('tools/spine-psd-ui.mjs','utf8');
 assert.match(html,/id="psdSizePreset"/); assert.match(html,/id="psdSizePercent"/);
 for(const pct of [50,75,100,125,150]) assert.match(html,new RegExp('value="'+pct+'"'));
 assert.match(ui,/getPsdVisibleBounds/); assert.match(ui,/sizePercent/); assert.match(ui,/1% 到 500%/);
});

test('PSD view fits visible artwork rather than huge transparent canvas padding', () => {
 const restPart={x:0,y:1000,scale:1,anchorX:0,anchorY:1};
 const base={width:1000,height:1000,restPart,stageRect:{left:0,top:0,width:400,height:400},viewportWidth:400,viewportHeight:400};
 const padded=importer.fitPsdImportView({...base,visibleBounds:{left:450,top:450,right:550,bottom:550}});
 const whole=importer.fitPsdImportView(base);
 assert.ok(padded.zoom>whole.zoom*5);
 assert.ok(Math.abs(padded.x + 500*padded.zoom-200)<1e-8);
});

test('PSD import size controls drive preview and imported project', async () => {
  const ag=await import('ag-psd'); const ui=await import('../tools/spine-psd-ui.mjs'); ag.initializeCanvas(() => { throw new Error('unexpected canvas request'); }, (width,height) => ({width,height,data:new Uint8ClampedArray(width*height*4)}));
  const pixels=new Uint8ClampedArray(4*4*4); for(let y=1;y<3;y++) for(let x=1;x<3;x++) pixels[(y*4+x)*4+3]=255;
  const bytes=ag.writePsd({width:4,height:4,children:[{name:'body',left:0,top:0,right:4,bottom:4,imageData:{width:4,height:4,data:pixels}}]});
  class Element {
    constructor(){this.events={};this.children=[];this.disabled=false;this.value='';this.width=220;this.height=220;this.style={};}
    addEventListener(name,cb){this.events[name]=cb;} async fire(name){return this.events[name]?.({preventDefault(){}})}
    append(...items){this.children.push(...items)} replaceChildren(){this.children=[]}
    querySelectorAll(query){const inputs=this.children.map(e=>e.children?.[0]).filter(Boolean);return query==='input:checked'?inputs.filter(e=>e.checked):inputs}
    getContext(){return {clearRect(){},putImageData(){},drawImage(){},beginPath(){},moveTo(){},lineTo(){},stroke(){},fillText(){},save(){},rect(){},clip(){},restore(){}}}
    showModal(){} close(){} getBoundingClientRect(){return {left:0,top:0,width:400,height:400}}
    toBlob(cb){cb(new Blob(['png'],{type:'image/png'}))}
  }
  const ids=['psdImportBtn','psdImportInput','psdImportDialog','psdImportInfo','psdImportLayers','psdImportPreview','psdImportStatus','psdImportConfirm','psdImportCancel','psdSizePreset','psdSizePercent','stage'];const els=Object.fromEntries(ids.map(id=>[id,new Element()]));
  const old={document:global.document,window:global.window,ImageData:global.ImageData,fetch:global.fetch};
  global.document={getElementById:id=>els[id],createElement:()=>new Element(),createTextNode:text=>text};global.window={confirm:()=>true,innerWidth:400,innerHeight:400};global.ImageData=class {constructor(data,width,height){Object.assign(this,{data,width,height})}};global.fetch=async()=>({ok:true,json:async()=>({})});
  let project; let notices=[];
  try {
    ui.setupPsdImport({applyProject:p=>project=p,notify(m){notices.push(m)}});
    els.psdImportInput.files=[{name:'test.psd',size:bytes.byteLength,arrayBuffer:async()=>bytes instanceof ArrayBuffer ? bytes : bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength)}];
    await els.psdImportInput.fire('change'); assert.equal(els.psdSizePercent.value,'100',notices.join(';')); 
    els.psdSizePreset.value='150';await els.psdSizePreset.fire('change'); assert.equal(els.psdSizePercent.value,'150');
    els.psdSizePercent.value='0';await els.psdSizePercent.fire('input');await els.psdImportConfirm.fire('click');assert.match(els.psdImportStatus.textContent,/1% 到 500%/);assert.equal(project,undefined);
    els.psdSizePercent.value='75';await els.psdSizePercent.fire('input');await els.psdImportConfirm.fire('click');
    assert.ok(project);assert.ok(Math.abs(project.nodes[0].attachment.restPart.scale*2-importer.DEFAULT_CHARACTER_HEIGHT*.75)<1e-7);
  } finally {Object.assign(global,old)}
});
