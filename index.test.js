const test = require("node:test"),
  assert = require("node:assert/strict");
const m = require("./index"),
  { run } = m,
  x = require("./example.json");

test("independent example produces records", () => {
  const r = run(x);
  assert.ok(r.records.length > 0);
  assert.ok(Object.keys(r.summary).length);
});
test("deterministic without mutating input", () => {
  const copy = structuredClone(x);
  assert.deepEqual(run(x), run(x));
  assert.deepEqual(x, copy);
});
test("rejects missing input", () => {
  assert.throws(() => run(null));
  assert.throws(() => run({}));
});
test("deduplicates story IDs and counts topics", () => {
  const r = run({ ...x, news: [...x.news, ...x.news] });
  assert.equal(r.summary.articles, x.news.length);
  assert.ok(
    r.records.every((g) => g.stories === g.positive + g.neutral + g.negative),
  );
});
test("edge cases", async () => {
  assert.equal(run({ ...x, country: "ZZ" }).summary.articles, 0);
  assert.throws(() => run({ ...x, news: [{}] }));
});
