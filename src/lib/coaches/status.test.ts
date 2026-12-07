import { test } from "node:test";
import assert from "node:assert/strict";
import { coachIsActive, coachStatusUpdate } from "./status";

test("coachIsActive: needs both the account and the coach flag on", () => {
  assert.equal(coachIsActive({ is_active: true, is_coach_active: true }), true);
  assert.equal(coachIsActive({ is_active: true, is_coach_active: false }), false);
  assert.equal(coachIsActive({ is_active: false, is_coach_active: true }), false);
  assert.equal(coachIsActive({ is_active: false, is_coach_active: false }), false);
});

test("coachStatusUpdate: a coach-only account is the coach, so its account status follows", () => {
  assert.deepEqual(coachStatusUpdate("coach", false), { is_coach_active: false, is_active: false });
  assert.deepEqual(coachStatusUpdate("coach", true), { is_coach_active: true, is_active: true });
});

test("coachStatusUpdate: a player or admin who coaches keeps their account as it is", () => {
  assert.deepEqual(coachStatusUpdate("player", false), { is_coach_active: false });
  assert.deepEqual(coachStatusUpdate("admin", false), { is_coach_active: false });
  assert.deepEqual(coachStatusUpdate("admin", true), { is_coach_active: true });
});
