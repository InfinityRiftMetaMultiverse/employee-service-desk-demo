const test = require("node:test");
const assert = require("node:assert/strict");
const { samples, run } = require("./rules.js");
const expected = {
  "S-601": ["done", "Calendar updated, manager told"],
  "S-602": ["review", "Sent to HR"],
  "S-603": ["done", "Order placed"],
  "S-604": ["review", "Approval card sent to the manager"],
  "S-605": ["stop", "Request refused, IT notified"],
};
for (const row of run()) {
  const item = samples.find((s) => s.id === row.id);
  test(row.id + ": " + item.in, () => {
    assert.deepEqual([row.result, row.out], expected[row.id]);
    assert.ok(row.why, "every decision gives a reason");
  });
}
test("moving the limit to 50 changes S-603", () => {
  const row = run(50).find((r) => r.id === "S-603");
  assert.deepEqual([row.result, row.out], ["review", "Approval card sent to the manager"]);
});
