// pages/profile.js
import { useEffect, useState } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { useApp } from '../lib/AppContext';
import NavBar from '../components/NavBar';
import Avatar from '../components/Avatar';
import { getMemberTotalCredits, getMemberWeeklyCredits, OUTFITS, WEEKLY_GOAL } from '../lib/store';

export default function Profile() {
  const { state, dispatch } = useApp();
  const router = useRouter();
  const [copied, setCopied] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  useEffect(() => {
    if (!state.onboardingComplete) router.push('/onboarding');
  }, [state.onboardingComplete]);

  if (!state.onboardingComplete || !state.currentUser) return null;

  const { currentUser, tasks, household, inviteCode, members } = state;
  const totalCredits = getMemberTotalCredits(tasks, currentUser.id);
  const weeklyCredits = getMemberWeeklyCredits(tasks, currentUser.id);
  const completedTasks = tasks.filter(t => t.completed && t.completedBy === currentUser.id).length;

  const copyInviteCode = () => {
    navigator.clipboard.writeText(inviteCode || '').catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('myLittleHouseState');
      router.push('/onboarding');
      window.location.reload();
    }
  };

  return (
    <>
      <Head>
        <title>Profile · My Little House</title>
        <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&family=Fredoka+One&display=swap" rel="stylesheet" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <NavBar />

      <main style={{ paddingBottom: 100, maxWidth: 480, margin: '0 auto' }}>
        <div style={{ padding: '20px 16px 0' }}>
          {/* Profile header */}
          <div className="card" style={{ padding: '24px 20px', textAlign: 'center', marginBottom: 16 }}>
            <Avatar avatar={currentUser.avatar} size="xl" name={currentUser.name} className="mx-auto" />
            <h1 style={{ fontFamily: 'Fredoka One, cursive', fontSize: 24, color: '#2d3a2e', margin: '12px 0 4px' }}>
              {currentUser.name}
            </h1>
            <p style={{ color: '#8a9e8c', fontSize: 14, margin: 0 }}>{currentUser.email}</p>

            {/* Stats */}
            <div
              style={{
                display: 'grid', gridTemplateColumns: '1fr 1fr 1fr',
                gap: 12, marginTop: 20,
              }}
            >
              <StatBox label="Total Credits" value={`⭐ ${totalCredits}`} accent="#f9da74" />
              <StatBox label="This Week" value={`⭐ ${weeklyCredits}`} accent="#b8dff0" />
              <StatBox label="Tasks Done" value={`✅ ${completedTasks}`} accent="#a8c9b0" />
            </div>
          </div>

          {/* Cosmetic shop / unlocks */}
          <div className="card" style={{ padding: '16px 20px', marginBottom: 16 }}>
            <h2 style={{ fontSize: 15, fontWeight: 800, color: '#2d3a2e', marginBottom: 12, margin: '0 0 14px' }}>
              🎁 Avatar Cosmetics
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {OUTFITS.map(outfit => {
                const isOwned = outfit.free || (currentUser.totalCredits || 0) >= (outfit.cost || 0);
                const canAfford = (currentUser.totalCredits || 0) >= (outfit.cost || 0);

                return (
                  <div
                    key={outfit.id}
                    style={{
                      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                      padding: '10px 14px',
                      borderRadius: 12,
                      background: isOwned ? 'rgba(127,173,138,0.08)' : 'rgba(0,0,0,0.02)',
                      border: `1.5px solid ${isOwned ? 'rgba(127,173,138,0.3)' : 'rgba(0,0,0,0.06)'}`,
                    }}
                  >
                    <div>
                      <span style={{ fontWeight: 700, fontSize: 14, color: '#2d3a2e' }}>
                        {outfit.label}
                      </span>
                      {outfit.free && (
                        <span style={{ marginLeft: 6, fontSize: 11, color: '#5a8a67', fontWeight: 700 }}>FREE</span>
                      )}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      {!outfit.free && (
                        <span style={{ fontSize: 12, color: '#8a9e8c' }}>⭐ {outfit.cost}</span>
                      )}
                      {isOwned ? (
                        <span style={{ fontSize: 13, color: '#5a8a67', fontWeight: 700 }}>✓ Owned</span>
                      ) : (
                        <span style={{ fontSize: 12, color: '#8a9e8c' }}>
                          {totalCredits}/{outfit.cost} credits
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
            <p style={{ fontSize: 12, color: '#8a9e8c', marginTop: 12 }}>
              Complete tasks to earn credits and unlock more cosmetics!
            </p>
          </div>

          {/* Household info */}
          <div className="card" style={{ padding: '16px 20px', marginBottom: 16 }}>
            <h2 style={{ fontSize: 15, fontWeight: 800, color: '#2d3a2e', margin: '0 0 14px' }}>
              🏠 {household?.name}
            </h2>

            {/* Members */}
            <div style={{ marginBottom: 14 }}>
              <p style={{ fontSize: 12, fontWeight: 700, color: '#5a8a67', margin: '0 0 8px' }}>
                ROOMMATES ({members.length})
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {members.map(member => (
                  <div key={member.id} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <Avatar avatar={member.avatar} size="xs" name={member.name} />
                    <span style={{ fontSize: 14, fontWeight: 600, color: '#2d3a2e' }}>
                      {member.name}{member.id === currentUser.id ? ' (you)' : ''}
                    </span>
                    <span style={{ fontSize: 12, color: '#8a9e8c', marginLeft: 'auto' }}>
                      ⭐ {getMemberTotalCredits(tasks, member.id)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Invite code */}
            <div
              style={{
                background: 'rgba(127,173,138,0.08)',
                border: '1.5px dashed rgba(127,173,138,0.35)',
                borderRadius: 12,
                padding: '12px 14px',
              }}
            >
              <p style={{ fontSize: 11, fontWeight: 700, color: '#5a8a67', margin: '0 0 4px' }}>
                INVITE CODE
              </p>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontFamily: 'Fredoka One, cursive', fontSize: 24, letterSpacing: 4, color: '#2d3a2e' }}>
                  {inviteCode}
                </span>
                <button onClick={copyInviteCode} className="btn-secondary" style={{ padding: '6px 14px', fontSize: 12 }}>
                  {copied ? '✓ Copied' : '📋 Copy'}
                </button>
              </div>
              <p style={{ fontSize: 11, color: '#8a9e8c', margin: '6px 0 0' }}>
                All members have equal admin access
              </p>
            </div>
          </div>

          {/* Premium upsell */}
          <div
            style={{
              background: 'linear-gradient(135deg, #2d3a2e, #4a6b50)',
              borderRadius: 20,
              padding: '20px 20px',
              marginBottom: 16,
              color: 'white',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
              <span style={{ fontSize: 24 }}>⭐</span>
              <h2 style={{ fontFamily: 'Fredoka One, cursive', fontSize: 18, margin: 0 }}>
                Go Premium
              </h2>
            </div>
            <p style={{ fontSize: 13, opacity: 0.8, margin: '0 0 14px' }}>
              Unlock AI scheduling, custom credit values, monthly stats, global leaderboard & more.
            </p>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <button
                style={{
                  background: '#f9da74', color: '#2d3a2e',
                  fontWeight: 800, padding: '10px 18px', borderRadius: 50,
                  border: 'none', cursor: 'pointer', fontSize: 13,
                }}
              >
                $4.99/month per household
              </button>
              <button
                style={{
                  background: 'rgba(255,255,255,0.15)', color: 'white',
                  fontWeight: 700, padding: '10px 18px', borderRadius: 50,
                  border: '1.5px solid rgba(255,255,255,0.3)', cursor: 'pointer', fontSize: 13,
                }}
              >
                $39.99/year
              </button>
            </div>
            <p style={{ fontSize: 11, opacity: 0.6, margin: '10px 0 0' }}>
              Per household — not per person. Cancel anytime.
            </p>
          </div>

          {/* Reset (prototype only) */}
          <div style={{ textAlign: 'center', paddingBottom: 16 }}>
            {!showResetConfirm ? (
              <button
                onClick={() => setShowResetConfirm(true)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 12, color: '#8a9e8c' }}
              >
                🔄 Reset prototype (clear all data)
              </button>
            ) : (
              <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
                <button onClick={handleReset} style={{ background: '#d4856a', color: 'white', border: 'none', cursor: 'pointer', borderRadius: 8, padding: '8px 16px', fontSize: 13, fontWeight: 700 }}>
                  Yes, reset
                </button>
                <button onClick={() => setShowResetConfirm(false)} className="btn-secondary" style={{ fontSize: 13 }}>
                  Cancel
                </button>
              </div>
            )}
          </div>
        </div>
      </main>
    </>
  );
}

function StatBox({ label, value, accent }) {
  return (
    <div style={{
      background: `${accent}30`,
      borderRadius: 14,
      padding: '12px 8px',
      textAlign: 'center',
    }}>
      <div style={{ fontWeight: 800, fontSize: 16, color: '#2d3a2e' }}>{value}</div>
      <div style={{ fontSize: 10, color: '#8a9e8c', fontWeight: 700, marginTop: 2 }}>{label}</div>
    </div>
  );
}
