const { test, beforeEach, mock } = require("node:test");
const assert = require("node:assert/strict");
const db = require("../config/db");
const { updateWeeklyStreak } = require("./streakController");

// In-memory weekly_streaks: one row per week_start, like UNIQUE (user_id, week_start).
let weeks;

beforeEach(() => {
  weeks = new Map();
  mock.method(db, "query", async (sql, params) => {
    if (/^\s*SELECT/.test(sql)) {
      assert.deepEqual(params, [1], "must read the latest record, not only this week's");
      return [[...weeks.values()].sort((a, b) => b.week_start.localeCompare(a.week_start)).slice(0, 1)];
    }
    const [, week_start, , streak, last_completion_date] = params;
    weeks.set(week_start, { week_start, streak, last_completion_date });
    return [{ affectedRows: 1 }];
  });
});

async function finishModulesOn(...dates) {
  let streak;
  for (const date of dates) {
    mock.timers.enable({ apis: ["Date"], now: new Date(`${date}T12:00:00Z`) });
    streak = await updateWeeklyStreak(1);
    mock.timers.reset();
  }
  return streak;
}

// 2026-12-21 is a Monday.
test("same day keeps the streak", async () => {
  assert.equal(await finishModulesOn("2026-12-21", "2026-12-22", "2026-12-22"), 2);
});

test("next day adds one", async () => {
  assert.equal(await finishModulesOn("2026-12-21", "2026-12-22"), 2);
});

test("a missed day starts over at 1", async () => {
  assert.equal(await finishModulesOn("2026-12-21", "2026-12-22", "2026-12-24"), 1);
});

test("a new week continues from Sunday", async () => {
  assert.equal(await finishModulesOn("2026-12-26", "2026-12-27", "2026-12-28"), 3);
  assert.equal(weeks.size, 2);
});

test("a new week after a missed Sunday starts over at 1", async () => {
  assert.equal(await finishModulesOn("2026-12-26", "2026-12-28"), 1);
});
