import { test } from "node:test";
import assert from "node:assert/strict";
import { parseServers } from "./index";

test("menerima data valid dan menolak yang salah", () => {
  const ok = [{ id: "1", name: "A", memberCount: 2, canManage: true }];
  assert.deepEqual(parseServers(JSON.stringify(ok)), ok);
  assert.throws(() => parseServers('[{"id":1}]'));
  assert.throws(() => parseServers("{}"));
});
