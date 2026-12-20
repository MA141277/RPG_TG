var TalkingSynth = (() => {
  const pitches = [339.29, 349.23, 359.46];
  const finalSet = new Set('a o e ai ei ao ou an en ang eng ong er i ia ie iao iu ian in iang ing iong u ua uo uai ui uan un uang ueng ü üe üan ün'.split(' '));
  const vowelFormants = { a: [820, 1450], o: [500, 900], e: [500, 1850], i: [300, 2350], u: [350, 900], ü: [300, 2100] };
  const vowelGlides = {
    ai: ['a','i'], ei: ['e','i'], ao: ['a','o'], ou: ['o','u'],
    ia: ['i','a'], ie: ['i','e'], iao: ['i','o'], iu: ['i','u'], ian: ['i','a'], in: ['i','i'], iang: ['i','a'], ing: ['i','i'], iong: ['i','o'],
    ua: ['u','a'], uo: ['u','o'], uai: ['u','a'], ui: ['u','i'], uan: ['u','a'], un: ['u','u'], uang: ['u','a'], ueng: ['u','e'],
    ong: ['o','u'], üe: ['ü','e'], üan: ['ü','a']
  };
  const coarseVowels = ['a','i','u','o','e'];
  function normalizeFinal(final, initial = '') {
    let plain = String(final || '').normalize('NFD')
      .replace(/u\u0308/g, 'ü')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase();
    if (initial === 'y' && plain.startsWith('u')) plain = `ü${plain.slice(1)}`;
    return finalSet.has(plain) ? plain : 'a';
  }
  function formantsForFinal(final, progress = .5, formantShift = 0) {
    const key = normalizeFinal(final);
    const glide = vowelGlides[key];
    const first = glide?.[0] || (key.startsWith('ü') ? 'ü' : key[0]);
    const last = glide?.[1] || first;
    const start = vowelFormants[first] || vowelFormants.a;
    const target = vowelFormants[last] || start;
    const nasal = key.endsWith('ng') ? 'ng' : key.endsWith('n') ? 'n' : '';
    const end = [
      target[0] + (nasal === 'ng' ? 90 : nasal ? 45 : 0),
      target[1] * (nasal === 'ng' ? .78 : nasal ? .9 : 1)
    ];
    const shift = 2 ** (Number(formantShift || 0) / 12);
    const shiftedStart = start.map(value => value * shift);
    const shiftedEnd = end.map(value => value * shift);
    return {
      final: key,
      start: shiftedStart,
      end: shiftedEnd,
      current: shiftedStart.map((value, index) => value + (shiftedEnd[index] - value) * Math.max(0, Math.min(1, progress))),
      nasal
    };
  }
  function vowelHarmonics(frequency, vowel, progress = .5, options = {}) {
    const final = typeof vowel === 'number' ? coarseVowels[vowel % coarseVowels.length] : vowel;
    const profile = formantsForFinal(final, progress, options.formantShift);
    const resonance = Math.max(0, Math.min(1, Number(options.resonance ?? .5)));
    const brightness = Math.max(0, Math.min(1, Number(options.brightness ?? .5)));
    const resonanceGain = .65 + resonance * .7;
    const harmonicTilt = (brightness - .5) * 1.3;
    const [f1, f2] = profile.current;
    const harmonics = new Float32Array(21);
    harmonics[1] = .30;
    for (let k = 2; k < harmonics.length; k++) {
      const hz = k * frequency;
      const r1 = Math.exp(-.5 * ((hz - f1) / 125) ** 2);
      const r2 = Math.exp(-.5 * ((hz - f2) / 210) ** 2);
      const base = k % 2 ? .50 / (k * k) : .035 / k;
      const nasalPole = profile.nasal ? .35 * Math.exp(-.5 * ((hz - 320) / 150) ** 2) : 0;
      const nasalZero = profile.nasal === 'ng' ? .3 : profile.nasal ? .2 : 0;
      const attenuation = 1 - nasalZero * Math.exp(-.5 * ((hz - (profile.nasal === 'ng' ? 1050 : 1450)) / 220) ** 2);
      const spectralWeight = Math.pow(k / 2, harmonicTilt);
      harmonics[k] = (base + (.85 * r1 + .45 * r2 + nasalPole) * resonanceGain / k) * attenuation * spectralWeight * (k % 4 === 3 ? -1 : 1);
    }
    return harmonics;
  }
  function seededRandom(text) {
    let seed = 2166136261;
    for (const char of text) seed = Math.imul(seed ^ char.codePointAt(0), 16777619);
    return () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; };
  }
  function toneContour(tone) {
    const contours = {
      1: [[0, 1], [.52, 1.01], [1, .998]],
      2: [[0, .985], [.78, 1.02], [1, 1.035]],
      3: [[0, 1], [.42, .975], [1, 1.02]],
      4: [[0, 1.035], [.78, .98], [1, .97]]
    };
    return (contours[tone] || [[0, 1], [.55, 1.008], [1, .995]]).map(point => [...point]);
  }
  function vowelForFinal(final) {
    const key = normalizeFinal(final);
    const onset = vowelGlides[key]?.[0] || (key.startsWith('ü') ? 'ü' : key[0]);
    return ({ a: 0, i: 1, ü: 1, u: 2, o: 3, e: 4 })[onset] ?? 0;
  }
  const initialProfiles = {
    b: ['burst', .009, 950, .13, .65], d: ['burst', .009, 1300, .13, .7], g: ['burst', .01, 700, .14, .6],
    p: ['aspirated', .023, 1500, .19, .8], t: ['aspirated', .022, 1900, .18, .85], k: ['aspirated', .024, 1100, .2, .75],
    m: ['nasal', .018, 720, .12, 1.1], n: ['nasal', .018, 920, .12, 1.25],
    l: ['liquid', .016, 1200, .12, .85], r: ['liquid', .018, 1500, .13, 1.2],
    y: ['glide', .016, 1900, .1, .9], w: ['glide', .016, 1100, .1, .75],
    f: ['fricative', .026, 1600, .16, .7], h: ['fricative', .026, 2100, .17, .8],
    s: ['fricative', .028, 5600, .18, 1.6], sh: ['fricative', .028, 3100, .18, 1.35], x: ['fricative', .027, 4100, .17, 1.45],
    z: ['affricate', .022, 4800, .18, 1.4], zh: ['affricate', .022, 2700, .18, 1.2], j: ['affricate', .022, 3900, .18, 1.3],
    c: ['affricate', .03, 5000, .21, 1.5], ch: ['affricate', .03, 2900, .21, 1.25], q: ['affricate', .03, 4200, .2, 1.35]
  };
  function initialProfile(initial = '') {
    const [onset = 'none', onsetDuration = 0, noiseCenter = 0, noiseGain = 0, noiseQ = .85] = initialProfiles[initial] || [];
    return { initial, onset, onsetDuration, noiseCenter, noiseGain, noiseQ };
  }
  function makeTimeline(text, options = {}, random = Math.random, readings = []) {
    const speed = Math.max(.2, Number(options.speed) || 1);
    const pitch = Math.max(.1, Number(options.pitch) || 1);
    const pitchVariation = Math.max(0, Math.min(1, Number(options.pitchVariation ?? .35)));
    const onsetIntensity = Math.max(0, Math.min(2, Number(options.onset ?? 1)));
    const rhythm = Math.max(0, Math.min(1, Number(options.rhythm ?? .5)));
    const events = []; let time = 0; let note = -1;
    const chars = [...text];
    for (let charIndex = 0; charIndex < chars.length; charIndex++) {
      const char = chars[charIndex];
      if (/\s/u.test(char)) { time += .045 / speed; continue; }
      if (/[,，、;；:：]/u.test(char)) { time += .16 / speed; continue; }
      if (/[.!?。！？…\n]/u.test(char)) {
        const last = events.at(-1);
        if (last) {
          const mark = char;
          last.pitchEnd = last.frequency * (/[?？]/u.test(mark) ? 1.05 : /[!！]/u.test(mark) ? 1.03 : .97);
          last.pitchContour.at(-1)[1] = last.pitchEnd / last.frequency;
          last.ending = /[?？]/u.test(mark) ? 'question' : /[!！]/u.test(mark) ? 'exclamation' : 'period';
        }
        time += .24 / speed; continue;
      }
      if (/\p{P}|\p{S}/u.test(char)) { time += .07 / speed; continue; }
      if (note < 0) note = Math.floor(random() * pitches.length);
      else if (random() < .12) note = Math.max(0, Math.min(2, note + (random() < .5 ? -2 : 2)));
      else note = Math.max(0, Math.min(2, note + (random() < .5 ? -1 : 1)));
      const stressed = random() < .05 + rhythm * .22;
      const duration = stressed
        ? .10 + random() * (.01 + rhythm * .04)
        : .082 - rhythm * .024 + random() * (.016 + rhythm * .048);
      const semitoneOffset = (note - 1) * (.15 + pitchVariation * 1.85);
      const frequency = 349.23 * pitch * 2 ** (semitoneOffset / 12);
      const reading = readings[charIndex] || {};
      const tone = Number(reading.num) || 0;
      const pitchContour = toneContour(tone);
      const final = normalizeFinal(reading.final, reading.initial);
      const vowel = vowelForFinal(final);
      const onsetProfile = initialProfile(reading.initial);
      onsetProfile.noiseGain *= onsetIntensity;
      events.push({ time, duration, frequency, pitchEnd: frequency * pitchContour.at(-1)[1], pitchContour, tone, note, vowel, final, stressed, ...onsetProfile });
      time += (duration + .004) / speed;
    }
    return events;
  }

  const roomVoice = Object.freeze({
    speed: 1,
    pitch: 1.2,
    volume: .21,
    pitchVariation: .4,
    formantShift: 1.5,
    resonance: .53,
    brightness: 0,
    onset: 1.5,
    rhythm: 1,
    vowel: true,
    initials: true,
  });

  function createPlayer() {
    let ctx;
    let active = null;
    let requestId = 0;

    function stop() {
      requestId++;
      if (!active) return;
      const { master, sources, timer } = active;
      active = null;
      clearTimeout(timer);
      const now = ctx.currentTime;
      master.gain.cancelScheduledValues(now);
      master.gain.setTargetAtTime(0, now, .005);
      for (const source of sources) source.stop(now + .025);
      setTimeout(() => master.disconnect(), 30);
    }

    async function play(text, voiceOptions, onComplete) {
      stop();
      const currentRequest = requestId;
      const readings = globalThis.pinyinPro?.pinyin(text, { type: 'all' }) || [];
      const events = makeTimeline(text, voiceOptions, Math.random, readings);
      if (!events.length) return false;
      const Audio = globalThis.AudioContext || globalThis.webkitAudioContext;
      if (!Audio) throw new Error('当前浏览器不支持音频播放');
      ctx ||= new Audio();
      if (ctx.state !== 'running') await ctx.resume();
      if (currentRequest !== requestId) return false;
      if (ctx.state !== 'running') throw new Error('浏览器未能启动声音');

      const sources = [];
      const master = ctx.createGain(); master.gain.value = voiceOptions.volume * .32; master.connect(ctx.destination);
      const start = ctx.currentTime + .04;
      let previous = events[0].frequency;
      const noiseBuffer = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * .04), ctx.sampleRate);
      const noiseData = noiseBuffer.getChannelData(0);
      for (let i = 0; i < noiseData.length; i++) noiseData[i] = Math.random() * 2 - 1;
      for (const event of events) {
        const at = start + event.time, end = at + event.duration;
        const useInitial = voiceOptions.initials && event.onset !== 'none' && event.noiseGain > .001;
        const vowelStart = at + (useInitial ? event.onsetDuration : 0);
        const gain = ctx.createGain(); gain.connect(master);
        gain.gain.setValueAtTime(.0001, vowelStart);
        gain.gain.linearRampToValueAtTime(.7, vowelStart + .006);
        gain.gain.setValueAtTime(.7, end - .008);
        gain.gain.linearRampToValueAtTime(0, end);
        if (useInitial && ['burst','aspirated','fricative','affricate'].includes(event.onset)) {
          const noise = ctx.createBufferSource(), filter = ctx.createBiquadFilter(), onsetGain = ctx.createGain();
          const noiseEnd = at + event.onsetDuration;
          noise.buffer = noiseBuffer;
          filter.type = event.onset === 'burst' ? 'highpass' : 'bandpass';
          filter.frequency.value = event.noiseCenter;
          filter.Q.value = event.noiseQ;
          onsetGain.gain.setValueAtTime(.0001, at);
          onsetGain.gain.linearRampToValueAtTime(event.noiseGain, at + .002);
          onsetGain.gain.setValueAtTime(event.noiseGain, Math.max(at + .002, noiseEnd - .003));
          onsetGain.gain.linearRampToValueAtTime(.0001, noiseEnd);
          noise.connect(filter); filter.connect(onsetGain); onsetGain.connect(master);
          noise.start(at); noise.stop(noiseEnd + .001); sources.push(noise);
        } else if (useInitial) {
          const onset = ctx.createOscillator(), filter = ctx.createBiquadFilter(), onsetGain = ctx.createGain();
          onset.type = event.onset === 'nasal' ? 'sawtooth' : 'triangle';
          filter.type = 'bandpass'; filter.frequency.value = event.noiseCenter; filter.Q.value = event.noiseQ;
          onsetGain.gain.setValueAtTime(.0001, at);
          onsetGain.gain.linearRampToValueAtTime(event.noiseGain, at + .004);
          onsetGain.gain.linearRampToValueAtTime(.0001, vowelStart);
          onset.frequency.setValueAtTime(Math.max(1, previous * .76), at);
          onset.frequency.exponentialRampToValueAtTime(event.frequency, vowelStart);
          onset.connect(filter); filter.connect(onsetGain); onsetGain.connect(master);
          onset.start(at); onset.stop(vowelStart + .001); sources.push(onset);
        }
        const voices = voiceOptions.vowel ? [['vowel', 1]] : [['sine', .76], ['triangle', .24]];
        for (const [type, amount] of voices) {
          const oscillator = ctx.createOscillator(), mix = ctx.createGain();
          let output = mix;
          if (type === 'vowel') {
            const harmonics = vowelHarmonics(event.frequency, event.final, .5, voiceOptions);
            oscillator.setPeriodicWave(ctx.createPeriodicWave(new Float32Array(harmonics.length), harmonics));
            const formants = formantsForFinal(event.final, .5, voiceOptions.formantShift);
            const firstFormant = ctx.createBiquadFilter(), secondFormant = ctx.createBiquadFilter();
            firstFormant.type = secondFormant.type = 'peaking';
            firstFormant.Q.value = .7 + voiceOptions.resonance * .9;
            secondFormant.Q.value = .65 + voiceOptions.resonance * .8;
            firstFormant.gain.value = 1 + voiceOptions.resonance * 6;
            secondFormant.gain.value = 1 + voiceOptions.resonance * 8;
            firstFormant.frequency.setValueAtTime(formants.start[0], vowelStart);
            firstFormant.frequency.linearRampToValueAtTime(formants.end[0], end);
            secondFormant.frequency.setValueAtTime(formants.start[1], vowelStart);
            secondFormant.frequency.linearRampToValueAtTime(formants.end[1], end);
            oscillator.connect(firstFormant); firstFormant.connect(secondFormant);
            output = secondFormant;
            if (formants.nasal) {
              const nasalPole = ctx.createBiquadFilter(), nasalZero = ctx.createBiquadFilter();
              const tail = vowelStart + (end - vowelStart) * .64;
              nasalPole.type = nasalZero.type = 'peaking';
              nasalPole.Q.value = 1.25; nasalZero.Q.value = 1.1;
              nasalPole.frequency.value = formants.nasal === 'ng' ? 280 : 340;
              nasalZero.frequency.value = formants.nasal === 'ng' ? 1050 : 1450;
              nasalPole.gain.setValueAtTime(0, vowelStart);
              nasalPole.gain.linearRampToValueAtTime(2.5, tail);
              nasalZero.gain.setValueAtTime(0, vowelStart);
              nasalZero.gain.linearRampToValueAtTime(-2, tail);
              output.connect(nasalPole); nasalPole.connect(nasalZero); output = nasalZero;
            }
          } else oscillator.type = type;
          mix.gain.value = amount;
          oscillator.frequency.setValueAtTime(previous, vowelStart);
          const contourStart = Math.min(end, vowelStart + .012);
          oscillator.frequency.exponentialRampToValueAtTime(event.frequency * event.pitchContour[0][1], contourStart);
          for (const [progress, ratio] of event.pitchContour.slice(1)) {
            const contourTime = contourStart + (end - contourStart) * progress;
            oscillator.frequency.linearRampToValueAtTime(Math.max(1, event.frequency * ratio), contourTime);
          }
          output.connect(mix); mix.connect(gain);
          oscillator.start(vowelStart); oscillator.stop(end + .002); sources.push(oscillator);
        }
        previous = event.frequency;
      }
      const last = events.at(-1);
      active = {
        master,
        sources,
        timer: setTimeout(() => {
          active = null;
          master.disconnect();
          onComplete?.();
        }, (last.time + last.duration + .08) * 1000),
      };
      return true;
    }

    return { play, stop };
  }

  return { createPlayer, roomVoice, makeTimeline, vowelHarmonics, seededRandom, vowelForFinal, initialProfile, formantsForFinal, normalizeFinal, toneContour };
})();
