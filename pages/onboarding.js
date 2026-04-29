// pages/onboarding.js
import { useState } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import { useApp } from '../lib/AppContext';
import { AVATAR_TYPES, COLORS, OUTFITS } from '../lib/store';

export default function Onboarding() {
  const { state, dispatch } = useApp();
  const router = useRouter();
  const step = state.currentStep;

  return (
    <>
      <Head>
        <title>Welcome · My Little House</title>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&family=Fredoka+One&display=swap" rel="stylesheet" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <div
        style={{
          minHeight: '100vh',
          background: 'linear-gradient(160deg, #e8f5fd 0%, #f0f8f2 50%, #fdf6ec 100%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 24,
        }}
      >
        {/* Progress dots */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 32 }}>
          {[1, 2, 3, 4].map(s => (
            <div
              key={s}
              style={{
                width: s === step ? 28 : 10,
                height: 10,
                borderRadius: 5,
                background: s <= step ? '#7fad8a' : 'rgba(127,173,138,0.25)',
                transition: 'all 0.3s',
              }}
            />
          ))}
        </div>

        <div
          style={{
            background: 'white',
            borderRadius: 28,
            padding: 32,
            width: '100%',
            maxWidth: 420,
            boxShadow: '0 8px 40px rgba(45,58,46,0.1)',
            border: '2px solid rgba(127,173,138,0.15)',
          }}
        >
          {step === 1 && <StepAccount dispatch={dispatch} />}
          {step === 2 && <StepHousehold dispatch={dispatch} />}
          {step === 3 && <StepAvatar dispatch={dispatch} currentUser={state.currentUser} />}
          {step === 4 && <StepInvite state={state} dispatch={dispatch} router={router} />}
        </div>
      </div>
    </>
  );
}

// ── Step 1: Account ──────────────────────────────────────────────
function StepAccount({ dispatch }) {
  const [form, setForm] = useState({ name: '', email: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) return;
    dispatch({ type: 'COMPLETE_ONBOARDING_STEP1', payload: form });
  };

  return (
    <>
      <div style={{ textAlign: 'center', marginBottom: 28 }}>
        <div style={{ fontSize: 52, marginBottom: 12 }}>🏠</div>
        <h1 style={{ fontFamily: 'Fredoka One, cursive', fontSize: 28, color: '#2d3a2e', margin: '0 0 8px' }}>
          Welcome Home
        </h1>
        <p style={{ color: '#8a9e8c', fontSize: 15, margin: 0 }}>
          The roommate coordination app that doesn't feel like a chore.
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 16 }}>
          <label style={labelStyle}>Your Name</label>
          <input
            type="text"
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })}
            placeholder="e.g. Lily"
            required
            style={inputStyle}
          />
        </div>
        <div style={{ marginBottom: 24 }}>
          <label style={labelStyle}>Email</label>
          <input
            type="email"
            value={form.email}
            onChange={e => setForm({ ...form, email: e.target.value })}
            placeholder="you@example.com"
            required
            style={inputStyle}
          />
        </div>
        <p style={{ fontSize: 12, color: '#8a9e8c', marginBottom: 16 }}>
          Or sign in with:
          <button type="button" style={{ marginLeft: 8, background: 'none', border: 'none', cursor: 'pointer', color: '#5a8a67', fontWeight: 700, fontSize: 12 }}>Google</button>
          <button type="button" style={{ marginLeft: 8, background: 'none', border: 'none', cursor: 'pointer', color: '#5a8a67', fontWeight: 700, fontSize: 12 }}>Apple</button>
        </p>
        <button type="submit" className="btn-primary" style={{ width: '100%', fontSize: 16, padding: 14 }}>
          Get Started →
        </button>
      </form>
    </>
  );
}

