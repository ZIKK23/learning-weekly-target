const db = require("../config/db");
const { getWeekRange } = require("../helpers/week");

exports.updateWeeklyStreak = async (user_id) => {
  try {
    const now = new Date();
    const today = now.toISOString().slice(0, 10);
    const yesterday = new Date(now.getTime() - 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
    const { week_start, week_end } = getWeekRange(now);

    // Latest record from any week, so a streak carries over from Sunday to Monday
    const [[last]] = await db.query(
      `SELECT streak, last_completion_date FROM weekly_streaks
       WHERE user_id = ?
       ORDER BY week_start DESC LIMIT 1`,
      [user_id]
    );

    let streak = 1;
    if (last?.last_completion_date === today) {
      streak = last.streak;
    } else if (last?.last_completion_date === yesterday) {
      streak = last.streak + 1;
    }

    await db.query(
      `INSERT INTO weekly_streaks (user_id, week_start, week_end, streak, last_completion_date)
       VALUES (?, ?, ?, ?, ?)
       ON CONFLICT (user_id, week_start) DO UPDATE SET
         streak = EXCLUDED.streak,
         last_completion_date = EXCLUDED.last_completion_date`,
      [user_id, week_start, week_end, streak, today]
    );

    return streak;

  } catch (err) {
    console.error("❌ Streak update error:", err);
    return 0;
  }
};

exports.getLeaderboard = async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT u.display_name, u.created_at, MAX(s.streak) AS streak
       FROM weekly_streaks s
       JOIN users u ON s.user_id = u.id
       GROUP BY u.id
       ORDER BY MAX(s.streak) DESC
       LIMIT 10`
    );

    res.json({
      status: "ok",
      data: rows
    });
  } catch (err) {
    console.error("Leaderboard error:", err);
    res.status(500).json({ error: "Server error" });
  }
};
