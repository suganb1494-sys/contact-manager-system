import test from "node:test";
import assert from "node:assert/strict";
import { escapeRegex, pageValues } from "../src/utils/query.js";
test("pagination applies safe defaults and maximum", () => {
  assert.deepEqual(pageValues({}), { page: 1, limit: 20, skip: 0 });
  assert.deepEqual(pageValues({ page: "3", limit: "500" }), {
    page: 3,
    limit: 100,
    skip: 200,
  });
});
test("search escapes regex metacharacters", () =>
  assert.equal(escapeRegex("A.*"), String.raw`A\.\*`));
