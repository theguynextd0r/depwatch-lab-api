const test = require("node:test");
const assert = require("node:assert");
const { summarize } = require("../src/index.js");

test("summarize picks name and count", () => {
  assert.deepStrictEqual(summarize(["--name", "x", "--count", "2"]), { name: "x", count: 2 });
});
