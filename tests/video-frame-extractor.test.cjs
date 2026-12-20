const test = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { resolve } = require("node:path");

test("video frame extractor exposes interval selection, timestamped frames, and zip export", () => {
  const page = readFileSync(resolve(__dirname, "../tools/video-frame-extractor.html"), "utf8");
  assert.match(page, /id="videoFile"/);
  assert.match(page, /id="startTime"/);
  assert.match(page, /id="endTime"/);
  assert.match(page, /id="frameInterval"/);
  assert.match(page, /id="frameGrid"/);
  assert.match(page, /id="export"/);
  assert.match(page, /async function buildZip\(/);
  assert.match(page, /function formatTimestamp\(/);
});

test("frame list can be browsed one image at a time", () => {
  const page = readFileSync(resolve(__dirname, "../tools/video-frame-extractor.html"), "utf8");
  assert.match(page, /viewer\.id='frameViewer'/);
  assert.match(page, /id="currentFrameImage"/);
  assert.match(page, /id="previousFrame"/);
  assert.match(page, /id="nextFrame"/);
  assert.match(page, /ArrowLeft/);
  assert.match(page, /ArrowRight/);
});