// ── Step 2: Household ────────────────────────────────────────────
function StepHousehold({ dispatch }) {
  const [mode, setMode] = useState(null); // 'create' | 'join'
  const [householdName, setHouseholdName] = useState('');
  const [joinCode, setJoinCode] = useState('');

  if (!mode) {
    return (
      <>
        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>🔑</div>
          <h2 style={{ fontFamily: 'Fredoka One, cursive', fontSize: 24, color: '#2d3a2e', margin: '0 0 8px' }}>
            Your Household
          </h2>
          <p style={{ color: '#8a9e8c', fontSize: 14, margin: 0 }}>
            Create a new house or join your roommates'
          </p>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <button
            onClick={() => setMode('create')}
            style={{
              padding: '18px 20px',
              borderRadius: 16,
              border: '2px solid rgba(127,173,138,0.3)',
              background: 'rgba(127,173,138,0.06)',
              cursor: 'pointer',
              textAlign: 'left',
              transition: 'all 0.2s',
            }}
          >
            <div style={{ fontWeight: 800, color: '#2d3a2e', fontSize: 15 }}>🏗️ Create a new household</div>
            <div style={{ fontSize: 13, color: '#8a9e8c', marginTop: 4 }}>Invite roommates after setup</div>
          </button>
          <button
            onClick={() => setMode('join')}
            style={{
              padding: '18px 20px',
              borderRadius: 16,
              border: '2px solid rgba(127,173,138,0.3)',
              background: 'rgba(127,173,138,0.06)',
              cursor: 'pointer',
              textAlign: 'left',
              transition: 'all 0.2s',
            }}
          >
            <div style={{ fontWeight: 800, color: '#2d3a2e', fontSize: 15 }}>🤝 Join an existing household</div>
            <div style={{ fontSize: 13, color: '#8a9e8c', marginTop: 4 }}>Enter the 6-digit invite code</div>
          </button>
        </div>
      </>
    );
  }

  if (mode === 'create') {
    return (
      <>
        <button onClick={() => setMode(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#8a9e8c', marginBottom: 16, fontSize: 14 }}>
          ← Back
        </button>
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <h2 style={{ fontFamily: 'Fredoka One, cursive', fontSize: 24, color: '#2d3a2e', margin: '0 0 8px' }}>
            Name your home
          </h2>
        </div>
        <div style={{ marginBottom: 24 }}>
          <label style={labelStyle}>Household Name</label>
          <input
            type="text"
            value={householdName}
            onChange={e => setHouseholdName(e.target.value)}
            placeholder="e.g. Maple Street House"
            style={inputStyle}
          />
        </div>
        <button
          className="btn-primary"
          style={{ width: '100%', padding: 14, fontSize: 16 }}
          onClick={() => {
            if (householdName.trim()) {
              dispatch({ type: 'SETUP_HOUSEHOLD', payload: { name: householdName.trim() } });
            }
          }}
        >
          Create Household →
        </button>
      </>
    );
  }

  return (
    <>
      <button onClick={() => setMode(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#8a9e8c', marginBottom: 16, fontSize: 14 }}>
        ← Back
      </button>
      <div style={{ textAlign: 'center', marginBottom: 24 }}>
        <h2 style={{ fontFamily: 'Fredoka One, cursive', fontSize: 24, color: '#2d3a2e', margin: '0 0 8px' }}>
          Enter Invite Code
        </h2>
        <p style={{ color: '#8a9e8c', fontSize: 14, margin: 0 }}>
          Your roommate's 6-digit code
        </p>
      </div>
      <div style={{ marginBottom: 24 }}>
        <input
          type="text"
          value={joinCode}
          onChange={e => setJoinCode(e.target.value.toUpperCase().slice(0, 6))}
          placeholder="e.g. ABC123"
          maxLength={6}
          style={{
            ...inputStyle,
            textAlign: 'center',
            letterSpacing: 8,
            fontSize: 24,
            fontWeight: 800,
          }}
        />
      </div>
      <button
        className="btn-primary"
        style={{ width: '100%', padding: 14, fontSize: 16 }}
        onClick={() => {
          if (joinCode.length >= 4) {
            dispatch({ type: 'JOIN_HOUSEHOLD' });
          }
        }}
      >
        Join Household →
      </button>
    </>
  );
}

// ── Step 3: Avatar ───────────────────────────────────────────────
function StepAvatar({ dispatch, currentUser }) {
  const [avatar, setAvatar] = useState({ type: 'cat', color: '#7fad8a', outfit: 'none' });

  const handleSave = () => {
    dispatch({ type: 'SET_AVATAR', payload: avatar });
  };

  return (
    <>
      <div style={{ textAlign: 'center', marginBottom: 24 }}>
        <div
          style={{
            width: 80, height: 80, borderRadius: '50%',
            background: avatar.color,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 40, margin: '0 auto 12px',
            border: '4px solid white',
            boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
          }}
        >
          {AVATAR_TYPES.find(a => a.id === avatar.type)?.emoji || '🐱'}
        </div>
        <h2 style={{ fontFamily: 'Fredoka One, cursive', fontSize: 24, color: '#2d3a2e', margin: '0 0 4px' }}>
          Meet your avatar
        </h2>
        <p style={{ color: '#8a9e8c', fontSize: 14, margin: 0 }}>Hi, {currentUser?.name}! 👋</p>
      </div>

      {/* Character type */}
      <div style={{ marginBottom: 20 }}>
        <label style={labelStyle}>Character</label>
        <div style={{ display: 'flex', gap: 10 }}>
          {AVATAR_TYPES.map(type => (
            <button
              key={type.id}
              onClick={() => setAvatar({ ...avatar, type: type.id })}
              style={{
                flex: 1, padding: '12px 4px',
                borderRadius: 14,
                border: `2px solid ${avatar.type === type.id ? '#7fad8a' : 'rgba(127,173,138,0.2)'}`,
                background: avatar.type === type.id ? 'rgba(127,173,138,0.1)' : 'white',
                cursor: 'pointer',
                fontSize: 24,
                transition: 'all 0.15s',
              }}
            >
              <div>{type.emoji}</div>
              <div style={{ fontSize: 11, fontWeight: 700, color: '#8a9e8c', marginTop: 4 }}>{type.label}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Color */}
      <div style={{ marginBottom: 20 }}>
        <label style={labelStyle}>Color</label>
        <div style={{ display: 'flex', gap: 10 }}>
          {COLORS.map(c => (
            <button
              key={c.id}
              onClick={() => setAvatar({ ...avatar, color: c.value })}
              style={{
                flex: 1, height: 40,
                borderRadius: 12,
                border: `3px solid ${avatar.color === c.value ? '#2d3a2e' : 'transparent'}`,
                background: c.value,
                cursor: 'pointer',
                transition: 'all 0.15s',
                boxShadow: avatar.color === c.value ? '0 0 0 2px white, 0 0 0 4px #2d3a2e' : 'none',
              }}
              title={c.label}
            />
          ))}
        </div>
      </div>

      {/* Outfit */}
      <div style={{ marginBottom: 24 }}>
        <label style={labelStyle}>Outfit (free to unlock more later!)</label>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {OUTFITS.filter(o => o.free).map(outfit => (
            <button
              key={outfit.id}
              onClick={() => setAvatar({ ...avatar, outfit: outfit.id })}
              style={{
                padding: '8px 14px',
                borderRadius: 50,
                border: `2px solid ${avatar.outfit === outfit.id ? '#7fad8a' : 'rgba(127,173,138,0.25)'}`,
                background: avatar.outfit === outfit.id ? 'rgba(127,173,138,0.1)' : 'white',
                cursor: 'pointer',
                fontSize: 13,
                fontWeight: 700,
                color: avatar.outfit === outfit.id ? '#5a8a67' : '#8a9e8c',
                transition: 'all 0.15s',
              }}
            >
              {outfit.label}
            </button>
          ))}
        </div>
      </div>

      <button className="btn-primary" style={{ width: '100%', padding: 14, fontSize: 16 }} onClick={handleSave}>
        Save & Continue →
      </button>
    </>
  );
}

// ── Step 4: Invite ───────────────────────────────────────────────
function StepInvite({ state, dispatch, router }) {
  const [copied, setCopied] = useState(false);

  const copyCode = () => {
    navigator.clipboard.writeText(state.inviteCode || '').catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const finish = () => {
    dispatch({ type: 'COMPLETE_ONBOARDING' });
    router.push('/');
  };

  return (
    <>
      <div style={{ textAlign: 'center', marginBottom: 24 }}>
        <div style={{ fontSize: 48, marginBottom: 12 }}>📬</div>
        <h2 style={{ fontFamily: 'Fredoka One, cursive', fontSize: 24, color: '#2d3a2e', margin: '0 0 8px' }}>
          Invite your roommates
        </h2>
        <p style={{ color: '#8a9e8c', fontSize: 14, margin: 0 }}>
          Share this code or link to add them to your house
        </p>
      </div>

      {/* Invite code */}
      <div
        style={{
          background: 'rgba(127,173,138,0.08)',
          border: '2px dashed rgba(127,173,138,0.4)',
          borderRadius: 16,
          padding: 20,
          textAlign: 'center',
          marginBottom: 16,
        }}
      >
        <p style={{ fontSize: 12, fontWeight: 700, color: '#5a8a67', margin: '0 0 8px' }}>
          6-DIGIT INVITE CODE
        </p>
        <p style={{
          fontFamily: 'Fredoka One, cursive',
          fontSize: 36,
          color: '#2d3a2e',
          margin: '0 0 12px',
          letterSpacing: 6,
        }}>
          {state.inviteCode}
        </p>
        <button onClick={copyCode} className="btn-secondary" style={{ fontSize: 13, padding: '8px 20px' }}>
          {copied ? '✓ Copied!' : '📋 Copy Code'}
        </button>
      </div>

      {/* Email invite */}
      <div style={{ marginBottom: 20 }}>
        <label style={labelStyle}>Or invite by email</label>
        <div style={{ display: 'flex', gap: 8 }}>
          <input
            type="email"
            placeholder="roommate@example.com"
            style={{ ...inputStyle, flex: 1, marginBottom: 0 }}
          />
          <button className="btn-primary" style={{ padding: '12px 16px', fontSize: 14, whiteSpace: 'nowrap' }}>
            Send
          </button>
        </div>
      </div>

      <p style={{ fontSize: 12, color: '#8a9e8c', textAlign: 'center', marginBottom: 20 }}>
        A reminder will be sent if your household has fewer than 2 members after 24 hours.
      </p>

      <button className="btn-primary" style={{ width: '100%', padding: 14, fontSize: 16 }} onClick={finish}>
        Enter My Home 🏠
      </button>
      <button
        onClick={finish}
        style={{ display: 'block', width: '100%', marginTop: 10, background: 'none', border: 'none', cursor: 'pointer', color: '#8a9e8c', fontSize: 14 }}
      >
        Skip for now
      </button>
    </>
  );
}

const labelStyle = {
  fontSize: 13,
  fontWeight: 700,
  color: '#5a8a67',
  display: 'block',
  marginBottom: 6,
};

const inputStyle = {
  width: '100%',
  padding: '12px 16px',
  borderRadius: 12,
  border: '2px solid rgba(127,173,138,0.3)',
  fontSize: 15,
  outline: 'none',
  background: '#fafaf9',
  marginBottom: 0,
};
