const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync('tools/spine-node-timeline-editor.html', 'utf8');
function getFunction(name) {
  const start = source.indexOf(`function ${name}(`);
  assert.notEqual(start, -1, `missing ${name}`);
  const open = source.indexOf('{', start); let depth = 0;
  for (let i = open; i < source.length; i++) {
    if (source[i] === '{') depth++;
    if (source[i] === '}' && --depth === 0) return source.slice(start, i + 1);
  }
  throw new Error(`unclosed ${name}`);
}
test('pure pieces are not bones, but old attached bones remain editable', () => {
  const context = {}; vm.createContext(context);
  vm.runInContext(getFunction('isEditableBoneNode'), context);
  assert.equal(context.isEditableBoneNode({ role: 'piece', attachment: {} }), false);
  assert.equal(context.isEditableBoneNode({ role: 'arm', attachment: {} }), true);
  assert.equal(context.isEditableBoneNode({ id: 'legacy', attachment: {} }), true);
});
test('node list and canvas exclude pure pieces', () => {
  assert.match(getFunction('renderNodeList'), /filter\(isEditableBoneNode\)/);
  assert.match(getFunction('isCanvasVisibleNode'), /isEditableBoneNode\(node\)/);
});
test('manual bone binding can be added or removed independently', () => {
  assert.match(source, /id="pieceBoneSelect"/);
  assert.match(source, /id="togglePieceBoneBindingBtn"/);
  assert.match(source, /function toggleSelectedPieceBoneBinding\(/);
});


test('two pieces can share a bone and removing it from one leaves the other intact', () => {
  const a = { id: 'a', attachment: { fullSkin: true, skinBoneIds: [] } };
  const b = { id: 'b', attachment: { fullSkin: true, skinBoneIds: [] } };
  let selected = a;
  const context = { state: { nodes: [a, b, {id: 'bone'}] }, el: { pieceBoneSelect: {value: 'bone'} }, selectedPieceNode: () => selected, isBindingMode: () => true, renderAll() {}, toast() {} };
  vm.createContext(context);
  vm.runInContext(getFunction('isEditableBoneNode') + '\n' + getFunction('toggleSelectedPieceBoneBinding'), context);
  context.toggleSelectedPieceBoneBinding();
  selected = b; context.toggleSelectedPieceBoneBinding();
  assert.deepEqual(Array.from(a.attachment.skinBoneIds), ['bone']);
  assert.deepEqual(Array.from(b.attachment.skinBoneIds), ['bone']);
  selected = a; context.toggleSelectedPieceBoneBinding();
  assert.deepEqual(Array.from(a.attachment.skinBoneIds), []);
  assert.deepEqual(Array.from(b.attachment.skinBoneIds), ['bone']);
});

test('from-node creation rejects a selected image-only piece', () => {
  const piece = { id: 'piece', role: 'piece', attachment: {fullSkin:true} };
  let created = false;
  const context = { state: { bindingBoneTool: 'from-node' }, isBindingMode: () => true, selectedPieceNode: () => piece, selectedNode: () => piece, findBoneEndpointAtPoint: () => null, createBoneFromParent: () => { created = true; }, toast() {}, renderAll() {} };
  vm.createContext(context);
  vm.runInContext(getFunction('isEditableBoneNode') + '\n' + getFunction('handleBindingBoneToolClick'), context);
  context.handleBindingBoneToolClick({x:10,y:20});
  assert.equal(created, false);
});

