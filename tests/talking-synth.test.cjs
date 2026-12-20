const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const file = path.join(__dirname, '../tools/talking-synth-engine.js');
function engine() {
  if (!fs.existsSync(file)) return null;
  const code = fs.readFileSync(file, 'utf8');
  const context = {};
  vm.createContext(context);
  const pinyinFile = path.join(__dirname, '../tools/talking-synth-pinyin.js');
  if (fs.existsSync(pinyinFile)) vm.runInContext(fs.readFileSync(pinyinFile, 'utf8'), context);
  vm.runInContext(code, context);
  global.pinyinPro = context.pinyinPro;
  return context.TalkingSynth;
}
test('文字逐字生成短音并为标点留出停顿', () => {
  const synth = engine(); assert.ok(synth, '需要共享合成核心');
  const events = synth.makeTimeline('你好，世界！', { speed: 1, pitch: 1 }, () => 0.4);
  assert.equal(events.length, 4);
  assert.ok(events.every(e => e.duration >= .07 && e.duration <= .13));
  assert.ok(events[2].time - events[1].time > events[1].time - events[0].time);
});
test('空白和标点不发音，音高相邻移动为主并偶尔跳高', () => {
  const synth = engine(); assert.ok(synth);
  assert.equal(synth.makeTimeline(' \n，。', { speed: 1, pitch: 1 }, () => 0).length, 0);
  const values = [0,.9,.5,.1,.9,.9,.5,.9,.1,.9,.5,.9,.1,.9,.5,.9,.1,.9,.5,.9,.1,.9,.5,.9,.1,.9,.5];
  let index = 0;
  const notes = synth.makeTimeline('一二三四五六七', {}, () => values[index++] ?? .9);
  const steps = notes.slice(1).map((note, i) => Math.abs(note.note - notes[i].note));
  assert.ok(steps.filter(step => step <= 1).length >= 4);
  assert.ok(steps.includes(2));
});
test('语速和音高参数影响播放节奏和频率', () => {
  const synth = engine(); assert.ok(synth);
  const slow = synth.makeTimeline('你好', { speed: .7, pitch: 1 }, () => 0);
  const fast = synth.makeTimeline('你好', { speed: 1.6, pitch: 1.5 }, () => 0);
  assert.ok(fast[1].time < slow[1].time);
  assert.ok(Math.abs(fast[0].frequency - slow[0].frequency * 1.5) < 1e-9);
});
test('读取拼音韵母并保留基础口型分类', () => {
  const synth = engine(); assert.ok(synth);
  const text = '啊咿呜哦呃啊';
  const readings = global.pinyinPro.pinyin(text, { type: 'all' });
  const events = synth.makeTimeline(text, {}, synth.seededRandom(text), readings);
  assert.deepEqual(Array.from(events, event => event.vowel), [0, 1, 2, 3, 4, 0]);
  assert.deepEqual(Array.from(events, event => event.final), ['a','i','u','o','e','a']);
  assert.ok(events.every(event => event.duration >= .07 && event.duration <= .13));
});
test('不同口型生成不同的谐波分布且数值有限', () => {
  const synth = engine(); assert.ok(synth);
  const a = synth.vowelHarmonics(329.63, 0);
  const i = synth.vowelHarmonics(329.63, 1);
  assert.equal(a.length, 21);
  assert.equal(a[0], 0);
  assert.ok(Array.from(a).every(Number.isFinite));
  assert.notDeepEqual(Array.from(a), Array.from(i));
  assert.notDeepEqual(Array.from(synth.vowelHarmonics(329.63, 'ai')), Array.from(synth.vowelHarmonics(329.63, 'ei')));
  assert.notDeepEqual(Array.from(synth.vowelHarmonics(329.63, 'an')), Array.from(synth.vowelHarmonics(329.63, 'ang')));
});
test('同一段文字重复播放使用一致的随机音高', () => {
  const synth = engine(); assert.ok(synth);
  const text = '你好，来试试';
  const a = synth.makeTimeline(text, {}, synth.seededRandom(text));
  const b = synth.makeTimeline(text, {}, synth.seededRandom(text));
  assert.deepEqual(Array.from(a, x => x.frequency), Array.from(b, x => x.frequency));
});
test('音高走向和音节时长都受随机源影响', () => {
  const synth = engine(); assert.ok(synth);
  const lowShort = synth.makeTimeline('你好今天', {}, () => 0);
  const highLong = synth.makeTimeline('你好今天', {}, () => .99);
  assert.notDeepEqual(Array.from(lowShort, event => event.frequency), Array.from(highLong, event => event.frequency));
  assert.notDeepEqual(Array.from(lowShort, event => event.duration), Array.from(highLong, event => event.duration));
  assert.ok([...lowShort, ...highLong].every(event => event.duration >= .07 && event.duration <= .13));
});
test('同一段话的普通音节也会有不同长短', () => {
  const synth = engine(); assert.ok(synth);
  const text = '今天我们一起去森林里面找好玩的东西';
  const events = synth.makeTimeline(text, {}, synth.seededRandom(text));
  assert.ok(new Set(events.filter(event => !event.stressed).map(event => event.duration)).size > 3);
});
test('重音拉长，逗号停顿，问号和句号分别改变尾音', () => {
  const synth = engine(); assert.ok(synth);
  const stressed = synth.makeTimeline('你好吗', {}, () => 0);
  assert.ok(stressed.some(event => event.stressed && event.duration > .055));
  const question = synth.makeTimeline('你好？', {}, () => 0);
  const period = synth.makeTimeline('你好。', {}, () => 0);
  assert.ok(question.at(-1).pitchEnd > question.at(-1).frequency);
  assert.ok(period.at(-1).pitchEnd < period.at(-1).frequency);
  const pause = synth.makeTimeline('你好，再见', {}, () => 0);
  const plain = synth.makeTimeline('你好再见', {}, () => 0);
  assert.ok(pause[2].time > plain[2].time);
});
test('整句拼音识别常见多音字并据韵母选择口型', () => {
  const synth = engine(); assert.ok(synth);
  const readings = global.pinyinPro.pinyin('银行行走', { type: 'all' });
  assert.deepEqual(Array.from(readings.filter(x => x.isZh), x => x.pinyin), ['yín', 'háng', 'xíng', 'zǒu']);
  const events = synth.makeTimeline('银行行走', {}, synth.seededRandom('银行行走'), readings);
  assert.equal(events.length, 4);
  assert.deepEqual(Array.from(events, event => event.vowel), [1, 0, 1, 3]);
});
test('逐字提取声母并映射到不同的起音类别', () => {
  const synth = engine(); assert.ok(synth);
  const words = '巴怕妈拉呀发沙茶';
  const readings = global.pinyinPro.pinyin(words, { type: 'all' });
  const events = synth.makeTimeline(words, {}, synth.seededRandom(words), readings);
  assert.deepEqual(Array.from(events, event => event.initial), ['b','p','m','l','y','f','sh','ch']);
  assert.deepEqual(Array.from(events, event => event.onset), [
    'burst','aspirated','nasal','liquid','glide','fricative','fricative','affricate'
  ]);
  assert.ok(events.every(event => event.onsetDuration > 0 && event.onsetDuration < event.duration));
});
test('识别完整韵母表并为复韵母和鼻韵母生成不同音色轨迹', () => {
  const synth = engine(); assert.ok(synth);
  const finals = ['a','o','e','ai','ei','ao','ou','an','en','ang','eng','ong','er','i','ia','ie','iao','iu','ian','in','iang','ing','iong','u','ua','uo','uai','ui','uan','un','uang','ueng','ü','üe','üan','ün'];
  for (const final of finals) {
    const profile = synth.formantsForFinal(final);
    assert.equal(profile.final, final);
    assert.ok([...profile.start, ...profile.end].every(Number.isFinite));
  }
  assert.notDeepEqual(synth.formantsForFinal('ai').start, synth.formantsForFinal('ai').end);
  assert.notDeepEqual(synth.formantsForFinal('ou').start, synth.formantsForFinal('ou').end);
  assert.notEqual(synth.formantsForFinal('an').nasal, synth.formantsForFinal('ang').nasal);
  assert.notDeepEqual(synth.formantsForFinal('in').end, synth.formantsForFinal('ing').end);
});
test('具体声母保留各自的起音频段和送气长度', () => {
  const synth = engine(); assert.ok(synth);
  assert.notEqual(synth.initialProfile('s').noiseCenter, synth.initialProfile('sh').noiseCenter);
  assert.notEqual(synth.initialProfile('b').onsetDuration, synth.initialProfile('p').onsetDuration);
  assert.notEqual(synth.initialProfile('z').noiseGain, synth.initialProfile('c').noiseGain);
  assert.notEqual(synth.initialProfile('s').noiseQ, synth.initialProfile('sh').noiseQ);
});
test('Mandarin tones produce short directional contours within a narrow random pitch range', () => {
  const synth = engine(); assert.ok(synth);
  const text = String.fromCodePoint(0x5988, 0x9ebb, 0x9a6c, 0x9a82);
  const readings = global.pinyinPro.pinyin(text, { type: 'all' });
  const events = synth.makeTimeline(text, {}, synth.seededRandom(text), readings);
  assert.deepEqual(Array.from(events, event => event.tone), [1, 2, 3, 4]);
  assert.ok(events[1].pitchContour.at(-1)[1] > events[1].pitchContour[0][1]);
  assert.ok(events[2].pitchContour[1][1] < events[2].pitchContour[0][1]);
  assert.ok(events[2].pitchContour.at(-1)[1] > events[2].pitchContour[1][1]);
  assert.ok(events[3].pitchContour.at(-1)[1] < events[3].pitchContour[0][1]);
  assert.ok(Math.max(...events.map(event => event.frequency)) / Math.min(...events.map(event => event.frequency)) < 1.08);
  assert.ok(events.every(event => event.pitchContour.at(-1)[0] <= 1));
});
test('character pitch variation, harmonic brightness, resonance and formant shift are adjustable', () => {
  const synth = engine(); assert.ok(synth);
  const text = String.fromCodePoint(0x4f60, 0x597d, 0x4eca, 0x5929, 0x6211, 0x4eec);
  const quiet = synth.makeTimeline(text, { pitchVariation: 0 }, synth.seededRandom(text));
  const wide = synth.makeTimeline(text, { pitchVariation: 1 }, synth.seededRandom(text));
  const span = events => Math.max(...events.map(event => event.frequency)) / Math.min(...events.map(event => event.frequency));
  assert.ok(span(wide) > span(quiet));
  const base = synth.vowelHarmonics(349.23, 'a');
  const brighter = synth.vowelHarmonics(349.23, 'a', .5, { brightness: 1 });
  const shifted = synth.vowelHarmonics(349.23, 'a', .5, { formantShift: 2 });
  const resonant = synth.vowelHarmonics(349.23, 'a', .5, { resonance: 1 });
  assert.notDeepEqual(Array.from(base), Array.from(brighter));
  assert.notDeepEqual(Array.from(base), Array.from(shifted));
  assert.notDeepEqual(Array.from(base), Array.from(resonant));
});
test('onset intensity and rhythm variation change syllable profiles', () => {
  const synth = engine(); assert.ok(synth);
  const text = String.fromCodePoint(0x5df4, 0x6015, 0x5988, 0x62c9, 0x5440, 0x53d1);
  const readings = global.pinyinPro.pinyin(text, { type: 'all' });
  const quiet = synth.makeTimeline(text, { onset: 0, rhythm: 0 }, synth.seededRandom(text), readings);
  const strong = synth.makeTimeline(text, { onset: 2, rhythm: 1 }, synth.seededRandom(text), readings);
  assert.ok(quiet.every(event => event.noiseGain === 0));
  assert.ok(strong.some((event, index) => event.noiseGain > quiet[index].noiseGain));
  assert.notDeepEqual(Array.from(quiet, event => event.duration), Array.from(strong, event => event.duration));
});
test('拼音里的 y 开头 ü 韵母正确归一到 ü 系列', () => {
  const synth = engine(); assert.ok(synth);
  const text = '女绿月雪全选卷云军群';
  const readings = global.pinyinPro.pinyin(text, { type: 'all' });
  const events = synth.makeTimeline(text, {}, synth.seededRandom(text), readings);
  assert.deepEqual(Array.from(events, event => event.final), ['ü','ü','üe','üe','üan','üan','üan','ün','ün','ün']);
});
