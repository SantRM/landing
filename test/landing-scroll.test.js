const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const request = require("supertest");

const app = require("../src/app");

const siteJs = fs.readFileSync(path.join(__dirname, "..", "public", "scripts", "site.js"), "utf8");

test("landing renders section markers for animated narrative scrolling only on home", async () => {
  const home = await request(app).get("/");
  const related = await request(app).get("/contenidos-relacionados");

  assert.equal(home.status, 200);
  assert.match(home.text, /<body class="landing-page">/);
  assert.match(home.text, /data-scroll-section/);
  assert.match(home.text, /<section class="landing-final" aria-label="Cierre MOONREAL" data-scroll-section>/);
  assert.doesNotMatch(home.text, /class="related-bridge"[^>]*data-scroll-section/);
  assert.doesNotMatch(home.text, /class="social-signature"[^>]*data-scroll-section/);
  assert.doesNotMatch(related.text, /<body class="landing-page">/);
  assert.doesNotMatch(related.text, /data-scroll-section/);
});

test("site script initializes smooth section scrolling only for the landing page", () => {
  assert.match(siteJs, /createSmoothSectionScroller/);
  assert.match(siteJs, /document\.body\.classList\.contains\("landing-page"\)/);
  assert.match(siteJs, /requestAnimationFrame/);
  assert.match(siteJs, /cubic-bezier-like easing|easeInOutCubic/);
});

test("landing scroll controller captures subtle wheel movement and does not disable itself for reduced motion", async () => {
  const home = await request(app).get("/");

  assert.match(home.text, /site\.js\?v=1\.0\.2/);
  assert.match(siteJs, /wheelDeltaBuffer/);
  assert.match(siteJs, /event\.preventDefault\(\);[\s\S]*wheelDeltaBuffer \+= event\.deltaY/);
  assert.doesNotMatch(siteJs, /if \(reducedMotion\.matches\) \{\s*return;\s*\}/);
});

test("landing scroll animation uses a slightly slower duration", () => {
  assert.match(siteJs, /Math\.min\(1400,\s*Math\.max\(900,\s*Math\.abs\(distance\) \* 0\.66\)\)/);
});
