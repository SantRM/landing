const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const css = fs.readFileSync(path.join(__dirname, "..", "public", "styles", "site.css"), "utf8");

test("mobile CSS keeps hero text and video stage within narrow screens", () => {
  assert.match(css, /@media \(max-width: 560px\)[\s\S]*h1\s*\{[\s\S]*font-size:\s*clamp\(3rem,\s*15vw,\s*4\.2rem\);/);
  assert.match(css, /@media \(max-width: 560px\)[\s\S]*\.video-stage\s*\{[\s\S]*min-height:\s*auto;/);
});
