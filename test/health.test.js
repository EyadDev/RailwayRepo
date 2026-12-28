const test = require("node:test");
const assert = require("node:assert");
const app = require("../app");

test("GET /api/health returns 200 and status ok", async (t) => {
    const server = app.listen(0);
    t.after(() => server.close());

    const res = await fetch(`http://localhost:${server.address().port}/api/health`);

    assert.strictEqual(res.status, 200);
    assert.deepStrictEqual(await res.json(), { status: "ok" });
});
