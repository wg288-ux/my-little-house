// components/WeeklyProgress.js
import { getWeeklyCredits, WEEKLY_GOAL } from '../lib/store';

export default function WeeklyProgress({ tasks, showCelebration = false }) {
  const credits = getWeeklyCredits(tasks);
  const pct = Math.min((credits / WEEKLY_GOAL) * 100, 100);
  const goalMet = credits >= WEEKLY_GOAL;

  return (
    <div className="card" style={{ padding: '16px 20px' }}>
      <div className="flex items-center justify-between" style={{ marginBottom: 10 }}>
        <div>
          <p style={{ fontWeight: 800, fontSize: 14, color: '#2d3a2e', margin: 0 }}>
            Weekly House Goal
          </p>
          <p style={{ fontSize: 12, color: '#8a9e8c', margin: '2px 0 0' }}>
            Resets every Sunday
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="credit-badge">
            ⭐ {credits} / {WEEKLY_GOAL}
          </span>
          {goalMet && <span style={{ fontSize: 20 }}>🎉</span>}
        </div>
      </div>

      <div className="progress-bar-track">
        <div
          className="progress-bar-fill"
          style={{ width: `${pct}%` }}
        />
      </div>

      {goalMet && (
        <p style={{ fontSize: 13, color: '#5a8a67', fontWeight: 700, marginTop: 8, textAlign: 'center' }}>
          🏆 Weekly goal complete! Bonus reward earned!
        </p>
      )}

      {!goalMet && (
        <p style={{ fontSize: 12, color: '#8a9e8c', marginTop: 6 }}>
          {WEEKLY_GOAL - credits} more credits to reach your goal
        </p>
      )}
    </div>
  );
}
