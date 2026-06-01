const test = require("node:test");
const assert = require("node:assert/strict");
const request = require("supertest");

const app = require("../src/app");

test("GET / renders the MOONREAL scrollytelling landing without forbidden production wording", async () => {
  const response = await request(app).get("/");

  assert.equal(response.status, 200);
  assert.match(response.text, /MOONREAL/);
  assert.match(response.text, /El oro no empieza como lujo/);
  assert.match(response.text, /youtube-documental/);
  assert.match(response.text, /https:\/\/www\.youtube\.com\/embed\/ZjGm0I-64uo\?si=FldA6x45AYHSB2iN/);
  assert.match(response.text, /referrerpolicy="strict-origin-when-cross-origin"/);
  assert.match(response.text, /\/vendor\/fontawesome\/css\/all\.min\.css/);
  assert.doesNotMatch(response.text, /cdnjs/);
  assert.doesNotMatch(response.text.toLowerCase(), /transmedia/);
  assert.doesNotMatch(response.text.toLowerCase(), /produccion|producción/);
  assert.doesNotMatch(response.text.toLowerCase(), /proyecto/);
});

test("GET /contenidos-relacionados renders uploaded infograms and placeholders for two reels", async () => {
  const response = await request(app).get("/contenidos-relacionados");

  assert.equal(response.status, 200);
  assert.match(response.text, /infograma-1/);
  assert.match(response.text, /infograma-2/);
  assert.match(response.text, /\/uploads\/inf1\.png/);
  assert.match(response.text, /\/uploads\/inf2\.png/);
  assert.match(response.text, /reel-1/);
  assert.match(response.text, /reel-2/);
});

test("uploaded infogram image assets are served statically", async () => {
  const infogramOne = await request(app).get("/uploads/inf1.png");
  const infogramTwo = await request(app).get("/uploads/inf2.png");

  assert.equal(infogramOne.status, 200);
  assert.equal(infogramTwo.status, 200);
  assert.match(infogramOne.headers["content-type"], /image\/png/);
  assert.match(infogramTwo.headers["content-type"], /image\/png/);
});
