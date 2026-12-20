const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

test('OC room voice has the requested settings and cancels a pending line', async () => {
  let resume;
  let gainCount = 0;
  const context = {
    AudioContext: class {
      state = 'suspended';
      resume() { return new Promise(resolve => {
        resume = () => { this.state = 'running'; resolve(); };
      }); }
      createGain() { gainCount++; }
    }
  };
  vm.createContext(context);
  for (const file of ['talking-synth-pinyin.js', 'talking-synth-engine.js']) {
    vm.runInContext(fs.readFileSync(new URL(file, require('node:url').pathToFileURL(__dirname + '/../tools/')), 'utf8'), context);
  }
  const profile = vm.runInContext('TalkingSynth.roomVoice', context);
  assert.deepEqual({ ...profile }, {
    speed: 1, pitch: 1.2, volume: .21, pitchVariation: .4, formantShift: 1.5,
    resonance: .53, brightness: 0, onset: 1.5, rhythm: 1, vowel: true, initials: true,
  });
  const voice = vm.runInContext('TalkingSynth.createPlayer()', context);
  const playing = voice.play('妈妈', profile);
  assert.equal(typeof resume, 'function');
  voice.stop();
  assert.equal(await Promise.resolve().then(() => { resume(); return playing; }), false);
  assert.equal(gainCount, 0);
});
