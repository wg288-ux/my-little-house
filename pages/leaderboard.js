// pages/leaderboard.js
import { useEffect } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { useApp } from '../lib/AppContext';
import NavBar from '../components/NavBar';
import Avatar from '../components/Avatar';
import { getMemberWeeklyCredits, getMemberTotalCredits, WEEKLY_GOAL } from '../lib/store';

// Simulated global leaderboard data
const GLOBAL_HOUSES = [
  { name: 'Sunflower Loft', credits: 280, members: 3 },
  { name: 'The Cozy Corner', credits: 245, members: 4 },
  { name: 'Harbor House', credits: 190, members: 2 },
  { name: 'Green Gables', credits: 175, members: 3 },
  { name: 'Maplewood Apt', credits: 160, members: 4 },
];

export default function Leaderboard() {
  const { state } = useApp();
  const router = useRouter();

  useEffect(() => {
    if (!state.onboardingComplete) router.push('/onboarding');
  }, [state.onboardingComplete]);

  if (!state.onboardingComplete) return null;

  const myHouseWeeklyCredits = state.tasks
    .filter(t => t.completed)
    .reduce((sum, t) => {
      const now = new Date();
      const start = new Date(now);
      start.setDate(now.getDate() - now.getDay());
      start.setHours(0, 0, 0, 0);
      return new Date(t.completedAt) >= start ? sum + (t.credits || 10) : sum;
    }, 0);

  // Insert my house into global list
  const myHouseEntry = { name: state.household?.name || 'My House', credits: myHouseWeeklyCredits, isMe: true };
  const allHouses = [...GLOBAL_HOUSES, myHouseEntry].sort((a, b) => b.credits - a.credits);

  const membersSorted = [...state.members].sort(
    (a, b) => getMemberWeeklyCredits(state.tasks, b.id) - getMemberWeeklyCredits(state.tasks, a.id)
  );

  const medalEmojis = ['🥇', '🥈', '🥉'];

  return (
    <>
      <Head>
        <title>Leaderboard · My Little House</title>
        <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&family=Fredoka+One&display=swap" rel="stylesheet" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <NavBar />

      <main style={{ paddingBottom: 100, maxWidth: 480, margin: '0 auto' }}>
        <div style={{ padding: '20px 16px 0' }}>
          <h1 style={{ fontFamily: 'Fredoka One, cursive', fontSize: 24, color: '#2d3a2e', marginBottom: 4 }}>
            Leaderboard
          </h1>
          <p style={{ fontSize: 14, color: '#8a9e8c', marginBottom: 20 }}>
            This week's credits — resets Sunday
          </p>

          {/* Household leaderboard */}
          <h2 style={{ fontSize: 15, fontWeight: 800, color: '#2d3a2e', marginBottom: 12 }}>
            Inside {state.household?.name || 'Your House'}
          </h2>
          <div className="card" style={{ marginBottom: 24, overflow: 'hidden' }}>
            {membersSorted.map((member, idx) => {
              const credits = getMemberWeeklyCredits(state.tasks, member.id);
              const totalCredits = getMemberTotalCredits(state.tasks, member.id);
              const isMe = member.id === state.currentUser?.id;

              return (
                <div
                  key={member.id}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 12,
                    padding: '14px 16px',
                    background: isMe ? 'rgba(127,173,138,0.08)' : 'transparent',
                    borderBottom: idx < membersSorted.length - 1 ? '1px solid rgba(127,173,138,0.1)' : 'none',
                  }}
                >
                  <span style={{ fontSize: 20, minWidth: 28, textAlign: 'center' }}>
                    {medalEmojis[idx] || `#${idx + 1}`}
                  </span>
                  <Avatar avatar={member.avatar} size="sm" name={member.name} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, fontSize: 14, color: '#2d3a2e' }}>
                      {member.name}{isMe ? ' (you)' : ''}
                    </div>
                    <div style={{ fontSize: 12, color: '#8a9e8c' }}>
                      {totalCredits} total credits earned
                    </div>
                  </div>
                  <div className="credit-badge">⭐ {credits}</div>
                </div>
              );
            })}
          </div>

          {/* Global leaderboard */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
            <h2 style={{ fontSize: 15, fontWeight: 800, color: '#2d3a2e', margin: 0 }}>
              🌍 Global Houses
            </h2>
            <span style={{ fontSize: 11, color: '#8a9e8c', fontWeight: 600 }}>Optional · Anonymous</span>
          </div>

          <div className="card" style={{ overflow: 'hidden' }}>
            {allHouses.map((house, idx) => (
              <div
                key={`${house.name}-${idx}`}
                style={{
                  display: 'flex', alignItems: 'center', gap: 12,
                  padding: '12px 16px',
                  background: house.isMe ? 'rgba(127,173,138,0.08)' : 'transparent',
                  borderBottom: idx < allHouses.length - 1 ? '1px solid rgba(127,173,138,0.1)' : 'none',
                }}
              >
                <span style={{ fontSize: 18, minWidth: 28, textAlign: 'center', color: '#8a9e8c', fontWeight: 800 }}>
                  {medalEmojis[idx] || `#${idx + 1}`}
                </span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: 14, color: '#2d3a2e' }}>
                    {house.isMe ? `🏠 ${house.name}` : house.name}
                    {house.isMe && <span style={{ fontSize: 11, marginLeft: 6, color: '#5a8a67', fontWeight: 600 }}>(your house)</span>}
                  </div>
                  <div style={{ fontSize: 12, color: '#8a9e8c' }}>
                    {house.members} roommates
                  </div>
                </div>
                <div className="credit-badge">⭐ {house.credits}</div>
              </div>
            ))}
          </div>

          <p style={{ fontSize: 12, color: '#8a9e8c', textAlign: 'center', marginTop: 12 }}>
            Global rankings are anonymized. Real names are never shared.
          </p>
        </div>
      </main>
    </>
  );
}
